import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";
import type { PanelItem as Comment } from "@/types";

type CommentsState = {
  items: Comment[];
};

const initialState: CommentsState = {
  items: [],
};

const commentsSlice = createSlice({
  name: "comments",
  initialState,
  reducers: {
    addComment: {
      reducer(state, action: PayloadAction<Comment>) {
        state.items.push(action.payload);
      },
      prepare(label: string) {
        return { payload: { id: nanoid(), label } };
      },
    },
    removeComment(state, action: PayloadAction<string>) {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    updateComment(state, action: PayloadAction<Comment>) {
      const index = state.items.findIndex((t) => t.id === action.payload.id);
      if (index !== -1) state.items[index] = action.payload;
    },
  },
});

export const { addComment, removeComment, updateComment } =
  commentsSlice.actions;
export default commentsSlice.reducer;
