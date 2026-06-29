const input = document.getElementById("taskInput");
const button = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

button.addEventListener("click", function () {

    const task = input.value.trim();

    if(task === ""){
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");

    li.className = "list-group-item";

    li.innerText = task;

    taskList.appendChild(li);

    input.value = "";

}); 