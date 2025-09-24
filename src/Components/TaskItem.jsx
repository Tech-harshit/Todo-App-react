import React, { useState } from "react";
import { CheckCircle2, Circle, Calendar, Edit3, Trash2, Save, X } from "lucide-react";
import { formatDate } from "../utils/helpers";

const TaskItem = ({ task, onToggleComplete, onEdit, onDelete, onSave, onCancel, editingId, darkMode }) => {
  const [editData, setEditData] = useState({
    title: task.title,
    description: task.description,
    dueDate: task.dueDate,
    priority: task.priority
  });

  const handleInputChange = (field, value) => {
    setEditData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    onSave(task.id, editData);
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;

  const priorityColors = {
    high: 'bg-red-100 border-red-300 text-red-800',
    medium: 'bg-yellow-100 border-yellow-300 text-yellow-800',
    low: 'bg-green-100 border-green-300 text-green-800'
  };

  const priorityColorsDark = {
    high: 'bg-red-900/30 border-red-500/50 text-red-300',
    medium: 'bg-yellow-900/30 border-yellow-500/50 text-yellow-300',
    low: 'bg-green-900/30 border-green-500/50 text-green-300'
  };

  const isEditing = editingId === task.id;

  return (
    <div className={`group transition-all duration-300 ease-in-out transform hover:scale-[1.02] ${task.completed ? 'opacity-75' : ''} ${isOverdue ? 'animate-pulse' : ''}`}>
      <div className={`p-4 rounded-xl border-2 transition-all duration-300 ${
        darkMode 
          ? `bg-gray-800 border-gray-700 hover:border-gray-600 ${task.completed ? 'bg-gray-800/50' : ''}` 
          : `bg-white border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md ${task.completed ? 'bg-gray-50' : ''}`
      } ${isOverdue ? (darkMode ? 'border-red-500/50' : 'border-red-300') : ''}`}>
        
        <div className="flex items-start gap-3">
          {/* Toggle Complete */}
          <button
            onClick={() => onToggleComplete(task.id)}
            className={`flex-shrink-0 mt-1 transition-all duration-200 hover:scale-110 ${
              task.completed 
                ? 'text-green-500 hover:text-green-600' 
                : darkMode 
                  ? 'text-gray-400 hover:text-green-400' 
                  : 'text-gray-400 hover:text-green-500'
            }`}
          >
            {task.completed ? <CheckCircle2 size={20} /> : <Circle size={20} />}
          </button>

          <div className="flex-grow min-w-0">
            {isEditing ? (
              // Edit Mode
              <div className="space-y-3">
                <input
                  type="text"
                  value={editData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  className={`w-full px-3 py-2 rounded-lg border transition-colors ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-400' 
                      : 'bg-white border-gray-300 focus:border-blue-500'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                  placeholder="Task title..."
                />
                
                <textarea
                  value={editData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className={`w-full px-3 py-2 rounded-lg border transition-colors resize-none ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-400' 
                      : 'bg-white border-gray-300 focus:border-blue-500'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                  placeholder="Description (optional)..."
                  rows="2"
                />
                
                <div className="flex gap-2">
                  <input
                    type="date"
                    value={editData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className={`flex-1 px-3 py-2 rounded-lg border transition-colors ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-400' 
                        : 'bg-white border-gray-300 focus:border-blue-500'
                    } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                  />
                  
                  <select
                    value={editData.priority}
                    onChange={(e) => handleInputChange('priority', e.target.value)}
                    className={`px-3 py-2 rounded-lg border transition-colors ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-400' 
                        : 'bg-white border-gray-300 focus:border-blue-500'
                    } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>
            ) : (
              // View Mode
              <div>
                <h3 className={`font-semibold text-lg transition-all duration-200 ${
                  task.completed 
                    ? `line-through ${darkMode ? 'text-gray-500' : 'text-gray-500'}` 
                    : darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {task.title}
                </h3>
                
                {task.description && (
                  <p className={`mt-1 text-sm transition-all duration-200 ${
                    task.completed 
                      ? `line-through ${darkMode ? 'text-gray-600' : 'text-gray-400'}` 
                      : darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {task.description}
                  </p>
                )}

                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  <span className={`px-2 py-1 text-xs rounded-full border ${
                    darkMode ? priorityColorsDark[task.priority] : priorityColors[task.priority]
                  }`}>
                    {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority
                  </span>

                  {task.dueDate && (
                    <span className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
                      isOverdue 
                        ? darkMode ? 'bg-red-900/30 text-red-300' : 'bg-red-100 text-red-700'
                        : darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'
                    }`}>
                      <Calendar size={12} />
                      {formatDate(task.dueDate)}
                      {isOverdue && !task.completed && ' (Overdue)'}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex-shrink-0 flex items-center gap-1">
            {isEditing ? (
              <>
                <button
                  onClick={handleSave}
                  className={`p-2 rounded-lg transition-all duration-200 hover:scale-110 ${
                    darkMode 
                      ? 'text-green-400 hover:bg-green-400/10' 
                      : 'text-green-600 hover:bg-green-50'
                  }`}
                >
                  <Save size={16} />
                </button>
                <button
                  onClick={() => onCancel()}
                  className={`p-2 rounded-lg transition-all duration-200 hover:scale-110 ${
                    darkMode 
                      ? 'text-gray-400 hover:bg-gray-400/10' 
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <X size={16} />
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => onEdit(task.id)}
                  className={`p-2 rounded-lg transition-all duration-200 hover:scale-110 opacity-0 group-hover:opacity-100 ${
                    darkMode 
                      ? 'text-blue-400 hover:bg-blue-400/10' 
                      : 'text-blue-600 hover:bg-blue-50'
                  }`}
                >
                  <Edit3 size={16} />
                </button>
                <button
                  onClick={() => onDelete(task.id)}
                  className={`p-2 rounded-lg transition-all duration-200 hover:scale-110 opacity-0 group-hover:opacity-100 ${
                    darkMode 
                      ? 'text-red-400 hover:bg-red-400/10' 
                      : 'text-red-600 hover:bg-red-50'
                  }`}
                >
                  <Trash2 size={16} />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
