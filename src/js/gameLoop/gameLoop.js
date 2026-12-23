// gameLoop.js

function gameLoop(timestamp)
{
    if (lastFrameTime === 0)
    {
        lastFrameTime = timestamp;
        lastTeriMindTime = timestamp;
        lastJoanMindTime = timestamp;
    }

    let dtMs = timestamp - lastFrameTime;
    lastFrameTime = timestamp;

    // Normalize movement to 60 FPS (16.6667 ms per frame) and cap tab-switch spikes
    let dtScale = dtMs / 16.6667;
    if (dtScale > 3)
    {
        dtScale = 3;
    }

    moveActivePlayer(dtScale);

    // Run character minds inside the single loop instead of separate setIntervals
    if (timestamp - lastTeriMindTime >= 250)
    {
        lastTeriMindTime = timestamp;
        teriMind();
    }

    if (timestamp - lastJoanMindTime >= 300)
    {
        lastJoanMindTime = timestamp;
        joanMind();
    }

    depthSort();

    requestAnimationFrame(gameLoop);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting