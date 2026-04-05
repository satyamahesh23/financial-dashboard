import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function SummaryCards() {
  const { data } = useContext(AppContext);

  const income = data
    .filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = data
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  return (
    <div className="row mb-4 g-3">
      <div className="col-md-4">
        <div className="card shadow border-0 p-3 text-center bg-light">
          <h6 className="text-muted">Total Balance</h6>
          <h2 className="text-primary fw-bold">₹{balance}</h2>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card shadow border-0 p-3 text-center bg-light">
          <h6 className="text-muted">Income</h6>
          <h2 className="text-success fw-bold">₹{income}</h2>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card shadow border-0 p-3 text-center bg-light">
          <h6 className="text-muted">Expenses</h6>
          <h2 className="text-danger fw-bold">₹{expense}</h2>
        </div>
      </div>
    </div>
  );
}