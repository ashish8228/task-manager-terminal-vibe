import React, { useState } from 'react'
import "../style/addTask.css"
import { useNavigate } from 'react-router-dom'
import { useTasks } from '../context/TaskContext'   // ← import hook

const AddTask = () => {
  const { invalidateCache } = useTasks()            // ← get invalidator
  const navigate = useNavigate()

  const [formdata, setFormdata] = useState({ title: "", description: "" })
  const [titleFocused, setTitleFocused] = useState(false)
  const [descFocused, setDescFocused] = useState(false)

  const handleSubmit = async () => {
    if (!formdata.title.trim()) return

    const result = await fetch('http://localhost:4000/add-task', {
      method: "POST",
      body: JSON.stringify(formdata),
      headers: { "Content-Type": "application/json" }
    })
    const data = await result.json()
    console.log(data)

    setFormdata({ title: "", description: "" })
    invalidateCache()       // ← bust the cache so List re-fetches
    navigate('/list')       // ← go back to list
  }

  return (
    <>
      <div className="add-task-wrapper">
        <div className="add-task-card">
          <h2 className="add-task-title">
            <span className="prefix">#</span>Add New Task
          </h2>

          <div className="field-group">
            <label className="field-label" htmlFor="task-title">Title</label>
            <input
              id="task-title"
              className="task-input"
              type="text"
              placeholder="Enter task title"
              value={formdata.title}
              onChange={e => setFormdata({ ...formdata, title: e.target.value })}
              onFocus={() => setTitleFocused(true)}
              onBlur={() => setTitleFocused(false)}
            />
            <div className={`char-hint ${titleFocused && formdata.title.length > 0 ? 'active' : ''}`}>
              {formdata.title.length} chars
            </div>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="task-desc">Description</label>
            <textarea
              id="task-desc"
              className="task-textarea"
              placeholder="Enter task description"
              value={formdata.description}
              onChange={e => setFormdata({ ...formdata, description: e.target.value })}
              onFocus={() => setDescFocused(true)}
              onBlur={() => setDescFocused(false)}
            />
            <div className={`char-hint ${descFocused && formdata.description.length > 0 ? 'active' : ''}`}>
              {formdata.description.length} chars
            </div>
          </div>

          <button
            className="submit-btn"
            onClick={handleSubmit}
            disabled={!formdata.title.trim()}
          >
            Add New Task
          </button>
        </div>
      </div>
    </>
  )
}

export default AddTask