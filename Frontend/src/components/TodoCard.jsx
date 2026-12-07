import { Eye, Pencil, Trash2 } from "lucide-react";

function TodoCard({
    todo,
    handleView,
    handleEdit,
    handleDelete
}) {
    return (
        <div className="bg-white p-5 rounded-xl shadow-md border border-gray-100">

            <h2 className="text-xl font-bold text-gray-800 break-words">
                {todo.title}
            </h2>

            <p className="text-gray-600 mt-2 break-words">
                {todo.description}
            </p>

            <div className="mt-4 text-xs text-gray-500">

                <p>
                    Created: {
                        new Date(todo.createdAt).toLocaleString("en-IN")
                    }
                </p>

                <p className="mt-1">
                    Updated: {
                        todo.updatedAt
                            ? new Date(todo.updatedAt).toLocaleString("en-IN")
                            : "Not Updated Yet"
                    }
                </p>

            </div>

            <div className="flex flex-wrap gap-3 mt-5">

                <button
                    onClick={() => handleView(todo._id)}
                    className="flex items-center gap-2 bg-blue-100 text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-200 cursor-pointer"
                >
                    <Eye size={16} />
                    View
                </button>

                <button
                    onClick={() => handleEdit(todo)}
                    className="flex items-center gap-2 bg-orange-100 text-orange-600 px-3 py-2 rounded-lg hover:bg-orange-200 cursor-pointer"
                >
                    <Pencil size={16} />
                    Edit
                </button>

                <button
                    onClick={() => handleDelete(todo._id)}
                    className="flex items-center gap-2 bg-red-100 text-red-600 px-3 py-2 rounded-lg hover:bg-red-200 cursor-pointer"
                >
                    <Trash2 size={16} />
                    Delete
                </button>

            </div>

        </div>
    );
}

export default TodoCard;