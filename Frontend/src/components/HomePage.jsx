import "../style/homepage.css";
import { useNavigate } from "react-router-dom";
import { useTasks } from "../context/TaskContext";

export default function HomePage() {
    const navigate = useNavigate();
    const { tasks } = useTasks();

    const pending   = tasks.filter(t => !t.completed).length
    const completed = tasks.filter(t => t.completed).length
    const overdue   = tasks.filter(t => t.dueDate && !t.completed && new Date(t.dueDate) < new Date()).length

    const stats = [
        { label: "tasks pending", val: String(pending).padStart(2, "0") },
        { label: "completed",     val: String(completed).padStart(2, "0") },
        { label: "overdue",       val: String(overdue).padStart(2, "0") },
    ]

    return (
        <main className="home-main">
            <div className="grid-bg" aria-hidden="true">
                {Array.from({ length: 80 }).map((_, i) => (
                    <div key={i} className="grid-cell" style={{ animationDelay: `${(i * 0.07) % 3}s` }} />
                ))}
            </div>

            <div className="hero">
                <div className="hero-tag">// terminal task manager</div>
                <h2 className="hero-heading">
                    <span className="red">Build.</span> Track.<br />
                    <span className="dim">Ship it.</span>
                </h2>
                <p className="hero-sub">
                    A no-nonsense task manager for developers who think in commits, not colour-coded calendars.
                </p>

                <div className="hero-actions">
                    <button className="btn-primary" onClick={() => navigate("/add-task")}>
                        <span className="btn-prefix">+</span> Add New Task
                    </button>
                    <button className="btn-ghost" onClick={() => navigate("/list")}>
                        ./view list
                    </button>
                </div>
            </div>

            <div className="stat-bar">
                {stats.map(({ label, val }) => (
                    <div key={label} className="stat-item">
                        <span className="stat-val">{val}</span>
                        <span className="stat-label">// {label}</span>
                    </div>
                ))}
            </div>
        </main>
    );
}