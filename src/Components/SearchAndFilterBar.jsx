// Search and Filter Bar Component
import { Search, Filter } from "lucide-react";

const SearchAndFilterBar = ({ 
  searchTerm, 
  onSearchChange, 
  filter, 
  onFilterChange, 
  darkMode 
}) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      {/* Search Input */}
      <div className="relative flex-1">
        <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${
          darkMode ? 'text-gray-400' : 'text-gray-500'
        }`} size={20} />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search tasks..."
          className={`w-full pl-10 pr-4 py-3 rounded-lg border transition-all duration-200 ${
            darkMode 
              ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400' 
              : 'bg-white border-gray-300 focus:border-blue-500 placeholder-gray-500'
          } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
        />
      </div>

      {/* Filter Dropdown */}
      <div className="relative">
        <Filter className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${
          darkMode ? 'text-gray-400' : 'text-gray-500'
        }`} size={20} />
        <select
          value={filter}
          onChange={(e) => onFilterChange(e.target.value)}
          className={`pl-10 pr-8 py-3 rounded-lg border transition-all duration-200 appearance-none cursor-pointer ${
            darkMode 
              ? 'bg-gray-800 border-gray-600 text-white focus:border-blue-400' 
              : 'bg-white border-gray-300 focus:border-blue-500'
          } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
        >
          <option value="all">All Tasks</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
          <option value="overdue">Overdue</option>
          <option value="high">High Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="low">Low Priority</option>
        </select>
      </div>
    </div>
  );
};

export default SearchAndFilterBar;