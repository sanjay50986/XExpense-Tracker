import React, { useState, useEffect } from 'react'
import "./App.css"
import BalanceCard from './components/Wallet/BalanceCard'
import PieChartCom from './components/Charts/PieChartCom'
import RecentTransaction from './components/RecentTransaction/RecentTransaction'
import TopExpense from './components/Expense/TopExpense'
import AddBalance from "./components/Model/AddBalance"
import AddExpense from "./components/Model/AddExpense"

const App = () => {

  const [openAddBalance, setOpenAddBalance] = useState(false)
  const [openAddExpense, setOpenAddExpense] = useState(false)
  const [expenseToEdit, setExpenseToEdit] = useState(null)

  // Initialize state from localStorage or defaults
  const [balance, setBalance] = useState(() => {
    const saved = localStorage.getItem("balance");
    return saved ? parseFloat(saved) : 5000; // Default 5000
  });

  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  // Persist balance
  useEffect(() => {
    localStorage.setItem("balance", balance);
  }, [balance]);

  // Persist expenses
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addBalance = (amount) => {
    setBalance(prev => prev + Number(amount));
    setOpenAddBalance(false);
  };

  const addExpense = (expense) => {
    if (Number(expense.price) > balance) {
      alert("Price should not exceed the wallet balance");
      return;
    }
    setExpenses(prev => [expense, ...prev]);
    setBalance(prev => prev - Number(expense.price));
    setOpenAddExpense(false);
  };

  const deleteExpense = (id) => {
    const expense = expenses.find(e => e.id === id);
    if (expense) {
      setBalance(prev => prev + Number(expense.price));
      setExpenses(prev => prev.filter(e => e.id !== id));
    }
  };

  const editExpense = (updatedExpense) => {
    const oldExpense = expenses.find(e => e.id === updatedExpense.id);
    if (!oldExpense) return;

    const priceDifference = Number(updatedExpense.price) - Number(oldExpense.price);

    if (priceDifference > balance) {
      alert("Price should not exceed the wallet balance");
      return;
    }

    setBalance(prev => prev - priceDifference);
    setExpenses(prev => prev.map(e => e.id === updatedExpense.id ? updatedExpense : e));
    setOpenAddExpense(false);
    setExpenseToEdit(null);
  }

  const handleEditClick = (expense) => {
    setExpenseToEdit(expense);
    setOpenAddExpense(true);
  }

  const handleCloseAddExpense = () => {
    setOpenAddExpense(false);
    setExpenseToEdit(null);
  }

  const buttonColor = {
    incomeColor: { background: "linear-gradient(90deg, rgba(181, 220, 82, 1), rgba(137, 225, 72, 1))" },
    expenseColor: { background: "linear-gradient(90deg, rgba(255, 91, 91, 1), rgba(255, 61, 61, 1))" }
  }

  const amountColor = {
    incomeColor: { color: "rgba(157, 255, 91, 1)" },
    expenseColor: { color: "rgba(244, 187, 74, 1)" }
  }

  // Calculate total expenses
  const totalExpenses = expenses.reduce((acc, curr) => acc + Number(curr.price), 0);

  return (
    <main>
      <h1>Expense Tracker</h1>
      <section className='dasboard'>
        <BalanceCard
          cardTitle="Wallet Balance:"
          buttonTitle="+ Add Income"
          buttonBgColor={buttonColor.incomeColor}
          amountColor={amountColor.incomeColor}
          amount={balance}
          openModel={() => setOpenAddBalance(true)}
        />
        <BalanceCard
          cardTitle="Expenses:"
          buttonTitle="+ Add Expense"
          buttonBgColor={buttonColor.expenseColor}
          amountColor={amountColor.expenseColor}
          amount={totalExpenses}
          openModel={() => setOpenAddExpense(true)}
        />
        <PieChartCom data={expenses} />
      </section>

      <section className='recent-transaction-expense'>
        <RecentTransaction
          transactions={expenses}
          handleDelete={deleteExpense}
          handleEdit={handleEditClick}
        />
        <TopExpense expenses={expenses} />
      </section>

      <AddBalance
        showModel={openAddBalance}
        closeModel={() => setOpenAddBalance(false)}
        saveBalance={addBalance}
      />

      <AddExpense
        showModel={openAddExpense}
        closeModel={handleCloseAddExpense}
        saveExpense={expenseToEdit ? editExpense : addExpense}
        editData={expenseToEdit}
      />


    </main>
  )
}

export default App