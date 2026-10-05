/**
 * ResourceTracker: Manages bounded numeric quantities (CP, VP, Elite Points, Faith Points, Tokens).
 */
class ResourceTracker extends (typeof BaseTracker !== "undefined" ? BaseTracker : require("./BaseTracker")) {
  constructor(id, name, nameCn = "", options = {}) {
    super(id, name, nameCn);
    this.min = options.min !== undefined ? options.min : 0;
    this.max = options.max !== undefined ? options.max : 20;
    this.step = options.step || 1;
    this.defaultVal = options.defaultVal !== undefined ? options.defaultVal : 0;
    this.current = this.defaultVal;
    this.description = options.description || "";
    this.descriptionCn = options.descriptionCn || "";
  }

  set(val) {
    const clamped = Math.max(this.min, Math.min(this.max, Number(val) || 0));
    if (this.current !== clamped) {
      const prev = this.current;
      this.current = clamped;
      this.emit("change", { current: this.current, previous: prev, delta: this.current - prev });
    }
    return this.current;
  }

  modify(delta) {
    return this.set(this.current + delta);
  }

  change(delta) {
    return this.modify(delta);
  }

  spend(amount = 1) {
    if (this.current < amount) {
      return false;
    }
    this.modify(-amount);
    this.emit("spend", { amount, current: this.current });
    return true;
  }

  gain(amount = 1) {
    this.modify(amount);
    this.emit("gain", { amount, current: this.current });
    return this.current;
  }

  reset() {
    return this.set(this.defaultVal);
  }

  toJSON() {
    return {
      ...super.toJSON(),
      current: this.current,
      min: this.min,
      max: this.max,
      defaultVal: this.defaultVal
    };
  }

  fromJSON(data) {
    super.fromJSON(data);
    if (data.min !== undefined) this.min = data.min;
    if (data.max !== undefined) this.max = data.max;
    if (data.defaultVal !== undefined) this.defaultVal = data.defaultVal;
    if (data.current !== undefined) this.set(data.current);
    return this;
  }
}

if (typeof window !== "undefined") {
  window.ResourceTracker = ResourceTracker;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = ResourceTracker;
}
