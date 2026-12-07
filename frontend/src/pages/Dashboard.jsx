
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Users,
  GraduationCap,
  CreditCard,
  Receipt,
  Clock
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
  Cell
} from "recharts";

import "./Dashboard.css";


const summaryData = [
  {
    title: "Total Income",
    amount: "Rs. 2,24,500",
    change: "+12.5%",
    icon: Wallet,
    color: "green"
  },
  {
    title: "Total Expenses",
    amount: "Rs. 89,600",
    change: "+5.2%",
    icon: TrendingDown,
    color: "red"
  },
  {
    title: "Net Profit",
    amount: "Rs. 1,34,900",
    change: "+18.2%",
    icon: TrendingUp,
    color: "blue"
  },
  {
    title: "Total Students",
    amount: "250",
    change: "+8.4%",
    icon: GraduationCap,
    color: "purple"
  },
  {
    title: "Total Employees",
    amount: "32",
    change: "+2.1%",
    icon: Users,
    color: "orange"
  },
  {
    title: "Pending Fees",
    amount: "Rs. 45,000",
    change: "12 Pending",
    icon: Clock,
    color: "yellow"
  },
  {
    title: "Salary Paid",
    amount: "Rs. 1,20,000",
    change: "This Month",
    icon: CreditCard,
    color: "cyan"
  },
  {
    title: "Transactions",
    amount: "156",
    change: "This Month",
    icon: Receipt,
    color: "pink"
  }
];


const monthlyData = [
  { month: "Jan", income: 45000, expenses: 25000 },
  { month: "Feb", income: 52000, expenses: 30000 },
  { month: "Mar", income: 48000, expenses: 28000 },
  { month: "Apr", income: 65000, expenses: 35000 },
  { month: "May", income: 58000, expenses: 32000 },
  { month: "Jun", income: 75000, expenses: 42000 }
];


const expenseData = [
  { name: "Salary", value: 40000 },
  { name: "Rent", value: 20000 },
  { name: "Utilities", value: 15000 },
  { name: "Supplies", value: 10000 },
  { name: "Others", value: 14600 }
];

const expenseColors = [
  "#16a34a",
  "#2563eb",
  "#f59e0b",
  "#9333ea",
  "#ef4444"
];


const transactions = [
  {
    name: "Student Fee Collection",
    category: "Income",
    date: "04 Dec 2026",
    amount: "+ Rs. 15,000",
    type: "income"
  },
  {
    name: "Employee Salary",
    category: "Salary",
    date: "03 Dec 2026",
    amount: "- Rs. 25,000",
    type: "expense"
  },
  {
    name: "Office Rent",
    category: "Rent",
    date: "02 Dec 2026",
    amount: "- Rs. 12,000",
    type: "expense"
  },
  {
    name: "Service Income",
    category: "Income",
    date: "01 Dec 2026",
    amount: "+ Rs. 8,500",
    type: "income"
  }
];

function Dashboard() {
  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's your business overview.</p>
        </div>

        <div className="dashboard-date">
          <span>December 2026</span>
        </div>
      </div>

      <div className="summary-grid">

        {summaryData.map((item, index) => {
          const Icon = item.icon;

          return (
            <div className="summary-card" key={index}>

              <div className={`summary-icon ${item.color}`}>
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
            <span>Last 6 Months</span>
          </div>

          <ResponsiveContainer width="100%" height={300}>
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

          <ResponsiveContainer width="100%" height={300}>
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
                    fill={expenseColors[index]}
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
          <span>View All</span>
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
              {transactions.map((item, index) => (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>{item.category}</td>
                  <td>{item.date}</td>
                  <td className={item.type}>
                    {item.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;
