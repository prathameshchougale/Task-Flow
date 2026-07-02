import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTasks } from '../context/TaskContext'

const AddTask = () => {
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [category, setCategory] = useState('')
  const [priority, setPriority] = useState('medium')

  const navigate = useNavigate()
  const { addTask } = useTasks()

  const submitHandler = (e) => {
    e.preventDefault()
    if (title.trim() === '') {
      alert('Title is required')
      return
    }
    addTask(title, desc, category, priority)
    navigate('/')
  }

  return (
    <div className="container">
      <button className="btn-back" onClick={() => navigate('/')}>← Back to Home</button>
      <h1 className="page-title">Add New Task</h1>

      <form className="form" onSubmit={submitHandler}>
        <input type='text' placeholder='Enter a Title' onChange={(e) => setTitle(e.target.value)} value={title} />
        <input type='text' placeholder='Enter a Description' onChange={(e) => setDesc(e.target.value)} value={desc} />
        <input type='text' placeholder='Category' onChange={(e) => setCategory(e.target.value)} value={category} />
        <select value={priority} onChange={(e) => setPriority(e.target.value)} className="priority-select">
          <option value="high">High Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="low">Low Priority</option>
        </select>
        <button type='submit' className="btn-primary">Add Task</button>
      </form>
    </div>
  )
}

export default AddTask