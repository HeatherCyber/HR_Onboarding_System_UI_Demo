function PersonalInformation() {
  return (
    <div className="page personal-info-page">
      <h1>Personal Information</h1>
      <div className="placeholder-section">
        <h3>Name Section</h3>
        <p>[ Legal Name, Preferred Name, Avatar, DOB, Age, Gender, SSN ]</p>
      </div>
      <div className="placeholder-section">
        <h3>Address Section</h3>
        <p>[ Primary Address, Secondary Address ]</p>
      </div>
      <div className="placeholder-section">
        <h3>Contact Info Section</h3>
        <p>[ Personal Email, Work Email, Cell Phone, Work Phone ]</p>
      </div>
      <div className="placeholder-section">
        <h3>Employment Section</h3>
        <p>[ Work Authorization, Dates, Emergency Contact ]</p>
      </div>
      <div className="placeholder-section">
        <h3>Document Section</h3>
        <p>[ List of uploaded documents - icon + name ]</p>
      </div>
    </div>
  );
}

export default PersonalInformation;
