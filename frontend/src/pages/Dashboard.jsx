import React, { useState, useEffect, useCallback } from 'react';
import { taskService } from '../services/taskService';
import TaskItem from '../components/TaskItem';
import toast from 'react-hot-toast';
import TaskForm from '../components/TaskForm';
import { LayoutDashboard, CheckCircle2, ListTodo, AlertCircle } from 'lucide-react';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [editingTask, setEditingTask] = useState(null);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = useCallback(async () => {
        try {
            const data = await taskService.getTasks();
            setTasks(data);
        } catch (err) {
            setError('Failed to load tasks.');
            toast.error('Failed to load tasks');
        } finally {
            setLoading(false);
        }
    }, []);

    const handleCreateTask = useCallback(async (taskData) => {
        const toastId = toast.loading('Creating task...');
        try {
            const data = await taskService.createTask(taskData);
            setTasks(prevTasks => [data, ...prevTasks]);
            toast.success('Task created successfully', { id: toastId });
        } catch (err) {
            toast.error('Failed to create task', { id: toastId });
            setError('Failed to create task.');
        }
    }, []);

    const handleUpdateTask = useCallback(async (taskData) => {
        if (!editingTask) return;
        const toastId = toast.loading('Updating task...');
        try {
            const data = await taskService.updateTask(editingTask._id, taskData);
            setTasks(prevTasks => prevTasks.map((t) => (t._id === data._id ? data : t)));
            setEditingTask(null);
            toast.success('Task updated', { id: toastId });
        } catch (err) {
            toast.error('Failed to update task', { id: toastId });
            setError('Failed to update task.');
        }
    }, [editingTask]);

    const handleToggleTask = useCallback(async (task) => {
        try {
            const data = await taskService.updateTask(task._id, {
                completed: !task.completed,
            });
            setTasks(prevTasks => prevTasks.map((t) => (t._id === data._id ? data : t)));
        } catch (err) {
            toast.error('Failed to toggle task status');
        }
    }, []);

    const handleDeleteTask = useCallback(async (id) => {
        if (!window.confirm('Are you sure you want to delete this task?')) return;
        const toastId = toast.loading('Deleting task...');
        try {
            await taskService.deleteTask(id);
            setTasks(prevTasks => prevTasks.filter((t) => t._id !== id));
            toast.success('Task deleted', { id: toastId });
        } catch (err) {
            toast.error('Failed to delete task', { id: toastId });
        }
    }, []);

    const completedCount = tasks.filter(t => t.completed).length;

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                        <LayoutDashboard className="w-8 h-8 text-indigo-600" />
                        Task Dashboard
                    </h1>
                    <p className="mt-2 text-slate-500">Manage your daily goals and activities.</p>
                </div>
                
                <div className="flex gap-4">
                    <div className="bg-white px-5 py-3 rounded-2xl border border-slate-200 shadow-sm">
                        <div className="flex items-center gap-3 text-slate-600">
                            <ListTodo className="w-5 h-5 text-indigo-500" />
                            <div>
                                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Tasks</p>
                                <p className="text-xl font-bold text-slate-900 leading-none mt-1">{tasks.length}</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white px-5 py-3 rounded-2xl border border-slate-200 shadow-sm">
                        <div className="flex items-center gap-3 text-slate-600">
                            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                            <div>
                                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Completed</p>
                                <p className="text-xl font-bold text-slate-900 leading-none mt-1">{completedCount}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {error && (
                <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl flex items-start gap-3 text-sm font-medium">
                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <p>{error}</p>
                </div>
            )}

            <div className="grid md:grid-cols-3 gap-8 items-start">
                <div className="md:col-span-1 sticky top-24">
                    <TaskForm 
                        onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
                        initialData={editingTask}
                        onCancel={() => setEditingTask(null)}
                    />
                </div>

                <div className="md:col-span-2 space-y-4">
                    {tasks.length === 0 ? (
                        <div className="text-center py-16 bg-white border border-dashed border-slate-300 rounded-3xl">
                            <ListTodo className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                            <h3 className="text-lg font-medium text-slate-900">No tasks yet</h3>
                            <p className="text-slate-500 mt-1">Add a task on the left to get started.</p>
                        </div>
                    ) : (
                        tasks.map((task) => (
                            <TaskItem
                                key={task._id}
                                task={task}
                                onToggle={handleToggleTask}
                                onDelete={handleDeleteTask}
                                onEdit={(task) => {
                                    setEditingTask(task);
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                            />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
