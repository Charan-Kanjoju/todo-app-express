import express from "express";
import todoRoutes from "./routes/todo.routes";
 
const app = express();
 
app.use(express.json());
 
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Todo API is running",
    endpoints: {
      getAll: "GET /api/todos",
      getById: "GET /api/todos/:id",
      create: "POST /api/todos",
      update: "PUT /api/todos/:id",
      delete: "DELETE /api/todos/:id"
    }
  });
});
 
app.use("/api/todos", todoRoutes);
 
export default app;
 