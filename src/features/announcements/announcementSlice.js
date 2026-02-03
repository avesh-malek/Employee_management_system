// features/announcements/announcementSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [
    {
      id: "A001",
      title: "Office Holiday",
      message: "Office will remain closed on Friday",
      date: "2024-02-10",
    },
  ],
};

const announcementSlice = createSlice({
  name: "announcements",
  initialState,
  reducers: {},
});

export default announcementSlice.reducer;
