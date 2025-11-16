function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task == "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = `
        <input type="checkbox" class="circle-check">
        <span class="task-text">${task}</span>
        <span class='delete'>✖</span>
    `

   
    li.querySelector(".circle-check").onclick = function () {
        li.querySelector(".task-text").classList.toggle("completed");
    };

    
    li.querySelector(".delete").onclick = function () {
        li.remove();
    };

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}