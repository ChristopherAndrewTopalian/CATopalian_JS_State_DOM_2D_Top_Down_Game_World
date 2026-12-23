// moveAxis.js

function moveAxis(player, stepX, stepY)
{
    let oldX = player.x;
    let oldY = player.y;

    player.x = oldX + stepX;
    player.y = oldY + stepY;

    let hit = getHitSolid(player);

    // Clear path - keep the new JS coordinates
    if (!hit)
    {
        return;
    }

    // Record the physical bump directly on both JS objects
    let now = Date.now();
    hit.bumpedBy = player.id;
    hit.bumpedTime = now;
    player.bumpedInto = hit.id;
    player.bumpedIntoTime = now;

    // Undo player step before calculating push
    player.x = oldX;
    player.y = oldY;

    let totalMass = player.mass + hit.mass;
    if (totalMass <= 0)
    {
        return;
    }

    let ratio = player.mass / totalMass;
    let pushX = stepX * ratio;
    let pushY = stepY * ratio;

    // Too heavy to budge
    if (Math.abs(pushX) < 0.1 && Math.abs(pushY) < 0.1)
    {
        return;
    }

    // Try nudging the target
    let hitOldX = hit.x;
    let hitOldY = hit.y;

    hit.x = hitOldX + pushX;
    hit.y = hitOldY + pushY;

    keepInWorld(hit);

    // If the target bumped into another solid, put it back
    if (getHitSolid(hit))
    {
        hit.x = hitOldX;
        hit.y = hitOldY;
        return;
    }

    // Move the player forward by the exact distance the target budged
    let movedX = hit.x - hitOldX;
    let movedY = hit.y - hitOldY;

    player.x = oldX + movedX;
    player.y = oldY + movedY;

    hit.el.style.left = hit.x + 'px';
    hit.el.style.top = hit.y + 'px';
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting