function VisaStatus() {
  return (
    <div className="page visa-status-page">
      <h1>Visa Status Management</h1>
      <p className="note">(Only visible if NOT citizen or green card holder)</p>
      <div className="placeholder-section">
        <h3>STEM OPT Steps</h3>
        <p>[ Download I-983 ]</p>
        <p>[ Upload I-20, OPT Receipt, OPT EAD ]</p>
      </div>
      <div className="placeholder-section">
        <h3>Documents List</h3>
        <p>[ Icon + name, click for preview ]</p>
      </div>
    </div>
  );
}

export default VisaStatus;
