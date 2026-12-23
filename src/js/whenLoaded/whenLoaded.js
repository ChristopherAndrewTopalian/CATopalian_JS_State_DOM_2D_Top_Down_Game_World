// whenLoaded.js

function whenLoaded()
{
    makeGameBoard();

    makeSurface(roadTop);
    makeSurface(roadRight);
    makeSurface(roadBottom);
    makeSurface(roadLeft);
    makeSurface(sandPatch);
    makeSurface(snowPatch);

    makePlayer(joan);
    makePlayer(teri);

    makeObject(crate);
    makeObject(house1);
    makeObject(house2);
    makeObject(house3);
    makeObject(house4);

    listenForKeys();

    // Wake up each character's mind immediately (loop handles repeats)
    teriMind();
    joanMind();

    cameraFollow(activePlayer);

    requestAnimationFrame(gameLoop);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting