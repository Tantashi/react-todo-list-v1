import './scss/App.scss';
import IconDelete from './assets/icon-delete.svg';
import { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [removingIds, setRemovingIds] = useState([]);

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: input.trim(),
      completed: false,
    };

    setTodos((prev) => [newTodo, ...prev]);
    setInput('');
  };

  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDelete = (id) => {
    setRemovingIds((prev) => [...prev, id]);
    setTimeout(() => {
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
      setRemovingIds((prev) => prev.filter((item) => item !== id));
    }, 300);
  };

  return (
    <div className="App">
      <div className="todo-container">
        <h1>To-Do List</h1>

        <form onSubmit={handleAddTodo}>
          <input type="text" placeholder="Enter a task" value={input} onChange={(e) => setInput(e.target.value)} />
          <button type="submit">Add</button>
        </form>

        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className={`${todo.completed ? 'completed' : ''} ${removingIds.includes(todo.id) ? 'removing' : ''}`}>
              <span onClick={() => toggleComplete(todo.id)}>{todo.text}</span>
              <button onClick={() => handleDelete(todo.id)}>
                <img src={IconDelete} alt="Delete Button" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
