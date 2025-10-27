function App() {
    const [task, setTask] = React.useState("");
    const [tasks, setTasks] = React.useState([]);

    function addTask() {
        if (task.trim() !== "") {
            setTasks([...tasks, task]);
            setTask("");
        }
    }

    function deleteTask(index) {
        setTasks(tasks.filter((_, i) => i !== index));
    }

    return (
        <div className="todo-box">
            <h2> To-Do App by Sania Ali</h2>
            
            <div className="input-area">
                <input
                    type="text"
                    placeholder="Write your task..."
                    value={task}
                    onChange={(e)=>setTask(e.target.value)}
                    onKeyPress={(e)=> e.key==="Enter" && addTask()}
                />
                <button onClick={addTask}>Add</button>
            </div>

            <ul>
                {tasks.map((item, idx)=>(
                    <li key={idx}>
                        {item}
                        <button className="delete-btn" onClick={()=>deleteTask(idx)}>X</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
