// features/leave/leaveSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  requests: [
    {
      id: "L001",
      employeeId: "EMP001",
      type: "Sick",
      status: "Pending",
      days: 2,
    },
  ],
  summary: {
    taken: 4,
  },
};


const leaveSlice = createSlice({
  name: "leave",
  initialState,
  reducers: {},
});

export default leaveSlice.reducer;
