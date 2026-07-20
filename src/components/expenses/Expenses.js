import { useState } from "react";
import Card from "../ui/Card";
import { useSelector, useDispatch } from "react-redux";
import { setFilteredYear } from "../../features/expenses/expensesUiSlice";
import { useGetExpensesByYearQuery } from "../../features/expenses/expensesApiSlice";
import ExpenseFilter from "./ExpenseFilter";
import ExpenseItem from "./ExpenseItem";
import "./Expenses.css";

const Expenses = (props) => {
  const dispatch = useDispatch();
  const filteredYear = useSelector((state) => state.expensesUi.filteredYear);

  // RTK Query hook: fetches GET /api/expenses?year={filteredYear}
  // Each unique filteredYear value gets its OWN cache entry.
  // Switching from "2024" to "2025" sends a new network request.
  // Going back to "2024" uses the cached response (no network call).
  const {
    data: expenses = [], // default [] prevents undefined.map errors
    isLoading,
    isError,
    error,
  } = useGetExpensesByYearQuery(filteredYear);

  const changeFilteredYearHandler = (selectedYear) => {
    dispatch(setFilteredYear(selectedYear));
  };

  let content;
  if (isLoading) {
    content = <p className="expenses-list__fallback">Loading expenses...</p>;
  } else if (isError) {
    content = (
      <p className="expenses-list__fallback" style={{ color: "red" }}>
        {error?.data?.message ||
          "Failed to load expenses. Is the backend running?"}
      </p>
    );
  } else if (expenses.length === 0) {
    content = (
      <p className="expenses-list__fallback">
        No expenses found for {filteredYear}.
      </p>
    );
  } else {
    content = expenses.map((expense) => (
      <ExpenseItem key={expense.id} expense={expense} />
    ));
  }

  return (
    <Card className="expenses">
      <ExpenseFilter
        selected={filteredYear}
        onChangeFilter={changeFilteredYearHandler}
      />
      {content}
    </Card>
  );
};
export default Expenses;
