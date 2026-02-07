import { useState } from "react";
import api from "./api";

function TaskForm({ refresh }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const submit = async () => {
        if (!title.trim()) {
            alert("Title is required");
            return;
        }
        await api.post("/", { title, description, status: "Pending" });
        setTitle("");
        setDescription("");
        refresh();
    };

    return (
        <div className="max-w-md mx-auto mt-6 bg-white p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-center text-indigo-600 mb-4">
                Add New Task
            </h2>

            <input
                type="text"
                placeholder="Task Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full mb-3 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <textarea
                placeholder="Task Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full mb-4 px-4 py-2 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
                rows="3"
            />

            <button
                onClick={submit}
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-2 rounded-lg font-semibold hover:scale-105 transition-transform duration-200"
            >
                ➕ Add Task
            </button>
        </div>
    );
}

export default TaskForm;
