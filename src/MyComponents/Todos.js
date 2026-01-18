import React from 'react'
import Todo from './Todo';

const Todos = (props) => {
  let myStyle = {
        minHeight: "70vh",
        margin: "40px auto"
    }
  return (
    <div className='container' style={myStyle}>
      <h3>My Todos List :</h3>
      {props.todos.map((todo)=>{
        console.log(todo.sno);
        return <Todo todo={todo} key={todo.sno} onDelete={props.onDelete}/>
      })}
    </div>
  )
}

export default Todos
