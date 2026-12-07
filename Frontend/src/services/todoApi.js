import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:3000/api/v1"
});

// Create Todo
export const createTodo = (data) => {
    return API.post("/createTodo", data);
};

// Get All Todos
export const getTodo = () => {
    return API.get("/getTodo");
};

// Get Todo By ID
export const getTodoById = (id) => {
    return API.get(`/getTodo/${id}`);
};

// Update Todo
export const updateTodo = (id, data) => {
    return API.put(`/updateTodo/${id}`, data);
};

// Delete Todo
export const deleteTodo = (id) => {
    return API.delete(`/deleteTodo/${id}`);
};