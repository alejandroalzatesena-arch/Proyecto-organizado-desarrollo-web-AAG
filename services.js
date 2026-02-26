export async function fetchTasksFromAPI() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");
        if (!response.ok) throw new Error("Error en la red");
        return await response.json();
    } catch (error) {
        throw error;
    }
}