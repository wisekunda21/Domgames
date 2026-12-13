/* Pointer Events, keyboard and mouse work without pointer-lock or a framework. */
export class Input {
  constructor(canvas, onAction) {
    this.keys = {};
    this.actions = onAction;
    this.touch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    this.stick = { x: 0, z: 0 };
    this.look = { x: 0, y: 0 };
    this.aim = false;
    this.fire = false;
    this.sprint = false;
    this.gas = false;
    this.brake = false;
    this.cameraPointer = null;
    this.enabled = true;
    document.body.classList.toggle("touch", this.touch);
    window.addEventListener("keydown", (e) => {
      if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (!this.enabled && e.code !== "Escape" && !/^Digit[1-4]$/.test(e.code))
        return;
      this.keys[e.code] = true;
      if (
        [
          "Space",
          "ArrowUp",
          "ArrowDown",
          "ArrowLeft",
          "ArrowRight",
          "Tab",
        ].indexOf(e.code) >= 0
      )
        e.preventDefault();
      if (e.repeat) return;
      const map = {
        KeyE: "interact",
        KeyF: "vehicle",
        Space: "jump",
        KeyR: "reload",
        KeyQ: "weapons",
        Tab: "weapons",
        KeyB: "punch",
        KeyK: "kick",
        KeyM: "map",
        KeyJ: "missions",
        Escape: "pause",
        KeyH: "horn",
        KeyC: "camera",
        Digit1: "fists",
        Digit2: "pistol",
        Digit3: "shotgun",
        Digit4: "rifle",
      };
      if (map[e.code]) onAction(map[e.code]);
    });
    window.addEventListener("keyup", (e) => {
      delete this.keys[e.code];
    });
    window.addEventListener("blur", () => this.reset());
    canvas.addEventListener("contextmenu", (e) => e.preventDefault());
    canvas.addEventListener("pointerdown", (e) => {
      if (!this.enabled) return;
      if (e.pointerType === "touch") {
        this.cameraPointer = { id: e.pointerId, x: e.clientX, y: e.clientY };
        canvas.setPointerCapture(e.pointerId);
      } else {
        if (e.button === 0) {
          this.fire = true;
          onAction("fire");
        }
        if (e.button === 2) this.aim = true;
        this.cameraPointer = { id: e.pointerId, x: e.clientX, y: e.clientY };
      }
    });
    canvas.addEventListener("pointermove", (e) => {
      if (this.cameraPointer && this.cameraPointer.id === e.pointerId) {
        this.look.x += (e.clientX - this.cameraPointer.x) * 0.006;
        this.look.y += (e.clientY - this.cameraPointer.y) * 0.003;
        this.cameraPointer.x = e.clientX;
        this.cameraPointer.y = e.clientY;
      }
    });
    window.addEventListener("pointerup", (e) => {
      if (e.button === 0) this.fire = false;
      if (e.button === 2) this.aim = false;
      if (this.cameraPointer && this.cameraPointer.id === e.pointerId)
        this.cameraPointer = null;
    });
    const pad = document.getElementById("stick"),
      thumb = document.getElementById("thumb");
    let stickPointer = null;
    const updateStick = (e) => {
      const b = pad.getBoundingClientRect(),
        r = b.width * 0.42,
        dx = (e.clientX - b.left - b.width / 2) / r,
        dz = (e.clientY - b.top - b.height / 2) / r,
        length = Math.max(1, Math.hypot(dx, dz));
      this.stick.x = dx / length;
      this.stick.z = dz / length;
      thumb.style.transform =
        "translate(" + this.stick.x * r + "px," + this.stick.z * r + "px)";
    };
    pad.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      stickPointer = e.pointerId;
      pad.setPointerCapture(e.pointerId);
      updateStick(e);
    });
    pad.addEventListener("pointermove", (e) => {
      if (e.pointerId === stickPointer) updateStick(e);
    });
    const endStick = (e) => {
      if (e.pointerId === stickPointer) {
        stickPointer = null;
        this.stick.x = this.stick.z = 0;
        thumb.style.transform = "";
      }
    };
    pad.addEventListener("pointerup", endStick);
    pad.addEventListener("pointercancel", endStick);
    document.querySelectorAll("[data-act]").forEach((button) =>
      button.addEventListener("click", (e) => {
        e.preventDefault();
        onAction(button.dataset.act);
      }),
    );
    document.querySelectorAll("[data-hold]").forEach((button) => {
      const kind = button.dataset.hold;
      button.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        button.setPointerCapture(e.pointerId);
        this[kind] = true;
        button.classList.add("held");
        if (kind === "fire") onAction("fire");
      });
      const end = () => {
        this[kind] = false;
        button.classList.remove("held");
      };
      button.addEventListener("pointerup", end);
      button.addEventListener("pointercancel", end);
    });
  }
  reset() {
    this.keys = {};
    this.stick.x = this.stick.z = 0;
    this.fire = this.aim = this.sprint = this.gas = this.brake = false;
    this.cameraPointer = null;
  }
  movement() {
    return {
      x: Math.max(
        -1,
        Math.min(
          1,
          (this.keys.KeyD || this.keys.ArrowRight ? 1 : 0) -
            (this.keys.KeyA || this.keys.ArrowLeft ? 1 : 0) +
            this.stick.x,
        ),
      ),
      z: Math.max(
        -1,
        Math.min(
          1,
          (this.keys.KeyS || this.keys.ArrowDown ? 1 : 0) -
            (this.keys.KeyW || this.keys.ArrowUp ? 1 : 0) +
            this.stick.z,
        ),
      ),
    };
  }
  isSprint() {
    return this.sprint || this.keys.ShiftLeft || this.keys.ShiftRight;
  }
}
