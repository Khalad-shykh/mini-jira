import { NavLink } from "react-router-dom";

const Sidebar = () => {
    return (
        <aside className="sidebar">

            <NavLink to="/" className="menu-item">
                Dashboard
            </NavLink>

            <NavLink to="/projects" className="menu-item">
                Projects
            </NavLink>

            <NavLink to="/board" className="menu-item">
                Board
            </NavLink>

            <NavLink to="/settings" className="menu-item">
                Settings
            </NavLink>

        </aside>
    );
};

export default Sidebar;