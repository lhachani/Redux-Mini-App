import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  tasks: [
    {
      id: 1,
      description: "Learn Redux",
      isDone: false,
    },
    {
      id: 2,
      description: "Build Todo App",
      isDone: true,
    },
  ],
  filter: "ALL",
};

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.tasks.push(action.payload);
    },

    toggleTask: (state, action) => {
      const task = state.tasks.find((task) => task.id === action.payload);

      if (task) {
        task.isDone = !task.isDone;
      }
    },

    editTask: (state, action) => {
      const { id, description } = action.payload;

      const task = state.tasks.find((task) => task.id === id);

      if (task) {
        task.description = description;
      }
    },

    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addTask, toggleTask, editTask, setFilter } = taskSlice.actions;

export default taskSlice.reducer;
