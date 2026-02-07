function DarkModeToggle({ dark, toggle }) {
    return (
        <button
            onClick={toggle}
            className="px-4 py-2 rounded-lg bg-gray-800 text-white dark:bg-yellow-400 dark:text-black"
        >
            {dark ? "☀ Light" : "🌙 Dark"}
        </button>
    );
}

export default DarkModeToggle;
