import React from 'react'
import {BrowserRouter , Routes, Route} from 'react-router-dom';
import Login from '../componens/Login';
import Register from './../componens/Registration';

const App = () => {
  return (
    <div>
      <BrowserRouter>
          <Routes>
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App