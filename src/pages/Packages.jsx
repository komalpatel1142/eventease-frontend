import { useEffect, useState } from "react";
import api from "../api/axios";
import PackageCard from "../components/PackageCard";

const Packages = () => {
  const [packages, setPackages] = useState([]);
  const [message, setMessage] = useState("Loading packages...");

  const fetchPackages = async () => {
    try {
      const response = await api.get("/packages");
      setPackages(response.data.data);
      setMessage("");
    } catch (error) {
      setMessage("Unable to load packages. Please check backend connection.");
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  return (
    <div className="page">
      <div className="page-header">
        <h1>Event Packages</h1>
        <p>
          Browse EventEase Planners packages fetched directly from the MySQL
          database through the Express backend API.
        </p>
      </div>

      {message && <p className="message">{message}</p>}

      <div className="grid">
        {packages.map((eventPackage) => (
          <PackageCard key={eventPackage.id} eventPackage={eventPackage} />
        ))}
      </div>
    </div>
  );
};

export default Packages;
