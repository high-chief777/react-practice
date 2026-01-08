import { useState } from 'react'
import './App.css'
import Wrapper from './Wrapper.jsx'
import Skills from './Skills.jsx'
import Gender from './Radio_select.jsx'
import users from './UserData.jsx'

function App() {
  const [display, setDisplay]= useState(true)
  return (
    <>
      <Skills/>
      <br></br> 
      <button style={{color:"cyan", backgroundColor:"black", textShadow:"1px 1px 1px brown"}}>Submit</button>
      <hr></hr>
      <Gender/>   
      <br></br>  
      <button style={{color:"cyan", backgroundColor:"black", textShadow:"1px 1px 1px brown"}}>Submit</button>
      <br/> <br/>
      <table border="1">
        <thead>
          <tr>
            <td>ID</td>
            <td>Name</td>
            <td>Age</td>
            <td>Email</td>
            <td>Gender</td>
            <td>Batch</td>
          </tr>
        </thead>
        <tbody>
          {
            users.map(user=>(
              <tr>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.age}</td>
                <td>{user.email}</td>
                <td>{user.gender}</td>
                <td>{user.batch}</td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </>

  )
}

export default App
