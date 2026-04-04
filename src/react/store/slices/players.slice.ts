import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";
import type { PanelItem as Player } from "@/types";

type PlayersState = {
  items: Player[];
};

const initialState: PlayersState = {
  items: [],
};

const playersSlice = createSlice({
  name: "players",
  initialState,
  reducers: {
    addPlayer: {
      reducer(state, action: PayloadAction<Player>) {
        state.items.push(action.payload);
      },
      prepare(label: string) {
        return { payload: { id: nanoid(), label } };
      },
    },
    removePlayer(state, action: PayloadAction<string>) {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    updatePlayer(state, action: PayloadAction<Player>) {
      const index = state.items.findIndex((t) => t.id === action.payload.id);
      if (index !== -1) state.items[index] = action.payload;
    },
  },
});

export const { addPlayer, removePlayer, updatePlayer } = playersSlice.actions;
export default playersSlice.reducer;
