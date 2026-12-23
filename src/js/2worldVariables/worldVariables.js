// worldVariables.js

let worldWidth = 7000;
let worldHeight = 7000;

let activePlayer = 'joan';

// Live JS world state (source of truth; DOM only mirrors these values)
let worldById = {};
let solids = [];
let surfaces = [];
let players = [];

// Single-loop timing trackers
let lastFrameTime = 0;
let lastTeriMindTime = 0;
let lastJoanMindTime = 0;

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting

