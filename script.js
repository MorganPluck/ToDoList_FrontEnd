
document.addEventListener('DOMContentLoaded', function() {
    const taskInput = document.getElementById('taskInput');
    const dueDateInput = document.getElementById('dueDateInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');
    const startDateInput = document.getElementById('startDateInput');
    const endDateInput = document.getElementById('endDateInput');
    const calculateBtn = document.getElementById('calculateBtn');
    const dateResult = document.getElementById('dateResult');
    
    loadTasks();
    
    addTaskBtn.addEventListener('click', addTask);
    calculateBtn.addEventListener('click', calculateDateDifference);
    
    function addTask() {
        const taskText = taskInput.value.trim();
        const dueDate = dueDateInput.value.trim();
        
        if (taskText === '') {
            alert('Please enter a task!');
            return;
        }
        
        if (dueDate !== '' && !isValidDate(dueDate)) {
            alert('Please enter a valid date in MM/DD/YYYY format!');
            return;
        }
        
        const task = {
            id: Date.now(),
            text: taskText,
            dueDate: dueDate,
            completed: false
        };
        
        createTaskElement(task);
        saveTask(task);
        
        taskInput.value = '';
        dueDateInput.value = '';
        taskInput.focus();
    }
    
    function createTaskElement(task) {
        const li = document.createElement('li');
        li.setAttribute('data-id', task.id);
        
        if (task.completed) {
            li.classList.add('completed');
        }
        
        const taskContent = document.createElement('div');
        taskContent.classList.add('task-content');
        taskContent.innerText = task.text;
        
        taskContent.addEventListener('click', function() {
            toggleTaskCompletion(task.id);
        });
        
        li.appendChild(taskContent);
        
        if (task.dueDate) {
            const dueDate = document.createElement('span');
            dueDate.classList.add('due-date');
            dueDate.innerText = formatDate(task.dueDate);
            li.appendChild(dueDate);
        }
        
        const deleteBtn = document.createElement('button');
        deleteBtn.classList.add('delete-btn');
        deleteBtn.innerText = 'Delete';
        deleteBtn.addEventListener('click', function() {
            deleteTask(task.id);
        });
        
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    }
    
    function saveTask(task) {
        let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        tasks.push(task);
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
    
    function loadTasks() {
        let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        tasks.forEach(task => createTaskElement(task));
    }
    
    function deleteTask(id) {
        const taskElement = document.querySelector(`li[data-id="${id}"]`);
        taskElement.remove();
        
        let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        tasks = tasks.filter(task => task.id !== id);
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
    
    function toggleTaskCompletion(id) {
        const taskElement = document.querySelector(`li[data-id="${id}"]`);
        taskElement.classList.toggle('completed');
        
        let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        const taskIndex = tasks.findIndex(task => task.id === id);
        
        if (taskIndex !== -1) {
            tasks[taskIndex].completed = !tasks[taskIndex].completed;
            localStorage.setItem('tasks', JSON.stringify(tasks));
        }
    }
    
    function calculateDateDifference() {
        const startDate = startDateInput.value.trim();
        const endDate = endDateInput.value.trim();
        
        if (!isValidDate(startDate) || !isValidDate(endDate)) {
            alert('Please enter valid dates in MM/DD/YYYY format!');
            return;
        }
        
        const start = parseDate(startDate);
        const end = parseDate(endDate);
        
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        dateResult.style.display = 'block';
        
        if (end < start) {
            dateResult.innerHTML = `<strong>Result:</strong> The end date is ${diffDays} days before the start date.`;
        } else if (end > start) {
            dateResult.innerHTML = `<strong>Result:</strong> The difference is ${diffDays} days from start to end.`;
        } else {
            dateResult.innerHTML = "<strong>Result:</strong> The dates are the same.";
        }
    }
    
    function isValidDate(dateString) {
        if (!/^\d{2}\/\d{2}\/\d{4}$/.test(dateString)) {
            return false;
        }
        
        const parts = dateString.split('/');
        const month = parseInt(parts[0], 10);
        const day = parseInt(parts[1], 10);
        const year = parseInt(parts[2], 10);
        
        if (year < 1000 || year > 3000 || month === 0 || month > 12) {
            return false;
        }
        
        const monthLength = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
        
        if (year % 400 === 0 || (year % 100 !== 0 && year % 4 === 0)) {
            monthLength[1] = 29;
        }
        
        return day > 0 && day <= monthLength[month - 1];
    }
    
    function parseDate(dateString) {
        const parts = dateString.split('/');
        return new Date(parts[2], parts[0] - 1, parts[1]);
    }
    
    function formatDate(dateString) {
        if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateString)) {
            return dateString;
        }
        
        const date = new Date(dateString);
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const year = date.getFullYear();
        
        return `${month}/${day}/${year}`;
    }
});