
document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const toggleButton = document.getElementById("themeToggle");

    function updateToggleButton() {
        if (!toggleButton) return;
        if (body.classList.contains("dark")) {
            toggleButton.textContent = "Cambiar a modo claro";
            toggleButton.setAttribute("aria-pressed", "true");
        } else {
            toggleButton.textContent = "Cambiar a modo oscuro";
            toggleButton.setAttribute("aria-pressed", "false");
        }
    }

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        body.classList.add("dark");
    } else if (savedTheme === "light") {
        body.classList.remove("dark");
    }

    updateToggleButton();

    if (toggleButton) {
        toggleButton.addEventListener("click", () => {
            body.classList.toggle("dark");
            if (body.classList.contains("dark")) {
                localStorage.setItem("theme", "dark");
            } else {
                localStorage.setItem("theme", "light");
            }
            updateToggleButton();
        });
    }

    // Task list helpers: only wire if elements exist
    const addButton = document.getElementById("b");
    const inputField = document.getElementById("t");
    const taskList = document.getElementById("l");

    if (addButton && inputField && taskList) {
        addButton.addEventListener("click", () => {
            const taskText = inputField.value.trim();
            if (taskText) {
                const listItem = document.createElement("li");
                listItem.textContent = taskText;
                taskList.appendChild(listItem);
                inputField.value = "";
                listItem.addEventListener("click", () => {
                    listItem.style.textDecoration = "line-through";
                });
            }
        });
    }

    if (taskList) {
        taskList.addEventListener("click", (event) => {
            if (
                event.target.tagName === "LI" &&
                event.target.style.textDecoration === "line-through"
            ) {
                event.target.remove();
            }
        });
    }
});
