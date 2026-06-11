import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();
    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <nav className="bg-blue-600 text-white p-4 flex justify-between">
            <h1 className="font-bold text-xl">Task Manager</h1>

            <div className="space-x-4">
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/create-task">Create Task</Link>
                <button onClick={logout}>Logout</button>
            </div>
        </nav>

    );

}

export default Navbar;