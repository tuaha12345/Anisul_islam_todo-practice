import React, { useState } from 'react'
import Button from 'react-bootstrap/Button';
import { v4 as uuidv4 } from 'uuid';

export default function NewTodo(props) {
    const [title,setTitle]=useState('');
    const [description,setDescription]=useState('');
    const id=uuidv4();

    const formData=(e)=>{
        e.preventDefault();
        console.log("Form Submitted");
        console.log(title,description);
        props.onMyData({title,description,id});
        setTitle('');
        setDescription('');
    }
    const titleChange=(e)=>{
        const title=e.target.value;
        setTitle(title);
    }
    const descriptionChange=(e)=>{
        const desc=e.target.value;
        setDescription(desc);
    }
  return (
    <div className='container my-4 bg-light p-4 text-center border border-info rounded'>
      <p className='fw-bold text-center my-4 text-info fs-4'>Create a New Todo</p>
        <form onSubmit={formData}>
            <div className="mb-3">
                <label for="exampleInputEmail1" className="form-label">Todo Title</label>
                <input type="text" name='title' onChange={titleChange} 
                value={title} className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
            </div>
            <div className="mb-3">
                <label for="exampleInputPassword1" className="form-label">Todo Description</label>
                <input type="text" name='description' onChange={descriptionChange} 
                value={description} className="form-control" id="exampleInputPassword1" />
            </div>
            <Button variant="primary" type="submit">
                Submit
            </Button>
        </form>
    </div>
  )
}
