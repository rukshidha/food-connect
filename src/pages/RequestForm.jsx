import { useState } from "react";
import { useNavigate } from "react-router-dom";

function RequestForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    org: "",
    foodType: "Veg",
    quantity: "",
    location: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const newRequest = {
      id: Date.now(),
      ...form,
    };

    const requests = JSON.parse(localStorage.getItem("requests")) || [];
    requests.push(newRequest);

    localStorage.setItem("requests", JSON.stringify(requests));

    alert("Request added!");
    navigate("/dashboard");
  };

  return (
    <div className="d-flex justify-content-center mt-5">
      <div className="card p-4 shadow" style={{ width: "400px" }}>
        <h3>🙏 Request Food</h3>

        <input name="org" className="form-control my-2" placeholder="Organization" onChange={handleChange}/>
        
        <select name="foodType" className="form-control my-2" onChange={handleChange}>
          <option>Veg</option>
          <option>Non-Veg</option>
        </select>

        <input name="quantity" className="form-control my-2" placeholder="Quantity" onChange={handleChange}/>
        <input name="location" className="form-control my-2" placeholder="Location" onChange={handleChange}/>

        <button className="btn btn-warning w-100" onClick={handleSubmit}>
          Submit
        </button>
      </div>
    </div>
  );
}

export default RequestForm;