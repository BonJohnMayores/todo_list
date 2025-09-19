import React, { useState } from "react";
import "./TodoList.css";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [headingInput, setHeadingInput] = useState("");
  const [listInputs, setListInputs] = useState({});

  // Add new heading
  const handleAddTodo = () => {
    if (headingInput.trim() !== "") {
      setTodos([...todos, { heading: headingInput, lists: [] }]);
      setHeadingInput("");
    }
  };

  // Delete heading with its lists
  const handleDeleteTodo = (index) => {
    const newTodos = [...todos];
    newTodos.splice(index, 1);
    setTodos(newTodos);
  };

  // Handle list input change
  const handleListInputChange = (index, value) => {
    setListInputs({ ...listInputs, [index]: value });
  };

  // Add list under heading
  const handleAddList = (index) => {
    if (listInputs[index] && listInputs[index].trim() !== "") {
      const newTodos = [...todos];
      newTodos[index].lists.push(listInputs[index]);
      setTodos(newTodos);
      setListInputs({ ...listInputs, [index]: "" });
    }
  };

  return (
    <div className="todo-container">
      <h1>My Todo List</h1>

      {/* Input for heading */}
      <div className="input-container">
        <input
          type="text"
          placeholder="Enter heading"
          value={headingInput}
          onChange={(e) => setHeadingInput(e.target.value)}
        />
        <button onClick={handleAddTodo} className="btn-green">
          Add Heading
        </button>
      </div>

      {/* Display todo cards */}
      <div className="todo-main">
        {todos.map((todo, index) => (
          <div key={index} className="todo-card">
            <div className="card-header">
              <h3>{todo.heading}</h3>
              <button
                className="btn-green delete-btn"
                onClick={() => handleDeleteTodo(index)}
              >
                Delete Heading
              </button>
            </div>

            {/* List display */}
            <ul>
              {todo.lists.map((item, listIndex) => (
                <li key={listIndex}>{item}</li>
              ))}
            </ul>

            {/* Add list form */}
            <div className="add-list">
              <input
                type="text"
                placeholder="Add List"
                value={listInputs[index] || ""}
                onChange={(e) =>
                  handleListInputChange(index, e.target.value)
                }
              />
              <button
                onClick={() => handleAddList(index)}
                className="btn-green"
              >
                Add List
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoList;
