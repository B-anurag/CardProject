import React, { useState } from "react";
import Card from "./Components/Card";

const App = () => {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    id: "",
    profession: "",
  });

  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // basic validation
    if (!formData.name || !formData.contact || !formData.id || !formData.profession) {
      alert("Fill all fields. No shortcuts.");
      return;
    }

    setSubmittedData(formData);
  };

  return (
    <div className="h-screen w-screen bg-blue-200 flex items-center justify-center gap-10">
      
      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-lg grid grid-cols-2 gap-4"
      >
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="contact"
          placeholder="Contact"
          value={formData.contact}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="id"
          placeholder="ID"
          value={formData.id}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="profession"
          placeholder="Profession"
          value={formData.profession}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <button
          type="submit"
          className="col-span-2 bg-black text-white py-2 rounded hover:bg-gray-800"
        >
          Submit
        </button>
      </form>

      {/* CARD (only shows after submit) */}
      {submittedData && (
        <Card
          name={submittedData.name}
          contact={submittedData.contact}
          id={submittedData.id}
          profession={submittedData.profession}
        />
      )}
    </div>
  );
};

export default App;
