const PackageCard = ({ eventPackage }) => {
  return (
    <div className="service-card">
      <h3>{eventPackage.package_name}</h3>
      <p>{eventPackage.description}</p>

      <div className="service-meta">
        <span>${eventPackage.base_price}</span>
        <span>{eventPackage.estimated_preparation}</span>
      </div>
    </div>
  );
};

export default PackageCard;
