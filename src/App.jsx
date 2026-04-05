import SummaryCards from "./components/SummaryCards";
import Charts from "./components/Charts";
import TransactionList from "./components/TransactionList";
import RoleSwitcher from "./components/RoleSwitcher";
import Insights from "./components/Insights";

function App() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
        <div className="container">
          <span className="navbar-brand fw-bold fs-4">
            💰 Finance Dashboard
          </span>
        </div>
      </nav>

      {/* Main Container */}
      <div className="container mt-4">

        {/* Role Switch */}
        <div className="d-flex justify-content-end mb-3">
          <RoleSwitcher />
        </div>

        {/* Summary Cards */}
        <SummaryCards />

        {/* Charts Section */}
        <Charts />

        {/* Transactions */}
        <TransactionList />

        {/* Insights */}
        <Insights />

      </div>
    </>
  );
}

export default App;