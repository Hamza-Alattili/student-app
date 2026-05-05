
import { useState, useEffect, useState } from "react";
import "./App.css";

function App() {
  
  const [books, setBooks] = useState(()=> {
    const saved = localStorage.getItem("books")
    return saved ? JSON.parse(saved): []
  }
  )
  const [form,setForm] = useState({
    id:null,
    title:"",
    author:"",
    price:"",
    image:""
  })

    const [isEditing, setIsEditing] = useState (false)
//save to loaclstorge
useEffect (()=>{
localStorage.setItem("books",JSON.stringify(books))
},[books])

//handle input change 
const handleChange = (e) => {
  setForm({...form,[e.target.name]:e.target.value})
}
const handelImage =(e) => {
  const file = e.target.files[0]
  if (file) return
  if (file.size > 2*1024 * 1024){
    alert ("image is too large")
    return
  }
  const reader = new FileReader()
    reader.onloadend = ()=>{
      setForm({...form,image: reader.result})
    }
    reader.readAsDataURL(file)
}

const  handelSubmit = (e) => {
  e.preventDefault()
  if (isEditing){
    setBooks(books.map((b)=> b.id == form.id ? form :b))
    setIsEditing(false)
  }
  else{
    setBooks([...books,{...form,id: Date.now()}])
  }
  resetForm
}
const resetForm = () => {
  setForm({
    id:null,
    title:"",
    author:"",
    price:"",
    image:""
  })
}
//clear all data

const clearAll = () => {
  if(!window.confirm("Delete all books?")) return 
  localStorage.removeItem("books")
  setBooks([])
}

//Edit

const handelEdit = (book) => {
setForm(book)
setIsEditing(true)
}
const handelDelete = (id) =>{
  setBooks(books.filter((b)=>b.id!== id))
}


return (
    <>
    <div className="conatainer"></div>
    <h2>🎤🔊Book Store </h2>
    </>
  );
}
export default App;