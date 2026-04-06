import React, { useState } from 'react'
import "../style/list.css"
import { useTasks } from '../context/TaskContext'

const List = () => {
  const { tasks, setTasks, loading } = useTasks()
  const [deletingId, setDeletingId] = useState(null)

  const handleDelete = async (id) => {
    setDeletingId(id)
    const item = await fetch('http://localhost:4000/delete/' + id, {
      method: "DELETE"
    })
    const listItem = await item.json()
    if (listItem.success) {
      console.log("item-deleted")
    }
    setTimeout(() => {
      setTasks(prev => prev.filter(t => t._id !== id))
      setDeletingId(null)
    }, 300)
  }

  return (
    <>
      <div className="list-wrapper">
        <div className="list-card">

          {/* Header */}
          <div className="list-header">
            <h2 className="list-title">
              <span className="prefix">#</span>To Do List
            </h2>
            <div className="list-meta">
              // <span>{tasks.length}</span> task{tasks.length !== 1 ? 's' : ''} in queue
            </div>
          </div>

          {/* Table */}
          <table className="list-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Title</th>
                <th>Description</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={4}>
                    <div className="list-empty">
                      // fetching tasks...
                    </div>
                  </td>
                </tr>
              ) : tasks.length === 0 ? (
                <tr>
                  <td colSpan={4}>
                    <div className="list-empty">
                      <span className="list-empty-icon">✓</span>
                      // no tasks found — queue is empty
                    </div>
                  </td>
                </tr>
              ) : (
                tasks.map((task, i) => (
                  <tr
                    key={task._id}
                    className={`list-row${deletingId === task._id ? ' deleting' : ''}`}
                  >
                    <td className="td-sno">{i + 1}</td>
                    <td className="td-title">{task.title}</td>
                    <td className="td-desc">{task.description}</td>
                    <td className="td-action">
                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(task._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          {/* Footer */}
          <div className="list-footer">
            <span>// todo-app</span>
            <span>rows: <span className="ok">{tasks.length}</span> &nbsp;|&nbsp; status: <span className="ok">OK</span></span>
          </div>

        </div>
      </div>
    </>
  )
}

export default List