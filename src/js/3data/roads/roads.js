// roads.js

let roadTop = {
    name: 'North Road',
    id: 'road_top',
    x: 100,
    y: 380,
    width: 1750,
    height: 120,
    zIndex: 1,
    surfaceType: 'road',
    speedMultiplier: 1.5,
    color: 'rgb(85, 85, 90)',
    texture: 'src/media/textures/roads/road_003.jpg'
};

let roadRight = {
    name: 'East Road',
    id: 'road_right',
    x: 1730,
    y: 380,
    width: 120,
    height: 1750,
    zIndex: 1,
    surfaceType: 'road',
    speedMultiplier: 1.5,
    color: 'rgb(85, 85, 90)',
    texture: 'src/media/textures/roads/road_002.jpg'
};

let roadBottom = {
    name: 'South Road',
    id: 'road_bottom',
    x: 100,
    y: 2010,
    width: 1750,
    height: 120,
    zIndex: 1,
    surfaceType: 'road',
    speedMultiplier: 1.5,
    color: 'rgb(85, 85, 90)',
    texture: 'src/media/textures/roads/road_003.jpg'
};

let roadLeft = {
    name: 'West Road',
    id: 'road_left',
    x: 100,
    y: 380,
    width: 120,
    height: 1750,
    zIndex: 1,
    surfaceType: 'road',
    speedMultiplier: 1.5,
    color: 'rgb(85, 85, 90)',
    texture: 'src/media/textures/roads/road_002.jpg'
};

// terrain patches inside the village square
let sandPatch = {
    name: 'Sand Pit',
    id: 'sand_001',
    x: 400,
    y: 650,
    width: 300,
    height: 220,
    zIndex: 2,
    surfaceType: 'sand',
    speedMultiplier: 0.5,
    color: 'rgb(194, 178, 128)',
    texture: 'src/media/textures/sand/sand_001.jpg'
};

let snowPatch = {
    name: 'Snow Drift',
    id: 'snow_001',
    x: 800,
    y: 650,
    width: 300,
    height: 220,
    zIndex: 2,
    surfaceType: 'snow',
    speedMultiplier: 0.75,
    color: 'rgb(225, 238, 248)',
    texture: 'src/media/textures/snow/snow_001.jpg'
};

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting