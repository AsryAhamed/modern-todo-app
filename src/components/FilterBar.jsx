import { motion } from 'framer-motion';

/**
 * FilterBar Component
 * Segmented control for filtering tasks
 */
const FilterBar = ({ filter, setFilter, stats }) => {
  const filters = [
    { id: 'all', label: 'All', count: stats.total },
    { id: 'active', label: 'Active', count: stats.active },
    { id: 'completed', label: 'Completed', count: stats.completed },
  ];

  return (
    <div className="flex items-center justify-center mb-6">
      <div className="inline-flex bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm 
                    rounded-2xl p-1.5 border border-gray-200 dark:border-gray-700 
                    shadow-lg">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className="relative px-6 py-2.5 rounded-xl font-medium text-sm transition-all duration-300"
          >
            {filter === f.id && (
              <motion.div
                layoutId="activeFilter"
                className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 
                         rounded-xl shadow-md"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span
              className={`relative z-10 transition-colors duration-300 ${
                filter === f.id
                  ? 'text-white'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
              }`}
            >
              {f.label}
              <span className="ml-1.5 text-xs opacity-75">({f.count})</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterBar;