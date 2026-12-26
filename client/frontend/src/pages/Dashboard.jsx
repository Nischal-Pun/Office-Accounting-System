
<<<<<<< HEAD
import { useState } from "react";
=======
import { useEffect, useState } from "react";

>>>>>>> 53173023a6ae3dba593e77251426f85814def290
import {
  Wallet,
  TrendingUp,
  TrendingDown,
<<<<<<< HEAD
  Clock,
  Users,
  Receipt,
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  CalendarDays,
  Plus
} from "lucide-react";

import {
  ResponsiveContainer,
=======
  Users,
  GraduationCap,
  CreditCard,
  Receipt,
  Clock,
  RefreshCw,
} from "lucide-react";

import {
>>>>>>> 53173023a6ae3dba593e77251426f85814def290
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
<<<<<<< HEAD
  Legend,
  PieChart,
  Pie,
  Cell
} from "recharts";

import "./Dashboard.css";

// Sample monthly financial data
const monthlyData = [
  { month: "Jan", income: 180000, expenses: 90000 },
  { month: "Feb", income: 220000, expenses: 110000 },
  { month: "Mar", income: 190000, expenses: 85000 },
  { month: "Apr", income: 250000, expenses: 120000 },
  { month: "May", income: 280000, expenses: 140000 },
  { month: "Jun", income: 240000, expenses: 95000 }
];

// Expense categories
const expenseData = [
  { name: "Salary", value: 45000, color: "#2563eb" },
  { name: "Rent", value: 20000, color: "#16a34a" },
  { name: "Utilities", value: 10000, color: "#f59e0b" },
  { name: "Office Supplies", value: 7000, color: "#9333ea" },
  { name: "Others", value: 3000, color: "#ec4899" }
];

// Recent transactions
const transactions = [
  {
    id: "TRX001",
    name: "Office Rent",
    category: "Rent",
    date: "2026-12-24",
    amount: 20000,
    type: "Expense",
    status: "Paid"
  },
  {
    id: "TRX002",
    name: "Client Payment",
    category: "Income",
    date: "2026-12-23",
    amount: 50000,
    type: "Income",
    status: "Paid"
  },
  {
    id: "TRX003",
    name: "Staff Salary",
    category: "Salary",
    date: "2026-12-22",
    amount: 35000,
    type: "Expense",
    status: "Pending"
  },
  {
    id: "TRX004",
    name: "Service Payment",
    category: "Income",
    date: "2026-12-20",
    amount: 30000,
    type: "Income",
    status: "Paid"
  },
  {
    id: "TRX005",
    name: "Electricity Bill",
    category: "Utilities",
    date: "2026-12-18",
    amount: 5000,
    type: "Expense",
    status: "Overdue"
  }
];

// Pending payments
const pendingPayments = [
  {
    name: "Staff Salary",
    description: "Monthly salary",
    amount: 35000
  },
  {
    name: "Electricity Bill",
    description: "Utility payment",
    amount: 5000
  },
  {
    name: "Internet Bill",
    description: "Monthly internet",
    amount: 2500
  }
];

// Recent activities
const activities = [
  {
    title: "New income transaction added",
    time: "Today, 10:30 AM"
  },
  {
    title: "Employee salary updated",
    time: "Yesterday, 3:15 PM"
  },
  {
    title: "Expense record created",
    time: "Yesterday, 11:20 AM"
  },
  {
    title: "Monthly report generated",
    time: "2 days ago"
  }
];

const formatCurrency = (amount) =>
  `Rs. ${amount.toLocaleString("en-IN")}`;

function Dashboard() {
  const [period, setPeriod] = useState("6 Months");

  const today = new Date();

  const formattedDate = today.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });

  const summaryCards = [
    {
      title: "Total Income",
      amount: "Rs. 2,50,000",
      change: "+12.5% from last month",
      icon: Wallet,
      color: "green"
    },
    {
      title: "Total Expenses",
      amount: "Rs. 85,000",
      change: "+5.2% from last month",
      icon: TrendingDown,
      color: "red"
    },
    {
      title: "Net Profit",
      amount: "Rs. 1,65,000",
      change: "+18.4% from last month",
      icon: TrendingUp,
      color: "blue"
    },
    {
      title: "Pending Payments",
      amount: "Rs. 42,500",
      change: "3 pending payments",
      icon: Clock,
      color: "orange"
    }
  ];

  const formatChartValue = (value) =>
    `Rs. ${(value / 1000).toFixed(0)}K`;

  return (
    <div className="dashboard">

      {/* Dashboard Header */}
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome to Office Accounting System</p>
        </div>

        <div className="dashboard-date">
          <CalendarDays size={16} />
          {" "}{formattedDate}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <button type="button">
          <Plus size={16} /> Add Income
        </button>

        <button type="button">
          <Plus size={16} /> Add Expense
        </button>

        <button type="button">
          <Receipt size={16} /> Generate Report
        </button>
      </div>

      {/* Summary Cards */}
      <div className="summary-grid">

        {summaryCards.map((card, index) => {
          const Icon = card.icon;

          return (
            <div className="summary-card" key={index}>
              <div className={`summary-icon ${card.color}`}>
                <Icon size={25} />
              </div>

              <div className="summary-info">
                <p>{card.title}</p>
                <h2>{card.amount}</h2>
                <span>{card.change}</span>
              </div>
            </div>
          );
        })}

      </div>

      {/* Financial Charts */}
      <div className="charts-grid">

        {/* Income and Expenses */}
        <div className="chart-card">
          <div className="card-header">
            <div>
              <h3>Financial Overview</h3>
              <span>Income vs Expenses</span>
            </div>

            <select
              className="chart-filter"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
            >
              <option>6 Months</option>
              <option>Yearly</option>
            </select>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis dataKey="month" />
              <YAxis tickFormatter={formatChartValue} />

              <Tooltip
                formatter={(value) => formatCurrency(value)}
              />

              <Legend />

              <Bar
                dataKey="income"
                name="Income"
                fill="#16a34a"
                radius={[5, 5, 0, 0]}
              />

              <Bar
                dataKey="expenses"
                name="Expenses"
                fill="#ef4444"
                radius={[5, 5, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Expense Categories */}
        <div className="chart-card">
          <div className="card-header">
            <div>
              <h3>Expense Categories</h3>
              <span>Expense breakdown</span>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={expenseData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={85}
                innerRadius={50}
                paddingAngle={3}
              >
                {expenseData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={entry.color}
                  />
                ))}
              </Pie>

              <Tooltip
                formatter={(value) => formatCurrency(value)}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="category-list">
            {expenseData.map((item, index) => (
              <div className="category-item" key={index}>
                <div className="category-info">
                  <span>
                    <span
                      style={{
                        display: "inline-block",
                        width: "9px",
                        height: "9px",
                        borderRadius: "50%",
                        background: item.color,
                        marginRight: "8px"
                      }}
                    />
                    {item.name}
                  </span>

                  <strong>{formatCurrency(item.value)}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Recent Transactions */}
      <div className="transactions-card">

        <div className="card-header">
          <div>
            <h3>Recent Transactions</h3>
            <span>Latest financial activities</span>
          </div>

          <span>View All</span>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Description</th>
                <th>Category</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Type</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td>{transaction.id}</td>
                  <td>{transaction.name}</td>
                  <td>{transaction.category}</td>
                  <td>{transaction.date}</td>

                  <td
                    className={
                      transaction.type === "Income"
                        ? "income"
                        : "expense"
                    }
                  >
                    {transaction.type === "Income" ? "+" : "-"}
                    {formatCurrency(transaction.amount)}
                  </td>

                  <td>{transaction.type}</td>

                  <td>
                    <span
                      className={`status ${transaction.status.toLowerCase()}`}
                    >
                      {transaction.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

      {/* Bottom Sections */}
      <div className="bottom-grid">

        {/* Pending Payments */}
        <div className="payment-card">

          <div className="card-header">
            <div>
              <h3>Pending Payments</h3>
              <span>Payments requiring attention</span>
            </div>

            <Clock size={20} color="#d97706" />
          </div>

          <div className="payment-list">
            {pendingPayments.map((payment, index) => (
              <div className="payment-item" key={index}>
                <div className="payment-info">
                  <h4>{payment.name}</h4>
                  <p>{payment.description}</p>
                </div>

                <div className="payment-amount">
                  {formatCurrency(payment.amount)}
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Recent Activities */}
        <div className="activity-card">

          <div className="card-header">
            <div>
              <h3>Recent Activities</h3>
              <span>Latest system updates</span>
            </div>

            <Users size={20} color="#2563eb" />
          </div>

          <div className="activity-list">
            {activities.map((activity, index) => (
              <div className="activity-item" key={index}>
                <div className="activity-dot" />

                <div className="activity-info">
                  <p>{activity.title}</p>
                  <span>{activity.time}</span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
=======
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
>>>>>>> 53173023a6ae3dba593e77251426f85814def290

    </div>
  );
}

export default Dashboard;
