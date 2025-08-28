import { Todo } from "../models/todo.js";
import { redisClient } from "../utils/redis.js"; // Perbaiki import ini

export const createTodo = async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const existingTodo = await Todo.findOne({ title });
    if (existingTodo) {
      return res.status(409).json({
        success: false,
        message: "Todo with this title already exists",
      });
    }

    const todo = await Todo.create({ title, description });

    // Hapus cache todos setelah membuat todo baru
    await redisClient.del("todos");

    return res.status(201).json({
      success: true,
      message: "Todo created successfully",
      data: todo,
    });
  } catch (error) {
    console.error("Error creating todo:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getAllTodos = async (req, res) => {
  try {
    // Cek cache Redis terlebih dahulu
    const cachedTodos = await redisClient.get("todos");

    if (cachedTodos) {
      console.log("Serving todos from cache");
      return res.status(200).json({
        success: true,
        message: "Todos fetched successfully from cache",
        data: JSON.parse(cachedTodos),
        source: "cache",
      });
    }

    // Jika tidak ada cache, ambil dari database
    console.log("Serving todos from database");
    const todos = await Todo.find();

    // Simpan ke cache Redis dengan TTL 5 menit (300 detik)
    await redisClient.setex("todos", 300, JSON.stringify(todos));

    return res.status(200).json({
      success: true,
      message: "Todos fetched successfully from database",
      data: todos,
      source: "database",
    });
  } catch (error) {
    console.error("Error fetching todos:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const updateTodo = async (req, res) => {
  try {
    const todoId = req.params.id;

    const { title, description } = req.body;
    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const todo = await Todo.findByIdAndUpdate(
      todoId,
      { title, description },
      { new: true }
    );
    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    // Hapus cache todos setelah update
    await redisClient.del("todos");

    return res.status(200).json({
      success: true,
      message: "Todo updated successfully",
      data: todo,
    });
  } catch (error) {
    console.error("Error updating todo:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const deleteTodo = async (req, res) => {
  try {
    const todoId = req.params.id;

    const todo = await Todo.findByIdAndDelete(todoId);
    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    // Hapus cache todos setelah delete
    await redisClient.del("todos");

    return res.status(200).json({
      success: true,
      message: "Todo deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting todo:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
