import Todo from '../models/ToDo.js'

// GET /api/todos
export const getTodos = async (req, res) => {
    try {
        const todos = await Todo.find().sort({ createdAt: -1 });
        res.json(todos);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};

// POST /api/todos
export const createTodo = async (req, res) => {
    try {
        const { text } = req.body;
        if (!text) return res.status(400).json({ message: "Text is required" });

        const newTodo = new Todo({ text });
        await newTodo.save();
        res.status(201).json(newTodo);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};

// PUT /api/todos/:id 
export const updateTodo = async (req, res) => {
    try {
        const updated = await Todo.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updated) return res.status(404).json({ message: 'Todo Not Found' });
        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// DELETE /api/todos/:id
export const deleteTodo = async (req, res) => {
    try {
        const deleted = await Todo.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'Todo Not Found' });
        res.json({ message: 'Todo deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
