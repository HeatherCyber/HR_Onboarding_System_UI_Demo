import { Link } from 'react-router-dom';

function EmployeeNavBar() {
  return (
    <nav className="nav-bar employee-nav">
      <Link to="/">Home</Link>
      <Link to="/personal-info">Personal Information</Link>
      <Link to="/visa-status">Visa Status Management</Link>
      <Link to="/housing">Housing</Link>
      <Link to="/login" className="logout">Logout</Link>
    </nav>
  );
}

export default EmployeeNavBar;
