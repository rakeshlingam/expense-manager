import React, { useEffect, useState } from "react";

import "./NewExpense.css";
import ExpenseForm from "./ExpenseForm";
import EditExpenseForm from "./EditExpenseForm";
import { useSelector, useDispatch } from "react-redux";

import {
  setEditExpenseId,
  clearEditExpenseId,
  showAddForm,
  hideAddForm,
} from "../../features/expenses/expensesUiSlice";

const NewExpense = (props) => {
  const dispatch = useDispatch();
  const editExpenseId = useSelector((state) => state.expensesUi.editExpenseId);
  const isAddFormVisible = useSelector(
    (state) => state.expensesUi.isAddFormVisible,
  );

  // Edit mode - show the edit form pre-filled with the expense data

  if (editExpenseId !== null) {
    return (
      <div className="new-expense">
        <EditExpenseForm
          expenseId={editExpenseId}
          onCancelEdit={() => dispatch(clearEditExpenseId())}
        />
      </div>
    );
  }

  // Add mode - show the add form when the "Add New Expense" button is clicked
  if (isAddFormVisible) {
    return (
      <div className="new-expense">
        <ExpenseForm onCancel={() => dispatch(hideAddForm())} />
      </div>
    );
  }

  // Default state - show the "Add New Expense" button
  return (
    <div className="new-expense">
      <button onClick={() => dispatch(showAddForm())}>Add New Expense</button>
    </div>
  );
};

export default NewExpense;
