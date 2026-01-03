import { useState } from "react";
import api from "../../api/axios";

export default function CreateShop({ onCreated }) {
  const [form, setForm] = useState({ name: "", location: "" });

  const submit = async () => {
    try {
      await api.post("/shops", form);
      alert("Shop created successfully");
      onCreated();
      setForm({ name: "", location: "" });
    } catch (err) {
        console.log(err);
      alert("Failed to create shop");
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow mb-6">
      <h3 className="font-bold mb-2">Create New Shop</h3>

      <input
        className="border p-2 mb-2 w-full"
        placeholder="Shop Name"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />
      <input
        className="border p-2 mb-3 w-full"
        placeholder="Location"
        value={form.location}
        onChange={(e) =>
          setForm({ ...form, location: e.target.value })
        }
      />

      <button
        onClick={submit}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Create Shop
      </button>
    </div>
  );
}
