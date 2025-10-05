import React, { useState } from 'react'
import { FaTrashCan } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";
import { FaRegSave } from "react-icons/fa";
import { IoIosAddCircle } from "react-icons/io";


const TodoApp = ({user}) =>{

  let [items,setItems] = useState([
    { id:1, label: "Html,Css", checked:true },
    { id:2, label: "Javascript", checked:true },
    { id:3, label: "React Js", checked:false },

  ]);
  let [newItem, setNewItem] = useState( "" )
  let[isEdit, setisEdit] = useState(false)
  let [currentEleId, setcurrentEleId] = useState(null)


  let handleChecked=(id)=>{
    let newListItems = items.map((item)=>{return item.id === id ? { ...item, checked : !item.checked } : item } )

    setItems(newListItems)
  }

  let handleUpdate = (id)=>{
    let listItem = items.find(item => item.id === id)
    setNewItem(listItem.label)
    setisEdit(true)
    setcurrentEleId(id)
  }

  let handleDelete = (id)=>{
    let newItems = items
    .filter( item => item.id !== id ).map( (item, index)=>{ return{
      ...item,id : index+1
    } } )
    setItems(newItems)
  }

  let handleAddorSaveItems = ()=>{

    if(isEdit){
      let newListItems = items.map((item) => {
        return item.id === currentEleId ? { ...item, label : newItem } : item
      })
      setItems(newListItems)
      setcurrentEleId(null)
      setNewItem("")
      setisEdit(false)
    }
    else{
      setItems( [ ...items, { id : items.length+1, label : newItem, checked : false } ] )
      setNewItem("")
    }
  }

   return (
    <div>


      <div>
        <input 
          type="text" 
          value={ newItem }
          placeholder='Add new Item'
          onChange={(e)=>{setNewItem(e.target.value)}}
        />
        <button onClick={handleAddorSaveItems} > {isEdit ? <FaRegSave />:<IoIosAddCircle />} </button>
      </div>
      <ul>
        {
          items.map(( item )=>{
            return(
              <li key={ item.id } className='item' >
                <input type="checkbox" checked = {item.checked} onChange={()=>handleChecked(item.id)} />
                <label > {item.label} </label>
                <FaEdit id='edit' role='button' tabIndex={0} onClick={()=> handleUpdate(item.id)} />
                <FaTrashCan id='delete'  role 
                ='button' tabIndex={0} onClick={()=>handleDelete(item.id)} />
              </li>
            )
                          
          })
        }
      </ul>
    </div>
  )
}

export default TodoApp