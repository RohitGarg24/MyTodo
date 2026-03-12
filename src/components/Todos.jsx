import { useSelector, useDispatch } from "react-redux";
import { modifyTodo, removeTodo } from "../redux/slices/todoSlice";
import { Link } from "react-router-dom";

const Todos = () => {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  return (
    <div className="p-4">
      <div className="flex justify-between align-middle">
        <span className="font-semibold text-2xl">My Todos</span>

        <Link
          to="/addTodo"
          className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block"
        >
          Add New Todo
        </Link>
      </div>

      <ul>
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex justify-between items-center p-2 border-b"
          >
            <div className="text-black">{todo.title}</div>
            <Link
              to={`/addTodo/${todo.id}`} // ← Edit mode with todoId
              className="px-2 py-1 rounded text-sm bg-gray-800 text-gray-50 hover:bg-gray-900"
            >
              View
            </Link>
            <div
              className={`${
                todo.completed ? "text-green-500" : "text-red-500"
              }`}
            >
              {todo.completed ? "Task Completed" : "Task Incomplete"}
            </div>

            <button
              onClick={() => {
                dispatch(
                  modifyTodo({
                    id: todo.id,
                    text: todo.text,
                    completed: !todo.completed, // Toggle both ways
                  }),
                );
              }}
              className={`px-2 py-1 rounded text-sm ${
                todo.completed
                  ? "bg-red-500 text-white hover:bg-red-600"
                  : "bg-green-500 text-white hover:bg-green-600"
              }`}
            >
              {todo.completed ? "Undo" : "✓ Complete"}
            </button>

            <button
              onClick={() => dispatch(removeTodo(todo.id))}
              className="px-2 py-1 rounded text-sm bg-red-500 text-white hover:bg-red-600 "
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todos;
