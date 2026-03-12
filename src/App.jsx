import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import AddTodo from "./components/AddTodo";
import Todos from "./components/Todos";

function App() {
  return (
    <>
      <div className="min-h-screen bg-[url('./assets/background.jpg')] bg-cover bg-center bg-no-repeat">
        <Routes>
          <Route path="/" element={<Todos />} />
          <Route path="/addTodo/:todoId?" element={<AddTodo />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
