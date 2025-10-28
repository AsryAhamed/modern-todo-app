import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, ArrowUp } from 'lucide-react';
import { useLocalStorage } from './hooks/useLocalStorage';
import ThemeToggle from './components/ThemeToggle';
import TodoInput from './components/TodoInput';
import FilterBar from './components/FilterBar';
import TodoList from './components/TodoList';

/**
 * Main App Component
 * Manages the entire To-Do application state and logic
 */
function App() {
  // State management
  const [todos, setTodos] = useLocalStorage('todoAppData', []);
  const [filter, setFilter] = useState('all');
  const [isDark, setIsDark] = useLocalStorage('theme', false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [toast, setToast] = useState(null);

  // Apply dark mode class to document
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Handle scroll visibility for scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 200);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Show toast notification
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Add new todo
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTodos([newTodo, ...todos]);
    showToast('Task added successfully!');
  };

  // Toggle todo completion
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Delete todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
    showToast('Task deleted', 'deleted');
  };

  // Edit todo
  const editTodo = (id, newText) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
    showToast('Task updated!');
  };

  // Clear all completed todos
  const clearCompleted = () => {
    const completedCount = todos.filter((t) => t.completed).length;
    if (completedCount > 0) {
      setTodos(todos.filter((todo) => !todo.completed));
      showToast(`${completedCount} completed task${completedCount > 1 ? 's' : ''} cleared`, 'deleted');
    }
  };

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter todos based on current filter
  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter((todo) => !todo.completed);
      case 'completed':
        return todos.filter((todo) => todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  // Calculate statistics
  const stats = useMemo(
    () => ({
      total: todos.length,
      active: todos.filter((t) => !t.completed).length,
      completed: todos.filter((t) => t.completed).length,
    }),
    [todos]
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 
                  dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 
                  transition-colors duration-500 py-8 px-4">
      {/* Theme Toggle - Fixed Position */}
      <div className="fixed top-6 right-6 z-50">
        <ThemeToggle isDark={isDark} toggleTheme={() => setIsDark(!isDark)} />
      </div>

      {/* Main Container */}
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-indigo-600 to-purple-600 
                       dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
            My Tasks
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Organize your day, one task at a time
          </p>
        </motion.div>

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="bg-white/40 dark:bg-gray-800/40 backdrop-blur-xl rounded-3xl 
                   shadow-2xl border border-white/20 dark:border-gray-700/20 p-8"
        >
          {/* Input Section */}
          <TodoInput onAdd={addTodo} />

          {/* Filter Bar */}
          <FilterBar filter={filter} setFilter={setFilter} stats={stats} />

          {/* Todo List */}
          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />

          {/* Clear Completed Button */}
          {stats.completed > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 flex justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={clearCompleted}
                className="px-6 py-2.5 rounded-xl bg-red-500/10 dark:bg-red-500/20 
                         text-red-600 dark:text-red-400 font-medium
                         hover:bg-red-500/20 dark:hover:bg-red-500/30
                         border border-red-200 dark:border-red-800
                         transition-all duration-300 flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Clear Completed ({stats.completed})
              </motion.button>
            </motion.div>
          )}
        </motion.div>

        {/* Footer Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400"
        >
          {stats.active} active task{stats.active !== 1 ? 's' : ''} remaining
        </motion.div>
      </div>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 p-3 rounded-full 
                     bg-gradient-to-r from-indigo-500 to-purple-500 
                     text-white shadow-lg hover:shadow-xl 
                     transition-all duration-300 z-50"
          >
            <ArrowUp className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50"
          >
            <div
              className={`px-6 py-3 rounded-2xl shadow-lg backdrop-blur-sm border ${
                toast.type === 'deleted'
                  ? 'bg-red-500/90 border-red-600 text-white'
                  : 'bg-emerald-500/90 border-emerald-600 text-white'
              }`}
            >
              {toast.message}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;