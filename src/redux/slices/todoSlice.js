import { createSlice, current, nanoid } from "@reduxjs/toolkit";

const initialState = {
  todos: (() => {
    try {
      const stored = localStorage.getItem("todos");
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error("Failed to parse todos from localStorage:", error);
      return []; // Fallback to empty array
    }
  })(),
};

export const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const todo = {
        id: nanoid(),
        title: action.payload.title,
        text: action.payload.text,
        completed: false,
      };
      state.todos.push(todo);
      localStorage.setItem("todos", JSON.stringify(current(state.todos)));
    },
    removeTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload);
      localStorage.setItem("todos", JSON.stringify(state.todos));
    },
    // modifyTodo: (state, action) => {
    //   let todoIndex = state.todos.findIndex(
    //     (todo) => todo.id === action.payload.id,
    //   );
    //   if (todoIndex) {
    //     state.todos[todoIndex] = {
    //       ...state.todos[todoIndex],
    //       ...action.payload,
    //     };
    //   }
    // },
    modifyTodo: (state, action) => {
      // const todo = state.todos.find((todo) => todo.id === action.payload.id);
      // if (todo) {
      //   todo.text = action.payload.text;
      //   todo.completed = action.payload.completed;
      // }
      // localStorage.setItem("todos", JSON.stringify(current(state.todos)));
      const todoIndex = state.todos.findIndex(
        (todo) => todo.id === action.payload.id,
      );
      if (todoIndex !== -1) {
        state.todos[todoIndex] = {
          // ← Replace entire object (Immer safe)
          ...state.todos[todoIndex],
          ...action.payload,
        };
      }
      localStorage.setItem("todos", JSON.stringify(current(state.todos)));
    },
  },
});
export const { addTodo, removeTodo, modifyTodo } = todoSlice.actions;
export default todoSlice.reducer;
