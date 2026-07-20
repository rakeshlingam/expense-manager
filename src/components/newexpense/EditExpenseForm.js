import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  useGetExpensesByYearQuery,
  useUpdateExpenseMutation,
} from "../../features/expenses/expensesApiSlice";
import { clearEditExpenseId } from "../../features/expenses/expensesUiSlice";
import { toApiDate } from "../../utils/dateUtils";
import "./EditExpenseForm.css";

const EditExpenseForm = (props) => {
  const { expenseId, onCancelEdit } = props;
  const dispatch = useDispatch();
  const filteredYear = useSelector((state) => state.expensesUi.filteredYear);

  // Read the expense straight out of the RTK Query cache — no extra network call.
  const { expense } = useGetExpensesByYearQuery(filteredYear, {
    selectFromResult: ({ data }) => ({
      expense: data?.find((e) => e.id === expenseId),
    }),
  });

  // Pre-fill from the cache. The API date string is already "YYYY-MM-DD",
  // which is exactly what <input type="date"> expects.
  const [userInput, setUserInput] = useState({
    enteredTitle: expense?.title ?? "",
    enteredAmount: expense ? String(expense.amount) : "",
    enteredDate: expense?.date ?? "",
  });
  const [fieldErrors, setFieldErrors] = useState({});

  const [updateExpense, { isLoading }] = useUpdateExpenseMutation();

  const titleChangeHandler = (event) => {
    setUserInput((prevState) => {
      return { ...prevState, enteredTitle: event.target.value };
    });
  };

  const amountChangeHandler = (event) => {
    setUserInput((prevState) => {
      return { ...prevState, enteredAmount: event.target.value };
    });
  };

  const dateChangeHandler = (event) => {
    setUserInput((prevState) => {
      return { ...prevState, enteredDate: event.target.value };
    });
  };

  const submitHandler = async (event) => {
    event.preventDefault();
    setFieldErrors({});

    try {
      // The endpoint's query fn destructures { id, ...body } from this object.
      await updateExpense({
        id: expenseId,
        title: userInput.enteredTitle,
        amount: +userInput.enteredAmount,
        date: toApiDate(userInput.enteredDate),
      }).unwrap();

      dispatch(clearEditExpenseId());
    } catch (err) {
      if (err?.data?.validationErrors) {
        setFieldErrors(err.data.validationErrors);
      }
    }
  };

  if (!expense) {
    return <p>Loading expense data...</p>;
  }

  return (
    <form onSubmit={submitHandler}>
      <h1>Edit Expense</h1>
      <div className="new-expense__controls">
        <div className="new-expense__control">
          <label>Title</label>
          <input
            type="text"
            value={userInput.enteredTitle}
            onChange={titleChangeHandler}
          />
          {fieldErrors.title && <p className="error-text">{fieldErrors.title}</p>}
        </div>
        <div className="new-expense__control">
          <label>Amount</label>
          <input
            type="number"
            value={userInput.enteredAmount}
            onChange={amountChangeHandler}
          />
          {fieldErrors.amount && <p className="error-text">{fieldErrors.amount}</p>}
        </div>
        <div className="new-expense__control">
          <label>Date</label>
          <input
            type="date"
            value={userInput.enteredDate}
            onChange={dateChangeHandler}
            min="2019-01-01"
            max="2028-12-31"
          />
          {fieldErrors.date && <p className="error-text">{fieldErrors.date}</p>}
        </div>
        <div className="new-expense__actions">
          <button type="submit" disabled={isLoading}>
            {isLoading ? "Updating..." : "Update Expense"}
          </button>
        </div>
        <div className="new-expense__actions">
          <button type="button" onClick={onCancelEdit}>
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
};

export default EditExpenseForm;
