import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, toggleTodo, removeTodo } from "./features/todoSlice";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SaveIcon from "@mui/icons-material/Save";

export default function App() {
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const todos = useSelector((state) => state.todos.items);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim()) {
      dispatch(addTodo(text));
      setText("");
    }
  };

  const handleEdit = (id, currentText) => {
    setEditingId(id);
    setEditText(currentText);
  };

  const handleSave = (id) => {
    if (editText.trim()) {
      dispatch(removeTodo(id));
      dispatch(addTodo(editText));
      setEditingId(null);
      setEditText("");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-6">
      <div className="bg-white p-6 rounded-2xl shadow-2xl w-full h-[600px] max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* بخش افزودن تسک */}
        <div className="flex flex-col justify-center">
          <h1 className="text-4xl font-extrabold mb-6 text-center text-green-600 drop-shadow-sm">
            ✅ Todo App
          </h1>
          <div className="flex gap-2">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleAdd();
              }}
              className="flex-1 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-400 focus:outline-none shadow-sm"
              placeholder="Type your task..."
            />
            <button
              onClick={handleAdd}
              className="bg-green-500 text-white px-5 py-2 rounded-lg shadow-md hover:bg-green-600 transition-all duration-300 hover:scale-105"
            >
              Add
            </button>
          </div>
        </div>

        {/* بخش نمایش لیست */}
        <div className="bg-gray-50 p-6 rounded-2xl shadow-inner flex flex-col h-[520px] border border-gray-200">
          <h2 className="text-2xl font-bold mb-4 text-center text-gray-700 border-b pb-2">
            📋 Todo List
          </h2>
          <ul className="space-y-4 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-green-400 scrollbar-track-gray-100">
            {todos.map((todo, index) => (
              <li
                key={todo.id}
                className={`flex items-center justify-between p-4 h-[130px] rounded-xl shadow-md border hover:shadow-lg hover:scale-[1.01] transition-all duration-300 ${
                  index % 2 === 0
                    ? "bg-gradient-to-r from-green-50 to-white"
                    : "bg-gradient-to-r from-white to-gray-50"
                }`}
              >
                {editingId === todo.id ? (
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="flex-1 h-[105px] border border-gray-300 rounded-lg p-2 mr-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                  />
                ) : (
                  <span
                    onClick={() => dispatch(toggleTodo(todo.id))}
                    className={`flex-1 cursor-pointer whitespace-normal break-words text-gray-800 ${
                      todo.completed
                        ? "line-through text-gray-400"
                        : "hover:text-green-600"
                    }`}
                  >
                    {todo.text}
                  </span>
                )}

                {/* دکمه‌ها با آیکون‌های متریال */}
                <div className="flex flex-col gap-2 ml-2 shrink-0">
                  {editingId === todo.id ? (
                    <button
                      onClick={() => handleSave(todo.id)}
                      className="bg-green-100 text-green-600 p-2 rounded-full hover:bg-green-200 transition-all duration-300 transform hover:scale-110"
                    >
                      <SaveIcon fontSize="small" />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleEdit(todo.id, todo.text)}
                      className="bg-blue-100 text-blue-600 p-2 rounded-full hover:bg-blue-200 transition-all duration-300 transform hover:scale-110"
                    >
                      <EditIcon fontSize="small" />
                    </button>
                  )}
                  <button
                    onClick={() => dispatch(removeTodo(todo.id))}
                    className="bg-red-100 text-red-600 p-2 rounded-full hover:bg-red-200 transition-all duration-300 transform hover:scale-110"
                  >
                    <DeleteIcon fontSize="small" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
