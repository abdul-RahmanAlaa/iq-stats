import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";
import type { PanelItem as Team } from "@/types";

type TeamsState = {
  items: Team[];
};

const initialState: TeamsState = {
  items: [],
};

const teamsSlice = createSlice({
  name: "teams",
  initialState,
  reducers: {
    addTeam: {
      reducer(state, action: PayloadAction<Team>) {
        state.items.push(action.payload);
      },
      prepare(label: string) {
        return { payload: { id: nanoid(), label } };
      },
    },
    removeTeam(state, action: PayloadAction<string>) {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    updateTeam(state, action: PayloadAction<Team>) {
      const index = state.items.findIndex((t) => t.id === action.payload.id);
      if (index !== -1) state.items[index] = action.payload;
    },
  },
});

export const { addTeam, removeTeam, updateTeam } = teamsSlice.actions;
export default teamsSlice.reducer;
