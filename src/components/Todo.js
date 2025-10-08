import React from 'react'
import TodoItems from './TodoItems'
export default function Todo(props) {
    const todoData=props.todoArray;
  return (
    <div>
      <h1>Todo List</h1>
      <TodoItems todoArray={todoData} onRemoveTodo={props.onRemoveTodo} />
    </div>
  )
}
