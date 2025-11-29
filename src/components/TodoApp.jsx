import { useState, useEffect } from 'react'
import '../App.css'

const TodoApp = () => {
  const [todos, setTodos] = useState([])
  const [todoInput, setTodoInput] = useState('')
  const [nextId, setNextId] = useState(1)

  const itemCount = todos.length
  const uncheckedCount = todos.filter(todo => !todo.completed).length

  const newTodo = () => {
    const text = todoInput.trim()
    if (text !== '') {
      const newTodoItem = {
        id: nextId,
        text: text,
        completed: false
      }
      setTodos(prevTodos => [...prevTodos, newTodoItem])
      setNextId(prevId => prevId + 1)
      setTodoInput('')
    }
  }

  const deleteTodo = (id) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id))
  }

  const toggleTodo = (id) => {
    setTodos(prevTodos => 
      prevTodos.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      newTodo()
    }
  }

  return (
    <div className="container center">
      <h1 className="center title">My TODO App</h1>
      <div className="flow-right controls">
        <span>Item count: <span id="item-count">{itemCount}</span></span>
        <span>Unchecked count: <span id="unchecked-count">{uncheckedCount}</span></span>
      </div>
      <div className="input-container">
        <input 
          type="text" 
          value={todoInput}
          onChange={(e) => setTodoInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter new TODO..." 
          className="todo-input"
        />
        <button className="button" onClick={newTodo}>Add TODO</button>
      </div>
      <ul id="todo-list" className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className="todo-container">
            <input 
              type="checkbox" 
              className="todo-checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
              {todo.text}
            </span>
            <button 
              className="todo-delete"
              onClick={() => deleteTodo(todo.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TodoApp