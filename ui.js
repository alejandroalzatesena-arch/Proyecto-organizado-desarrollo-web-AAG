export const ui = {
    renderTasks(tasks, container, onToggle, onDelete) {
        container.innerHTML = "";
        tasks.forEach((task, index) => {
            const li = document.createElement("li");
            li.textContent = task.title;
            if (task.completed) li.classList.add("completed");
            
            li.onclick = () => onToggle(index);

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Borrar";
            deleteBtn.className = "delete-btn";
            deleteBtn.onclick = (e) => {
                e.stopPropagation();
                onDelete(index);
            };

            li.appendChild(deleteBtn);
            container.appendChild(li);
        });
    }
};