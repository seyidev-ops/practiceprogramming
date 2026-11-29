import { useState } from 'react';

export default function AddTransaction({ onAdd }) {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim() || !amount || Number(amount) === 0) {
      setError('Please enter a description and a non-zero amount');
      return;
    }
    onAdd({ text: text.trim(), amount: Number(amount) });
    setText('');
    setAmount('');
    setError('');
  };

  return (
    <>
      <h3>Add new transaction</h3>
      <form onSubmit={submit}>
        <label htmlFor="text">Description</label>
        <input id="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g. Lunch" />
        <label htmlFor="amount">Amount <small>(negative = expense, positive = income)</small></label>
        <input id="amount" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g. -12" />
        {error && <p className="error">{error}</p>}
        <button className="btn">Add transaction</button>
      </form>
    </>
  );
}
