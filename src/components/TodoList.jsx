import { AnimatePresence } from 'framer-motion';
import { motion } from 'framer-motion';
import TodoItem from './TodoItem';
import { ClipboardList } from 'lucide-react';

/**
 * TodoList Component
 * Displays list of tasks or empty state
 */
const TodoList = ({ todos, onToggle, onDelete, onEdit }) => {
  if (todos.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-16 px-4"
      >
        <div className="w-24 h-24 mb-6 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 
                      dark:from-indigo-900/30 dark:to-purple-900/30 flex items-center justify-center">
          <ClipboardList className="w-12 h-12 text-indigo-400 dark:text-indigo-500" />
        </div>
        <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
          No tasks yet
        </h3>
        <p className="text-gray-500 dark:text-gray-400 text-center max-w-sm">
          Add your first task above to get started organizing your day!
        </p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-3">
      <AnimatePresence mode="popLayout">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default TodoList;