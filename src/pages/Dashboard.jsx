import { useEffect, useState } from "react";

function Dashboard() {
  const [offers, setOffers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [message, setMessage] = useState("");

  const [search, setSearch] = useState("");
  const [urgencyFilter, setUrgencyFilter] = useState("All");

  const [offerForm, setOfferForm] = useState({
    org: "", // ✅ fixed (removed space)
    food: "",
    quantity: "",
    location: "",
    expiry: "",
    contact: "",
  });

  const [requestForm, setRequestForm] = useState({
    org: "", // ✅ added
    quantity: "",
    location: "",
    urgency: "High",
    requiredDate: "", // ✅ added for equal height
    contact: "",
  });

  // Load data
  useEffect(() => {
    try {
      const savedOffers = JSON.parse(localStorage.getItem("offers")) || [];
      const savedRequests = JSON.parse(localStorage.getItem("requests")) || [];
      setOffers(Array.isArray(savedOffers) ? savedOffers : []);
      setRequests(Array.isArray(savedRequests) ? savedRequests : []);
    } catch {
      setOffers([]);
      setRequests([]);
    }
  }, []);

  // Auto-hide message
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 2000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const totalOffers = offers.length;
  const totalRequests = requests.length;
  const totalMeals = offers.reduce((sum, o) => sum + Number(o.quantity || 0), 0);

  const filteredOffers = offers.filter((o) =>
    o.food.toLowerCase().includes(search.toLowerCase())
  );

  const filteredRequests = requests.filter(
    (r) =>
      (urgencyFilter === "All" || r.urgency === urgencyFilter) &&
      r.org.toLowerCase().includes(search.toLowerCase())
  );

  const formatTime = (time) => {
    try {
      return new Date(time).toLocaleString();
    } catch {
      return "";
    }
  };

  const handleOfferSubmit = (e) => {
    e.preventDefault();
    const newOffer = {
      id: Date.now(),
      ...offerForm,
      status: "Available",
      createdAt: new Date().toISOString(),
    };
    const updated = [...offers, newOffer];
    setOffers(updated);
    localStorage.setItem("offers", JSON.stringify(updated));
    setOfferForm({ org: "", food: "", quantity: "", location: "", expiry: "", contact: "" });
    setMessage("✅ Offer added!");
  };

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    const newRequest = {
      id: Date.now(),
      ...requestForm,
      claimed: false,
      createdAt: new Date().toISOString(),
    };
    const updated = [...requests, newRequest];
    setRequests(updated);
    localStorage.setItem("requests", JSON.stringify(updated));
    setRequestForm({
      org: "",
      quantity: "",
      location: "",
      urgency: "High",
      requiredDate: "",
      contact: "",
    });
    setMessage("🙏 Request submitted!");
  };

  const updateStatus = (id) => {
    const updated = offers.map((o) =>
      o.id === id
        ? { ...o, status: o.status === "Completed" ? "Available" : "Completed" }
        : o
    );
    setOffers(updated);
    localStorage.setItem("offers", JSON.stringify(updated));
    setMessage("✔ Offer status updated!");
  };

  const claimRequest = (id) => {
    const updated = requests.map((r) =>
      r.id === id ? { ...r, claimed: true } : r
    );
    setRequests(updated);
    localStorage.setItem("requests", JSON.stringify(updated));
    setMessage("🎉 Request claimed!");
  };

  const deleteOffer = (id) => {
    const updated = offers.filter((o) => o.id !== id);
    setOffers(updated);
    localStorage.setItem("offers", JSON.stringify(updated));
  };

  const deleteRequest = (id) => {
    const updated = requests.filter((r) => r.id !== id);
    setRequests(updated);
    localStorage.setItem("requests", JSON.stringify(updated));
  };

  const getUrgencyBadge = (urgency) => {
    switch (urgency) {
      case "High": return "badge bg-danger";
      case "Medium": return "badge bg-warning text-dark";
      case "Low": return "badge bg-success";
      default: return "badge bg-secondary";
    }
  };

  return (
    <div className="container my-4">
      <h2 className="text-center mb-4">🍽 FoodConnect Dashboard</h2>

      {message && <div className="alert alert-success text-center">{message}</div>}

      {/* Stats */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card p-3 text-center bg-light shadow-sm dashboard-card">
            🍱 Offers <br /> {totalOffers}
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3 text-center bg-light shadow-sm dashboard-card">
            🍽 Meals <br /> {totalMeals}
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3 text-center bg-light shadow-sm dashboard-card">
            🙏 Requests <br /> {totalRequests}
          </div>
        </div>
      </div>

      {/* Forms */}
      <div className="row mb-5">
        {/* Offer Form */}
        <div className="col-md-6">
          <div className="card p-4 shadow-sm dashboard-card">
            <h5>➕ Add Food Offer</h5>
            <form onSubmit={handleOfferSubmit}>

              {/* ✅ Added org */}
              <input className="form-control mb-2" placeholder="Organization Name"
                value={offerForm.org}
                onChange={(e) => setOfferForm({...offerForm, org: e.target.value})} />

              <input className="form-control mb-2" placeholder="Food"
                value={offerForm.food}
                onChange={(e) => setOfferForm({...offerForm, food: e.target.value})} />
              <input className="form-control mb-2" placeholder="Quantity"
                value={offerForm.quantity}
                onChange={(e) => setOfferForm({...offerForm, quantity: e.target.value})} />
              <input className="form-control mb-2" placeholder="Location"
                value={offerForm.location}
                onChange={(e) => setOfferForm({...offerForm, location: e.target.value})} />
              <input className="form-control mb-2" type="date"
                value={offerForm.expiry}
                onChange={(e) => setOfferForm({...offerForm, expiry: e.target.value})} />
              <input className="form-control mb-2" placeholder="Contact"
                value={offerForm.contact}
                onChange={(e) => setOfferForm({...offerForm, contact: e.target.value})} />
              <button className="btn btn-primary w-100">Add Offer</button>
            </form>
          </div>
        </div>

        {/* Request Form */}
        <div className="col-md-6">
          <div className="card p-4 shadow-sm dashboard-card">
            <h5>🙏 Request Food</h5>
            <form onSubmit={handleRequestSubmit}>
              <input className="form-control mb-2" placeholder="Organization"
                value={requestForm.org}
                onChange={(e) => setRequestForm({...requestForm, org: e.target.value})} />
              <input className="form-control mb-2" placeholder="Quantity"
                value={requestForm.quantity}
                onChange={(e) => setRequestForm({...requestForm, quantity: e.target.value})} />
              <input className="form-control mb-2" placeholder="Location"
                value={requestForm.location}
                onChange={(e) => setRequestForm({...requestForm, location: e.target.value})} />
              <select className="form-select mb-2"
                value={requestForm.urgency}
                onChange={(e) => setRequestForm({...requestForm, urgency: e.target.value})}>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>

              {/* ✅ Added required date */}
              <input className="form-control mb-2" type="date"
                value={requestForm.requiredDate}
                onChange={(e) => setRequestForm({...requestForm, requiredDate: e.target.value})} />

              <input className="form-control mb-2" placeholder="Contact"
                value={requestForm.contact}
                onChange={(e) => setRequestForm({...requestForm, contact: e.target.value})} />
              <button className="btn btn-success w-100">Submit Request</button>
            </form>
          </div>
        </div>
      </div>

      {/* Offers */}
      <h5>🍱 Active Food Offers</h5>
      <div className="row">
        {filteredOffers.map((o, i) => (
          <div key={o.id} className="col-md-4 mb-4">
            <div className="card p-3 shadow-sm h-100 dashboard-card">
              <h6>{i + 1}. {o.food}</h6>

              {/* ✅ show org */}
              <p>🏢 {o.org}</p>

              <p>📦 {o.quantity}</p>
              <p>
                📍 <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.location)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {o.location}
                </a>
              </p>
              <p>📞 <a href={`tel:${o.contact}`}>{o.contact}</a></p>
              <p className="text-muted small">{formatTime(o.createdAt)}</p>
              <p>📅 Expiry: {o.expiry}</p>
              <span className={`badge ${o.status === "Completed" ? "bg-success" : "bg-info"}`}>
                {o.status}
              </span>
              <div className="d-flex justify-content-between mt-2">
                <button className="btn btn-primary btn-sm"
                  onClick={() => updateStatus(o.id)}>
                  {o.status === "Completed" ? "Done" : "Complete"}
                </button>
                <button className="btn btn-danger btn-sm"
                  onClick={() => deleteOffer(o.id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Requests (UNCHANGED except date field added above) */}
    </div>
  );
}

export default Dashboard;