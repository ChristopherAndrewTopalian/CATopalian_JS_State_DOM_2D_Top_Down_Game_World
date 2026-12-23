// getDistance.js

function getDistance(idA, idB)
{
    let a = worldById[idA];
    let b = worldById[idB];

    if (!a || !b)
    {
        return Infinity;
    }

    let ax = a.x + (a.width / 2);
    let ay = a.y + (a.height / 2);

    let bx = b.x + (b.width / 2);
    let by = b.y + (b.height / 2);

    return Math.hypot(bx - ax, by - ay);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting