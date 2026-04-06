import { useState } from 'react'
import "./style/App.css"
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import List from './components/List'
import AddTask from './components/AddTask'
import "./style/Header.css"
import HomePage from './components/HomePage'
import { TaskProvider } from './context/TaskContext' 

function App() {
  return (
    <>
      <TaskProvider>          
        <Header />
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/list' element={<List />} />
          <Route path='/add-task' element={<AddTask />} />
        </Routes>
      </TaskProvider>
    </>
  )
}

export default App