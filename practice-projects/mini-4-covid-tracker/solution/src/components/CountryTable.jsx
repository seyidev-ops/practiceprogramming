export default function CountryTable({ countries, selected, onSelect }) {
  return (
    <table>
      <tbody>
        {countries.map((c) => (
          <tr key={c.country} className={selected === c.country ? 'active' : ''}
              onClick={() => onSelect(c.country)} style={{ cursor: 'pointer' }}>
            <td>{c.country}</td>
            <td>{c.cases.toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
