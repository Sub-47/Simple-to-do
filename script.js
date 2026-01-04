const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyMsg = document.getElementById("emptyMsg");
const countSpan = document.getElementById("count");

let count = 0;

addBtn.addEventListener("click", function () {

    const taskText = taskInput.value;

    
    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.textContent = taskText;

   
    li.addEventListener("click", function () {
        li.classList.toggle("completed");
    });

    
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";

    deleteBtn.addEventListener("click", function () {
        li.remove();
        count--;
        updateCount();
        toggleEmptyMsg();
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    
    count++;
    updateCount();

    
    toggleEmptyMsg();

    taskInput.value = "";
});


function updateCount() {
    countSpan.textContent = count;
}

function toggleEmptyMsg() {
    emptyMsg.style.display = count === 0 ? "block" : "none";
}
