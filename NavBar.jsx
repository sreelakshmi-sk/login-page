import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link, Links } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
        <AppBar>
            <Toolbar>
                <h3>My App</h3>&nbsp;&nbsp;
                <Link to="/login" style={{textDecoration:"none",color:"white"}}><Button variant="contained" color="success">Login</Button></Link>&nbsp;&nbsp;
                <Link to="/" style={{textDecoration:"none",color:"white"}}><Button variant="contained" color="success">Signup</Button></Link>&nbsp;&nbsp;
                <Link to="/state" style={{textDecoration:"none",color:"white"}}><Button variant="contained" color="success">Profiles</Button></Link>&nbsp;&nbsp;
                <Link to="/counter" style={{textDecoration:"none",color:"white"}}><Button variant="contained" color="success">Counter</Button></Link>
            </Toolbar>
        </AppBar>
        <br /><br /><br /><br /><br />
    </div>
  )
}

export default NavBar