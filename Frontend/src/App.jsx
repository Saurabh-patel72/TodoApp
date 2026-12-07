import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import TodoForm from "./components/TodoForm";
import TodoCard from "./components/TodoCard";

import {
    createTodo,
    getTodo,
    getTodoById,
    updateTodo,
    deleteTodo
} from "./services/todoApi";

function App() {

    // State variables
    const [todos, setTodos] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [editId, setEditId] = useState(null);
    const [selectedTodo, setSelectedTodo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    // 1. Get all Todos
    const fetchTodos = async () => {
        try {
            const response = await getTodo();

            setTodos(response.data.data);

        } catch (error) {
            console.error(error);
            setMessage("Failed to fetch Todos");
        } finally {
            setLoading(false);
        }
    };

    // Fetch Todos when page loads
    useEffect(() => {
        fetchTodos();
    }, []);

    // 2. Create and Update Todo
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!title.trim() || !description.trim()) {
            setMessage("All fields are required");
            return;
        }

        try {

            const data = {
                title,
                description
            };

            if (editId) {

                await updateTodo(editId, data);

                setMessage("Todo Updated Successfully");

            } else {

                await createTodo(data);

                setMessage("Todo Created Successfully");

            }

            // Clear form
            setTitle("");
            setDescription("");
            setEditId(null);
            setSelectedTodo(null);

            // Fetch updated Todos
            await fetchTodos();

        } catch (error) {

            console.error(error);

            setMessage(
                error.response?.data?.message ||
                "Something went wrong"
            );
        }
    };

    // 3. Get Todo By ID
    const handleView = async (id) => {
        try {

            const response = await getTodoById(id);

            setSelectedTodo(response.data.data);

        } catch (error) {
            console.error(error);
            setMessage("Failed to fetch Todo");
        }
    };

    // 4. Edit Todo
    const handleEdit = (todo) => {

        setTitle(todo.title);
        setDescription(todo.description);
        setEditId(todo._id);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // Cancel editing
    const cancelEdit = () => {

        setTitle("");
        setDescription("");
        setEditId(null);
    };

    // 5. Delete Todo
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this Todo?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            await deleteTodo(id);

            setMessage("Todo Deleted Successfully");

            if (editId === id) {
                cancelEdit();
            }

            setSelectedTodo(null);

            await fetchTodos();

        } catch (error) {
            console.error(error);
            setMessage("Failed to delete Todo");
        }
    };

    return (

        <div className="min-h-screen bg-slate-50">

            <Navbar />

            <main className="max-w-6xl mx-auto p-5">

                {/* Total Todos */}

                <div className="bg-indigo-100 rounded-xl p-5 mb-6">

                    <p className="text-indigo-700 font-medium">
                        Total Tasks
                    </p>

                    <h2 className="text-4xl font-bold text-indigo-600 mt-2">
                        {todos.length}
                    </h2>

                </div>

                {/* Success or Error Message */}

                {message && (
                    <div className="bg-blue-100 text-blue-800 p-3 rounded-lg mb-5 flex justify-between">

                        <span>{message}</span>

                        <button
                            onClick={() => setMessage("")}
                            className="font-bold cursor-pointer"
                        >
                            X
                        </button>

                    </div>
                )}

                {/* Todo Form */}

                <TodoForm
                    title={title}
                    setTitle={setTitle}
                    description={description}
                    setDescription={setDescription}
                    handleSubmit={handleSubmit}
                    editId={editId}
                    cancelEdit={cancelEdit}
                />

                {/* Todo List */}

                <h2 className="text-2xl font-bold mt-8 mb-5">
                    Your Tasks
                </h2>

                {loading ? (

                    <p className="text-center text-gray-500">
                        Loading Todos...
                    </p>

                ) : todos.length === 0 ? (

                    <p className="text-center text-gray-500">
                        No Todos Found. Create your first Todo!
                    </p>

                ) : (

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

                        {todos.map((todo) => (

                            <TodoCard
                                key={todo._id}
                                todo={todo}
                                handleView={handleView}
                                handleEdit={handleEdit}
                                handleDelete={handleDelete}
                            />

                        ))}

                    </div>
                )}

                {/* View Todo Modal */}

                {selectedTodo && (

                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-5">

                        <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">

                            <h2 className="text-2xl font-bold mb-4">
                                Todo Details
                            </h2>

                            <p className="mb-3 break-words">
                                <strong>Title:</strong> {selectedTodo.title}
                            </p>

                            <p className="mb-3 break-words">
                                <strong>Description:</strong> {selectedTodo.description}
                            </p>

                            <p className="mb-3 break-all">
                                <strong>ID:</strong> {selectedTodo._id}
                            </p>

                            <p className="mb-3">
                                <strong>Created:</strong>{" "}
                                {new Date(selectedTodo.createdAt).toLocaleString("en-IN")}
                            </p>

                            <p className="mb-3">
                                <strong>Updated:</strong>{" "}
                                {selectedTodo.updatedAt
                                    ? new Date(selectedTodo.updatedAt).toLocaleString("en-IN")
                                    : "Not Updated Yet"}
                            </p>

                            <button
                                onClick={() => setSelectedTodo(null)}
                                className="w-full bg-indigo-600 text-white py-3 rounded-lg mt-4 cursor-pointer"
                            >
                                Close
                            </button>

                        </div>

                    </div>
                )}

            </main>

            <footer className="text-center text-gray-500 py-6">
                My Todo App | MERN Stack Project
            </footer>

        </div>
    );
}

export default App;