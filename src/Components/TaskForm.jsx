// Task Form Component for Adding New Tasks
import { useState } from "react";  // ✅ Import useState
import { Plus } from "lucide-react"; 

// Simple unique ID generator
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
};

const TaskForm = ({ onAddTask, darkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 'medium'
  });

  // Handle input changes
  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title.trim()) {
      onAddTask({
        id: generateId(),
        ...formData,
        completed: false,
        createdAt: new Date().toISOString()
      });
      setFormData({
        title: '',
        description: '',
        dueDate: '',
        priority: 'medium'
      });
      setIsOpen(false);
    }
  };

  // Handle form cancellation
  const handleCancel = () => {
    setFormData({
      title: '',
      description: '',
      dueDate: '',
      priority: 'medium'
    });
    setIsOpen(false);
  };

  return (
    <div className={`rounded-xl border-2 border-dashed transition-all duration-300 ${
      darkMode 
        ? 'border-gray-600 bg-gray-800/50' 
        : 'border-gray-300 bg-gray-50'
    }`}>
      {!isOpen ? (
        // Add Task Button
        <button
          onClick={() => setIsOpen(true)}
          className={`w-full p-6 flex items-center justify-center gap-3 transition-all duration-300 hover:scale-[1.02] rounded-xl ${
            darkMode 
              ? 'text-gray-400 hover:text-white hover:bg-gray-700/50' 
              : 'text-gray-600 hover:text-gray-900 hover:bg-white'
          }`}
        >
          <Plus size={24} className="transition-transform duration-200 group-hover:rotate-90" />
          <span className="text-lg font-medium">Add New Task</span>
        </button>
      ) : (
        // Task Form
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              placeholder="What needs to be done?"
              className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 text-lg ${
                darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400' 
                  : 'bg-white border-gray-300 focus:border-blue-500 placeholder-gray-500'
              } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
              autoFocus
            />
          </div>

          <div>
            <textarea
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Add a description (optional)..."
              rows="3"
              className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 resize-none ${
                darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400' 
                  : 'bg-white border-gray-300 focus:border-blue-500 placeholder-gray-500'
              } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Due Date
              </label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) => handleInputChange('dueDate', e.target.value)}
                className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 ${
                  darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-400' 
                    : 'bg-white border-gray-300 focus:border-blue-500'
                } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
              />
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Priority
              </label>
              <select
                value={formData.priority}
                onChange={(e) => handleInputChange('priority', e.target.value)}
                className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 ${
                  darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-400' 
                    : 'bg-white border-gray-300 focus:border-blue-500'
                } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-medium transition-all duration-200 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            >
              Add Task
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 hover:scale-[1.02] focus:outline-none focus:ring-2 ${
                darkMode 
                  ? 'bg-gray-700 hover:bg-gray-600 text-gray-300 focus:ring-gray-500/50' 
                  : 'bg-gray-200 hover:bg-gray-300 text-gray-700 focus:ring-gray-500/50'
              }`}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default TaskForm;
