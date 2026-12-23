// isTouching.js

function isTouching(a, b)
{
    let aFootHeight = a.footHeight;
    if (aFootHeight <= 0)
    {
        aFootHeight = Math.min(40, a.height);
    }

    let bFootHeight = b.footHeight;
    if (bFootHeight <= 0)
    {
        bFootHeight = Math.min(40, b.height);
    }

    let aLeft = a.x + a.padX;
    let aRight = a.x + a.width - a.padX;
    let aBottom = a.y + a.height - a.footOffset;
    let aTop = aBottom - aFootHeight;

    let bLeft = b.x + b.padX;
    let bRight = b.x + b.width - b.padX;
    let bBottom = b.y + b.height - b.footOffset;
    let bTop = bBottom - bFootHeight;

    if (aRight <= bLeft || aLeft >= bRight || aBottom <= bTop || aTop >= bBottom)
    {
        return false;
    }

    return true;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting