import React, { useState } from 'react'
import Todo from './Todo'
import NewTodo from './NewTodo'

export default function Home() {
  const [todoData,settodoData]=useState([]);
  const myconstructor=(data)=>{
    console.log("Data from child component",data);
    settodoData([...todoData,data]);
  }
  const handleRemoveTodo=(id)=>{
    const newTodoList=todoData.filter((item)=>item.id!==id);
    settodoData(newTodoList);
  }
  // const data=[{id:1,title:'Go to Market',description:'Buy Groceries'},
  // {id:2,title:'Go to Mall',description:'Buy Clothes'},
  // {id:3,title:'Go to School',description:'Meet Friends'}];
  return (
    <div className='container my-4 bg-light p-4 text-center'>
      <NewTodo onMyData={myconstructor} />
      <Todo todoArray={todoData} onRemoveTodo={handleRemoveTodo} />

    </div>
  )
}
