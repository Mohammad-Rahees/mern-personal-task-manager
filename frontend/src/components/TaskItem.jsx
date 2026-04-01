import React, { memo } from 'react';
import { Pencil, Trash2, CheckCircle2, Circle } from 'lucide-react';

const TaskItem = memo(({ task, onToggle, onDelete, onEdit }) => {
    return (
        <div className={`p-5 rounded-2xl border transition-all duration-300 ease-in-out ${
            task.completed 
                ? 'bg-slate-50 border-slate-200' 
                : 'bg-white border-slate-200 hover:border-indigo-300 hover:shadow-md'
        }`}>
            <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                    <button 
                        onClick={() => onToggle(task)}
                        className={`mt-0.5 flex-shrink-0 transition-colors ${
                            task.completed ? 'text-indigo-600' : 'text-slate-400 hover:text-indigo-500'
                        }`}
                    >
                        {task.completed ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                    </button>
                    
                    <div className="flex-1 min-w-0">
                        <h4 className={`text-base font-semibold truncate transition-colors ${
                            task.completed ? 'text-slate-500 line-through' : 'text-slate-900'
                        }`}>
                            {task.title}
                        </h4>
                        {task.description && (
                            <p className={`mt-1 text-sm line-clamp-2 ${
                                task.completed ? 'text-slate-400' : 'text-slate-600'
                            }`}>
                                {task.description}
                            </p>
                        )}
                        <span className="block mt-2 text-xs font-medium text-slate-400">
                            {new Date(task.createdAt).toLocaleDateString(undefined, {
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                            })}
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-1 opacity-0 hover:opacity-100 transition-opacity md:opacity-100">
                    <button
                        onClick={() => onEdit(task)}
                        className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-slate-100 rounded-lg transition-colors"
                        title="Edit task"
                    >
                        <Pencil className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => onDelete(task._id)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        title="Delete task"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
});

export default TaskItem;
