import { useEffect, useState } from "react";
import api from "../api/axios";

const SubmitRequest = () => {
  const [packages, setPackages] = useState([]);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    package_id: "",
    event_title: "",
    description: "",
    event_date: "",
    estimated_budget: "",
    special_requirements: "",
  });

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

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    try {
      await api.post("/requests", {
        ...formData,
        package_id: Number(formData.package_id),
        estimated_budget: Number(formData.estimated_budget),
      });

      setMessage("Event booking request submitted successfully.");

      setFormData({
        package_id: "",
        event_title: "",
        description: "",
        event_date: "",
        estimated_budget: "",
        special_requirements: "",
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Request submission failed. Please try again."
      );
    }
  };

  return (
    <div className="form-page">
      <form className="form-card wide-form" onSubmit={handleSubmit}>
        <h1>Submit Event Booking Request</h1>
        <p>Create a new request for an EventEase Planners package.</p>

        {message && <div className="alert">{message}</div>}

        <label>Package</label>
        <select
          name="package_id"
          value={formData.package_id}
          onChange={handleChange}
          required
        >
          <option value="">Select package</option>
          {packages.map((eventPackage) => (
            <option key={eventPackage.id} value={eventPackage.id}>
              {eventPackage.package_name}
            </option>
          ))}
        </select>

        <label>Event Title</label>
        <input
          type="text"
          name="event_title"
          placeholder="Example: Annual Business Seminar"
          value={formData.event_title}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          rows="4"
          placeholder="Describe the event type, guest count, venue preference, and required support"
          value={formData.description}
          onChange={handleChange}
          required
        ></textarea>

        <label>Event Date</label>
        <input
          type="date"
          name="event_date"
          value={formData.event_date}
          onChange={handleChange}
          required
        />

        <label>Estimated Budget</label>
        <input
          type="number"
          name="estimated_budget"
          placeholder="500"
          value={formData.estimated_budget}
          onChange={handleChange}
          required
        />

        <label>Special Requirements</label>
        <textarea
          name="special_requirements"
          rows="3"
          placeholder="Add catering needs, theme notes, seating requirements, or special instructions"
          value={formData.special_requirements}
          onChange={handleChange}
        ></textarea>

        <button type="submit" className="btn-primary full-width">
          Submit Booking
        </button>
      </form>
    </div>
  );
};

export default SubmitRequest;