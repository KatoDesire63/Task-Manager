import { useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../api/api";
import Navbar from "../components/Navbar";

function CreateTask() {
    const navigate = useNavigate();
    const [task, setTask] = useState({
        title:"",
        description: "",
        priority: "Medium",
        status: "Pending",
        due_date: ""
    });

    const handleChange = (e) => {
        setTask({
            ...task,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.post(
                "tasks/",
                task
            );

            navigate("/dashboard");
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />
            <div className="flex justify-center mt-10">
                <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-full max-w-lg">
                    <h1 className="text-3xl font-bold mb-6">Create Task</h1>
                    <input type="text" name="title" placeholder="Task Title" className="border w-full p-2 mb-4" onChange={handleChange}/>
                    <textarea name="description" placeholder="Description" className="border w-full p-2 mb-4" onChange={handleChange}/>
                    <select name="priority" className="border w-full p-2 mb-4" onChange={handleChange}>
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                    </select>

                    <input type="date" name="due_date" className="border w-full p-2 mb-4" onChange={handleChange}/>
                    <button className="bg-blue-600 text-white w-full p-2 rounded">
                        Create Task
                    </button>
                </form>
            </div>
        </div>
    );
}

export default CreateTask;