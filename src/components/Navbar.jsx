import React from 'react'
import { Link } from 'react-router-dom'
import proficon from '../assets/person-circle.svg'

const Navbar = () => {
    return <>
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className='container-fluid'>
                <Link className="navbar-brand" to={"/"}>Logo</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className='collapse navbar-collapse' id='navbarNav'>
                    <ul className="navbar-nav me-auto">
                        <li className='navbar-item'><Link className='nav-link active' aria-current="page" to={"/"}>Home</Link></li>
                        <li className='navbar-item'><Link className='nav-link' to={"/projects"}>Projects</Link></li>
                        <li className='navbar-item'><Link className='nav-link' to={"/users"}>Users</Link></li>
                        <li className='navbar-item'><Link className='nav-link' to={"/analytics"}>Analytics</Link></li>
                    </ul>
                    <button className='btn btn-info d-flex justify-content-center align-items-center text-white gap-2 fw-semibold'>
                        <img src={proficon} width="25px"></img>
                        
                        <span>Profile Name</span>
                    </button>
                </div>
            </div>
        </nav>
    </>
}

export default Navbar