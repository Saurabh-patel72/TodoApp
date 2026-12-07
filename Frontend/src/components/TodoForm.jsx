function TodoForm({
    title,
    setTitle,
    description,
    setDescription,
    handleSubmit,
    editId,
    cancelEdit
}) {
    return (
        <div className="bg-white p-6 rounded-xl shadow-md">

            <h2 className="text-xl font-bold mb-5">
                {editId ? "Update Todo" : "Create New Todo"}
            </h2>

            <form onSubmit={handleSubmit}>

                <label className="block mb-2 font-medium">
                    Title
                </label>

                <input
                    type="text"
                    placeholder="Enter todo title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    maxLength={50}
                    required
                    className="w-full border border-gray-300 rounded-lg p-3 mb-4 outline-none focus:border-indigo-500"
                />

                <label className="block mb-2 font-medium">
                    Description
                </label>

                <textarea
                    placeholder="Enter todo description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    maxLength={50}
                    required
                    rows={3}
                    className="w-full border border-gray-300 rounded-lg p-3 mb-4 outline-none focus:border-indigo-500"
                />

                <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold cursor-pointer"
                >
                    {editId ? "Update Todo" : "Add Todo"}
                </button>

                {editId && (
                    <button
                        type="button"
                        onClick={cancelEdit}
                        className="w-full bg-gray-200 hover:bg-gray-300 py-3 mt-3 rounded-lg cursor-pointer"
                    >
                        Cancel
                    </button>
                )}

            </form>

        </div>
    );
}

export default TodoForm;