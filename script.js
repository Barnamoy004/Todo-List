const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

addBtn.addEventListener('click', function() {
    const taskText = todoInput.value;

    if (taskText === "") {
        alert("Please write something!");
        return;
    }

    const div = document.createElement('div');
    div.classList.add('todo-item');

    const span = document.createElement('span');
    span.innerText = taskText;

    const delBtn = document.createElement('button');
    delBtn.innerText = 'Delete';
    delBtn.classList.add('delete-btn');

    delBtn.onclick = function() {
        div.remove();
    };

    div.appendChild(span);
    div.appendChild(delBtn);
    todoList.appendChild(div);

    todoInput.value = "";
});

todoInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        addBtn.click();
    }
});