import React from "react";
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
  <nav>
    <ul className='nav'>

      <li className="nav-link active"><Link to='/'>Home</Link></li>
      <li className="nav-link active"><Link to='/'>Lista</Link></li>
      <li className="nav-link "><Link to='/contact'>Contact</Link></li>
      <li className="nav-link " > <Link to='/staff'>Staff</Link></li >
      <li className="nav-link " > <Link to='/topic'>Topic</Link></li >
    </ul >
  </nav >
  );
};

export default Nav;
