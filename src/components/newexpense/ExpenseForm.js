import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useAddExpenseMutation } from "../../features/expenses/expensesApiSlice";
import { hideAddForm } from "../../features/expenses/expensesUiSlice";
import { toApiDate } from "../../utils/dateUtils";
import "./ExpenseForm.css";

const ExpenseForm = (props) => {
  const [userInput, setUserInput] = useState({
    enteredTitle: "",
    enteredAmount: "",
    enteredDate: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});

  // addExpense = trigger function; isLoading = true while the POST is in-flight
  const [addExpense, { isLoading }] = useAddExpenseMutation();
  const dispatch = useDispatch();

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
      // .unwrap() throws on error (4xx/5xx), resolves to the response on success
      await addExpense({
        title: userInput.enteredTitle,
        amount: +userInput.enteredAmount,
        date: toApiDate(userInput.enteredDate),
      }).unwrap();

      // Success — close the form; the list auto-refreshes via tag invalidation
      dispatch(hideAddForm());
    } catch (err) {
      // Backend returned 400 with ErrorResponseDto.validationErrors
      if (err?.data?.validationErrors) {
        setFieldErrors(err.data.validationErrors);
      }
    }
  };

  return (
    <form onSubmit={submitHandler}>
      <h1>Add New Expense</h1>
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
            {isLoading ? "Saving..." : "Add Expense"}
          </button>
        </div>
        <div className="new-expense__actions">
          <button type="button" onClick={props.onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
};

export default ExpenseForm;
