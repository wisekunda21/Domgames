#!/usr/bin/env python3
"""Verify soundtrack files, preserve seven originals, and check the final 19-track specification."""
import argparse
import hashlib
import json
import math
import shutil
import subprocess
import sys
from pathlib import Path


SHORT_AFRO_GENRES = {'afrobeat street-pop', 'soulful afro-fusion'}


def normalized_genre(value):
    return ' '.join(str(value).lower().replace('–', '-').replace('—', '-').split())


def numeric(value):
    return isinstance(value, (int, float)) and not isinstance(value, bool) and math.isfinite(value)


def sha256(path):
    digest = hashlib.sha256()
    with path.open('rb') as stream:
        for block in iter(lambda: stream.read(1024 * 1024), b''):
            digest.update(block)
    return digest.hexdigest()


def probe_duration(path):
    result = subprocess.run(
        ['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
         '-of', 'json', str(path)], capture_output=True, text=True, check=True)
    return float(json.loads(result.stdout)['format']['duration'])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--report', type=Path, help='Write a JSON verification report.')
    parser.add_argument('--expect-final', action='store_true',
                        help='Require all 19 ready recordings and the final AI duration/vocal-QA specification.')
    args = parser.parse_args()
    project = Path(__file__).resolve().parents[1]
    music = project / 'assets' / 'music'
    manifest = json.loads((music / 'tracks.json').read_text())
    reference = json.loads((music / 'originals-verification.json').read_text())
    tracks = manifest['tracks']
    errors, warnings, checked = [], [], []
    ffprobe_available = shutil.which('ffprobe') is not None
    expected_count = 19 if args.expect_final else manifest.get('expectedTrackCount', len(tracks))
    if args.expect_final and manifest.get('expectedTrackCount') != 19:
        errors.append('The final manifest must declare expectedTrackCount: 19.')
    if len(tracks) != expected_count:
        errors.append(f'Expected {expected_count} manifest records, found {len(tracks)}.')
    ids = [track.get('id') for track in tracks]
    if any(not isinstance(track_id, str) or not track_id for track_id in ids):
        errors.append('Every track must have a non-empty string ID.')
    if len(set(ids)) != len(ids):
        errors.append('Track IDs must be unique.')
    sources = [track.get('src') for track in tracks]
    if len(set(sources)) != len(sources):
        errors.append('Each track must reference a different audio path.')
    original_tracks = [track for track in tracks if track.get('kind') == 'original']
    ai_tracks = [track for track in tracks if track.get('kind') == 'ai']
    if len(original_tracks) != 7:
        errors.append('Expected exactly seven original recordings.')
    if args.expect_final and len(ai_tracks) != 12:
        errors.append(f'Expected twelve AI recordings, found {len(ai_tracks)}.')
    if args.expect_final:
        for genre in SHORT_AFRO_GENRES:
            count = sum(normalized_genre(track.get('genre')) == genre for track in ai_tracks)
            if count != 1:
                errors.append(f'Expected exactly one {genre} recording, found {count}.')
    if not ffprobe_available:
        message = 'ffprobe is unavailable; decoded audio durations were not independently checked.'
        (errors if args.expect_final else warnings).append(message)
    expected_originals = {track['id']: track for track in reference['tracks']}
    if set(expected_originals) != {track['id'] for track in original_tracks}:
        errors.append('Original track IDs do not match the supplied-file audit.')
    audio_hashes = {}
    for track in tracks:
        track_id = track.get('id', '<missing ID>')
        if track.get('kind') not in ('original', 'ai'):
            errors.append(f'Unknown recording kind: {track_id}')
        source = track.get('src')
        if not isinstance(source, str) or not source:
            errors.append(f'Missing audio path: {track_id}')
            continue
        path = (music / source).resolve()
        if not path.is_relative_to(music.resolve()):
            errors.append(f"Unsafe audio path: {track['id']}")
            continue
        enabled = track.get('enabled', True) is not False
        if not enabled or track.get('status') != 'ready':
            errors.append(f"Release track must be enabled and ready: {track_id}")
            continue
        if not path.is_file() or path.stat().st_size == 0:
            errors.append(f"Enabled recording missing or empty: {track['id']}")
            continue
        result = {'id': track['id'], 'title': track['title'],
                  'kind': track.get('kind'), 'genre': track.get('genre'),
                  'bytes': path.stat().st_size, 'sha256': sha256(path)}
        if result['sha256'] in audio_hashes:
            errors.append(f'Duplicate recording bytes: {track_id} and {audio_hashes[result["sha256"]]}')
        audio_hashes[result['sha256']] = track_id
        if track.get('sha256') and result['sha256'] != track['sha256']:
            errors.append(f'Manifest hash does not match audio: {track_id}')
        if track.get('kind') == 'original':
            expected = expected_originals.get(track['id'], {})
            result['original_bytes_unchanged'] = result['sha256'] == expected.get('sha256')
            if not result['original_bytes_unchanged']:
                errors.append(f"Original bytes changed: {track['id']}")
            if result['bytes'] != expected.get('bytes'):
                errors.append(f'Original byte length changed: {track_id}')
            if path.name != expected.get('filename'):
                errors.append(f'Original filename changed: {track_id}')
        elif track.get('kind') == 'ai':
            genre = normalized_genre(track.get('genre'))
            if 'afro-love' in genre or 'afro love' in genre or 'afrolove' in genre:
                errors.append(f'Additional Afro-love genre is excluded by the request: {track_id}')
            result['vocalsVerified'] = track.get('vocalsVerified') is True
            result['vocalVerificationBasis'] = 'Manifest assertion; independently review the audio QA evidence.'
            if not result['vocalsVerified']:
                message = f'Vocal QA is not recorded as passed: {track_id}'
                (errors if args.expect_final else warnings).append(message)
        if ffprobe_available:
            try:
                duration = probe_duration(path)
                result['durationSeconds'] = duration
                manifest_duration = track.get('durationSeconds')
                if not numeric(manifest_duration) or abs(duration - manifest_duration) > 0.05:
                    errors.append(f'Manifest duration does not match decoded audio: {track_id}')
                if track.get('kind') == 'original':
                    expected = expected_originals.get(track['id'], {})
                    if abs(duration - expected.get('durationSeconds', duration)) > 0.05:
                        errors.append(f"Original duration changed: {track['id']}")
                elif track.get('kind') == 'ai':
                    short_afro = normalized_genre(track.get('genre')) in SHORT_AFRO_GENRES
                    minimum, maximum = (55, 65) if short_afro else (90, 110)
                    result['requiredDurationSeconds'] = {'minimum': minimum, 'maximum': maximum}
                    result['durationInRequestedRange'] = minimum - 0.05 <= duration <= maximum + 0.05
                    if not result['durationInRequestedRange']:
                        errors.append(f'AI duration outside {minimum}–{maximum}s: {track_id} ({duration:.3f}s)')
            except (subprocess.CalledProcessError, KeyError, ValueError) as exc:
                errors.append(f"Audio could not be decoded: {track['id']} ({exc})")
        checked.append(result)
    report = {'status': 'failed' if errors else 'complete',
              'verificationScope': 'final_19_track_release' if args.expect_final else 'current_manifest',
              'manifestRecords': len(tracks), 'enabledRecordingsChecked': len(checked),
              'originalRecordings': len(original_tracks), 'aiRecordings': len(ai_tracks),
              'ffprobeAvailable': ffprobe_available,
              'vocalInspectionPerformedByVerifier': False,
              'tracks': checked, 'warnings': warnings, 'errors': errors}
    if args.report:
        args.report.write_text(json.dumps(report, indent=2) + '\n')
    print(json.dumps(report, indent=2))
    return 1 if errors else 0


if __name__ == '__main__':
    sys.exit(main())
