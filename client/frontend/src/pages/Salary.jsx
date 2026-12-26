
import { useState } from "react";
import "./Salary.css";

function Salary() {
  const [salaries, setSalaries] = useState([]);

  const [employeeName, setEmployeeName] = useState("");
  const [month, setMonth] = useState("");
  const [base, setBase] = useState("");
  const [bonus, setBonus] = useState("");
  const [deduction, setDeduction] = useState("");
  const [status, setStatus] = useState("Pending");
  const [paidDate, setPaidDate] = useState("");

  const netSalary =
    Number(base || 0) +
    Number(bonus || 0) -
    Number(deduction || 0);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-NP", {
      style: "currency",
      currency: "NPR",
      maximumFractionDigits: 0,
    }).format(amount);

  const handleAddSalary = (e) => {
    e.preventDefault();

    if (netSalary < 0) {
      alert("Deduction cannot be greater than total earnings.");
      return;
    }

    if (status === "Paid" && !paidDate) {
      alert("Please enter the paid date.");
      return;
    }

    const newSalary = {
      id: Date.now(),
      employeeName,
      month,
      base: Number(base),
      bonus: Number(bonus || 0),
      deduction: Number(deduction || 0),
      netSalary,
      status,
      paidDate: status === "Paid" ? paidDate : "",
    };

    setSalaries((prev) => [...prev, newSalary]);

    setEmployeeName("");
    setMonth("");
    setBase("");
    setBonus("");
    setDeduction("");
    setStatus("Pending");
    setPaidDate("");

    alert("Salary record added successfully!");
  };

  return (
    <div className="salary-page">

<<<<<<< HEAD
      {/* Header */}
=======
>>>>>>> 53173023a6ae3dba593e77251426f85814def290
      <div className="salary-header">
        <h1>Salary Management</h1>
        <p>Manage employee salaries and monthly payments.</p>
      </div>
<<<<<<< HEAD

      {/* Add Salary Form */}
=======
>>>>>>> 53173023a6ae3dba593e77251426f85814def290
      <form className="salary-form" onSubmit={handleAddSalary}>
        <h2>Add New Salary Record</h2>

        <div className="salary-inputs">

          <input
            type="text"
            placeholder="Employee Name"
            value={employeeName}
            onChange={(e) => setEmployeeName(e.target.value)}
            required
          />

          <input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Base Salary (NPR)"
            value={base}
            onChange={(e) => setBase(e.target.value)}
            min="0"
            required
          />

          <input
            type="number"
            placeholder="Bonus (NPR)"
            value={bonus}
            onChange={(e) => setBonus(e.target.value)}
            min="0"
          />

          <input
            type="number"
            placeholder="Deduction (NPR)"
            value={deduction}
            onChange={(e) => setDeduction(e.target.value)}
            min="0"
          />

          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              if (e.target.value === "Pending") {
                setPaidDate("");
              }
            }}
          >
            <option value="Pending">Pending</option>
            <option value="Paid">Paid</option>
          </select>

          {status === "Paid" && (
            <input
              type="date"
              value={paidDate}
              onChange={(e) => setPaidDate(e.target.value)}
              required
            />
          )}

        </div>
<<<<<<< HEAD

        {/* Net Salary */}
=======
>>>>>>> 53173023a6ae3dba593e77251426f85814def290
        <div className="salary-calculation">
          <span>Net Salary:</span>
          <strong>{formatCurrency(netSalary)}</strong>
        </div>

        <button type="submit" className="add-salary-btn">
          + Add Salary
        </button>
      </form>
<<<<<<< HEAD

      {/* Salary Records */}
=======
>>>>>>> 53173023a6ae3dba593e77251426f85814def290
      <div className="salary-list">
        <h2>Salary Records</h2>

        <table className="salary-table">

          <thead>
            <tr>
              <th>Employee</th>
              <th>Month</th>
              <th>Base</th>
              <th>Bonus</th>
              <th>Deduction</th>
              <th>Net</th>
              <th>Status</th>
              <th>Paid Date</th>
            </tr>
          </thead>

          <tbody>
            {salaries.length === 0 ? (
              <tr>
                <td colSpan="8" className="salary-empty">
                  No salary records added yet.
                </td>
              </tr>
            ) : (
              salaries.map((salary) => (
                <tr key={salary.id}>
                  <td>{salary.employeeName}</td>
                  <td>{salary.month}</td>
                  <td>{formatCurrency(salary.base)}</td>
                  <td>{formatCurrency(salary.bonus)}</td>
                  <td>{formatCurrency(salary.deduction)}</td>
                  <td>
                    <strong>{formatCurrency(salary.netSalary)}</strong>
                  </td>

                  <td>
                    <span
                      className={`salary-status ${
                        salary.status === "Paid"
                          ? "salary-paid"
                          : "salary-pending"
                      }`}
                    >
                      {salary.status}
                    </span>
                  </td>

<<<<<<< HEAD
                  <td>{salary.paidDate || "—"}</td>
=======
                  <td>{salary.paidDate || "ΓÇö"}</td>
>>>>>>> 53173023a6ae3dba593e77251426f85814def290
                </tr>
              ))
            )}
          </tbody>

        </table>
      </div>

    </div>
  );
}

export default Salary;
