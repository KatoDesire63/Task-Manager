import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username:"",
        email:"",
        password:""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.post(
                "register/",
                formData
            );

            alert("Registration successful");

            navigate("/");
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-96">
                <h1 className="text-3xl font-bold mb-6">
                    Register
                </h1>

                <input type="text" name="username" placeholder="Username" className="border w-full p-2 mb-4" onChange={handleChange}/>
                <input type="email" name="email" placeholder="Email" className="border w-full p-2 mb-4" onChange={handleChange}/>
                <input type="password" name="password" placeholder="Password" className="border w-full p-2 mb-4" onChange={handleChange}/>

                <button className="bg-green-600 text-white w-full p-2 rounded">
                    Register
                </button>

            </form>
        </div>
    );
}

export default Register;