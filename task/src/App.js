import { useEffect, useState } from "react";
import api from "./pages/api";
import TaskForm from "./pages/taskform";
import TaskList from "./pages/tasklist";
import LoadingSpinner from "./pages/loadingspinner";
import DarkModeToggle from "./pages/darkmood";
import Toast from "./pages/toast";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dark, setDark] = useState(false);
  const [toast, setToast] = useState("");
  const [search, setSearch] = useState("");

  const loadTasks = async () => {
    setLoading(true);
    const res = await api.get("/");
    setTasks(res.data);
    setLoading(false);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const filteredTasks = tasks.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-bold dark:text-white">Task Manager</h1>
          <DarkModeToggle dark={dark} toggle={() => setDark(!dark)} />
        </div>

        <input
          placeholder="Search tasks..."
          className="w-full mb-4 p-2 rounded border"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <TaskForm refresh={() => {
          loadTasks();
          setToast("Task added successfully!");
          setTimeout(() => setToast(""), 2000);
        }} />

        {loading ? <LoadingSpinner /> : <TaskList tasks={filteredTasks} refresh={loadTasks} />}
      </div>

      <Toast message={toast} />
    </div>
  );
}

export default App;
