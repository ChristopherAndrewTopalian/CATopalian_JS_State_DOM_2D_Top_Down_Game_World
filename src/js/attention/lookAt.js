// lookAt.js

function lookAt(observerId, targetId)
{
    let observer = worldById[observerId];
    let target = worldById[targetId];

    if (!observer || !observer.spriteEl || !target)
    {
        return;
    }

    observer.lookingAt = targetId;

    let targetIsLeft = target.x < observer.x;
    let nextScale = 1;

    if (targetIsLeft)
    {
        nextScale = (observer.defaultFacing === 'right') ? -1 : 1;
    }
    else
    {
        nextScale = (observer.defaultFacing === 'right') ? 1 : -1;
    }

    if (observer.lastFacingScale !== nextScale)
    {
        observer.lastFacingScale = nextScale;
        observer.spriteEl.style.transform = 'scaleX(' + nextScale + ')';
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting