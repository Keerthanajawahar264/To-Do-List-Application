const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter-btn");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

// Save to Local Storage
function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

// Display Tasks
function renderTodos() {

    taskList.innerHTML = "";

    let filteredTodos = todos.filter(todo => {

        if(currentFilter === "active"){
            return !todo.completed;
        }

        if(currentFilter === "completed"){
            return todo.completed;
        }

        return true;

    });

    filteredTodos.forEach(todo => {

        const li = document.createElement("li");

        li.innerHTML = `
            <span class="${todo.completed ? "completed" : ""}">
                ${todo.text}
            </span>

            <div class="actions">
                <button class="complete-btn" data-id="${todo.id}">
                    ${todo.completed ? "Undo" : "Done"}
                </button>

                <button class="edit-btn" data-id="${todo.id}">
                    Edit
                </button>

                <button class="delete-btn" data-id="${todo.id}">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);

    });

}

// Add Task
function addTask(){

    const text = taskInput.value.trim();

    if(text === ""){
        alert("Please enter a task.");
        return;
    }

    todos.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    taskInput.value = "";

    saveTodos();
    renderTodos();

}

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        addTask();
    }
});

// Event Delegation
taskList.addEventListener("click", function(e){

    const id = Number(e.target.dataset.id);

    if(e.target.classList.contains("complete-btn")){

        todos.forEach(todo=>{
            if(todo.id === id){
                todo.completed = !todo.completed;
            }
        });

    }

    if(e.target.classList.contains("delete-btn")){

        todos = todos.filter(todo => todo.id !== id);

    }

    if(e.target.classList.contains("edit-btn")){

        const todo = todos.find(todo => todo.id === id);

        const newText = prompt("Edit Task", todo.text);

        if(newText !== null && newText.trim() !== ""){
            todo.text = newText.trim();
        }

    }

    saveTodos();
    renderTodos();

});

// Filter Buttons
filterButtons.forEach(button=>{

    button.addEventListener("click",function(){

        filterButtons.forEach(btn=>btn.classList.remove("active"));

        this.classList.add("active");

        currentFilter = this.dataset.filter;

        renderTodos();

    });

});

// Initial Load
renderTodos();