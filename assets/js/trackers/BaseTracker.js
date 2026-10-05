/**
 * BaseTracker: Event-driven base class for all Kill Team tracking objects.
 */
class BaseTracker {
  constructor(id, name, nameCn = "") {
    this.id = id;
    this.name = name;
    this.nameCn = nameCn || name;
    this._listeners = new Map();
  }

  on(event, callback) {
    if (!this._listeners.has(event)) {
      this._listeners.set(event, new Set());
    }
    this._listeners.get(event).add(callback);
    return () => this.off(event, callback);
  }

  off(event, callback) {
    if (this._listeners.has(event)) {
      this._listeners.get(event).delete(callback);
    }
  }

  emit(event, data) {
    if (this._listeners.has(event)) {
      for (const cb of this._listeners.get(event)) {
        try {
          cb(data, this);
        } catch (err) {
          console.error(`[Tracker Error] Listener failed for ${event}:`, err);
        }
      }
    }
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      nameCn: this.nameCn
    };
  }

  fromJSON(data) {
    if (data.name) this.name = data.name;
    if (data.nameCn) this.nameCn = data.nameCn;
    return this;
  }
}

if (typeof window !== "undefined") {
  window.BaseTracker = BaseTracker;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = BaseTracker;
}
