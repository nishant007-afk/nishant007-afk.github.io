// Apex Drift — tracks and driving tuning live here (see ../../AGENTS.md: Data-Driven Design).
// Loaded before the game script; the game reads window.APEX_CONFIG only.
window.APEX_CONFIG = {
  tuning: {
    laps: 3,
    accel: 460,
    boostAccel: 640,
    reverseAccel: 280,
    offTrackAccelFactor: 0.62,
    steer: 2.95,
    driftSteer: 3.8,
    grip: 7.8,
    offTrackGrip: 4.5,
    driftGrip: 2.2,
    drag: 1.15,
    offTrackDrag: 3.2,
    boostDuration: 0.65,
    kmhFactor: 0.42
  },
  tracks: [
    {
      name: 'Sunstone Oval',
      width: 112,
      gold: 38.0,
      boosts: [2, 10],
      pts: [
        [240, 175], [560, 130], [880, 175], [970, 350],
        [880, 525], [640, 565], [540, 470], [420, 565],
        [220, 525], [145, 350]
      ]
    },
    {
      name: 'Coastal Hairpins',
      width: 102,
      gold: 48.0,
      boosts: [0, 7],
      pts: [
        [180, 160], [520, 130], [920, 155], [960, 285],
        [720, 330], [940, 445], [880, 580], [520, 560],
        [430, 390], [230, 545], [135, 390]
      ]
    },
    {
      name: 'Switchback Ridge',
      width: 96,
      gold: 52.0,
      boosts: [4, 11],
      pts: [
        [190, 165], [470, 135], [610, 270], [830, 145],
        [980, 230], [930, 420], [740, 385], [710, 560],
        [470, 575], [375, 420], [185, 540], [135, 340]
      ]
    }
  ]
};
