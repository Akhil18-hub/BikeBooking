
document.addEventListener('DOMContentLoaded', function () {
    const sortButton = document.querySelector('.sort-btn');
    sortButton.addEventListener('click', () => {
        alert("Sort functionality is currently not implemented!");
    });
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            alert("Filter functionality is currently not implemented!");
        });
    });
});
