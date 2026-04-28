import React  from 'react'
import { Link } from 'react-router-dom';
import axios from 'axios';  



const Login = () => {

  const [loginData, setLoginData] = React.useState({
    userName: '',
    email: '',
    password: ''
  })
  
  const handleLoginSubmit = async(e) => {
    e.preventDefault();
   
    try{
      const response = await axios.post('http://localhost:8000/login', loginData);
      const{success, message} = response.data;

      if(success){
        alert('Login successful');
      }
      else {
        alert(message);
      }
    }
    catch(error){
      console.error('Login error:', error);
    }
    setLoginData({
      userName: '',
      email: '',
      password: ''
    });
  }


  const handleLoginChange = (e) => {
    const {name, value} = e.target;
    setLoginData((prevData) => ({
      ...prevData,
      [name]: value
    }));  
  }

  return (
    <div className='auth-card'>
      <h1>Login Page</h1>
      <form  className="auth-form"  onSubmit={handleLoginSubmit}>
         <div  className="form-group" >
          <label htmlFor="username">UserName</label>
          <input type="text" name="userName" 
          placeholder='Enter Your Name'
          value={loginData.userName}
          onChange={handleLoginChange} required/>
        </div>
        <div  className="form-group" >
          <label htmlFor="email">Email:</label>
          <input type="email" name="email" 
          placeholder='Enter Your Email'
          value={loginData.email}
          onChange={handleLoginChange} required/>
        </div>
        <div  className="form-group" >
          <label htmlFor="password">Password:</label>
          <input type="password" name="password" 
          placeholder='Enter Your Password'
          value={loginData.password}
          onChange={handleLoginChange} required/>
        </div>
        <button type="submit">Login</button>
        <p>Not Registered yet? <Link to="/register">Register Here</Link></p>
       </form>
    </div>
  )
}

export default Login