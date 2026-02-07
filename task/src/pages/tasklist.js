import { useState } from "react";
import api from "./api";

function TaskList({ tasks, refresh }) {
    const [editId, setEditId] = useState(null);
    const [editTitle, setEditTitle] = useState("");

    const remove = async (id) => {
        await api.delete(`/${id}`);
        refresh();
    };

    const update = async (id) => {
        await api.put(`/${id}`, { title: editTitle });
        setEditId(null);
        refresh();
    };

    return (
        <div className="max-w-3xl mx-auto mt-6 space-y-4">
            {tasks.map(task => (
                <div key={task.id} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow flex justify-between">
                    {editId === task.id ? (
                        <input
                            value={editTitle}
                            onChange={e => setEditTitle(e.target.value)}
                            className="border px-2 rounded"
                        />
                    ) : (
                        <div>
                            <h3 className="font-semibold dark:text-white">{task.title}</h3>
                            <span className="text-sm text-gray-500">{task.status}</span>
                        </div>
                    )}

                    <div className="space-x-2">
                        {editId === task.id ? (
                            <button onClick={() => update(task.id)} className="text-green-500">Save</button>
                        ) : (
                            <button
                                onClick={() => {
                                    setEditId(task.id);
                                    setEditTitle(task.title);
                                }}
                                className="text-blue-500"
                            >
                                Edit
                            </button>
                        )}
                        <button onClick={() => remove(task.id)} className="text-red-500">
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default TaskList;
