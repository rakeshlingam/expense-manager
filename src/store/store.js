import { configureStore } from "@reduxjs/toolkit";
import expensesUiReducer from "../features/expenses/expensesUiSlice";
import { expensesApiSlice } from "../features/expenses/expensesApiSlice";

const store = configureStore({
  reducer: {
    expensesUi: expensesUiReducer,
    [expensesApiSlice.reducerPath]: expensesApiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(expensesApiSlice.middleware),
});

export default store;
