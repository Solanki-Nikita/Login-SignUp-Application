
import {BrowserRouter , Routes, Route} from 'react-router-dom';
import Login from '../componens/Login';
import Register from './../componens/Registration';
import './App.css';

const App = () => {
  return (
    <div className='auth-page'>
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