
import api from "./axios";
export const getIncome = async () => {
  const response = await api.get("/income");
  return response.data;
};
export const addIncome = async (data) => {
  const response = await api.post("/income", data);
  return response.data;
};

export const deleteIncome = async (id) => {
  const response = await api.delete(`/income/${id}`);
  return response.data;
};
export const getExpenses = async () => {
  const response = await api.get("/expenses");
  return response.data;
};

export const addExpense = async (data) => {
  const response = await api.post("/expenses", data);
  return response.data;
};

export const deleteExpense = async (id) => {
  const response = await api.delete(`/expenses/${id}`);
  return response.data;
};
