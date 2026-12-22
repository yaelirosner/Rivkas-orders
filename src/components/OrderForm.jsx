import { useState } from "react";

const STOCK = { "שולחנות": 30, "כיסאות": 250, "מפות": 60, "מיחמים": 12, "תנורי חימום": 6 };
const EMPTY = { date: "", name: "", phone: "", address: "", items: {} };
// התאריך של היום לפי השעון המקומי, בפורמט YYYY-MM-DD
// התאריך של מחר, בפורמט YYYY-MM-DD
const tomorrow = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toLocaleDateString("en-CA");
};


export default function OrderForm({ orders, onAdd }) {
  const [form, setForm] = useState(EMPTY);
  const [message, setMessage] = useState("");

  const setField = (field, value) => {
    setForm({ ...form, [field]: value });
    setMessage("");
  };

  // כמה פנוי מפריט בתאריך שנבחר
  const free = (item) =>
    STOCK[item] -
    orders
      .filter((o) => o.date === form.date)
      .reduce((sum, o) => sum + (o.items[item] || 0), 0);

  function handleSubmit(e) {
    e.preventDefault();
    const chosen = Object.keys(STOCK).filter((item) => form.items[item] > 0);
    if (chosen.length === 0) return setMessage("צריך לבחור לפחות פריט אחד");
    if (chosen.some((item) => form.items[item] > free(item)))
      return setMessage("אין מספיק מלאי בתאריך הזה");
    onAdd({ ...form, id: Date.now() });
    setForm(EMPTY);
    setMessage("ההזמנה נשמרה");
  }

  const input = (field, label, type = "text") => (
    <label>
      {label}
      <input type={type} required value={form[field]}
       min={type === "date" ? tomorrow() : undefined}
        onChange={(e) => setField(field, e.target.value)} />
    </label>
  );

  return (
    <form className="card" onSubmit={handleSubmit}>
      {input("date", "תאריך האירוע", "date")}
      {input("name", "שם")}
      {input("phone", "טלפון", "tel")}
      {input("address", "כתובת")}

      <div className="items">
        {Object.keys(STOCK).map((item) => (
          <label key={item} className={form.items[item] > free(item) ? "item over" : "item"}>
            {item}
            <small>{form.date ? `פנויים: ${free(item)}` : `במלאי: ${STOCK[item]}`}</small>
            <input type="number" min="0" value={form.items[item] || ""}
              onChange={(e) =>
                setField("items", { ...form.items, [item]: Number(e.target.value) })
              } />
          </label>
        ))}
      </div>

      <p role="status">{message}</p>
      <button className="primary">שמירת הזמנה</button>
    </form>
  );
}