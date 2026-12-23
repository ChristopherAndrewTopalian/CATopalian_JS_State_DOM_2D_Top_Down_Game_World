// cameraFollow.js

function cameraFollow(whichId)
{
    let target = worldById[whichId];

    if (!target)
    {
        return;
    }

    let centerX = target.x + (target.width / 2);
    let centerY = target.y + (target.height / 2);

    let scrollX = centerX - (window.innerWidth / 2);
    let scrollY = centerY - (window.innerHeight / 2);

    window.scrollTo(scrollX, scrollY);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting