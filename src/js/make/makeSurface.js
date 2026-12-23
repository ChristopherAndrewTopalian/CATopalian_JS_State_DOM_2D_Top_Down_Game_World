// makeSurface.js

function makeSurface(whichData)
{
    let x = 0;
    if (whichData.x !== undefined)
    {
        x = whichData.x;
    }

    let y = 0;
    if (whichData.y !== undefined)
    {
        y = whichData.y;
    }

    let zIndex = 1;
    if (whichData.zIndex !== undefined)
    {
        zIndex = whichData.zIndex;
    }

    let speedMultiplier = 1;
    if (whichData.speedMultiplier !== undefined)
    {
        speedMultiplier = whichData.speedMultiplier;
    }

    let surfaceEl = ce('div');
    surfaceEl.id = whichData.id;
    surfaceEl.classList.add('surface');
    surfaceEl.style.userSelect = 'none';
    surfaceEl.style.position = 'absolute';
    surfaceEl.style.left = x + 'px';
    surfaceEl.style.top = y + 'px';
    surfaceEl.style.width = whichData.width + 'px';
    surfaceEl.style.height = whichData.height + 'px';
    surfaceEl.style.zIndex = zIndex;
    surfaceEl.title = whichData.name;

    if (whichData.texture)
    {
        surfaceEl.style.backgroundImage = "url('" + whichData.texture + "')";
        surfaceEl.style.backgroundRepeat = 'repeat';
        surfaceEl.style.backgroundSize = whichData.tileSize || '64px 64px';
    }
    else
    {
        surfaceEl.style.backgroundColor = whichData.color || 'rgb(80, 80, 85)';
    }

    ge('gameBoard').append(surfaceEl);

    let surfaceEntity = {
        id: whichData.id,
        name: whichData.name,
        x: x,
        y: y,
        width: whichData.width,
        height: whichData.height,
        zIndex: zIndex,
        surfaceType: whichData.surfaceType || 'road',
        speedMultiplier: speedMultiplier,
        el: surfaceEl
    };

    worldById[surfaceEntity.id] = surfaceEntity;
    surfaces.push(surfaceEntity);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting