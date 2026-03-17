import { Link } from 'react-router-dom';

function HRNavBar() {
  return (
    <nav className="nav-bar hr-nav">
      <Link to="/hr">Home</Link>
      <Link to="/hr/employees">Employee Profiles</Link>
      <Link to="/hr/visa">Visa Status Management</Link>
      <Link to="/hr/hiring">Hiring Management</Link>
      <Link to="/hr/houses">House Management</Link>
      <Link to="/login" className="logout">Logout</Link>
    </nav>
  );
}

export default HRNavBar;
