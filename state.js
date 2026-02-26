import { persistence } from './persistence.js';

const STORAGE_KEY = 'task_app_tasks';

export const state = {
    _tasks: persistence.load(STORAGE_KEY) || [],

    getTasks() {
        return this._tasks;
    },

    addTask(title) {
        this._tasks.push({ title, completed: false });
        this._sync();
    },

    toggleTask(index) {
        this._tasks[index].completed = !this._tasks[index].completed;
        this._sync();
    },

    deleteTask(index) {
        this._tasks.splice(index, 1);
        this._sync();
    },

    addMultipleTasks(newTasks) {
        this._tasks = [...this._tasks, ...newTasks];
        this._sync();
    },

    _sync() {
        persistence.save(STORAGE_KEY, this._tasks);
    }
};