import { Edit, Trash, Check, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

/**
 * TodoItem Component
 * Individual task item with edit/delete/complete actions
 */
const TodoItem = ({ todo, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    if (editText.trim() && editText !== todo.text) {
      onEdit(todo.id, editText.trim());
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.3 }}
      className="group bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm 
               rounded-xl p-4 border border-gray-200 dark:border-gray-700
               hover:shadow-lg transition-all duration-300 shadow-sm"
    >
      <div className="flex items-center gap-3">
        {/* Checkbox */}
        <button
          onClick={() => onToggle(todo.id)}
          className={`flex-shrink-0 w-6 h-6 rounded-lg border-2 transition-all duration-300
                   flex items-center justify-center ${
                     todo.completed
                       ? 'bg-gradient-to-r from-emerald-500 to-teal-500 border-transparent'
                       : 'border-gray-300 dark:border-gray-600 hover:border-indigo-400 dark:hover:border-indigo-500'
                   }`}
        >
          {todo.completed && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            >
              <Check className="w-4 h-4 text-white" strokeWidth={3} />
            </motion.div>
          )}
        </button>

        {/* Task text or edit input */}
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleEdit();
              if (e.key === 'Escape') handleCancel();
            }}
            className="flex-1 px-3 py-1.5 rounded-lg bg-white dark:bg-gray-700 
                     border border-indigo-300 dark:border-indigo-600
                     focus:outline-none focus:ring-2 focus:ring-indigo-400
                     text-gray-800 dark:text-gray-100"
            autoFocus
          />
        ) : (
          <span
            className={`flex-1 text-gray-800 dark:text-gray-100 transition-all duration-300 ${
              todo.completed
                ? 'line-through opacity-50'
                : ''
            }`}
          >
            {todo.text}
          </span>
        )}

        {/* Action buttons */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {isEditing ? (
            <>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleEdit}
                className="p-1.5 rounded-lg hover:bg-emerald-100 dark:hover:bg-emerald-900/30 
                         text-emerald-600 dark:text-emerald-400 transition-colors"
              >
                <Check className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleCancel}
                className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 
                         text-gray-600 dark:text-gray-400 transition-colors"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </>
          ) : (
            <>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsEditing(true)}
                className="p-1.5 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900/30 
                         text-indigo-600 dark:text-indigo-400 transition-colors"
              >
                <Edit className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onDelete(todo.id)}
                className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 
                         text-red-600 dark:text-red-400 transition-colors"
              >
                <Trash className="w-4 h-4" />
              </motion.button>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default TodoItem;