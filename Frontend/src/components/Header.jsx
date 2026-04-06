import React from 'react';
import { useNavigate, NavLink } from 'react-router-dom';

const Header = () => {
    const navigate = useNavigate();
    return (

        <div className='head-container'>
            <h1 onClick={()=>navigate("/")}><span className="prefix">#</span>task<span className="logo-dot">.</span>io</h1>

            <nav>
                <ul>
                    <li>
                        <NavLink 
                            to="/list" 
                            className={({ isActive }) => isActive ? "active" : ""}>
                            List
                        </NavLink>
                    </li>

                    <li>
                        <NavLink 
                            to="/add-task" 
                            className={({ isActive }) => isActive ? "active" : ""}
                        >
                            Add Task
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </div>
    )
}

export default Header;