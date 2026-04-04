import { configureStore, combineReducers } from "@reduxjs/toolkit";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "./persist-storage";
import authReducer from "./slices/auth.slice";
import teamsReducer from "./slices/teams.slice";
import playersReducer from "./slices/players.slice";
import commentsReducer from "./slices/comments.slice";

const persistConfig = {
  key: "root",
  version: 1,
  storage,
  whitelist: ["auth", "teams", "players", "comments"], // Only persist these slices
};

const rootReducer = {
  auth: authReducer,
  teams: teamsReducer,
  players: playersReducer,
  comments: commentsReducer,
};

const combinedReducer = combineReducers(rootReducer);
const persistedReducer = persistReducer(persistConfig, combinedReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        ignoredPaths: ["register", "rehydrate"],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
