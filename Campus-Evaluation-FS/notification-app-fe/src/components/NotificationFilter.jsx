const filters = ["All", "Placement", "Result", "Event"];

export function NotificationFilter({ value, onChange }) {
  return (
    <label>
      Filter:{" "}
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {filters.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>
    </label>
  );
}