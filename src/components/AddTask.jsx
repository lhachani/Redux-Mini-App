import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/taskSlice";
import { v4 as uuid } from "uuid";

function AddTask() {
  const [description, setDescription] = useState("");

  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!description.trim()) return;

    dispatch(
      addTask({
        id: uuid(),
        description,
        isDone: false,
      }),
    );

    setDescription("");
  };

  return (
    <div>
      <input
        type="text"
        placeholder="New Task..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default AddTask;
