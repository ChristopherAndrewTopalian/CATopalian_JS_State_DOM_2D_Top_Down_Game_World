// makeGameBoard.js

function makeGameBoard()
{
    let gameBoard = ce('div');
    gameBoard.id = 'gameBoard';
    gameBoard.style.position = 'absolute';
    gameBoard.style.top = '0px';
    gameBoard.style.left = '0px';
    gameBoard.style.width = worldWidth + 'px';
    gameBoard.style.height = worldHeight + 'px';
    gameBoard.style.transformOrigin = '0px 0px';
    gameBoard.style.willChange = 'transform';
    gameBoard.style.zIndex = 5;

    gameBoard.style.backgroundImage = "url('src/media/textures/ground/grass.webp')";
    gameBoard.style.backgroundRepeat = 'repeat';
    gameBoard.style.backgroundSize = '64px 64px';
    ba(gameBoard);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting