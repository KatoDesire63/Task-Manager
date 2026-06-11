import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api";

function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: "",
        password:""
    });

    const handleChange = (e) => {
        setFormData({
            ...FormData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await API.post(
                "token/",
                formData
            );

            localStorage.setItem(
                "token",
                res.data.access
            );

            navigate("/dashboard");

        } catch (err) {
            alert("Invalid credentials");
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-96">
                <h1 className="text-3xl font-bold mb-6">Login</h1>
                <input type="password" name="password" placeholder="Password" className="border w-full p-2 mb-4" onChange={handleChange}/>
                <input type="password" name="password" placeholder="Password" className="border w-full p-2 mb-4" onChange={handleChange}/>
                <button className="bg-blue-600 text-white w-full p-2 rounded">Login</button>
                <p className="mt-4">
                    Don't have an account?
                    <Link to="/register" className="text-blue-600 ml-1">Register</Link>
                </p>
            </form>
        </div>
    );
}

export default Login;
