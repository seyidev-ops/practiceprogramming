const money = (n) => `${n < 0 ? '-' : ''}$${Math.abs(n).toFixed(2)}`;

export default function Summary({ transactions }) {
  const amounts = transactions.map((t) => t.amount);
  const income = amounts.filter((a) => a > 0).reduce((s, a) => s + a, 0);
  const expense = amounts.filter((a) => a < 0).reduce((s, a) => s + a, 0);

  return (
    <>
      <div className="balance"><small>YOUR BALANCE</small><h2>{money(income + expense)}</h2></div>
      <div className="summary">
        <div><small>INCOME</small><p className="plus">{money(income)}</p></div>
        <div><small>EXPENSE</small><p className="minus">{money(Math.abs(expense))}</p></div>
      </div>
    </>
  );
}
