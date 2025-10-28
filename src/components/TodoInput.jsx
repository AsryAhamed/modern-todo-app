import { useState } from 'react';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * TodoInput Component
 * Input field for adding new tasks
 */
const TodoInput = ({ onAdd }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim());
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="relative flex items-center gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
          className="flex-1 px-5 py-3.5 rounded-2xl bg-white/60 dark:bg-gray-800/60 
                   backdrop-blur-sm border border-gray-200 dark:border-gray-700
                   focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:focus:ring-indigo-500
                   focus:border-transparent transition-all duration-300
                   text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500
                   shadow-sm hover:shadow-md"
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="px-5 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 
                   hover:from-indigo-600 hover:to-purple-600 text-white font-medium
                   shadow-lg hover:shadow-xl transition-all duration-300
                   flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">Add</span>
        </motion.button>
      </div>
    </form>
  );
};

export default TodoInput;