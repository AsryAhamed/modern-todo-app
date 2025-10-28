import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * ThemeToggle Component
 * Toggles between light and dark mode
 */
const ThemeToggle = ({ isDark, toggleTheme }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className="p-2.5 rounded-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm 
                 border border-gray-200 dark:border-gray-700 shadow-lg
                 hover:shadow-xl transition-shadow duration-300"
      aria-label="Toggle theme"
    >
      <motion.div
        initial={{ rotate: 0 }}
        animate={{ rotate: isDark ? 180 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {isDark ? (
          <Moon className="w-5 h-5 text-indigo-400" />
        ) : (
          <Sun className="w-5 h-5 text-amber-500" />
        )}
      </motion.div>
    </motion.button>
  );
};

export default ThemeToggle;