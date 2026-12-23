// joanMind.js

function joanMind()
{
    let self = worldById['joan'];

    if (!self)
    {
        return;
    }

    let timeSinceBump = Date.now() - self.bumpedIntoTime;

    if (timeSinceBump < 1500 && self.bumpedInto)
    {
        let bumpedThing = worldById[self.bumpedInto];

        if (bumpedThing && bumpedThing.mass >= 1000)
        {
            think('joan', 'Whoa, that will not budge!');
        }
        else
        {
            think('joan', 'Oops, excuse me!');
        }
        return;
    }

    let distToTeri = getDistance('joan', 'teri');

    if (distToTeri < 160)
    {
        think('joan', 'Hanging out with Teri.');
    }
    else if (distToTeri < 350)
    {
        think('joan', 'Teri is nearby.');
    }
    else
    {
        if (self.onSurface === 'road')
        {
            think('joan', 'Nice fast road!');
        }
        else if (self.onSurface === 'sand')
        {
            think('joan', 'Walking in sand is tough...');
        }
        else if (self.onSurface === 'snow')
        {
            think('joan', 'Brr, snowy here!');
        }
        else
        {
            think('joan', 'Exploring the world...');
        }
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting