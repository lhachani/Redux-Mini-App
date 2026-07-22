import AddTask from "./components/AddTask";
import Filter from "./components/Filter";
import ListTask from "./components/ListTask";

function App() {
  return (
    <div
      style={{
        width: "600px",
        margin: "40px auto",
      }}
    >
      <h1>Redux Todo App</h1>

      <AddTask />

      <Filter />

      <ListTask />
    </div>
  );
}

export default App;
