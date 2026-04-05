import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Insights() {
  const { data } = useContext(AppContext);

  const expenses = data.filter(t => t.type === "expense");

  let max = 0, category = "";

  expenses.forEach(t => {
    if (t.amount > max) {
      max = t.amount;
      category = t.category;
    }
  });

  return (
    <div className="card p-3">
      <h5>Insights</h5>
      <p>Highest Spending Category: {category}</p>
    </div>
  );
}