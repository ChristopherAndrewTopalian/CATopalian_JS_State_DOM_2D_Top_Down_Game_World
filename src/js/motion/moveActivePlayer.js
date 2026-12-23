// moveActivePlayer.js

function moveActivePlayer(dtScale)
{
    let player = worldById[activePlayer];

    if (!player || !player.spriteEl)
    {
        return;
    }

    let speed = player.speed * dtScale;

    // Check what ground the player's feet are standing on
    let surface = getSurfaceUnder(player);

    if (surface)
    {
        speed = speed * surface.speedMultiplier;
        player.onSurface = surface.surfaceType;
    }
    else
    {
        player.onSurface = 'grass';
    }

    let moveX = 0;
    let moveY = 0;

    if (keys.w)
    {
        moveY -= 1;
    }
    if (keys.s)
    {
        moveY += 1;
    }
    if (keys.a)
    {
        moveX -= 1;
    }
    if (keys.d)
    {
        moveX += 1;
    }

    // Flip sprite respecting defaultFacing (only writes DOM when facing changes)
    if (moveX < 0)
    {
        let leftScale = (player.defaultFacing === 'right') ? -1 : 1;
        if (player.lastFacingScale !== leftScale)
        {
            player.lastFacingScale = leftScale;
            player.spriteEl.style.transform = 'scaleX(' + leftScale + ')';
        }
    }
    else if (moveX > 0)
    {
        let rightScale = (player.defaultFacing === 'right') ? 1 : -1;
    
        if (player.lastFacingScale !== rightScale)
        {
            player.lastFacingScale = rightScale;
            player.spriteEl.style.transform = 'scaleX(' + rightScale + ')';
        }
    }

    // Keep diagonal walking the exact same speed
    if (moveX !== 0 && moveY !== 0)
    {
        speed = speed * 0.7071;
    }

    if (moveX !== 0 || moveY !== 0)
    {
        let startX = player.x;
        let startY = player.y;

        if (moveX !== 0)
        {
            moveAxis(player, moveX * speed, 0);
        }

        if (moveY !== 0)
        {
            moveAxis(player, 0, moveY * speed);
        }

        keepInWorld(player);

        // Only write DOM and move camera if the player actually budged
        if (player.x !== startX || player.y !== startY)
        {
            player.el.style.left = player.x + 'px';
            player.el.style.top = player.y + 'px';
            cameraFollow(activePlayer);
        }
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting