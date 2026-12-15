import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarDays,
  Download,
  Plus,
  Search,
  SlidersHorizontal,
  Wallet,
  X,
  Trash2,
} from "lucide-react";
import "./Transaction.css";

const STORAGE_KEY = "officepro-transactions-v1";

const starterTransactions = [
  {
    id: 1,
    type: "income",
    title: "Monthly Tuition Fee",
    category: "Student Fees",
    party: "Aarav Sharma",
    date: "2026-12-04",
    amount: 15000,
    method: "Bank Transfer",
    reference: "INC-001",
  },
  {
    id: 2,
    type: "income",
    title: "Admission Fee",
    category: "Admission",
    party: "Sanjana KC",
    date: "2026-12-03",
    amount: 10000,
    method: "Cash",
    reference: "INC-002",
  },
  {
    id: 3,
    type: "expense",
    title: "Office Rent",
    category: "Rent",
    party: "Landlord",
    date: "2026-12-02",
    amount: 12000,
    method: "Bank Transfer",
    reference: "EXP-001",
  },
  {
    id: 4,
    type: "expense",
    title: "Staff Salary",
    category: "Salary",
    party: "Teaching Staff",
    date: "2026-12-03",
    amount: 25000,
    method: "Bank Transfer",
    reference: "EXP-002",
  },
];

const incomeCategories = [
  "Student Fees",
  "Admission",
  "Service Income",
  "Other Income",
];

const expenseCategories = [
  "Salary",
  "Rent",
  "Utilities",
  "Office Supplies",
  "Maintenance",
  "Transport",
  "Other",
];

const money = (amount) =>
  `Rs. ${Number(amount || 0).toLocaleString("en-IN")}`;

const readTransactions = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : starterTransactions;
  } catch {
    return starterTransactions;
  }
};

export default function Transactions({ type }) {
  const isIncome = type === "income";

  const [transactions, setTransactions] = useState(readTransactions);
  const [search, setSearch] = useState("");
  const [period, setPeriod] = useState("this-month");
  const [category, setCategory] = useState("All categories");
  const [showForm, setShowForm] = useState(false);

  const categories = isIncome
    ? incomeCategories
    : expenseCategories;

  const [form, setForm] = useState({
    title: "",
    category: categories[0],
    party: "",
    date: new Date().toISOString().slice(0, 10),
    amount: "",
    method: "Cash",
    note: "",
  });

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(transactions)
    );
  }, [transactions]);

  const ownTransactions = transactions.filter(
    (item) => item.type === type
  );

  const filtered = useMemo(() => {
    const now = new Date();

    return ownTransactions
      .filter((item) => {
        const date = new Date(`${item.date}T00:00:00`);

        const matchesSearch = [
          item.title,
          item.party,
          item.category,
          item.reference,
        ]
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase());

        const matchesCategory =
          category === "All categories" ||
          item.category === category;

        const matchesPeriod =
          period === "all" ||
          (period === "this-month" &&
            date.getMonth() === now.getMonth() &&
            date.getFullYear() === now.getFullYear()) ||
          (period === "last-month" &&
            date.getMonth() ===
              new Date(
                now.getFullYear(),
                now.getMonth() - 1
              ).getMonth() &&
            date.getFullYear() ===
              new Date(
                now.getFullYear(),
                now.getMonth() - 1
              ).getFullYear());

        return (
          matchesSearch &&
          matchesCategory &&
          matchesPeriod
        );
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [ownTransactions, search, category, period]);

  const total = ownTransactions.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  const monthTotal = ownTransactions
    .filter((item) => {
      const date = new Date(`${item.date}T00:00:00`);
      const now = new Date();

      return (
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear()
      );
    })
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const average = ownTransactions.length
    ? total / ownTransactions.length
    : 0;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim() || Number(form.amount) <= 0) {
      return;
    }

    const newTransaction = {
      ...form,
      id: Date.now(),
      type,
      amount: Number(form.amount),
      reference: `${isIncome ? "INC" : "EXP"}-${Date.now()}`,
    };

    setTransactions((prev) => [
      newTransaction,
      ...prev,
    ]);

    setShowForm(false);

    setForm({
      title: "",
      category: categories[0],
      party: "",
      date: new Date().toISOString().slice(0, 10),
      amount: "",
      method: "Cash",
      note: "",
    });
  };

  const handleDelete = (id) => {
    setTransactions((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const exportCSV = () => {
    const rows = [
      [
        "Reference",
        "Date",
        "Description",
        "Category",
        "Party",
        "Payment",
        "Amount",
      ],
      ...filtered.map((item) => [
        item.reference,
        item.date,
        item.title,
        item.category,
        item.party,
        item.method,
        item.amount,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map(
            (cell) =>
              `"${String(cell ?? "").replaceAll('"', '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv" })
    );

    const link = document.createElement("a");
    link.href = url;
    link.download = `${type}-transactions.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="transaction-page">


      <header className="transaction-heading">
        <div>
          <div className="eyebrow">
            FINANCIAL MANAGEMENT / {type.toUpperCase()}
          </div>

          <h1>{isIncome ? "Income" : "Expenses"}</h1>

          <p>
            {isIncome
              ? "Track and manage money coming into your office."
              : "Keep track of office spending and outgoing payments."}
          </p>
        </div>

        <button
          className={`primary-action ${
            isIncome ? "income-action" : "expense-action"
          }`}
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} />
          Add {isIncome ? "Income" : "Expense"}
        </button>
      </header>

      <section className="transaction-stats">

        <article className="transaction-stat">
          <div className={`stat-icon ${isIncome ? "stat-green" : "stat-red"}`}>
            {isIncome ? (
              <ArrowDownLeft size={21} />
            ) : (
              <ArrowUpRight size={21} />
            )}
          </div>

          <div>
            <span>Total {isIncome ? "Income" : "Expenses"}</span>
            <strong>{money(total)}</strong>
            <small>All recorded transactions</small>
          </div>
        </article>

        <article className="transaction-stat">
          <div className="stat-icon stat-blue">
            <CalendarDays size={21} />
          </div>

          <div>
            <span>This Month</span>
            <strong>{money(monthTotal)}</strong>
            <small>Current month total</small>
          </div>
        </article>

        <article className="transaction-stat">
          <div className="stat-icon stat-purple">
            <Wallet size={21} />
          </div>

          <div>
            <span>Transactions</span>
            <strong>{ownTransactions.length}</strong>
            <small>Average {money(average)}</small>
          </div>
        </article>

      </section>


      <section className="transaction-panel">

        <div className="panel-top">
          <div>
            <h2>
              {isIncome ? "Income Records" : "Expense Records"}
            </h2>
            <p>Review and manage your transactions</p>
          </div>

          <button
            className="export-button"
            onClick={exportCSV}
          >
            <Download size={16} />
            Export CSV
          </button>
        </div>


        <div className="transaction-filters">

          <label className="search-field">
            <Search size={17} />

            <input
              placeholder="Search transactions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>

          <label className="select-field">
            <SlidersHorizontal size={16} />

            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
            >
              <option value="this-month">This month</option>
              <option value="last-month">Last month</option>
              <option value="all">All time</option>
            </select>
          </label>

          <label className="select-field">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>All categories</option>

              {categories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>

        </div>

        <div className="records-wrap">
          <table className="records-table">

            <thead>
              <tr>
                <th>DESCRIPTION</th>
                <th>CATEGORY</th>
                <th>DATE</th>
                <th>PARTY / SOURCE</th>
                <th>PAYMENT</th>
                <th className="amount-cell">AMOUNT</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>

                  <td>
                    <div className="record-title">
                      {item.title}
                    </div>
                    <div className="record-ref">
                      {item.reference}
                    </div>
                  </td>

                  <td>
                    <span
                      className={`category-pill ${
                        isIncome ? "pill-income" : "pill-expense"
                      }`}
                    >
                      {item.category}
                    </span>
                  </td>

                  <td>
                    {new Date(
                      `${item.date}T00:00:00`
                    ).toLocaleDateString("en-GB")}
                  </td>

                  <td>{item.party || "—"}</td>

                  <td>{item.method}</td>

                  <td
                    className={`amount-cell ${
                      isIncome ? "amount-income" : "amount-expense"
                    }`}
                  >
                    {money(item.amount)}
                  </td>

                  <td>
                    <button
                      className="delete-record"
                      onClick={() => handleDelete(item.id)}
                      title="Delete transaction"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>

                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan="7" className="empty-records">
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        <footer className="table-footer">
          <span>
            Showing <b>{filtered.length}</b> of{" "}
            <b>{ownTransactions.length}</b> records
          </span>

          <span>Amounts in NPR (Rs.)</span>
        </footer>

      </section>

      {showForm && (
        <div
          className="modal-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowForm(false);
            }
          }}
        >
          <section className="transaction-modal">

            <div className="modal-heading">
              <div>
                <h2>
                  Add {isIncome ? "Income" : "Expense"}
                </h2>
                <p>Enter transaction details.</p>
              </div>

              <button
                className="modal-close"
                onClick={() => setShowForm(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <label>
                Description

                <input
                  required
                  placeholder="Transaction description"
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                />
              </label>

              <div className="form-two-col">

                <label>
                  Category

                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        category: e.target.value,
                      })
                    }
                  >
                    {categories.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </label>

                <label>
                  Amount (Rs.)

                  <input
                    required
                    type="number"
                    min="0.01"
                    step="0.01"
                    placeholder="0.00"
                    value={form.amount}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        amount: e.target.value,
                      })
                    }
                  />
                </label>

              </div>

              <div className="form-two-col">

                <label>
                  {isIncome ? "Received from" : "Paid to"}

                  <input
                    placeholder="Name or organization"
                    value={form.party}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        party: e.target.value,
                      })
                    }
                  />
                </label>

                <label>
                  Date

                  <input
                    required
                    type="date"
                    value={form.date}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        date: e.target.value,
                      })
                    }
                  />
                </label>

              </div>

              <label>
                Payment Method

                <select
                  value={form.method}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      method: e.target.value,
                    })
                  }
                >
                  <option>Cash</option>
                  <option>Bank Transfer</option>
                  <option>Mobile Banking</option>
                  <option>Cheque</option>
                  <option>Card</option>
                </select>
              </label>

              <label>
                Notes

                <textarea
                  rows="2"
                  value={form.note}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      note: e.target.value,
                    })
                  }
                />
              </label>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className={`primary-action ${
                    isIncome ? "income-action" : "expense-action"
                  }`}
                >
                  Save {isIncome ? "Income" : "Expense"}
                </button>

              </div>

            </form>
          </section>
        </div>
      )}

    </div>
  );
}