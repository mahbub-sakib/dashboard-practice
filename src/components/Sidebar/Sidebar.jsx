import useUsers from "../../hooks/useUsers";
import "./Sidebar.css";

const Sidebar = () => {
    const { users, loading, error } = useUsers();

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <h2>Users</h2>
            </div>

            <ul className="sidebar-list">
                {loading && <p className="sidebar-status">Loading...</p>}
                {error && <p className="sidebar-status error">Failed to load users.</p>}
                {!loading && !error &&
                    users.map((user) => (
                        <li key={user.id} className="sidebar-item">
                            <div className="sidebar-avatar">
                                {user.name.charAt(0)}
                            </div>
                            <span className="sidebar-name">{user.name}</span>
                        </li>
                    ))}
            </ul>
        </aside>
    );
};

export default Sidebar;