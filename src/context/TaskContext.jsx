import React, { createContext, useContext, useState, useEffect } from 'react'
import confetti from 'canvas-confetti'

const TaskContext = createContext()

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = (title, desc, category, priority = 'medium') => {
    const newTask = {
      id: Date.now(),
      title,
      desc,
      category,
      priority,
      completed: false
    }
    setTasks([...tasks, newTask])
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id))
  }

  const toggleComplete = (id) => {
    const task = tasks.find(t => t.id === id)
    if (task && !task.completed) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      })
    }
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const updateTask = (id, title, desc, category, priority) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, title, desc, category, priority } : t))
  }

  return (
    <TaskContext.Provider value={{ tasks, setTasks, addTask, deleteTask, toggleComplete, updateTask }}>
      {children}
    </TaskContext.Provider>
  )
}

export const useTasks = () => useContext(TaskContext)