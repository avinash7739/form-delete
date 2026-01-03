import React,{useState}from 'react'
import Form from'./form'
import './index.css'
const App=()=>{
  let[data,setData]=useState([])
  function handleAdd(e){
    setData(old=>[e, ...App.old])
  }
  return(
    <div>
      <Form/>
    </div>
  )
}
export default App
