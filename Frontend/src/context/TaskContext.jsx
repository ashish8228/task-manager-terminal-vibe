import { createContext, useContext, useEffect, useState } from 'react'

const TaskContext = createContext()

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([])
  const [hasFetched, setHasFetched] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (hasFetched) return
    getLists()
  }, [hasFetched])

  const getLists = async () => {
    setLoading(true)
    try {
      const response = await fetch('http://localhost:4000/tasks')
      const lists = await response.json()
      if (lists.success) {
        setTasks(lists.data)
        setHasFetched(true) 
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const invalidateCache = () => setHasFetched(false)

  return (
    <TaskContext.Provider value={{ tasks, setTasks, loading, invalidateCache }}>
      {children}
    </TaskContext.Provider>
  )
}

// Custom hook for easy usage
export const useTasks = () => useContext(TaskContext)