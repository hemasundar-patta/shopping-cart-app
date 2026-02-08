import React, { useState, useEffect } from "react";
import axios from "axios";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [items, setItems] = useState([]);

  const API = "http://localhost:5000";

  const handleLogin = async () => {
    try {
      const res = await axios.post(`${API}/users/login`, {
        username,
        password
      });
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
    } catch (err) {
      if (err.response?.status === 403)
        alert("You cannot login on another device.");
      else alert("Invalid username/password");
    }
  };

  useEffect(() => {
    if (!token) return;
    axios.get(`${API}/items`).then(res => setItems(res.data));
  }, [token]);

  const addToCart = async id => {
    await axios.post(
      `${API}/carts`,
      { itemId: id },
      { headers: { Authorization: token } }
    );
    alert("Item added");
  };

  const viewCart = async () => {
    const res = await axios.get(`${API}/carts`, {
      headers: { Authorization: token }
    });
    alert(JSON.stringify(res.data, null, 2));
  };

  const checkout = async () => {
    await axios.post(`${API}/orders`, {}, {
      headers: { Authorization: token }
    });
    alert("Order placed");
  };

  const viewOrders = async () => {
    const res = await axios.get(`${API}/orders`, {
      headers: { Authorization: token }
    });
    alert(JSON.stringify(res.data, null, 2));
  };

  if (!token) {
    return (
      <div style={{ padding: 50 }}>
        <h2>Login</h2>
        <input
          placeholder="Username"
          onChange={e => setUsername(e.target.value)}
        />
        <br />
        <input
          type="password"
          placeholder="Password"
          onChange={e => setPassword(e.target.value)}
        />
        <br />
        <button onClick={handleLogin}>Login</button>
      </div>
    );
  }

  return (
    <div style={{ padding: 30 }}>
      <h2>Items</h2>

      <button onClick={checkout}>Checkout</button>
      <button onClick={viewCart}>Cart</button>
      <button onClick={viewOrders}>Orders</button>

      <hr />

      {items.map(item => (
        <div key={item._id}>
          {item.name}
          <button onClick={() => addToCart(item._id)}>Add</button>
        </div>
      ))}
    </div>
  );
}
