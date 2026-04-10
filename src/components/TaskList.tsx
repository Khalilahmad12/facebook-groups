import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Circle, Plus, ExternalLink, Trash2 } from 'lucide-react';

interface TaskItem {
  id: string;
  title: string;
  link: string;
  isMarked: boolean;
  category: string;
}

const INITIAL_TASKS: TaskItem[] = [
  { id: '1', title: 'Explore the Digital Frontier', link: '#', isMarked: false, category: 'EXPLORATION' },
  { id: '2', title: 'Master the Art of Minimalist Design', link: '#', isMarked: false, category: 'DESIGN' },
  { id: '3', title: 'Build Scalable Architectures', link: '#', isMarked: false, category: 'ENGINEERING' },
  { id: '4', title: 'Understand Human-Computer Interaction', link: '#', isMarked: false, category: 'UX' },
];

export default function TaskList() {
  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('ak-tasks') : null;
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState('GENERAL');

  useEffect(() => {
    localStorage.setItem('ak-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const categories = ['ALL', ...new Set(tasks.map(task => task.category))];

  const addTask = (e: FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    
    const newTask: TaskItem = {
      id: Math.random().toString(36).substr(2, 9),
      title: newTaskTitle,
      link: '#',
      isMarked: false,
      category: newTaskCategory.toUpperCase() || 'GENERAL'
    };
    
    setTasks([newTask, ...tasks]);
    setNewTaskTitle('');
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  // Filter and then reorder tasks
  const filteredTasks = selectedCategory === 'ALL' 
    ? tasks 
    : tasks.filter(task => task.category === selectedCategory);

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (a.isMarked === b.isMarked) return 0;
    return a.isMarked ? 1 : -1;
  });

  const toggleMark = (id: string) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, isMarked: !task.isMarked } : task
    ));
  };

  return (
    <section id="tasks" className="py-16 px-6 md:px-12 bg-slate-50 border-t border-slate-200">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <span className="text-[10px] font-bold tracking-widest uppercase text-indigo-500 mb-2 block">02 / TASK MANAGER</span>
            <h2 className="text-3xl md:text-4xl font-extrabold uppercase leading-none tracking-tight text-slate-900">
              Knowledge <span className="text-indigo-600">Archive</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm text-slate-500 font-medium">
            Manage your resources. Mark as complete to archive them at the bottom.
          </p>
        </div>

        {/* Add Task Form */}
        <form onSubmit={addTask} className="mb-12 p-6 bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input 
              type="text" 
              placeholder="Enter task title..." 
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              className="w-full px-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            />
          </div>
          <div className="w-full md:w-40">
            <input 
              type="text" 
              placeholder="Category" 
              value={newTaskCategory}
              onChange={(e) => setNewTaskCategory(e.target.value)}
              className="w-full px-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            />
          </div>
          <button 
            type="submit"
            className="px-6 py-2 bg-indigo-600 text-white text-sm font-bold rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" /> Add Task
          </button>
        </form>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1.5 text-[10px] font-bold tracking-widest uppercase border rounded-full transition-all ${
                selectedCategory === category 
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' 
                  : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          <AnimatePresence mode="popLayout">
            {sortedTasks.map((task, index) => (
              <motion.div
                key={task.id}
                layout
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className={`group flex items-center justify-between p-4 border-b border-slate-100 last:border-0 transition-colors ${
                  task.isMarked ? 'bg-slate-50/50' : 'hover:bg-indigo-50/30'
                }`}
              >
                <div className="flex items-center gap-4 flex-1">
                  <button 
                    onClick={() => toggleMark(task.id)}
                    className="flex-shrink-0 transition-transform hover:scale-110 active:scale-90"
                  >
                    {task.isMarked ? (
                      <CheckCircle2 className="w-5 h-5 text-indigo-500" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-300 group-hover:text-indigo-400" />
                    )}
                  </button>

                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold tracking-widest text-indigo-400 uppercase">
                      {task.category}
                    </span>
                    <h3 className={`text-sm md:text-base font-semibold tracking-tight transition-all ${
                      task.isMarked ? 'line-through text-slate-400' : 'text-slate-800'
                    }`}>
                      {task.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => deleteTask(task.id)}
                    className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <a 
                    href={task.link}
                    className={`p-2 rounded-lg border transition-all ${
                      task.isMarked 
                        ? 'border-slate-100 text-slate-300 cursor-not-allowed' 
                        : 'border-slate-200 text-slate-600 hover:bg-indigo-600 hover:text-white hover:border-indigo-600'
                    }`}
                    onClick={(e) => task.isMarked && e.preventDefault()}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {sortedTasks.length === 0 && (
            <div className="p-12 text-center text-slate-400 text-sm italic">
              No tasks found in this category.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
