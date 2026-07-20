import "./App.css";
import Expenses from "./components/expenses/Expenses";
import NewExpense from "./components/newexpense/NewExpense";
function App() {
  return (
    <div className="App">
      <h1>Welcome to Expense Manager App</h1>
      <NewExpense />
      <Expenses />
    </div>
  );
}

export default App;
