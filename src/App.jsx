import { useState, useEffect } from "react";
import OrderForm from "./components/OrderForm";
import OrderList from "./components/OrderList";

export default function App() {
  const [tab, setTab] = useState("new");
  const [orders, setOrders] = useState(
    () => JSON.parse(localStorage.getItem("orders")) || []
  );

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  const today = new Date().toLocaleDateString("en-CA");
  const upcoming = orders.filter((o) => o.date >= today);
  const past = orders.filter((o) => o.date < today);

  const tabButton = (id, label) => (
    <button className={tab === id ? "tab active" : "tab"} onClick={() => setTab(id)}>
      {label}
    </button>
  );

  return (
    <main>
      <h1>ניהול ההזמנות</h1>
      <nav>
        {tabButton("new", "הזמנה חדשה")}
        {tabButton("list", `רשימת הזמנות (${upcoming.length})`)}
        {tabButton("history", `היסטורית הזמנות (${past.length})`)}
      </nav>

      {/* hidden ולא מחיקה, כדי שטופס שמולא חלקית לא יימחק */}
      <div hidden={tab !== "new"}>
        <OrderForm orders={orders} onAdd={(order) => setOrders([...orders, order])} />
      </div>
      {tab !== "new" && (
  <OrderList key={tab}
    orders={tab === "list" ? upcoming : past}
    history={tab === "history"}
    onDelete={(id) => setOrders(orders.filter((o) => o.id !== id))}
    onDeposit={(id, deposit) =>
      setOrders(orders.map((o) => (o.id === id ? { ...o, deposit } : o)))
    } />
  )}
    </main>
  );
}