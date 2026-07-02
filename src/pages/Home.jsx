import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTasks } from '../context/TaskContext'

const Home = () => {
  const navigate = useNavigate()
  const { tasks, toggleComplete, deleteTask } = useTasks()
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('newest')

  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const searchedTasks = filteredTasks.filter(t => 
    t.title.toLowerCase().includes(search.toLowerCase()) ||
    t.desc.toLowerCase().includes(search.toLowerCase())
  )

  const sortedTasks = [...searchedTasks].sort((a, b) => {
    if (sortBy === 'newest') return b.id - a.id
    if (sortBy === 'oldest') return a.id - b.id
    if (sortBy === 'az') return a.title.localeCompare(b.title)
    return 0
  })

  return (
    <div className="container">
      <div className="home-header">
        <h1>My Tasks</h1>
        <button className="btn-primary" onClick={() => navigate('/add')}>+ Add Task</button>
      </div>

      <div className="search-bar">
        <input 
          type="text" 
          placeholder="Search tasks..." 
          value={search} 
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="stats">
        <div className="stat-box">
          <span className="stat-num">{tasks.length}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat-box">
          <span className="stat-num">{tasks.filter(t => !t.completed).length}</span>
          <span className="stat-label">Active</span>
        </div>
        <div className="stat-box">
          <span className="stat-num">{tasks.filter(t => t.completed).length}</span>
          <span className="stat-label">Done</span>
        </div>
      </div>

      <div className="filter-bar">
        <button className={filter === 'all' ? 'filter-active' : 'filter-btn'} onClick={() => setFilter('all')}>All</button>
        <button className={filter === 'active' ? 'filter-active' : 'filter-btn'} onClick={() => setFilter('active')}>Active</button>
        <button className={filter === 'completed' ? 'filter-active' : 'filter-btn'} onClick={() => setFilter('completed')}>Completed</button>
      </div>

      <div className="sort-bar">
        <span>Sort:</span>
        <button className={sortBy === 'newest' ? 'filter-active' : 'filter-btn'} onClick={() => setSortBy('newest')}>Newest</button>
        <button className={sortBy === 'oldest' ? 'filter-active' : 'filter-btn'} onClick={() => setSortBy('oldest')}>Oldest</button>
        <button className={sortBy === 'az' ? 'filter-active' : 'filter-btn'} onClick={() => setSortBy('az')}>A-Z</button>
      </div>

      <div className="task-list">
        {sortedTasks.length === 0 ? (
          <p className="empty-msg">No tasks found</p>
        ) : (
          sortedTasks.map(task => (
            <div key={task.id} className={`task-card ${task.completed ? 'completed' : ''}`}>
              <h3 className="task-title" onClick={() => navigate(`/task/${task.id}`)}>
                {task.title}
              </h3>
              <p className="task-desc">{task.desc}</p>
              <div className="task-tags">
                <span className="task-category" onClick={() => navigate(`/category/${task.category}`)}>
                  #{task.category}
                </span>
                <span className={`priority-badge priority-${task.priority}`}>{task.priority}</span>
              </div>
              <div className="task-actions">
                <button className="btn-toggle" onClick={() => toggleComplete(task.id)}>
                  {task.completed ? 'Mark Active' : 'Mark Complete'}
                </button>
                <button className="btn-edit" onClick={() => navigate(`/task/${task.id}`)}>Edit</button>
                <button className="btn-delete" onClick={() => deleteTask(task.id)}>Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Home