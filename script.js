document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('toggleBtn');
    const journeyBoard = document.getElementById('journeyBoard');
    const arrowIcon = toggleBtn.querySelector('i');

    toggleBtn.addEventListener('click', () => {
        // Toggle Sidebar state
        journeyBoard.classList.toggle('collapsed');

        // Toggle Arrow Direction
        if (journeyBoard.classList.contains('collapsed')) {
            arrowIcon.classList.remove('fa-arrow-left');
            arrowIcon.classList.add('fa-arrow-right');
        } else {
            arrowIcon.classList.remove('fa-arrow-right');
            arrowIcon.classList.add('fa-arrow-left');
        }
    });
});