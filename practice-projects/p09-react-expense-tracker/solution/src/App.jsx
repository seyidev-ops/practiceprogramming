import { useEffect, useState } from 'react';
import Summary from './Summary.jsx';
import TransactionList from './TransactionList.jsx';
import AddTransaction from './AddTransaction.jsx';

export default function App() {
  // The list of transactions is the app's main STATE.
  const [transactions, setTransactions] = useState(
    () => JSON.parse(localStorage.getItem('transactions') || 'null') ?? [
      { id: 1, text: 'Salary', amount: 1200 },
      { id: 2, text: 'Groceries', amount: -85 },
      { id: 3, text: 'Internet bill', amount: -30 },
    ],
  );

  // Save to localStorage whenever the list changes
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const add = (t) => setTransactions([...transactions, { ...t, id: Date.now() }]);
  const remove = (id) => setTransactions(transactions.filter((t) => t.id !== id));

  return (
    <div className="app">
      <h1>Expense Tracker</h1>
      <Summary transactions={transactions} />
      <TransactionList transactions={transactions} onDelete={remove} />
      <AddTransaction onAdd={add} />
    </div>
  );
}
