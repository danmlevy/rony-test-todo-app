const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const clearCompletedBtn = document.getElementById("clear-completed");

const STORAGE_KEY = "todo-items";
let items = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function render() {
  list.innerHTML = "";

  for (const item of items) {
    const li = document.createElement("li");
    li.className = `todo-item ${item.done ? "completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = item.done;
    checkbox.addEventListener("change", () => {
      item.done = checkbox.checked;
      saveItems();
      render();
    });

    const label = document.createElement("label");
    label.textContent = item.text;

    const del = document.createElement("button");
    del.className = "delete-btn";
    del.type = "button";
    del.textContent = "Delete";
    del.addEventListener("click", () => {
      items = items.filter((x) => x.id !== item.id);
      saveItems();
      render();
    });

    li.append(checkbox, label, del);
    list.append(li);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) {
    return;
  }

  items.push({
    id: crypto.randomUUID(),
    text,
    done: false,
  });

  input.value = "";
  saveItems();
  render();
});

clearCompletedBtn.addEventListener("click", () => {
  items = items.filter((item) => !item.done);
  saveItems();
  render();
});

render();
