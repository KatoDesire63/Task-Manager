function TaskCard({ task }) {
    return (
        <div className="border rounded-lg p-4 shadow bg-white">
            <h2 className="text-xl font-bold">
                {task.title}
            </h2>
            <p className="text-gray-600">
                {task.description}
            </p>
            <div className="mt-3 flex justify-between">
                <span className="text-sm bg-blue-100 px-2 py-1 rounded">
                    {task.priority}
                </span>
                <span className="text-sm bg-green-100 px-2 py-1 rounded">
                    {task.status}
                </span>
            </div>
        </div>
    );
}

export default TaskCard;