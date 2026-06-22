function getInputValue() {
  return document.getElementById("taskInput").value.trim();
}

function clearInput() {
  document.getElementById("taskInput").value = "";
}

function createTaskElement(taskText) {
  const li = document.createElement("li");
  li.textContent = taskText;

  li.addEventListener("click", () => {
    li.remove();
  });

  return li;
}

function addTask() {
  const task = getInputValue();

  if (!task) {
    alert("Please enter a task");
    return;
  }

  const list = document.getElementById("taskList");
  const taskElement = createTaskElement(task);

  list.appendChild(taskElement);
  clearInput();
}