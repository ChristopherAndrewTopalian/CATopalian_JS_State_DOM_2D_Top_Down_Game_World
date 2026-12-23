// makePlayer.js

function makePlayer(whichData)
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

    let speed = 4;
    if (whichData.speed !== undefined)
    {
        speed = whichData.speed;
    }

    let mass = 1;
    if (whichData.mass !== undefined)
    {
        mass = whichData.mass;
    }

    let footHeight = 16;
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

    let zIndex = 4;
    if (whichData.zIndex !== undefined)
    {
        zIndex = whichData.zIndex;
    }

    let defaultFacing = whichData.defaultFacing || 'right';

    // outer container (display mirror for position, dragging, and thought bubble)
    let playerEl = ce('div');
    playerEl.id = whichData.id;
    playerEl.classList.add('solid');
    playerEl.style.userSelect = 'none';
    playerEl.style.position = 'absolute';
    playerEl.style.left = x + 'px';
    playerEl.style.top = y + 'px';
    playerEl.style.width = whichData.width + 'px';
    playerEl.style.height = whichData.height + 'px';
    playerEl.style.zIndex = zIndex;
    playerEl.title = whichData.name;

    // sub sprite (flips left/right without mirroring the thought text)
    let spriteEl = ce('div');
    spriteEl.id = whichData.id + '_sprite';
    spriteEl.style.width = '100%';
    spriteEl.style.height = '100%';
    spriteEl.style.backgroundImage = "url('" + whichData.texture + "')";
    spriteEl.style.backgroundSize = 'contain';
    spriteEl.style.backgroundRepeat = 'no-repeat';
    spriteEl.style.backgroundPosition = 'center bottom';
    spriteEl.style.pointerEvents = 'none';
    spriteEl.style.margin = '0px';
    spriteEl.style.padding = '0px';
    playerEl.append(spriteEl);

    // sub thought bubble (floats directly over their head)
    let bubbleEl = ce('div');
    bubbleEl.id = whichData.id + '_thought';
    bubbleEl.style.position = 'absolute';
    bubbleEl.style.bottom = '100%';
    bubbleEl.style.left = '50%';
    bubbleEl.style.transform = 'translateX(-50%)';
    bubbleEl.style.marginBottom = '8px';
    bubbleEl.style.padding = '6px 12px';
    bubbleEl.style.backgroundColor = 'rgba(30, 30, 30, 0.8)';
    bubbleEl.style.color = 'rgb(255, 255, 255)';
    bubbleEl.style.border = '2px solid rgb(255, 255, 255)';
    bubbleEl.style.borderRadius = '12px';
    bubbleEl.style.fontFamily = 'Arial, sans-serif';
    bubbleEl.style.fontSize = '16px';
    bubbleEl.style.fontWeight = 'bold';
    bubbleEl.style.whiteSpace = 'nowrap';
    bubbleEl.style.pointerEvents = 'none';
    bubbleEl.style.display = 'none';
    playerEl.append(bubbleEl);

    ge('gameBoard').append(playerEl);

    let playerEntity = {
        id: whichData.id,
        name: whichData.name,
        x: x,
        y: y,
        width: whichData.width,
        height: whichData.height,
        speed: speed,
        mass: mass,
        footHeight: footHeight,
        footOffset: footOffset,
        padX: padX,
        defaultFacing: defaultFacing,
        onSurface: 'grass',
        bumpedBy: '',
        bumpedTime: 0,
        bumpedInto: '',
        bumpedIntoTime: 0,
        lookingAt: 'nobody',
        thought: '',
        lastZIndex: -1,
        lastFacingScale: 1,
        el: playerEl,
        spriteEl: spriteEl,
        bubbleEl: bubbleEl
    };

    worldById[playerEntity.id] = playerEntity;
    solids.push(playerEntity);
    players.push(playerEntity);

    makeElementDraggable(playerEntity);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting