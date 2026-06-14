const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const taskList = document.getElementById("taskList");

window.onload = () => {
    loadTasks();
};

function addTask(){

    if(taskInput.value.trim() === ""){
        alert("Please enter a task");
        return;
    }

    const task = {
        text: taskInput.value,
        date: taskDate.value,
        time: taskTime.value,
        completed:false
    };

    createTask(task);

    saveTask(task);

    taskInput.value="";
    taskDate.value="";
    taskTime.value="";
}

function createTask(task){

    const li = document.createElement("li");

    const content = document.createElement("div");
    content.classList.add("task-content");

    content.innerHTML = `
        <strong>${task.text}</strong>
        <span class="task-date">
            ${task.date || "No Date"}
            ${task.time || ""}
        </span>
    `;

    if(task.completed){
        content.classList.add("completed");
    }

    const actions = document.createElement("div");
    actions.classList.add("actions");

    const completeBtn = document.createElement("button");
    completeBtn.innerHTML = "✔";
    completeBtn.classList.add("complete-btn");

    completeBtn.onclick = () => {

        content.classList.toggle("completed");

        updateStorage();
    };

    const editBtn = document.createElement("button");
    editBtn.innerHTML = "✏";

    editBtn.classList.add("edit-btn");

    editBtn.onclick = () => {

        const updatedTask =
        prompt("Edit Task", task.text);

        if(updatedTask){

            content.innerHTML = `
                <strong>${updatedTask}</strong>
                <span class="task-date">
                 ${task.date || "No Date"}
                 ${task.time || ""}
                </span>
            `;

            task.text = updatedTask;

            updateStorage();
        }
    };

    const deleteBtn = document.createElement("button");

    deleteBtn.innerHTML = "🗑";

    deleteBtn.classList.add("delete-btn");

    deleteBtn.onclick = () => {

        li.remove();

        updateStorage();
    };

    actions.appendChild(completeBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(content);
    li.appendChild(actions);

    taskList.appendChild(li);
}

function saveTask(task){

    const tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(task);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function updateStorage(){

    const tasks = [];

    document.querySelectorAll("#taskList li")
    .forEach(li => {

        const text =
        li.querySelector("strong").innerText;

        const dateText =
        li.querySelector(".task-date").innerText;

        const completed =
        li.querySelector(".task-content")
        .classList.contains("completed");

        tasks.push({
            text,
            date:dateText,
            completed
        });
    });

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function loadTasks(){

    const tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task=>{
        createTask(task);
    });
}