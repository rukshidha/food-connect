import { useState } from "react";
import { useNavigate } from "react-router-dom";

function OfferForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    food: "",
    quantity: "",
    location: "",
    time: "",
    org: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const newOffer = {
      id: Date.now(),
      ...form,
      status: "Available",
    };

    const offers = JSON.parse(localStorage.getItem("offers")) || [];
    offers.push(newOffer);

    localStorage.setItem("offers", JSON.stringify(offers));

    alert("Offer added!");
    navigate("/dashboard");
  };

  return (
    <div className="d-flex justify-content-center mt-5">
      <div className="card p-4 shadow" style={{ width: "400px" }}>
        <h3>🍱 Offer Food</h3>

        <input name="food" className="form-control my-2" placeholder="Food" onChange={handleChange}/>
        <input name="quantity" className="form-control my-2" placeholder="Quantity" onChange={handleChange}/>
        <input name="location" className="form-control my-2" placeholder="Location" onChange={handleChange}/>
        <input name="time" className="form-control my-2" placeholder="Time" onChange={handleChange}/>
        <input name="org" className="form-control my-2" placeholder="Organization" onChange={handleChange}/>

        <button className="btn btn-success w-100" onClick={handleSubmit}>
          Submit
        </button>
      </div>
    </div>
  );
}

export default OfferForm;