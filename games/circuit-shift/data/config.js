// Circuit Shift — all levels/tuning live here (see ../../AGENTS.md: Data-Driven Design).
// Loaded before the game script; the game reads window.CIRCUIT_CONFIG only.
// Grid cells are [type, solutionRotation, locked]; directions: 0=up 1=right 2=down 3=left.
window.CIRCUIT_CONFIG = {
  tuning: {
    twoStarSlack: 5,
    endless: { size: 6, sinks: 4, par: 24 }
  },
  ports: {
    empty: [],
    source: [0],
    sink: [0],
    line: [0, 2],
    corner: [0, 1],
    tee: [0, 1, 3],
    cross: [0, 1, 2, 3]
  },
  levels: [
    {
      name: 'Ignition', size: 4, par: 6,
      grid: [
        ['source',1,1], ['line',1,0],   ['corner',2,0], ['empty',0,1],
        ['empty',0,1],  ['empty',0,1],  ['line',0,0],   ['empty',0,1],
        ['empty',0,1],  ['corner',1,0], ['corner',3,0], ['empty',0,1],
        ['empty',0,1],  ['sink',0,0],   ['empty',0,1],  ['empty',0,1]
      ]
    },
    {
      name: 'Split Bus', size: 4, par: 9,
      grid: [
        ['empty',0,1], ['source',2,1], ['empty',0,1],  ['empty',0,1],
        ['corner',1,0],['tee',2,0],    ['line',1,0],   ['corner',2,0],
        ['line',0,0],  ['empty',0,1],  ['empty',0,1],  ['line',0,0],
        ['sink',0,0],  ['empty',0,1],  ['empty',0,1],  ['sink',0,0]
      ]
    },
    {
      name: 'Overpass', size: 4, par: 10,
      grid: [
        ['empty',0,1], ['source',2,1], ['empty',0,1],  ['empty',0,1],
        ['corner',1,0],['bridge',0,0], ['line',1,0],   ['sink',3,0],
        ['line',0,0],  ['corner',0,0], ['empty',0,1],  ['empty',0,1],
        ['sink',0,0],  ['empty',0,1],  ['empty',0,1],  ['empty',0,1]
      ]
    },
    {
      name: 'Relay Loop', size: 5, par: 14,
      grid: [
        ['source',1,1], ['line',1,0],  ['tee',2,0],    ['line',1,0],   ['corner',2,0],
        ['empty',0,1],  ['empty',0,1], ['line',0,0],   ['empty',0,1],  ['line',0,0],
        ['corner',1,0], ['line',1,0],  ['tee',0,0],    ['empty',0,1],  ['sink',0,0],
        ['line',0,0],   ['empty',0,1], ['empty',0,1],  ['empty',0,1],  ['empty',0,1],
        ['sink',0,0],   ['empty',0,1], ['empty',0,1],  ['empty',0,1],  ['empty',0,1]
      ]
    },
    {
      name: 'Dual Core', size: 5, par: 15,
      grid: [
        ['source',2,1], ['empty',0,1], ['empty',0,1], ['empty',0,1], ['source',2,1],
        ['corner',0,0], ['line',1,0],  ['tee',2,0],   ['line',1,0],  ['corner',3,0],
        ['empty',0,1],  ['empty',0,1], ['line',0,0],  ['empty',0,1], ['empty',0,1],
        ['sink',1,0],   ['line',1,0],  ['tee',0,0],   ['line',1,0],  ['sink',3,0],
        ['empty',0,1],  ['empty',0,1], ['empty',0,1], ['empty',0,1], ['empty',0,1]
      ]
    },
    {
      name: 'Crosswalk', size: 5, par: 16,
      grid: [
        ['empty',0,1],  ['source',2,1], ['empty',0,1],  ['sink',2,0],  ['empty',0,1],
        ['corner',1,0], ['tee',2,0],    ['line',1,0],   ['bridge',0,0],['corner',2,0],
        ['line',0,0],   ['empty',0,1],  ['empty',0,1],  ['line',0,0],  ['line',0,0],
        ['corner',0,0], ['line',1,0],   ['line',1,0],   ['corner',3,0],['sink',0,0],
        ['empty',0,1],  ['empty',0,1],  ['empty',0,1],  ['empty',0,1], ['empty',0,1]
      ]
    },
    {
      name: 'Gridlock', size: 5, par: 18,
      grid: [
        ['source',1,1], ['tee',2,0],   ['line',1,0],  ['corner',2,0], ['empty',0,1],
        ['empty',0,1],  ['line',0,0],  ['empty',0,1], ['tee',1,0],    ['sink',3,0],
        ['corner',1,0], ['tee',3,0],   ['empty',0,1], ['line',0,0],   ['empty',0,1],
        ['line',0,0],   ['empty',0,1], ['corner',1,0],['corner',3,0], ['empty',0,1],
        ['sink',0,0],   ['empty',0,1], ['sink',0,0],  ['empty',0,1],  ['empty',0,1]
      ]
    },
    {
      name: 'Switchboard', size: 6, par: 22,
      grid: [
        ['source',1,1], ['line',1,0],   ['tee',2,0],    ['line',1,0],   ['corner',2,0], ['empty',0,1],
        ['empty',0,1],  ['empty',0,1],  ['bridge',0,0], ['empty',0,1],  ['line',0,0],   ['empty',0,1],
        ['sink',1,0],   ['line',1,0],   ['bridge',0,0], ['line',1,0],   ['tee',1,0],    ['sink',3,0],
        ['empty',0,1],  ['empty',0,1],  ['line',0,0],   ['empty',0,1],  ['line',0,0],   ['empty',0,1],
        ['empty',0,1],  ['corner',1,0], ['corner',3,0], ['empty',0,1],  ['corner',0,0], ['corner',2,0],
        ['empty',0,1],  ['sink',0,0],   ['empty',0,1],  ['empty',0,1],  ['empty',0,1],  ['sink',0,0]
      ]
    }
  ]
};
