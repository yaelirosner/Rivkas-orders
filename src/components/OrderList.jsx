const DEPOSIT = { none: "לא שולמה", transfer: "שולמה בהעברה", cash: "שולמה במזומן" };

export default function OrderList({ orders, history, onDelete, onDeposit }) {
  if (orders.length === 0) return <p className="card">אין הזמנות להצגה.</p>;

  // בהיסטוריה האירוע האחרון למעלה, ברשימה הקרוב ביותר למעלה
  const sorted = [...orders].sort((a, b) =>
    history ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)
  );

  return sorted.map((o) => {
    const deposit = o.deposit || "none";

    return (
      <details className={deposit === "none" ? "card unpaid" : "card"} key={o.id}>
        <summary>
         <div className="who">
         <strong>{o.date.split("-").reverse().join("/")}</strong>
         <span>{o.name} | {o.phone}</span>
         </div>
         <span className={deposit === "none" ? "badge alert" : "badge"}>
             מקדמה: {DEPOSIT[deposit]}
         </span>
        </summary>

        <p>כתובת: {o.address}</p>
        <ul>
          {Object.entries(o.items)
            .filter(([, qty]) => qty > 0)
            .map(([item, qty]) => <li key={item}>{item}: {qty}</li>)}
        </ul>

        <div className="deposit">
          <span>עדכון מקדמה:</span>
          {Object.entries(DEPOSIT).map(([key, label]) => {
            const style = deposit !== key ? "tab" : key === "none" ? "tab alert" : "tab active";
            return (
              <button key={key} className={style} onClick={() => onDeposit(o.id, key)}>
                {label}
              </button>
            );
          })}
        </div>

        {!history && (
          <button className="cancel"
            onClick={() => window.confirm("לבטל את ההזמנה?") && onDelete(o.id)}>
            ביטול הזמנה
          </button>
        )}
      </details>
    );
  });
}