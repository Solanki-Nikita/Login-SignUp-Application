import React from 'react'
import { Link } from 'react-router-dom';
import axios from 'axios';

const Registration = () => {
  const [registrationData, setRegistrationData] = React.useState({
    userName: '',
    email: '',
    password: ''
  });
   
  const handleRegistrationChange = (e) => {
    const { name, value } = e.target;
    setRegistrationData((prevData) => ({
      ...prevData,
      [name]: value
    }));

  } 
  const handleRegistrationSubmit = async(e) => {
    e.preventDefault();
    try{
      const response = await axios.post('http://localhost:8000/register', registrationData);
      console.log(response.data);
    }
    catch(error){
      console.error('Registration error:', error);
    }
    setRegistrationData({
      userName: '',
      email: '',
      password: ''
    }); 
  }


  return (
    <div className='auth-card'>
      <h1>Registration Page</h1>
      <form className="auth-form" onSubmit={handleRegistrationSubmit}>
        <div className="form-group">
        <label htmlFor="username">UserName</label>
        <input type="text" 
        name="userName" 
        placeholder='Enter Your Name'
        value={registrationData.userName}
        onChange={handleRegistrationChange}/>
        </div>
        
        <div className="form-group">
        <label htmlFor="email">Email:</label>
        <input type="email" 
        name="email" 
        placeholder='Enter Your Email'
        value={registrationData.email}
        onChange={handleRegistrationChange}/>
        </div>
        
        <div className="form-group">
        <label htmlFor="password">Password:</label>
        <input type="password" 
        name="password" 
        placeholder='Enter Your Password'
        value={registrationData.password}
        onChange={handleRegistrationChange}/>   
        </div>

        <br></br>
        <button type="submit">Register</button>
  
        <p>Already have an account? <Link to='/login'>Login here</Link></p>   
      </form> 
    </div>
  )
}

export default Registration