import { supabase } from './supabase.js';

// Task Model
class Task {
    constructor(id, title, is_done = false, created_at = null) {
        this.id = id;
        this.title = title;
        this.is_done = is_done;
        this.created_at = created_at || new Date().toISOString();
    }

    // Helper to convert to status for UI compatibility
    get status() {
        return this.is_done ? 'completed' : 'pending';
    }
}

// Task Manager
class TaskManager {
    constructor() {
        this.tasks = [];
        this.init();
    }

    async init() {
        const taskForm = document.getElementById('task-form');
        const clearCompletedBtn = document.getElementById('clear-completed');

        // Add task on form submit (Enter key)
        taskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTask();
        });

        // Clear completed tasks
        clearCompletedBtn.addEventListener('click', () => {
            this.clearCompleted();
        });

        // Load and render initial tasks
        try {
            await this.loadTasks();
            this.render();
        } catch (e) {
            console.error('Error initializing app:', e);
        }
    }

    // Fetch (Read) - Load all tasks
    async loadTasks() {
        try {
            const { data, error } = await supabase
                .from("todos")
                .select("*")
                .order("created_at");

            if (error) {
                console.error('Error loading tasks:', error);
                if (error.code === 'PGRST116') {
                    console.error('Table "todos" does not exist. Please create it in Supabase.');
                }
                this.tasks = [];
                return;
            }

            this.tasks = (data || []).map(t => new Task(
                t.id,
                t.title,
                t.is_done,
                t.created_at
            ));
        } catch (e) {
            console.error('Failed to load tasks:', e);
            this.tasks = [];
        }
    }

    // Insert (Create) - Add new task
    async addTask() {
        const taskInput = document.getElementById('task-input');
        const title = taskInput.value.trim();

        if (!title) {
            return; // Prevent empty tasks
        }

        try {
            const { data, error } = await supabase
                .from("todos")
                .insert({ title: title })
                .select()
                .single();

            if (error) {
                console.error('Error adding task:', error);
                alert(`Error adding task: ${error.message}\n\nMake sure the "todos" table exists in Supabase with proper RLS policies.`);
                return;
            }

            // Reload tasks and render
            await this.loadTasks();
            this.render();

            // Clear input and focus
            taskInput.value = '';
            taskInput.focus();
        } catch (e) {
            console.error('Failed to add task - exception:', e);
            console.error('Exception stack:', e.stack);
            alert(`Failed to add task: ${e.message}\n\nCheck browser console (F12) for details`);
        }
    }

    // Toggle Done (Update) - Mark task as complete/incomplete
    async toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (!task) return;

        const newIsDone = !task.is_done;

        try {
            const { error } = await supabase
                .from("todos")
                .update({ is_done: newIsDone })
                .eq("id", id);

            if (error) {
                console.error('Error toggling task:', error);
                return;
            }

            // Reload tasks and render
            await this.loadTasks();
            this.render();
        } catch (e) {
            console.error('Failed to toggle task:', e);
        }
    }

    // Delete - Remove task
    async deleteTask(id) {
        try {
            const { error } = await supabase
                .from("todos")
                .delete()
                .eq("id", id);

            if (error) {
                console.error('Error deleting task:', error);
                return;
            }

            // Reload tasks and render
            await this.loadTasks();
            this.render();
        } catch (e) {
            console.error('Failed to delete task:', e);
        }
    }

    // Update task title
    async updateTask(id, newTitle) {
        if (!newTitle.trim()) {
            // If task becomes empty, delete it
            await this.deleteTask(id);
            return;
        }

        try {
            const { error } = await supabase
                .from("todos")
                .update({ title: newTitle.trim() })
                .eq("id", id);

            if (error) {
                console.error('Error updating task:', error);
                return;
            }

            // Reload tasks and render
            await this.loadTasks();
            this.render();
        } catch (e) {
            console.error('Failed to update task:', e);
        }
    }

    // Clear all completed tasks
    async clearCompleted() {
        try {
            const { error } = await supabase
                .from("todos")
                .delete()
                .eq("is_done", true);

            if (error) {
                console.error('Error clearing completed tasks:', error);
                return;
            }

            // Reload tasks and render
            await this.loadTasks();
            this.render();
        } catch (e) {
            console.error('Failed to clear completed tasks:', e);
        }
    }

    sortTasks() {
        // Pending tasks first, then completed (by creation date)
        this.tasks.sort((a, b) => {
            if (a.is_done !== b.is_done) {
                return a.is_done ? 1 : -1;
            }
            return new Date(a.created_at) - new Date(b.created_at);
        });
    }

    render() {
        this.sortTasks();
        const tasksContainer = document.getElementById('tasks-container');
        const emptyState = document.getElementById('empty-state');
        const actionsContainer = document.getElementById('actions-container');

        // Clear container
        tasksContainer.innerHTML = '';

        // Check if there are any tasks
        if (this.tasks.length === 0) {
            tasksContainer.style.display = 'none';
            emptyState.style.display = 'block';
            actionsContainer.style.display = 'none';
            return;
        }

        tasksContainer.style.display = 'block';
        emptyState.style.display = 'none';

        // Check if there are completed tasks
        const hasCompleted = this.tasks.some(t => t.is_done);
        if (hasCompleted) {
            actionsContainer.style.display = 'block';
        } else {
            actionsContainer.style.display = 'none';
        }

        // Render each task
        this.tasks.forEach(task => {
            const taskElement = this.createTaskElement(task);
            tasksContainer.appendChild(taskElement);
        });
    }

    createTaskElement(task) {
        const taskItem = document.createElement('div');
        taskItem.className = `task-item ${task.status}`;
        taskItem.setAttribute('role', 'listitem');
        taskItem.setAttribute('data-task-id', task.id);

        // Checkbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'task-checkbox';
        checkbox.checked = task.is_done;
        checkbox.setAttribute('aria-label', `Mark "${task.title}" as ${task.is_done ? 'pending' : 'completed'}`);
        checkbox.addEventListener('change', () => {
            this.toggleTask(task.id);
        });

        // Task text (editable)
        const taskText = document.createElement('input');
        taskText.type = 'text';
        taskText.className = 'task-text';
        taskText.value = task.title;
        taskText.setAttribute('aria-label', 'Task title');
        taskText.addEventListener('blur', () => {
            this.updateTask(task.id, taskText.value);
        });
        taskText.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.target.blur();
            }
            if (e.key === 'Escape') {
                taskText.value = task.title;
                e.target.blur();
            }
        });

        // Delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'task-delete';
        deleteBtn.innerHTML = '×';
        deleteBtn.setAttribute('aria-label', `Delete task "${task.title}"`);
        deleteBtn.addEventListener('click', () => {
            this.deleteTask(task.id);
        });

        taskItem.appendChild(checkbox);
        taskItem.appendChild(taskText);
        taskItem.appendChild(deleteBtn);

        return taskItem;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TaskManager();
});


