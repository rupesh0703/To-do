const add = document.getElementById("add");
  const list = document.getElementById("list");
  const succeeded = document.getElementById("succeed");
  const deleted = document.getElementById("deleted");

  function addtask() {
    const task = add.value.trim();

    if (!task) {
      alert("Please enter your task");
      return;
    }

    const row = document.createElement("tr");

    const checkCell = document.createElement("td");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("check");
    checkbox.addEventListener("change", () => moveTask(row, succeeded));
    checkCell.appendChild(checkbox);

    const textCell = document.createElement("td");
    textCell.textContent = task;

    const deleteCell = document.createElement("td");
    const deleteButton = document.createElement("button");
    deleteButton.className = "del";
    deleteButton.textContent = "Remove";
    deleteButton.addEventListener("click", () => moveTask(row, deleted));
    
    deleteCell.appendChild(deleteButton);

    row.append(checkCell, textCell, deleteCell);
    list.appendChild(row);
    document.getElementById("table").style.display = "block";
    add.value = "";
  }
  add.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addtask();
  }
});

  function moveTask(row, destination) {
    const taskText = row.cells[1].textContent;
    const item = document.createElement("div");
    item.textContent = taskText;
    destination.appendChild(item);
    row.remove();
    if (list.rows.length === 0) {
  document.getElementById("table").style.display = "none";
}
document.getElementById("tab").style.display = "table";
  }