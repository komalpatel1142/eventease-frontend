import { useEffect, useState } from "react";
import api from "../api/axios";

const emptyForm = {
  package_name: "",
  description: "",
  base_price: "",
  estimated_preparation: "",
};

const ManagePackages = () => {
  const [packages, setPackages] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const fetchPackages = async () => {
    try {
      const response = await api.get("/packages");
      setPackages(response.data.data);
    } catch (error) {
      setMessage("Unable to load packages.");
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    const payload = {
      ...formData,
      base_price: Number(formData.base_price),
    };

    try {
      if (editingId) {
        await api.put(`/packages/${editingId}`, payload);
        setMessage("Package updated successfully.");
      } else {
        await api.post("/packages", payload);
        setMessage("Package created successfully.");
      }

      resetForm();
      fetchPackages();
    } catch (error) {
      setMessage(error.response?.data?.message || "Package operation failed.");
    }
  };

  const handleEdit = (eventPackage) => {
    setEditingId(eventPackage.id);
    setFormData({
      package_name: eventPackage.package_name,
      description: eventPackage.description,
      base_price: eventPackage.base_price,
      estimated_preparation: eventPackage.estimated_preparation,
    });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this package?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/packages/${id}`);
      setMessage("Package deleted successfully.");
      fetchPackages();
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to delete package.");
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Manage Packages</h1>
        <p>Create, update, and delete EventEase Planners package offerings.</p>
      </div>

      <form className="form-card wide-form" onSubmit={handleSubmit}>
        <h2>{editingId ? "Update Package" : "Create Package"}</h2>

        {message && <div className="alert">{message}</div>}

        <label>Package Name</label>
        <input
          type="text"
          name="package_name"
          value={formData.package_name}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          rows="4"
          value={formData.description}
          onChange={handleChange}
          required
        ></textarea>

        <label>Starting Price</label>
        <input
          type="number"
          name="base_price"
          value={formData.base_price}
          onChange={handleChange}
          required
        />

        <label>Preparation Time</label>
        <input
          type="text"
          name="estimated_preparation"
          value={formData.estimated_preparation}
          onChange={handleChange}
          required
        />

        <div className="button-row">
          <button type="submit" className="btn-primary">
            {editingId ? "Update Package" : "Create Package"}
          </button>

          {editingId && (
            <button type="button" className="btn-secondary" onClick={resetForm}>
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      <div className="table-card margin-top">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Package</th>
              <th>Description</th>
              <th>Price</th>
              <th>Preparation</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {packages.map((eventPackage) => (
              <tr key={eventPackage.id}>
                <td>{eventPackage.id}</td>
                <td>{eventPackage.package_name}</td>
                <td>{eventPackage.description}</td>
                <td>${eventPackage.base_price}</td>
                <td>{eventPackage.estimated_preparation}</td>
                <td>
                  <div className="table-actions">
                    <button
                      className="btn-secondary"
                      onClick={() => handleEdit(eventPackage)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-danger"
                      onClick={() => handleDelete(eventPackage.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManagePackages;
