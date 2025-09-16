class TodoApp {
    constructor() {
        this.todos = this.loadTodos();
        this.currentFilter = 'all';
        this.init();
    }

    init() {
        this.bindEvents();
        this.render();
    }

    bindEvents() {
        const addBtn = document.getElementById('addBtn');
        const todoInput = document.getElementById('todoInput');
        const filterBtns = document.querySelectorAll('.filter-btn');
        const clearCompletedBtn = document.getElementById('clearCompleted');

        // Add todo event
        addBtn.addEventListener('click', () => this.addTodo());
        todoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTodo();
        });

        // Filter events
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setFilter(e.target.dataset.filter);
            });
        });

        // Clear completed
        clearCompletedBtn.addEventListener('click', () => this.clearCompleted());
    }

    addTodo() {
        const input = document.getElementById('todoInput');
        const text = input.value.trim();
        
        if (!text) return;

        const todo = {
            id: Date.now(),
            text: text,
            completed: false,
            createdAt: new Date()
        };

        this.todos.push(todo);
        input.value = '';
        this.saveTodos();
        this.render();
    }

    deleteTodo(id) {
        this.todos = this.todos.filter(todo => todo.id !== id);
        this.saveTodos();
        this.render();
    }

    toggleTodo(id) {
        const todo = this.todos.find(todo => todo.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.saveTodos();
            this.render();
        }
    }

    setFilter(filter) {
        this.currentFilter = filter;
        
        // Update active filter button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.filter === filter) {
                btn.classList.add('active');
            }
        });

        this.render();
    }

    clearCompleted() {
        this.todos = this.todos.filter(todo => !todo.completed);
        this.saveTodos();
        this.render();
    }

    getFilteredTodos() {
        switch (this.currentFilter) {
            case 'active':
                return this.todos.filter(todo => !todo.completed);
            case 'completed':
                return this.todos.filter(todo => todo.completed);
            default:
                return this.todos;
        }
    }

    render() {
        const todoList = document.getElementById('todoList');
        const todoCount = document.getElementById('todoCount');
        const filteredTodos = this.getFilteredTodos();

        // Clear current todos
        todoList.innerHTML = '';

        // Render filtered todos
        filteredTodos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            
            li.innerHTML = `
                <div class="todo-checkbox ${todo.completed ? 'checked' : ''}" onclick="app.toggleTodo(${todo.id})">
                    ${todo.completed ? '✓' : ''}
                </div>
                <span class="todo-text">${this.escapeHtml(todo.text)}</span>
                <button class="todo-delete" onclick="app.deleteTodo(${todo.id})">×</button>
            `;
            
            todoList.appendChild(li);
        });

        // Update counter
        const activeTodos = this.todos.filter(todo => !todo.completed).length;
        todoCount.textContent = `${activeTodos} ${activeTodos === 1 ? 'task' : 'tasks'} remaining`;

        // Show/hide clear completed button
        const clearBtn = document.getElementById('clearCompleted');
        const completedTodos = this.todos.filter(todo => todo.completed).length;
        clearBtn.style.display = completedTodos > 0 ? 'block' : 'none';
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    saveTodos() {
        try {
            localStorage.setItem('todoapp-todos', JSON.stringify(this.todos));
        } catch (e) {
            console.warn('Unable to save todos to localStorage:', e);
        }
    }

    loadTodos() {
        try {
            const stored = localStorage.getItem('todoapp-todos');
            return stored ? JSON.parse(stored) : [];
        } catch (e) {
            console.warn('Unable to load todos from localStorage:', e);
            return [];
        }
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new TodoApp();
});

// Add some demo todos if localStorage is empty
window.addEventListener('load', () => {
    if (window.app && window.app.todos.length === 0) {
        const demoTodos = [
            { id: 1, text: 'Welcome to your Todo List!', completed: false, createdAt: new Date() },
            { id: 2, text: 'Add your first task above', completed: false, createdAt: new Date() },
            { id: 3, text: 'Click the circle to mark tasks complete', completed: true, createdAt: new Date() }
        ];
        
        window.app.todos = demoTodos;
        window.app.saveTodos();
        window.app.render();
    }
});