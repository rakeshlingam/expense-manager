import { useState } from "react";
import { useDispatch } from "react-redux";
import Card from "../ui/Card";
import ConfirmationModal from "../ui/ConfirmationModal";
import ExpenseDate from "./ExpenseDate";
import { setEditExpenseId } from "../../features/expenses/expensesUiSlice";
import { useDeleteExpenseMutation } from "../../features/expenses/expensesApiSlice";
import { fromApiDate } from "../../utils/dateUtils";
import "./ExpenseItem.css";

const ExpenseItem = (props) => {
  const { expense } = props;
  const { id, title, amount, date } = expense;

  const dispatch = useDispatch();
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [deleteExpense, { isLoading: isDeleting }] = useDeleteExpenseMutation();

  const editHandler = (event) => {
    event.preventDefault();
    dispatch(setEditExpenseId(id));
  };

  const deleteHandler = (event) => {
    event.preventDefault();
    setIsConfirmingDelete(true);
  };

  const confirmDeleteHandler = async () => {
    // no .unwrap() needed here — the list auto-refetches via tag invalidation
    await deleteExpense(id);
    setIsConfirmingDelete(false);
  };

  const cancelDeleteHandler = () => {
    setIsConfirmingDelete(false);
  };

  // date from the API is a "YYYY-MM-DD" string — convert to a Date object
  // for ExpenseDate.js, which needs Date methods like getFullYear()/getDate().
  const dateObj = fromApiDate(date);

  return (
    <>
      {isConfirmingDelete && (
        <ConfirmationModal
          title="Delete Expense"
          message={`Are you sure you want to delete "${title}"?`}
          confirmText="Delete"
          cancelText="Cancel"
          onConfirm={confirmDeleteHandler}
          onCancel={cancelDeleteHandler}
        />
      )}
      <Card className="expense-item">
        <ExpenseDate date={dateObj} />
        <div className="expense-item__description">
          <h2>{title}</h2>
          <div className="expense-item__price">
            <span>&#x20B9;</span> {Number(amount).toFixed(2)}
          </div>
          <div className="expense-item__actions">
            <a
              href="#"
              className="expense-item__button expense-item__button--edit"
              onClick={editHandler}
            >
              Edit
            </a>
            <a
              href="#"
              className="expense-item__button expense-item__button--delete"
              onClick={deleteHandler}
              aria-disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </a>
          </div>
        </div>
      </Card>
    </>
  );
};
export default ExpenseItem;
