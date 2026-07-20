import { createSlice } from "@reduxjs/toolkit";

const expensesUiSlice = createSlice({
  name: "expensesUi", // action types will be "expensesUi/setEditExpenseId"
  initialState: {
    editExpenseId: null, //null -  no expense in edit mode
    filteredYear: "2024", //drives the year-filter query
    isAddFormVisible: false,
  },
  reducers: {
    setEditExpenseId(state, action) {
      state.editExpenseId = action.payload;
      state.isAddFormVisible = false; //show the form when an expense is in edit mode
    },
    clearEditExpenseId(state) {
      state.editExpenseId = null;
    },
    setFilteredYear(state, action) {
      state.filteredYear = action.payload;
    },
    showAddForm(state) {
      state.isAddFormVisible = true;
      state.editExpenseId = null; //hide the form when an expense is in edit mode
    },
    hideAddForm(state) {
      state.isAddFormVisible = false;
    },
  },
});

export const {
  setEditExpenseId,
  clearEditExpenseId,
  setFilteredYear,
  showAddForm,
  hideAddForm,
} = expensesUiSlice.actions;

export default expensesUiSlice.reducer;
