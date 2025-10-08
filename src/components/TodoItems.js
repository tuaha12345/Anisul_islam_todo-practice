import React from 'react'

export default function TodoItems(props) {
    const todoData=props.todoArray;
    const DeleteItem=(id)=>{
        // alert(id);
        console.log("Item Deleted",id);
        props.onRemoveTodo(id);
    }
  return (
    <div>
      <ul className='list-group '>
        {todoData.map((item)=>{
          // console.log(item);
            return(
                <li className='list-group-item ' key={item.id}>
                    <p className='fw-bold'>Item Name: {item.title}</p>
                    <p>Description: {item.description}</p>
                    <button className='btn btn-danger' onClick={() => DeleteItem(item.id)}>Delete</button>
                </li>
            )
        })}

      </ul>
    </div>
  )
}
