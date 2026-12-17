// Everything an episode script may want besides the stage itself: the drawing kit and constants.
const core = require('./core'), K = require('./kit');
module.exports = { ...core, K, ...require('./props'), ...require('./places'), ...require('./rigs'), CH: require('./stage').CH, ARMS: require('./stage').ARMS, WHO: require('./sound').WHO, FX: require('./fx').FX };
