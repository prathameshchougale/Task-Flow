import React, { useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import { useTasks } from '../context/TaskContext'

const Setting = () => {
  const { theme, toggleTheme } = useTheme()
  const { tasks, setTasks } = useTasks()
  const [showConfirm, setShowConfirm] = useState(false)

  const clearAll = () => {
    setTasks([])
    setShowConfirm(false)
  }

  const exportTasks = () => {
    const dataStr = JSON.stringify(tasks, null, 2)
    const blob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'my-tasks.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="container">
      <h1 className="page-title">Preferences</h1>

      <div className="setting-card">
        <h3>Theme</h3>
        <p>Current: <strong>{theme}</strong></p>
        <button className="btn-primary" onClick={toggleTheme}>
          Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>
      </div>

      <div className="setting-card">
        <h3>Data</h3>
        <p>Total tasks: <strong>{tasks.length}</strong></p>
        <button className="btn-primary" onClick={exportTasks}>Export Tasks (JSON)</button>
        <br /><br />
        {!showConfirm ? (
          <button className="btn-delete" onClick={() => setShowConfirm(true)}>Clear All Tasks</button>
        ) : (
          <div className="confirm-box">
            <p>Are you sure?</p>
            <button className="btn-delete" onClick={clearAll}>Yes, Clear All</button>
            <button className="btn-secondary" onClick={() => setShowConfirm(false)}>Cancel</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Setting