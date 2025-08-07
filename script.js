const inputtask = document.getElementById("input-task");
const taskList = document.getElementById("task-list");
const btn = document.querySelector(".btn");

function addTask() {
    let taskValue = inputtask.value;
    if(taskValue === ""){
        alert("Enter the Task");
    }
    else{
        let li = document.createElement("li");
        let span = document.createElement("span");

        li.innerHTML = taskValue;
        taskList.appendChild(li);
        span.innerHTML = "&times;";
        li.appendChild(span);
    }
    inputtask.value = "";   
    saveData()
};

btn.addEventListener("click", addTask);

taskList.addEventListener("click", function(e) {
    if(e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData()
    }
    else if(e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData()
    };
});

inputtask.addEventListener("keydown", function(e) {
    if(e.key === "Enter") {
        addTask()
    };
});

function saveData() {
    localStorage.setItem("Lists", taskList.innerHTML)
}


function load() {
    taskList.innerHTML = localStorage.getItem("Lists")
}
load()