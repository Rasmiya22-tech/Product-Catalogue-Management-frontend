import React from 'react'
import './Sidebar.css'
import { assets } from '../../assets/assets'
import { NavLink } from 'react-router-dom'


const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-options">
        <NavLink to='/add-product' className="sidebar-option">
          <img src={assets.add_icon} alt="" className="sidebar-icon" />
          <p>Add Items</p>
        </NavLink>
        <NavLink to='/view-product' className="sidebar-option">
          <img src={assets.order_icon} alt="" className="sidebar-icon" />
          <p>List Items</p>
        </NavLink>

      </div>
    </div>
  )
}

export default Sidebar