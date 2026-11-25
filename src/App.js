/*
- Import necessary routing components and app pages
- Define main App component with routing configuration
- Use AppLayout as the main layout wrapper
- Set HomePage as the default (index) route
- Define route for CheckoutPage under "/checkout"
*/
import { Link, Routes, Route, useOutletContext } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import HomePage from "./components/HomePage";
import CheckoutPage from "./components/CheckoutPage";

function CheckoutRoute() {
  const { demoMode, error } = useOutletContext();
  if (demoMode === false) return <CheckoutPage />;

  return (
    <section className="about" dir="rtl">
      <p role="status">
        {demoMode
          ? "התשלום וההזמנות מושבתים במצב הדגמה."
          : error ? "עמוד התשלום אינו זמין כרגע." : "בודק זמינות תשלום…"}
      </p>
      <Link to="/">חזרה לחנות</Link>
    </section>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="checkout" element={<CheckoutRoute />} />
      </Route>
    </Routes>
  );
}
