// keyboard.js

let keys = {
    w: false,
    a: false,
    s: false,
    d: false
};

function listenForKeys()
{
    window.addEventListener('keydown', function(e)
    {
        let key = e.key.toLowerCase();
        if (keys[key] !== undefined)
        {
            keys[key] = true;
        }
    });

    window.addEventListener('keyup', function(e)
    {
        let key = e.key.toLowerCase();
        if (keys[key] !== undefined)
        {
            keys[key] = false;
        }
    });
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting