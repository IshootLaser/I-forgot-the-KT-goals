/**
 * Kill Team OOP Tracking Engine
 */
if (typeof require !== "undefined") {
  module.exports = {
    BaseTracker: require("./BaseTracker"),
    ResourceTracker: require("./ResourceTracker"),
    FrequencyTracker: require("./FrequencyTracker"),
    PloyTracker: require("./PloyTracker"),
    OperativeTracker: require("./OperativeTracker"),
    TeamTracker: require("./TeamTracker"),
    MatchTracker: require("./MatchTracker")
  };
}
