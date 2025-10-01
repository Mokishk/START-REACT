import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <div>
      <nav className="navbar navbar-expand-lg sticky-top">
        <div className="container-fluid">
          <a className="navbar-brand fw-bolder text-white" href="#">START REACT</a>
          <button className="navbar-toggler display-flex align-items-center p-2" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink to="/Protofolio" className=" text-white rounded-3 nav-link fw-bolder" >Portfolio</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/About" className="text-white rounded-3 nav-link fw-bolder " >About</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/Contact" className="text-white rounded-3 nav-link fw-bolder" >Contact</NavLink>
              </li>


            </ul>

          </div>
        </div>
      </nav>
    </div>
  )
}
