// think.js

function think(whichId, whichMessage)
{
    let person = worldById[whichId];

    if (!person || !person.bubbleEl)
    {
        return;
    }

    if (person.thought === whichMessage)
    {
        return;
    }

    person.thought = whichMessage;

    if (whichMessage === '')
    {
        person.bubbleEl.style.display = 'none';
    }
    else
    {
        person.bubbleEl.textContent = whichMessage;
        person.bubbleEl.style.display = 'block';
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting