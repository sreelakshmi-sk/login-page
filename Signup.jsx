import { Button, TextField } from '@mui/material'
import React from 'react'

const Signup = () => {
  return (
    <div>
        <h3>Signup</h3>
        <TextField label="Name" variant="outlined" /><br />
        <TextField label="Email" variant="outlined" /><br />
        <TextField label="Password" variant="outlined"  /><br />
        <TextField label="Age" variant="outlined" type="number" /><br />
        <TextField label="Phone" variant="outlined" type="tel" /><br />
        <br /><br /><br /><br />
        <Button variant="contained">Signup</Button>

    </div>
  )
}

export default Signup