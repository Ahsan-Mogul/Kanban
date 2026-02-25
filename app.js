let taskData = {};
let dragElement = null;

const todo = document.querySelector('#todo-taskList')
const progress = document.querySelector('#progress-taskList')
const done = document.querySelector('#done-taskList')
const modal = document.querySelector("#modal")
const toggleModal = document.querySelector("#toggleModal");
const closeModal = document.querySelector("#cancel-btn");
const modalBg = document.querySelector(".modal .modal-bg");
const addTaskBtn = document.querySelector("#add-new--task");


const todoDiv = document.querySelector('#todo');
const progressDiv = document.querySelector('#progress');
const doneDiv = document.querySelector('#done');

if (localStorage.getItem('tasks')) {
    const storedData = JSON.parse(localStorage.getItem('tasks'));

    for (const columnId in storedData) {
        const taskList = document.getElementById(`${columnId}`);

        storedData[columnId].forEach(task => {
            toCreateTask(task.taskTitle, task.taskDesc, taskList);
        })
    }
}


initializeTaskCounters();

function saveTasksToLocalStorage() {
    columnDivs.forEach(columnDiv => {
        const taskList = columnDiv.querySelector('.task-list');
        const tasks = taskList.querySelectorAll('.task');
        taskData[taskList.id] = Array.from(tasks).map(task => {
            return {
                taskTitle: task.querySelector('.task-title').innerText,
                taskDesc: task.querySelector('.task-desc').innerText
            }
        });

        localStorage.setItem('tasks', JSON.stringify(taskData));

    })

}

function handleDragOver(column, columnName) {

    column.addEventListener("dragenter", (e) => {
        e.preventDefault();
        columnName.classList.add('hover-over');
    })

    column.addEventListener("dragleave", (e) => {
        e.preventDefault();
        columnName.classList.remove('hover-over');
    })

    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    })

    column.addEventListener("drop", (e) => {
        e.preventDefault();
        columnName.classList.remove('hover-over');

        column.appendChild(dragElement);
        initializeTaskCounters();
        saveTasksToLocalStorage();
    }
    )
}

handleDragOver(todo, todoDiv);
handleDragOver(progress, progressDiv);
handleDragOver(done, doneDiv);

var columnDivs = [todoDiv, progressDiv, doneDiv];
function initializeTaskCounters() {
    [todoDiv, progressDiv, doneDiv].forEach(columnDiv => {
        const taskList = columnDiv.querySelector('.task-list');
        const counter = taskList.querySelectorAll('.task').length;
        const countDisplay = columnDiv.querySelector('#task-count span');
        if (countDisplay) countDisplay.innerText = counter;
    })
}


toggleModal.addEventListener("click", () => {
    modal.classList.toggle("active");
})

modalBg.addEventListener("click", () => {
    modal.classList.remove("active");
})

closeModal.addEventListener("click", () => {
    modal.classList.remove("active");
})



function toCreateTask(taskTitle, taskDesc, targetColumn = todo) {
    const div = document.createElement('div');
    div.classList.add('task');
    div.setAttribute('draggable', 'true');

    div.innerHTML = `
        <div>
            <h2 class="task-title">${taskTitle}</h2>
            <p class="task-desc">${taskDesc}</p>
        </div>
        <button class="delete-btn">Delete</button>
    `;

    targetColumn.appendChild(div);

    div.querySelector('.delete-btn').addEventListener("click", () => {
        div.remove();
        initializeTaskCounters();
        saveTasksToLocalStorage();
    });

    div.addEventListener("dragstart", () => {
        dragElement = div;
    });
}


addTaskBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const taskTitle = document.querySelector("#task-title").value.trim();
    const taskDesc = document.querySelector("#task-desc").value.trim();

    if (taskTitle === "" || taskDesc === "") {
        alert("Please fill in both task title and description.");
        return;
    }

    toCreateTask(taskTitle, taskDesc);
    saveTasksToLocalStorage();

    document.querySelector("#task-title").value = "";
    document.querySelector("#task-desc").value = "";
    modal.classList.remove("active");

    initializeTaskCounters();
})
