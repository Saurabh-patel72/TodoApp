import { ListTodo } from "lucide-react";

function Navbar() {
    return (
        <nav className="bg-indigo-600 text-white shadow-md">

            <div className="max-w-6xl mx-auto px-5 py-4 flex items-center gap-3">

                <ListTodo size={32} />

                <div>
                    <h1 className="text-2xl font-bold">
                        My Todo App
                    </h1>

                    <p className="text-sm text-indigo-200">
                        Organize your daily tasks
                    </p>
                </div>

            </div>

        </nav>
    );
}

export default Navbar;