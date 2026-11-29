export default function TransactionList({ transactions, onDelete }) {
  return (
    <>
      <h3>History</h3>
      {transactions.length === 0 ? <p>No transactions yet.</p> : (
        <ul>
          {transactions.map((t) => (
            <li key={t.id} className={t.amount < 0 ? 'expense' : 'income'}>
              {t.text} <span>{t.amount < 0 ? '-' : '+'}${Math.abs(t.amount).toFixed(2)}</span>
              <button onClick={() => onDelete(t.id)} aria-label={`Delete ${t.text}`}>x</button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
