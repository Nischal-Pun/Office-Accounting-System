
import api from "./axios";

export const getDashboardSummary = async () => {
  const response = await api.get("/dashboard/summary");
  return response.data;
};

export const getMonthlyReport = async () => {
  const response = await api.get("/dashboard/monthly");
  return response.data;
};

export const getRecentTransactions = async () => {
  const response = await api.get("/dashboard/recent-transactions");
  return response.data;
};
export const getExpenseBreakdown = async () => {
  const response = await api.get("/dashboard/expense-breakdown");
  return response.data;
};