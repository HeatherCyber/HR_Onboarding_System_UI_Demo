function Housing() {
  return (
    <div className="page housing-page">
      <h1>Housing</h1>
      <p className="note">(Employee view - read only)</p>
      <div className="placeholder-section">
        <h3>House Detail</h3>
        <p>[ Address ]</p>
        <p>[ List of employees in house - Name, Phone ]</p>
      </div>
      <div className="placeholder-section">
        <h3>Facility Reporting</h3>
        <p>[ Create facility report - Title, Description ]</p>
        <p>[ List of reports with comments ]</p>
      </div>
    </div>
  );
}

export default Housing;
