import Task from '../models/taskModel.js';

// @desc    Get all tasks
// @route   GET /api/tasks
// @access  Private
export const getTasks = async (req, res, next) => {
    try {
        const tasks = await Task.find({ user: req.user._id });
        res.status(200).json(tasks);
    } catch (error) {
        next(error);
    }
};

// @desc    Get single task
// @route   GET /api/tasks/:id
// @access  Private
export const getTaskById = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);
        
        if (task) {
            if (task.user.toString() !== req.user._id.toString()) {
                res.status(401);
                throw new Error('Not authorized to access this task');
            }
            res.status(200).json(task);
        } else {
            res.status(404);
            throw new Error('Task not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Create a task
// @route   POST /api/tasks
// @access  Private
export const createTask = async (req, res, next) => {
    try {
        const { title, description, completed } = req.body;

        const task = await Task.create({
            user: req.user._id,
            title,
            description,
            completed
        });

        res.status(201).json(task);
    } catch (error) {
        next(error);
    }
};

// @desc    Update a task
// @route   PUT /api/tasks/:id
// @access  Private
export const updateTask = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (task) {
            if (task.user.toString() !== req.user._id.toString()) {
                res.status(401);
                throw new Error('Not authorized to update this task');
            }

            task.title = req.body.title || task.title;
            task.description = req.body.description !== undefined ? req.body.description : task.description;
            task.completed = req.body.completed !== undefined ? req.body.completed : task.completed;

            const updatedTask = await task.save();
            res.status(200).json(updatedTask);
        } else {
            res.status(404);
            throw new Error('Task not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
export const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (task) {
            if (task.user.toString() !== req.user._id.toString()) {
                res.status(401);
                throw new Error('Not authorized to delete this task');
            }

            await task.deleteOne();
            res.status(200).json({ message: 'Task removed' });
        } else {
            res.status(404);
            throw new Error('Task not found');
        }
    } catch (error) {
        next(error);
    }
};
