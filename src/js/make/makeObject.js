// makeObject.js

function makeObject(whichData)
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

    let mass = 1000;
    if (whichData.mass !== undefined)
    {
        mass = whichData.mass;
    }

    let footHeight = 0;
    if (whichData.footHeight !== undefined)
    {
        footHeight = whichData.footHeight;
    }

    let footOffset = 0;
    if (whichData.footOffset !== undefined)
    {
        footOffset = whichData.footOffset;
    }

    let padX = 0;
    if (whichData.padX !== undefined)
    {
        padX = whichData.padX;
    }

    let zIndex = 2;
    if (whichData.zIndex !== undefined)
    {
        zIndex = whichData.zIndex;
    }

    let objEl = ce('div');
    objEl.id = whichData.id;
    objEl.classList.add('solid');
    objEl.style.userSelect = 'none';
    objEl.style.position = 'absolute';
    objEl.style.left = x + 'px';
    objEl.style.top = y + 'px';
    objEl.style.width = whichData.width + 'px';
    objEl.style.height = whichData.height + 'px';
    objEl.style.zIndex = zIndex;
    objEl.title = whichData.name;

    if (whichData.texture)
    {
        objEl.style.backgroundImage = "url('" + whichData.texture + "')";
        objEl.style.backgroundSize = whichData.backgroundSize || 'contain';
        objEl.style.backgroundRepeat = 'no-repeat';
        objEl.style.backgroundPosition = 'center bottom';
    }
    else
    {
        objEl.style.backgroundColor = whichData.color || 'rgb(120, 80, 40)';
        objEl.style.border = '2px solid rgb(255, 255, 255)';
    }

    ge('gameBoard').append(objEl);

    let objEntity = {
        id: whichData.id,
        name: whichData.name,
        x: x,
        y: y,
        width: whichData.width,
        height: whichData.height,
        mass: mass,
        footHeight: footHeight,
        footOffset: footOffset,
        padX: padX,
        bumpedBy: '',
        bumpedTime: 0,
        lastZIndex: -1,
        el: objEl
    };

    worldById[objEntity.id] = objEntity;
    solids.push(objEntity);

    makeElementDraggable(objEntity);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting