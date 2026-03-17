function HouseManagement() {
  return (
    <div className="page house-management-page">
      <h1>House Management</h1>
      <div className="placeholder-section">
        <h3>House List</h3>
        <p>[ Add / Delete houses ]</p>
        <p>[ Address | # Employees | Landlord (Name, Phone, Email) ]</p>
      </div>
      <div className="placeholder-section">
        <h3>House Detail (on click)</h3>
        <p>[ Basic info, Facility (Beds, Mattress, Tables, Chairs) ]</p>
        <p>[ Facility Reports - Title, Date, Status ]</p>
        <p>[ Employee list - Name, Phone, Email ]</p>
      </div>
    </div>
  );
}

export default HouseManagement;
