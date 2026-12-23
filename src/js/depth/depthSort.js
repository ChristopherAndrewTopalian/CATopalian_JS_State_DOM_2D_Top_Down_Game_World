// depthSort.js

function depthSort()
{
    for (let i = 0; i < solids.length; i++)
    {
        let entity = solids[i];
        let nextZ = Math.round(entity.y + entity.height - entity.footOffset);

        if (nextZ !== entity.lastZIndex)
        {
            entity.lastZIndex = nextZ;
            entity.el.style.zIndex = nextZ;
        }
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting