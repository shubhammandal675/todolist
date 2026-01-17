import { CircleCheckBig } from "lucide-react";
import { Trash2 } from 'lucide-react';
import { CirclePlus } from "lucide-react";
import { useState } from "react";

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [todo, setTodo] = useState("");
  const [showAddbox, setShowAddbox] = useState(false);

  function addtodos() {
    if (todo.trim() === "") return;

    setTodos([...todos, { text: todo, completed: false }]);
    setTodo("");
  }

  function deleteTodo(index) {
    setTodos(todos.filter((_, i) => i !== index));
  }

  function completeTodo(index) {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  }

  return (
    <div className="container">
      <div className="main">

        <div className="task">
          <div>
            <h2>Today’s Task</h2>
            <p>Wednesday, 11 May</p>
          </div>

          <button
            className="add-btn"
            onClick={() => setShowAddbox(!showAddbox)}
          >
            + New Task
          </button>
        </div>

        {showAddbox && (
          <div className="overall">
            <input
              className="inttext"
              type="text"
              value={todo}
              onChange={(e) => setTodo(e.target.value)}
            />
            <button className="add-btn" onClick={addtodos}>
              <CirclePlus size={18} /> Add
            </button>
          </div>
        )}

        <ul className="list">
          {todos.map((task, index) => (
            <li
              key={index}
              className="task-card"
            >
              <div className="task-info">
                <h3
                  style={{
                    textDecoration: task.completed ? "line-through" : "none",
                  }}
                >
                  {task.text}
                </h3>
              </div>

              <div className="task-actions">
                <button
                  className="circle1"
                  onClick={() => completeTodo(index)}
                >
                  <CircleCheckBig  size={15}/>
                </button>

                <button
                
                  className="circle2 "
                 
                  onClick={() => deleteTodo(index)}
                >
                  <Trash2  size={15}/>
                </button>
              </div>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}


// const res = fetch('https://jsonplaceholder.typicode.com/todos/1')
//   .then(response => response.json())
//   .then(json => {
//     const entireArray = [];
//     entireArray.push(setUsers(json));
//     setUsers(json)
//   });

// Source - https://stackoverflow.com/q
// Posted by Karl Max Jander, modified by community. See post 'Timeline' for change history
// Retrieved 2026-01-17, License - CC BY-SA 4.0


