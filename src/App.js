import React, { useState, useEffect } from 'react';
import { Container, Button } from 'react-bootstrap';
import Balance from './components/Balance';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : [];
  });

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <div className={darkMode ? 'bg-dark text-light min-vh-100' : 'bg-light text-dark min-vh-100'}>
      <Container className="pt-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1>💰 Expense Tracker</h1>
          <Button 
            variant={darkMode ? 'light' : 'dark'} 
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </Button>
        </div>

        <Balance transactions={transactions} />
        <TransactionForm addTransaction={addTransaction} />
        <TransactionList 
          transactions={transactions} 
          deleteTransaction={deleteTransaction} 
        />
      </Container>
    </div>
  );
}

export default App;
