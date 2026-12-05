
import React, { useState } from "react";
import "./CreateCustomer.css";

function CreateCustomer() {

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    mail: "",
    age: "",
    gender: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch(
        "https://book-my-show-clone-backend-customer.onrender.com/customer/createaccount",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            ...customer,
            phone: Number(customer.phone),
            age: Number(customer.age)
          })
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Account created successfully!");
        setCustomer({
          name: "",
          phone: "",
          mail: "",
          age: "",
          gender: ""
        });
      } else {
        setMessage(data.message || "Failed to create account!");
      }

    } catch (error) {
      setMessage("Unable to connect to server!");
    }
  };

  return (
    <div className="customer-page">

      <div className="customer-card">

        <div className="form-header">
          <div className="user-icon">👤</div>
          <h2>Create Account</h2>
          <p>Fill in your details to register</p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={customer.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter 10 digit phone number"
              value={customer.phone}
              onChange={handleChange}
              pattern="[0-9]{10}"
              maxLength="10"
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="mail"
              placeholder="example@gmail.com"
              value={customer.mail}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">

            <div className="form-group">
              <label>Age</label>
              <input
                type="number"
                name="age"
                placeholder="Age"
                value={customer.age}
                onChange={handleChange}
                min="10"
                max="70"
                required
              />
            </div>

            <div className="form-group">
              <label>Gender</label>
              <select
                name="gender"
                value={customer.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

          </div>

          <button type="submit" className="create-btn">
            Create Account →
          </button>

        </form>

        {message && (
          <p className="form-message">{message}</p>
        )}

        <p className="footer-text">
          Customer Registration Portal
        </p>

      </div>

    </div>
  );
}

export default CreateCustomer;
