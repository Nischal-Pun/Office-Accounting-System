
import { useEffect, useState } from "react";

import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Users,
  GraduationCap,
  CreditCard,
  Receipt,
  Clock,
  RefreshCw,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import {
  getDashboardSummary,
  getMonthlyReport,
  getRecentTransactions,
  getExpenseBreakdown,
} from "../api/dashboardService";

import "./Dashboard.css";

const expenseColors = [
  "#16a34a",
  "#2563eb",
  "#f59e0b",
  "#9333ea",
  "#ef4444",
];

const money = (amount) =>
  `Rs. ${Number(amount || 0).toLocaleString("en-IN")}`;

function Dashboard() {
  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    totalStudents: 0,
    totalEmployees: 0,
    pendingFees: 0,
    salaryPaid: 0,
    transactionCount: 0,
  });

  const [monthlyData, setMonthlyData] = useState([]);
  const [expenseData, setExpenseData] = useState([]);
  const [transactions, setTransactions] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const [
        summaryResult,
        monthlyResult,
        recentResult,
        expenseResult,
      ] = await Promise.all([
        getDashboardSummary(),
        getMonthlyReport(),
        getRecentTransactions(),
        getExpenseBreakdown(),
      ]);

      setSummary((prev) => ({
        ...prev,
        ...summaryResult,
      }));

      setMonthlyData(monthlyResult);
      setTransactions(recentResult);
      setExpenseData(expenseResult);
    } catch (err) {
      console.error("Dashboard API Error:", err);
      setError(
        "Unable to load dashboard data. Please check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const netProfit =
    Number(summary.totalIncome || 0) -
    Number(summary.totalExpenses || 0);
  const summaryData = [
    {
      title: "Total Income",
      amount: money(summary.totalIncome),
      change: "All recorded income",
      icon: Wallet,
      color: "green",
    },
    {
      title: "Total Expenses",
      amount: money(summary.totalExpenses),
      change: "All recorded expenses",
      icon: TrendingDown,
      color: "red",
    },
    {
      title: "Net Profit",
      amount: money(netProfit),
      change: "Income - Expenses",
      icon: TrendingUp,
      color: "blue",
    },
    {
      title: "Total Students",
      amount: summary.totalStudents,
      change: "Registered students",
      icon: GraduationCap,
      color: "purple",
    },
    {
      title: "Total Employees",
      amount: summary.totalEmployees,
      change: "Registered employees",
      icon: Users,
      color: "orange",
    },
    {
      title: "Pending Fees",
      amount: money(summary.pendingFees),
      change: "Outstanding fees",
      icon: Clock,
      color: "yellow",
    },
    {
      title: "Salary Paid",
      amount: money(summary.salaryPaid),
      change: "This month",
      icon: CreditCard,
      color: "cyan",
    },
    {
      title: "Transactions",
      amount: summary.transactionCount,
      change: "Recorded transactions",
      icon: Receipt,
      color: "pink",
    },
  ];

  const currentDate = new Date().toLocaleDateString(
    "en-US",
    {
      month: "long",
      year: "numeric",
    }
  );

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>
            Welcome back! Here's your business overview.
          </p>
        </div>

        <div className="dashboard-date">
          <span>{currentDate}</span>
        </div>
      </div>
      {loading && (
        <div className="dashboard-loading">
          Loading dashboard data...
        </div>
      )}
      {!loading && error && (
        <div className="dashboard-error">
          <p>{error}</p>

          <button onClick={fetchDashboardData}>
            <RefreshCw size={16} />
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="summary-grid">

            {summaryData.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  className="summary-card"
                  key={index}
                >
                  <div
                    className={`summary-icon ${item.color}`}
                  >
                    <Icon size={24} />
                  </div>

                  <div className="summary-info">
                    <p>{item.title}</p>
                    <h2>{item.amount}</h2>
                    <span>{item.change}</span>
                  </div>
                </div>
              );
            })}

          </div>
          <div className="charts-grid">

            <div className="chart-card">

              <div className="card-header">
                <h3>Income vs Expenses</h3>
                <span>Monthly Report</span>
              </div>

              <ResponsiveContainer
                width="100%"
                height={300}
              >
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />

                  <Bar
                    dataKey="income"
                    fill="#16a34a"
                    radius={[5, 5, 0, 0]}
                  />

                  <Bar
                    dataKey="expenses"
                    fill="#ef4444"
                    radius={[5, 5, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>

            </div>
            <div className="chart-card">

              <div className="card-header">
                <h3>Expense Breakdown</h3>
                <span>This Month</span>
              </div>

              <ResponsiveContainer
                width="100%"
                height={300}
              >
                <PieChart>
                  <Pie
                    data={expenseData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label
                  >
                    {expenseData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={
                          expenseColors[
                            index % expenseColors.length
                          ]
                        }
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>

            </div>

          </div>
          <div className="transactions-card">

            <div className="card-header">
              <h3>Recent Transactions</h3>
              <span>Latest Records</span>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Description</th>
                    <th>Category</th>
                    <th>Date</th>
                    <th>Amount</th>
                  </tr>
                </thead>

                <tbody>
                  {transactions.map((item) => (
                    <tr key={item._id || item.id}>
                      <td>
                        {item.title || item.description}
                      </td>

                      <td>{item.category}</td>

                      <td>
                        {new Date(
                          item.date
                        ).toLocaleDateString("en-GB")}
                      </td>

                      <td
                        className={
                          item.type === "income"
                            ? "income"
                            : "expense"
                        }
                      >
                        {item.type === "income" ? "+" : "-"}{" "}
                        {money(item.amount)}
                      </td>
                    </tr>
                  ))}

                  {transactions.length === 0 && (
                    <tr>
                      <td colSpan="4">
                        No transactions available.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>
        </>
      )}

    </div>
  );
}

export default Dashboard;
