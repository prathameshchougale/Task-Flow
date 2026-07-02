import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTasks } from '../context/TaskContext'

const TaskDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { tasks, toggleComplete, deleteTask, updateTask } = useTasks()

  const task = tasks.find(t => t.id === Number(id))

  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState('')
  const [editDesc, setEditDesc] = useState('')
  const [editCategory, setEditCategory] = useState('')
  const [editPriority, setEditPriority] = useState('medium')

  if (!task) {
    return (
      <div className="container">
        <button className="btn-back" onClick={() => navigate('/')}>← Back to Home</button>
        <h1 className="page-title">Task not found</h1>
      </div>
    )
  }

  const startEdit = () => {
    setEditTitle(task.title)
    setEditDesc(task.desc)
    setEditCategory(task.category)
    setEditPriority(task.priority || 'medium')
    setIsEditing(true)
  }

  const saveEdit = () => {
    updateTask(task.id, editTitle, editDesc, editCategory, editPriority)
    setIsEditing(false)
  }

  return (
    <div className="container">
      <button className="btn-back" onClick={() => navigate('/')}>← Back to Home</button>

      {isEditing ? (
        <div className="edit-form">
          <h1 className="page-title">Edit Task</h1>
          <input type='text' value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
          <input type='text' value={editDesc} onChange={(e) => setEditDesc(e.target.value)} />
          <input type='text' value={editCategory} onChange={(e) => setEditCategory(e.target.value)} />
          <select value={editPriority} onChange={(e) => setEditPriority(e.target.value)} className="priority-select">
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>
          <div className="edit-actions">
            <button className="btn-primary" onClick={saveEdit}>Save</button>
            <button className="btn-secondary" onClick={() => setIsEditing(false)}>Cancel</button>
          </div>
        </div>
      ) : (
        <div className="task-detail">
          <h1 className={`page-title ${task.completed ? 'completed-text' : ''}`}>{task.title}</h1>
          <p className="detail-desc">{task.desc}</p>
          <p className="detail-category">
            Category: <span onClick={() => navigate(`/category/${task.category}`)}>#{task.category}</span>
          </p>
          <p className="detail-priority">
            Priority: <span className={`priority-badge priority-${task.priority || 'medium'}`}>{task.priority || 'medium'}</span>
          </p>
          <p className="detail-status">Status: {task.completed ? 'Completed' : 'Active'}</p>
          <div className="detail-actions">
            <button className="btn-toggle" onClick={() => toggleComplete(task.id)}>
              {task.completed ? 'Mark Active' : 'Mark Complete'}
            </button>
            <button className="btn-edit" onClick={startEdit}>Edit</button>
            <button className="btn-delete" onClick={() => { deleteTask(task.id); navigate('/') }}>Delete</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default TaskDetails