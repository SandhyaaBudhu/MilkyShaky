export default function DrinkContainer({ index, drink, lookups, onChange, onRemove }) {
  const flavours = lookups.filter((l) => l.type === "Flavour");
  const toppings = lookups.filter((l) => l.type === "Topping");
  const consistencies = lookups.filter((l) => l.type === "Consistency");

  return (
    <div style={{ border: "1px solid pink", padding: "10px", marginBottom: "10px" }}>
      <h3>Drink {index + 1}</h3>

      <label>
        Flavour:
        <select value={drink.flavour} onChange={(e) => onChange(index, "flavour", e.target.value)}>
          <option value="">Select flavour</option>
          {flavours.map((f) => (
            <option key={f._id} value={f.configValue}>{f.configValue}</option>
          ))}
        </select>
      </label>

      <label>
        Topping:
        <select value={drink.topping} onChange={(e) => onChange(index, "topping", e.target.value)}>
          <option value="">Select topping</option>
          {toppings.map((t) => (
            <option key={t._id} value={t.configValue}>{t.configValue}</option>
          ))}
        </select>
      </label>

      <label>
        Consistency:
        <select value={drink.consistency} onChange={(e) => onChange(index, "consistency", e.target.value)}>
          <option value="">Select consistency</option>
          {consistencies.map((c) => (
            <option key={c._id} value={c.configValue}>{c.configValue}</option>
          ))}
        </select>
      </label>

      <label>
        Quantity:
        <input
          type="number"
          value={drink.quantity}
          min={1}
          max={10}
          onChange={(e) => onChange(index, "quantity", e.target.value)}
        />
      </label>

      <button onClick={() => onRemove(index)}>Remove</button>
    </div>
  );
}
