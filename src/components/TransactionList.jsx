import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

export default function TransactionList() {
  const { data } = useContext(AppContext);
  const [search, setSearch] = useState("");

  const filtered = data.filter(t =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="card shadow border-0 mb-4">
      <div className="card-body">
        <h5 className="mb-3">📋 Transactions</h5>

        <input
          className="form-control mb-3"
          placeholder="🔍 Search category..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <table className="table table-hover align-middle">
          <thead className="table-primary">
            <tr>
              <th>Date</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Type</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map(t => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td className="fw-bold">₹{t.amount}</td>
                <td>{t.category}</td>
                <td>
                  <span
                    className={`badge ${
                      t.type === "income" ? "bg-success" : "bg-danger"
                    }`}
                  >
                    {t.type}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}