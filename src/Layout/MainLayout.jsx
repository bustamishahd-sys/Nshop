import React from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { Outlet } from 'react-router'

export default function MainLayout() {
  return (
   <>
   <Navbar />
   <Outlet />
   <Footer />
   </>
  )
}
