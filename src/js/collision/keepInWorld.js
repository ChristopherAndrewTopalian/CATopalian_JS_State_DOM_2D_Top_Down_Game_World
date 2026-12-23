// keepInWorld.js

// Purely clamps JS coordinates; callers sync el.style once all checks finish
function keepInWorld(whichEntity)
{
    let maxX = worldWidth - whichEntity.width;
    let maxY = worldHeight - whichEntity.height;

    if (whichEntity.x < 0)
    {
        whichEntity.x = 0;
    }
    if (whichEntity.x > maxX)
    {
        whichEntity.x = maxX;
    }

    if (whichEntity.y < 0)
    {
        whichEntity.y = 0;
    }
    if (whichEntity.y > maxY)
    {
        whichEntity.y = maxY;
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting