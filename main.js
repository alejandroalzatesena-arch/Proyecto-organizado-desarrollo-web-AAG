import { state } from './state.js';
import { ui } from './ui.js';
import { fetchTasksFromAPI } from './services.js';

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const apiButton = document.getElementById("load-api");

const render = () => {
    ui.renderTasks(
        state.getTasks(), 
        list, 
        (index) => {
            state.toggleTask(index);
            render();
        }, 
        (index) => {
            state.deleteTask(index);
            render();
        }
    );
};

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = input.value.trim();
    if (!title) return;
    
    state.addTask(title);
    input.value = "";
    render();
});

apiButton.addEventListener("click", async () => {
    try {
        apiButton.disabled = true;
        apiButton.textContent = "Cargando...";
        
        const apiTasks = await fetchTasksFromAPI();
        const formatted = apiTasks.map(t => ({ 
            title: t.title, 
            completed: t.completed 
        }));
        
        state.addMultipleTasks(formatted);
        render();
    } catch (err) {
        alert("No se pudieron cargar las tareas externas");
    } finally {
        apiButton.disabled = false;
        apiButton.textContent = "Cargar desde API";
    }
});

render();