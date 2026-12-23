// getHitSolid.js

function getHitSolid(whichEntity)
{
    for (let i = 0; i < solids.length; i++)
    {
        let other = solids[i];

        if (other === whichEntity)
        {
            continue;
        }

        if (isTouching(whichEntity, other))
        {
            return other;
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