import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface TestState {
  count: number;
  message: string;
}

const initialState: TestState = {
  count: 0,
  message: "Hello from Redux!",
};

export const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state) => {
      state.count += 1;
    },
    decrement: (state) => {
      state.count -= 1;
    },
    setMessage: (state, action: PayloadAction<string>) => {
      state.message = action.payload;
    },
    reset: (state) => {
      state.count = initialState.count;
      state.message = initialState.message;
    },
  },
});

export const { increment, decrement, setMessage, reset } = counterSlice.actions;
export default counterSlice.reducer;
