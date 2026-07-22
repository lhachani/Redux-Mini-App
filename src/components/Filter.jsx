import { useDispatch } from "react-redux";
import { setFilter } from "../redux/taskSlice";

function Filter() {
  const dispatch = useDispatch();

  return (
    <div>
      <button onClick={() => dispatch(setFilter("ALL"))}>All</button>

      <button onClick={() => dispatch(setFilter("DONE"))}>Done</button>

      <button onClick={() => dispatch(setFilter("NOT_DONE"))}>Not Done</button>
    </div>
  );
}

export default Filter;
