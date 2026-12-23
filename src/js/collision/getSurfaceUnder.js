// getSurfaceUnder.js

function getSurfaceUnder(whichEntity)
{
    let footX = whichEntity.x + (whichEntity.width / 2);
    let footY = whichEntity.y + whichEntity.height - whichEntity.footOffset;

    // Loop backwards so higher/newer patches layered on top of a road win
    for (let i = surfaces.length - 1; i >= 0; i--)
    {
        let s = surfaces[i];

        let left = s.x;
        let right = s.x + s.width;
        let top = s.y;
        let bottom = s.y + s.height;

        if (footX >= left && footX <= right && footY >= top && footY <= bottom)
        {
            return s;
        }
    }

    return null;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting