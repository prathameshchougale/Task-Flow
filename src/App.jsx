// import React from 'react'
// import { BrowserRouter, Routes, Route } from 'react-router-dom'
// import { ThemeProvider } from './context/ThemeContext'
// import { TaskProvider } from './context/TaskContext'
// import Navbar from './components/Navbar'
// import Home from './pages/Home'
// import AddTask from './pages/AddTask'
// import TaskDetails from './pages/TaskDetails'
// import CategoryPage from './pages/CategoryPage'
// import Setting from './pages/Setting'

// const AppContent = () => {
//   const { theme } = useTheme()
//   return (
//     <div className={theme}>
//       <Navbar />
//       <Routes>
//         <Route path='/' element={<Home />} />
//         <Route path='/add' element={<AddTask />} />
//         <Route path='/task/:id' element={<TaskDetails />} />
//         <Route path='/category/:name' element={<CategoryPage />} />
//         <Route path='/setting' element={<Setting />} />
//       </Routes>
//     </div>
//   )
// }

// const App = () => {
//   return (
//     <BrowserRouter>
//       <ThemeProvider>
//         <TaskProvider>
//           <AppContent />
//         </TaskProvider>
//       </ThemeProvider>
//     </BrowserRouter>
//   )
// }

// export default App








import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { useTheme } from './context/ThemeContext'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import AddTask from './pages/AddTask'
import TaskDetails from './pages/TaskDetails'
import CategoryPage from './pages/CategoryPage'
import Setting from './pages/Setting'

const App = () => {
  const { theme } = useTheme()
  return (
    <div className={theme}>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/add' element={<AddTask />} />
        <Route path='/task/:id' element={<TaskDetails />} />
        <Route path='/category/:name' element={<CategoryPage />} />
        <Route path='/setting' element={<Setting />} />
      </Routes>
    </div>
  )
}

export default App