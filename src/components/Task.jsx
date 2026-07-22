import { useState } from "react";
import { useDispatch } from "react-redux";

import { toggleTask, editTask } from "../redux/taskSlice";

function Task({ task }) {
  const dispatch = useDispatch();

  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(task.description);

  const saveEdit = () => {
    dispatch(
      editTask({
        id: task.id,
        description: text,
      }),
    );

    setEditing(false);
  };

  return (
    <div
      style={{
        margin: "10px",
        padding: "10px",
        border: "1px solid gray",
      }}
    >
      {editing ? (
        <>
          <input value={text} onChange={(e) => setText(e.target.value)} />

          <button onClick={saveEdit}>Save</button>
        </>
      ) : (
        <>
          <h3>{task.description}</h3>

          <p>Status: {task.isDone ? "Done" : "Not Done"}</p>

          <button onClick={() => dispatch(toggleTask(task.id))}>Toggle</button>

          <button onClick={() => setEditing(true)}>Edit</button>
        </>
      )}
    </div>
  );
}

export default Task;
