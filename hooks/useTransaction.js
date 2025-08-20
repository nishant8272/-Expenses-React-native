import { useState, useCallback } from "react";
import { Alert } from "react-native";
import axios from "axios";

const API_URL = "https://expenses-sf24.onrender.com/api";

export const useTransaction = (userId) => {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({
    balance: 0,
    income: 0,
    expense: 0,
  });
  const [loading, setLoading] = useState(true);

  const fetchTransactions = useCallback(async (uid) => {
    if (!uid) return;
    try {
      const response = await axios.get(`${API_URL}/transactions/${uid}`);
      setTransactions(response.data);
    } catch (error) {
      console.error("Error fetching transactions:", error);
    }
  }, []);

  const fetchSummary = useCallback(async (uid) => {
    if (!uid) return;
    try {
      const response = await fetch(`${API_URL}/transactions/summary/${uid}`);
      const data = await response.json();
      setSummary(data);
    } catch (error) {
      console.error("Error fetching summary\:", error);
    }
  }, []);

  const loadData = useCallback(
    async (uid) => {
      if (!uid) return;
      setLoading(true);
      try {
        await Promise.all([fetchTransactions(uid), fetchSummary(uid)]);
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setLoading(false);
      }
    },
    [fetchTransactions, fetchSummary]
  );

  const DeleteTransaction = async (id) => {
    try {
      const response = await fetch(`${API_URL}/transactions/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Failed to delete transaction");
      }
      await loadData(userId);
      Alert.alert("Transaction deleted successfully");
    } catch (error) {
      console.error("Error deleting transaction:", error);
      Alert.alert("Failed to delete transaction");
    }
  };

  return { transactions, summary, loading, loadData, DeleteTransaction };
};
