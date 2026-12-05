cat << 'EOF' > todo.js
const ftList = document.getElementById("ft_list");
const newBtn = document.getElementById("newBtn");

function saveTodos() {
    const items = [];
    const divs = ftList.querySelectorAll("div");
    divs.forEach(div => items.push(div.textContent));
    const jsonStr = encodeURIComponent(JSON.stringify(items));
    document.cookie = `todo_list=${jsonStr}; path=/; max-age=31536000`;
}

function loadTodos() {
    const cookies = document.cookie.split("; ");
    const todoCookie = cookies.find(row => row.startsWith("todo_list="));
    if (todoCookie) {
        try {
            const jsonStr = decodeURIComponent(todoCookie.split("=")[1]);
            const items = JSON.parse(jsonStr);
            for (let i = items.length - 1; i >= 0; i--) {
                addTodoElement(items[i], false);
            }
        } catch (e) {
            console.error("Failed to parse cookie:", e);
        }
    }
}

function addTodoElement(text, shouldSave = true) {
    const div = document.createElement("div");
    div.textContent = text;

    div.addEventListener("click", function () {
        if (confirm("Do you want to remove this to-do item?")) {
            div.remove();
            saveTodos();
        }
    });

    ftList.prepend(div);
    if (shouldSave) {
        saveTodos();
    }
}

newBtn.addEventListener("click", function () {
    const task = prompt("Enter a new TO DO:");
    if (task !== null && task.trim() !== "") {
        addTodoElement(task.trim(), true);
    }
});

window.addEventListener("DOMContentLoaded", loadTodos);
EOF
