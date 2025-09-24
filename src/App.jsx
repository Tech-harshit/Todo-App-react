  // App.jsx
  import React, { useState, useEffect } from "react";
  import { Sun, Moon } from "lucide-react";

  // Components
  import TaskForm from "./Components/TaskForm";
  import TaskList from "./Components/TaskList";
  import SearchAndFilterBar from "./Components/SearchAndFilterBar";

  // Utils
  import { generateId } from "./utils/helpers";

  const TASKS_KEY = "todoTasks";
  const THEME_KEY = "todoTheme";

  const App = () => {
    // State Management
    const [tasks, setTasks] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [filter, setFilter] = useState("all");
    const [darkMode, setDarkMode] = useState(false);
    const [editingId, setEditingId] = useState(null);

     const savedTasksRaw = localStorage.getItem(TASKS_KEY); // <-- use variable, not string
    const savedTheme = localStorage.getItem(THEME_KEY);

    useEffect(() => {
  try {
   
    if (savedTasksRaw !== null) {
      const parsed = JSON.parse(savedTasksRaw);
      if (Array.isArray(parsed)) {
        setTasks(parsed);
      } else {
        console.warn("Saved todoTasks is not an array, initializing empty tasks.");
        setTasks([]); 
      }
    } 

    if (savedTheme !== null) {
      setDarkMode(savedTheme === "dark");
    }
  } catch (error) {
    console.error("Error loading data from localStorage:", error);
    setTasks([]); 
  }
}, []);


    // Always save tasks when they change
    useEffect(() => {
      try {
        localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
        // console.debug("Saved tasks to localStorage:", tasks);
      } catch (error) {
        console.error("Error saving tasks to localStorage:", error);
      }
    }, [tasks]);

    // Save theme
    useEffect(() => {
      try {
        localStorage.setItem(THEME_KEY, darkMode ? "dark" : "light");
      } catch (error) {
        console.error("Error saving theme to localStorage:", error);
      }
    }, [darkMode]);

    // Handlers
    const handleAddTask = (newTask) => {
      setTasks((prev) => [newTask, ...prev]);
    };

    const handleToggleComplete = (taskId) => {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === taskId ? { ...task, completed: !task.completed } : task
        )
      );
    };

    const handleEditTask = (taskId) => {
      setEditingId(taskId);
    };

    const handleSaveTask = (taskId, editedData) => {
      setTasks((prev) =>
        prev.map((task) => (task.id === taskId ? { ...task, ...editedData } : task))
      );
      setEditingId(null);
    };

    const handleCancelEdit = () => {
      setEditingId(null);
    };

    const handleDeleteTask = (taskId) => {
      setTasks((prev) => prev.filter((task) => task.id !== taskId));
    };

    const handleClearAllTasks = () => {
      if (window.confirm("Are you sure you want to delete all tasks?")) {
        setTasks([]);
        try {
          localStorage.removeItem(TASKS_KEY);
        } catch (error) {
          console.error("Error clearing tasks from localStorage:", error);
        }
      }
    };

    const handleExportTasks = () => {
      try {
        const dataStr = JSON.stringify(tasks, null, 2);
        const dataBlob = new Blob([dataStr], { type: "application/json" });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `tasks-${new Date().toISOString().split("T")[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      } catch (error) {
        console.error("Error exporting tasks:", error);
        alert("Error exporting tasks. Please try again.");
      }
    };

    // Filter + Search
    const filteredTasks = tasks
      .filter((task) => {
        const s = searchTerm.trim().toLowerCase();
        const matchesSearch =
          s === "" ||
          task.title.toLowerCase().includes(s) ||
          task.description.toLowerCase().includes(s);

        let matchesFilter = true;
        switch (filter) {
          case "pending":
            matchesFilter = !task.completed;
            break;
          case "completed":
            matchesFilter = task.completed;
            break;
          case "overdue":
            matchesFilter =
              task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;
            break;
          case "high":
          case "medium":
          case "low":
            matchesFilter = task.priority === filter;
            break;
          default:
            matchesFilter = true;
        }

        return matchesSearch && matchesFilter;
      })
      .sort((a, b) => {
        if (a.completed !== b.completed) {
          return a.completed ? 1 : -1;
        }
        if (a.dueDate && b.dueDate) {
          return new Date(a.dueDate) - new Date(b.dueDate);
        }
        if (a.dueDate && !b.dueDate) return -1;
        if (!a.dueDate && b.dueDate) return 1;
        return new Date(b.createdAt) - new Date(a.createdAt);
      });

    // Stats
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((t) => t.completed).length;
    const pendingTasks = totalTasks - completedTasks;
    const overdueTasks = tasks.filter(
      (t) => t.dueDate && new Date(t.dueDate) < new Date() && !t.completed
    ).length;

    return (
      <div
        className={`min-h-screen transition-all duration-300 ${
          darkMode
            ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
            : "bg-gradient-to-br from-blue-50 via-white to-purple-50"
        }`}
      >
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1
                className={`text-3xl sm:text-4xl font-bold ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                My Tasks
              </h1>
              <p className={darkMode ? "text-gray-400" : "text-gray-600"}>
                Stay organized and productive
              </p>
            </div>

            <div className="flex items-center gap-2">
              {totalTasks > 0 && (
                <div className="hidden sm:flex items-center gap-2 mr-2">
                  <button
                    onClick={handleClearAllTasks}
                    className={`px-3 py-2 text-sm rounded-lg transition-all duration-200 hover:scale-105 ${
                      darkMode
                        ? "bg-red-800 text-red-300 hover:bg-red-700"
                        : "bg-red-100 text-red-700 hover:bg-red-200"
                    }`}
                    title="Clear all tasks"
                  >
                    Clear All
                  </button>
                </div>
              )}

              {/* Theme Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-3 rounded-full transition-all duration-300 hover:scale-110 ${
                  darkMode
                    ? "bg-gray-800 text-yellow-400 hover:bg-gray-700"
                    : "bg-white text-gray-600 hover:bg-gray-100 shadow-md"
                }`}
                title={`Switch to ${darkMode ? "light" : "dark"} mode`}
              >
                {darkMode ? <Sun size={24} /> : <Moon size={24} />}
              </button>
            </div>
          </div>

          {/* Stats */}
          {totalTasks > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {/* Total */}
              <div
                className={`p-4 rounded-xl text-center transition-all duration-300 hover:scale-105 ${
                  darkMode ? "bg-gray-800" : "bg-white shadow-sm"
                }`}
              >
                <div
                  className={`text-2xl font-bold ${
                    darkMode ? "text-blue-400" : "text-blue-600"
                  }`}
                >
                  {totalTasks}
                </div>
                <div className={darkMode ? "text-gray-400" : "text-gray-600"}>
                  Total
                </div>
              </div>

              {/* Pending */}
              <div
                className={`p-4 rounded-xl text-center transition-all duration-300 hover:scale-105 ${
                  darkMode ? "bg-gray-800" : "bg-white shadow-sm"
                }`}
              >
                <div
                  className={`text-2xl font-bold ${
                    darkMode ? "text-yellow-400" : "text-yellow-600"
                  }`}
                >
                  {pendingTasks}
                </div>
                <div className={darkMode ? "text-gray-400" : "text-gray-600"}>
                  Pending
                </div>
              </div>

              {/* Completed */}
              <div
                className={`p-4 rounded-xl text-center transition-all duration-300 hover:scale-105 ${
                  darkMode ? "bg-gray-800" : "bg-white shadow-sm"
                }`}
              >
                <div
                  className={`text-2xl font-bold ${
                    darkMode ? "text-green-400" : "text-green-600"
                  }`}
                >
                  {completedTasks}
                </div>
                <div className={darkMode ? "text-gray-400" : "text-gray-600"}>
                  Done
                </div>
              </div>

              {/* Overdue */}
              <div
                className={`p-4 rounded-xl text-center transition-all duration-300 hover:scale-105 ${
                  darkMode ? "bg-gray-800" : "bg-white shadow-sm"
                }`}
              >
                <div
                  className={`text-2xl font-bold ${
                    overdueTasks > 0
                      ? darkMode
                        ? "text-red-400"
                        : "text-red-600"
                      : darkMode
                      ? "text-gray-500"
                      : "text-gray-400"
                  }`}
                >
                  {overdueTasks}
                </div>
                <div className={darkMode ? "text-gray-400" : "text-gray-600"}>
                  Overdue
                </div>
              </div>
            </div>
          )}

          <div className={`text-xs text-center mb-4 ${
            darkMode ? "text-gray-500" : "text-gray-400"
          }`}>
            ✅ Tasks are automatically saved to your browser
          </div>

          {/* Form */}
          <TaskForm onAddTask={handleAddTask} darkMode={darkMode} />

          {/* Search + Filter */}
          <SearchAndFilterBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            filter={filter}
            onFilterChange={setFilter}
            darkMode={darkMode}
          />

          {/* Task List */}
          <TaskList
            tasks={filteredTasks}
            onToggleComplete={handleToggleComplete}
            onEditTask={handleEditTask}
            onDeleteTask={handleDeleteTask}
            onSaveTask={handleSaveTask}
            onCancelEdit={handleCancelEdit}
            editingId={editingId}
            darkMode={darkMode}
          />

          {/* Footer */}
          <div
            className={`mt-12 text-center ${
              darkMode ? "text-gray-500" : "text-gray-400"
            }`}
          >
            <p className="text-sm">
              Built with React & Tailwind CSS • {filteredTasks.length} of{" "}
              {totalTasks} tasks shown
            </p>
            <p className="text-xs mt-1">
              Data persisted in localStorage • Refresh safe ✨
            </p>
          </div>
        </div>
      </div>
    );
  };

  export default App;
