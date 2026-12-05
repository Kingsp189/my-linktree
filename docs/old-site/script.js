// Homework 3: write your JavaScript here. The checklist is at the top of index.html.
// Remember: find, listen, change.
const themeButton = document.getElementById("theme-toggle");
themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark")
});