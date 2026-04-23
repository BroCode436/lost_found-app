import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    itemName: "",
    description: "",
    type: "Lost",
    location: "",
    contactInfo: ""
  });
  const [search, setSearch] = useState("");

  const token = localStorage.getItem("token");

  // fetch items
  const fetchItems = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/items?search=${search}`
    );
    setItems(res.data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // add item
  const addItem = async () => {
    try {
      await axios.post("http://localhost:5000/api/items", form, {
        headers: { Authorization: token }
      });
      alert("Item added");
      fetchItems();
    } catch {
      alert("Error adding item");
    }
  };

  // delete item
  const deleteItem = async (id) => {
    await axios.delete(`http://localhost:5000/api/items/${id}`, {
      headers: { Authorization: token }
    });
    fetchItems();
  };

  // update item
  const updateItem = async (id) => {
    const newLocation = prompt("Enter new location:");
    if (!newLocation) return;

    await axios.put(
      `http://localhost:5000/api/items/${id}`,
      { location: newLocation },
      { headers: { Authorization: token } }
    );
    fetchItems();
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };
 return (
  <div className="container mt-4">
    <h2 className="text-center">Dashboard</h2>

    <div className="card p-3 mb-3">
      <h4>Add Item</h4>

      <input className="form-control mb-2" placeholder="Item Name"
        onChange={e => setForm({ ...form, itemName: e.target.value })} />

      <input className="form-control mb-2" placeholder="Description"
        onChange={e => setForm({ ...form, description: e.target.value })} />

      <select className="form-control mb-2"
        onChange={e => setForm({ ...form, type: e.target.value })}>
        <option>Lost</option>
        <option>Found</option>
      </select>

      <input className="form-control mb-2" placeholder="Location"
        onChange={e => setForm({ ...form, location: e.target.value })} />

      <input className="form-control mb-2" placeholder="Contact Info"
        onChange={e => setForm({ ...form, contactInfo: e.target.value })} />

      <button className="btn btn-primary" onClick={addItem}>
        Add Item
      </button>
    </div>

    <div className="card p-3 mb-3">
      <h4>Search</h4>
      <input className="form-control mb-2"
        placeholder="Search..."
        onChange={e => setSearch(e.target.value)} />
      <button className="btn btn-info" onClick={fetchItems}>
        Search
      </button>
    </div>

    <h4>All Items</h4>

    {items.map(item => (
      <div key={item._id} className="card p-3 mb-2">
        <h5>{item.itemName}</h5>
        <p>{item.description}</p>
        <p>{item.type} - {item.location}</p>

        <button className="btn btn-warning m-1"
          onClick={() => updateItem(item._id)}>
          Update
        </button>

        <button className="btn btn-danger m-1"
          onClick={() => deleteItem(item._id)}>
          Delete
        </button>
      </div>
    ))}

    <button className="btn btn-dark mt-3" onClick={logout}>
      Logout
    </button>
  </div>
);

}
