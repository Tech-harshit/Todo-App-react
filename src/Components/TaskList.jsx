// Task List Component
import { Circle, Edit2, Trash2, CheckCircle } from "lucide-react"; 
import TaskItem from "./TaskItem";

// import any other icons you use here


const TaskList = ({ 
  tasks, 
  onToggleComplete, 
  onEditTask, 
  onDeleteTask, 
  onSaveTask, 
  onCancelEdit, 
  editingId, 
  darkMode 
}) => {
  if (tasks.length === 0) {
    return (
      <div className={`text-center py-12 ${
        darkMode ? 'text-gray-400' : 'text-gray-500'
      }`}>
        <Circle size={48} className="mx-auto mb-4 opacity-50" />
        <p className="text-lg">No tasks found</p>
        <p className="text-sm mt-1">Add a new task to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task, index) => (
        <div
          key={task.id}
          className="animate-in slide-in-from-left-5 fade-in"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <TaskItem
            task={task}
            onToggleComplete={onToggleComplete}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
            onSave={onSaveTask}
            onCancel={onCancelEdit}
            editingId={editingId}
            darkMode={darkMode}
          />
        </div>
      ))}
    </div>
  );
};

export default TaskList;