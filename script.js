const input = document.getElementById("taskInput");
const addButton = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const clearButton = document.getElementById("clearBtn");

addButton.addEventListener("click", function() {
  const taskText = input.value;

  if (taskText === "") {
    return;
  }

  const li = document.createElement("li");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = " Удалить";

  deleteBtn.addEventListener("click", function() {
    li.remove();
    saveTasks();
  });

  li.appendChild(checkbox);
  li.appendChild(document.createTextNode(" " + taskText));
  li.appendChild(deleteBtn);

  taskList.appendChild(li);

  input.value = "";

  saveTasks();
});

clearButton.addEventListener("click", function() {
  taskList.innerHTML = "";
  saveTasks();
});

function saveTasks() {
  localStorage.setItem("tasks", taskList.innerHTML);
}

function loadTasks() {
  taskList.innerHTML = localStorage.getItem("tasks");
}

loadTasks();
