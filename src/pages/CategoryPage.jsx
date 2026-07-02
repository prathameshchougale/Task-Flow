import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTasks } from '../context/TaskContext'

const CategoryPage = () => {
  const { name } = useParams()
  const navigate = useNavigate()
  const { tasks } = useTasks()

  const filteredTasks = tasks.filter(t => t.category.toLowerCase() === name.toLowerCase())

  return (
    <div className="container">
      <button className="btn-back" onClick={() => navigate('/')}>← Back to Home</button>
      <h1 className="page-title">Tasks in: #{name}</h1>

      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <p className="empty-msg">No tasks in this category</p>
        ) : (
          filteredTasks.map(task => (
            <div key={task.id} className="task-card">
              <h3 className="task-title" onClick={() => navigate(`/task/${task.id}`)}>{task.title}</h3>
              <p className="task-desc">{task.desc}</p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default CategoryPage