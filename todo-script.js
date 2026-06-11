/* ========================================
   TO-DO LIST APPLICATION - JAVASCRIPT
   ======================================== */

// ========================================
// TASK MANAGER CLASS
// ========================================

class TaskManager {
    constructor() {
        this.tasks = this.loadTasks();
        this.currentFilter = 'all';
        this.currentSort = 'date';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.render();
        this.updateStats();
    }

    // ========================================
    // LOCAL STORAGE METHODS
    // ========================================

    loadTasks() {
        const saved = localStorage.getItem('tasks');
        return saved ? JSON.parse(saved) : [];
    }

    saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }

    // ========================================
    // TASK MANAGEMENT METHODS
    // ========================================

    addTask(text, priority = 'medium') {
        if (!text.trim()) {
            this.showToast('Please enter a task', 'error');
            return;
        }

        const task = {
            id: Date.now(),
            text: text.trim(),
            priority: priority,
            completed: false,
            createdAt: new Date().toISOString(),
            completedAt: null
        };

        this.tasks.unshift(task);
        this.saveTasks();
        this.render();
        this.updateStats();
        this.showToast('Task added successfully', 'success');
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveTasks();
        this.render();
        this.updateStats();
        this.showToast('Task deleted', 'success');
    }

    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            task.completedAt = task.completed ? new Date().toISOString() : null;
            this.saveTasks();
            this.render();
            this.updateStats();
        }
    }

    updateTask(id, text) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.text = text.trim();
            this.saveTasks();
            this.render();
        }
    }

    clearCompleted() {
        const initialCount = this.tasks.length;
        this.tasks = this.tasks.filter(task => !task.completed);
        const deletedCount = initialCount - this.tasks.length;
        this.saveTasks();
        this.render();
        this.updateStats();
        this.showToast(`${deletedCount} completed task(s) cleared`, 'success');
    }

    clearAll() {
        this.tasks = [];
        this.saveTasks();
        this.render();
        this.updateStats();
        this.showToast('All tasks cleared', 'success');
    }

    exportTasks() {
        const data = {
            exportedAt: new Date().toISOString(),
            totalTasks: this.tasks.length,
            tasks: this.tasks
        };

        const jsonString = JSON.stringify(data, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `tasks_${Date.now()}.json`;
        link.click();
        URL.revokeObjectURL(url);
        this.showToast('Tasks exported successfully', 'success');
    }

    // ========================================
    // FILTERING & SORTING METHODS
    // ========================================

    getFilteredTasks() {
        let filtered = this.tasks;

        if (this.currentFilter === 'active') {
            filtered = filtered.filter(task => !task.completed);
        } else if (this.currentFilter === 'completed') {
            filtered = filtered.filter(task => task.completed);
        } else if (this.currentFilter === 'high') {
            filtered = filtered.filter(task => task.priority === 'high');
        }

        return this.sortTasks(filtered);
    }

    sortTasks(tasks) {
        const sorted = [...tasks];

        if (this.currentSort === 'priority') {
            const priorityOrder = { high: 0, medium: 1, low: 2 };
            sorted.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
        } else {
            sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        }

        return sorted;
    }

    // ========================================
    // STATISTICS METHODS
    // ========================================

    updateStats() {
        const total = this.tasks.length;
        const active = this.tasks.filter(t => !t.completed).length;
        const completed = this.tasks.filter(t => t.completed).length;
        const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

        document.getElementById('totalTasks').textContent = total;
        document.getElementById('activeTasks').textContent = active;
        document.getElementById('completedTasks').textContent = completed;
        document.getElementById('progressPercent').textContent = `${progress}%`;
    }

    // ========================================
    // RENDERING METHODS
    // ========================================

    render() {
        const taskList = document.getElementById('taskList');
        const emptyState = document.getElementById('emptyState');
        const filteredTasks = this.getFilteredTasks();

        taskList.innerHTML = '';

        if (filteredTasks.length === 0) {
            emptyState.style.display = 'flex';
            taskList.style.display = 'none';
            return;
        }

        emptyState.style.display = 'none';
        taskList.style.display = 'flex';

        filteredTasks.forEach(task => {
            taskList.appendChild(this.createTaskElement(task));
        });
    }

    createTaskElement(task) {
        const li = document.createElement('div');
        li.className = `task-item ${task.completed ? 'completed' : ''} ${task.priority}-priority`;
        li.id = `task-${task.id}`;

        const date = new Date(task.createdAt);
        const formattedDate = date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });

        li.innerHTML = `
            <div class="checkbox" onclick="taskManager.toggleTask(${task.id})">
                ${task.completed ? '<i class="fas fa-check"></i>' : ''}
            </div>
            <div class="task-content">
                <div class="task-text">${this.escapeHtml(task.text)}</div>
                <div class="task-meta">
                    <span class="task-priority ${task.priority}">
                        <i class="fas fa-${this.getPriorityIcon(task.priority)}"></i>
                        ${task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                    </span>
                    <span class="task-date">
                        <i class="fas fa-calendar-alt"></i>
                        ${formattedDate}
                    </span>
                </div>
            </div>
            <div class="task-actions">
                <button class="task-btn edit-btn" onclick="taskManager.editTask(${task.id})" title="Edit">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="task-btn delete-btn-task" onclick="taskManager.deleteTask(${task.id})" title="Delete">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `;

        return li;
    }

    // ========================================
    // UTILITY METHODS
    // ========================================

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    getPriorityIcon(priority) {
        const icons = {
            high: 'exclamation-circle',
            medium: 'minus-circle',
            low: 'check-circle'
        };
        return icons[priority] || 'minus-circle';
    }

    editTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (!task) return;

        const newText = prompt('Edit task:', task.text);
        if (newText !== null && newText.trim()) {
            this.updateTask(id, newText);
            this.render();
            this.showToast('Task updated', 'success');
        }
    }

    showToast(message, type = 'info') {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = `toast active ${type}`;

        setTimeout(() => {
            toast.classList.remove('active');
        }, 3000);
    }

    // ========================================
    // EVENT HANDLING METHODS
    // ========================================

    setupEventListeners() {
        // Add task
        document.getElementById('addBtn').addEventListener('click', () => this.handleAddTask());
        document.getElementById('taskInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleAddTask();
        });

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleFilter(e));
        });

        // Sort buttons
        document.getElementById('sortDateBtn').addEventListener('click', () => this.handleSort('date'));
        document.getElementById('sortPriorityBtn').addEventListener('click', () => this.handleSort('priority'));

        // Action buttons
        document.getElementById('clearCompletedBtn').addEventListener('click', () => this.handleClearCompleted());
        document.getElementById('clearAllBtn').addEventListener('click', () => this.handleClearAll());
        document.getElementById('exportBtn').addEventListener('click', () => this.exportTasks());

        // Shortcuts
        document.getElementById('shortcutsBtn').addEventListener('click', () => this.toggleShortcuts());
        document.getElementById('closeShortcuts').addEventListener('click', () => this.toggleShortcuts());

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboardShortcuts(e));

        // Modal
        document.getElementById('cancelBtn').addEventListener('click', () => this.closeModal());
        document.getElementById('confirmBtn').addEventListener('click', () => this.confirmAction());
    }

    handleAddTask() {
        const input = document.getElementById('taskInput');
        const priority = document.getElementById('prioritySelect').value;

        this.addTask(input.value, priority);
        input.value = '';
        input.focus();
    }

    handleFilter(e) {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        e.target.closest('.filter-btn').classList.add('active');
        this.currentFilter = e.target.closest('.filter-btn').dataset.filter;
        this.render();
    }

    handleSort(sortType) {
        this.currentSort = sortType;
        this.render();
        this.showToast(`Sorted by ${sortType}`, 'info');
    }

    handleClearCompleted() {
        const completed = this.tasks.filter(t => t.completed).length;
        if (completed === 0) {
            this.showToast('No completed tasks to clear', 'info');
            return;
        }
        this.showConfirmModal('Clear Completed?', `This will delete ${completed} completed task(s).`, () => {
            this.clearCompleted();
        });
    }

    handleClearAll() {
        if (this.tasks.length === 0) {
            this.showToast('No tasks to clear', 'info');
            return;
        }
        this.showConfirmModal('Clear All Tasks?', `This will delete all ${this.tasks.length} task(s). This action cannot be undone.`, () => {
            this.clearAll();
        });
    }

    handleKeyboardShortcuts(e) {
        // Ctrl + Enter: Add task
        if (e.ctrlKey && e.key === 'Enter') {
            this.handleAddTask();
        }
        // Ctrl + E: Export
        if (e.ctrlKey && e.key === 'e') {
            e.preventDefault();
            this.exportTasks();
        }
    }

    toggleShortcuts() {
        const panel = document.getElementById('shortcutsPanel');
        panel.classList.toggle('active');
    }

    // ========================================
    // MODAL METHODS
    // ========================================

    showConfirmModal(title, message, callback) {
        this.confirmCallback = callback;
        document.getElementById('confirmTitle').textContent = title;
        document.getElementById('confirmMessage').textContent = message;
        document.getElementById('confirmModal').classList.add('active');
    }

    closeModal() {
        document.getElementById('confirmModal').classList.remove('active');
        this.confirmCallback = null;
    }

    confirmAction() {
        if (this.confirmCallback) {
            this.confirmCallback();
        }
        this.closeModal();
    }
}

// ========================================
// INITIALIZATION
// ========================================

let taskManager;

document.addEventListener('DOMContentLoaded', () => {
    taskManager = new TaskManager();

    // Sample tasks for demo (uncomment to use)
    // if (taskManager.tasks.length === 0) {
    //     taskManager.addTask('Learn JavaScript', 'high');
    //     taskManager.addTask('Build a To-Do App', 'high');
    //     taskManager.addTask('Practice CSS Grid', 'medium');
    //     taskManager.addTask('Read documentation', 'low');
    // }

    // Prevent default shortcuts
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 's') {
            e.preventDefault();
        }
    });

    // Close modal when clicking outside
    document.getElementById('confirmModal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('confirmModal')) {
            taskManager.closeModal();
        }
    });

    // Close shortcuts when clicking outside
    document.addEventListener('click', (e) => {
        const shortcutsInfo = document.querySelector('.shortcuts-info');
        if (!shortcutsInfo.contains(e.target)) {
            document.getElementById('shortcutsPanel').classList.remove('active');
        }
    });

    console.log('%cTo-Do List App Loaded Successfully!', 'color: #667eea; font-size: 16px; font-weight: bold;');
    console.log('%cYour tasks are saved locally', 'color: #764ba2; font-size: 12px;');
});