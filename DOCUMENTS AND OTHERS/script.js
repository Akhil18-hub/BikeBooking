function showCategory(category) {
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    document.querySelector(`[onclick="showCategory('${category}')"]`).classList.add('active');
    const sections = document.querySelectorAll('.comparison-cards');
    sections.forEach(section => section.style.display = 'none');
    document.getElementById(category).style.display = 'flex';
}
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("bikes").style.display = 'flex';
});
