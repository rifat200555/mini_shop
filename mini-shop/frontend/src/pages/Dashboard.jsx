import { CalendarDays, PackagePlus } from "lucide-react";
import { useEffect, useState } from "react";

import { api } from "../api/api.js";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("miniShopUser") || "{}");
  const [form, setForm] = useState({
    product_name: "",
    price: "",
    delivery_date: "",
  });
  const [requests, setRequests] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .getProducts()
      .then(setRequests)
      .catch((caughtError) => setError(caughtError.message));
  }, []);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");

    try {
      const created = await api.createProduct({
        ...form,
        price: Number(form.price).toFixed(2),
      });
      setRequests((current) => [created, ...current]);
      setForm({ product_name: "", price: "", delivery_date: "" });
      setMessage("Product request saved.");
    } catch (caughtError) {
      setError(caughtError.message);
    }
  }

  return (
    <main className="dashboard-page">
      <section className="dashboard-header">
        <div>
          <span className="eyebrow">Dashboard</span>
          <h1>Hi {user.name || "there"}, add a product request</h1>
        </div>
      </section>

      <section className="dashboard-grid">
        <div className="form-panel">
          <div className="panel-title">
            <PackagePlus size={20} />
            <h2>Baby product form</h2>
          </div>
          <form onSubmit={handleSubmit}>
            <label>
              Product name
              <input
                name="product_name"
                onChange={updateField}
                placeholder="Example: Baby stroller"
                required
                type="text"
                value={form.product_name}
              />
            </label>
            <label>
              Price
              <input
                min="1"
                name="price"
                onChange={updateField}
                placeholder="Example: 79.99"
                required
                step="0.01"
                type="number"
                value={form.price}
              />
            </label>
            <label>
              Delivery date
              <input
                name="delivery_date"
                onChange={updateField}
                required
                type="date"
                value={form.delivery_date}
              />
            </label>
            {message && <p className="form-success">{message}</p>}
            {error && <p className="form-error">{error}</p>}
            <button className="button primary full" type="submit">
              Save request
            </button>
          </form>
        </div>

        <div className="requests-panel">
          <div className="panel-title">
            <CalendarDays size={20} />
            <h2>Saved requests</h2>
          </div>
          <div className="request-list">
            {requests.length === 0 ? (
              <p className="empty-state">No product requests yet.</p>
            ) : (
              requests.map((request) => (
                <article className="request-item" key={request.id}>
                  <div>
                    <h3>{request.product_name}</h3>
                    <p>Delivery: {request.delivery_date}</p>
                  </div>
                  <strong>${request.price}</strong>
                </article>
              ))
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
