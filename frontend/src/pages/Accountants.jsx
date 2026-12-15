
import { useState } from "react";
import "./Accountants.css";

function Accountants() {
  const [accountants, setAccountants] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleAddAccountant = (e) => {
    e.preventDefault();

    const newAccountant = {
      id: Date.now(),
      name,
      email,
      phone
    };

    setAccountants([...accountants, newAccountant]);

    setName("");
    setEmail("");
    setPhone("");
    setPassword("");

    alert("Accountant added successfully!");
  };

  return (
    
  <div className="accountants-page">

    <div className="accountants-header">
      <h1>Accountant Management</h1>
      <p>Manage your accountant accounts.</p>
    </div>

    <form className="accountants-form" onSubmit={handleAddAccountant}>
      <h2>Add New Accountant</h2>

      <div className="accountants-inputs">
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="tel"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <button type="submit" className="add-accountant-btn">
        + Add Accountant
      </button>
    </form>

    <div className="accountants-list">
      <h2>Accountants List</h2>

      <table className="accountants-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
          </tr>
        </thead>

        <tbody>
          {accountants.length === 0 ? (
            <tr>
              <td colSpan="3" className="accountants-empty">
                No accountants added yet.
              </td>
            </tr>
          ) : (
            accountants.map((accountant) => (
              <tr key={accountant.id}>
                <td>{accountant.name}</td>
                <td>{accountant.email}</td>
                <td>{accountant.phone}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>

  </div>
);
}
export default Accountants;
