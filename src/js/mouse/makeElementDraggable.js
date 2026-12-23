// makeElementDraggable.js

function createMouseDownHandler(entity, state)
{
    return function(e)
    {
        if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT')
        {
            return;
        }

        e.preventDefault();

        state.startX = e.clientX;
        state.startY = e.clientY;

        function mouseMoveHandler(e)
        {
            if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT')
            {
                return;
            }

            e.preventDefault();

            let deltaX = state.startX - e.clientX;
            let deltaY = state.startY - e.clientY;

            state.startX = e.clientX;
            state.startY = e.clientY;

            entity.x = entity.x - deltaX;
            entity.y = entity.y - deltaY;

            keepInWorld(entity);

            entity.el.style.left = entity.x + 'px';
            entity.el.style.top = entity.y + 'px';
        }

        function mouseUpHandler()
        {
            document.removeEventListener('mousemove', mouseMoveHandler);
            document.removeEventListener('mouseup', mouseUpHandler);
        }

        document.addEventListener('mousemove', mouseMoveHandler);
        document.addEventListener('mouseup', mouseUpHandler);
    };
}

function makeElementDraggable(entity)
{
    let state = { startX: 0, startY: 0 };

    entity.el.addEventListener('mousedown', createMouseDownHandler(entity, state));
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting