import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [
    {
      id: "EMP001",
      name: "Avesh Malek",
      department: "IT",
      designation: "Developer",
      salary: 90000,
      status: "Active",
    },
    {
      id: "EMP002",
      name: "Rahul Sharma",
      department: "HR",
      designation: "HR Manager",
      salary: 65000,
      status: "Active",
    },
    {
      id: "EMP003",
      name: "Priya Singh",
      department: "IT",
      designation: "Developer",
      salary: 48000,
      status: "Inactive",
    },
  ],
};

const employeeSlice = createSlice({
  name: "employees",
  initialState,
  reducers: {
    addEmployee: (state, action) => {
      state.list.push(action.payload);
    },
    updateEmployee: (state, action) => {
      const index = state.list.findIndex(
        (emp) => emp.id === action.payload.id
      );
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },
    deleteEmployee: (state, action) => {
      state.list = state.list.filter(
        (emp) => emp.id !== action.payload
      );
    },
  },
});

export const {
  addEmployee,
  updateEmployee,
  deleteEmployee,
} = employeeSlice.actions;

export default employeeSlice.reducer;
