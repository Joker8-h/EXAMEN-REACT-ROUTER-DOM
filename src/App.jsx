import { Routes, Route, BrowserRouter} from 'react-router-dom'
import Login from  './Login.jsx';
import Home from './Home.jsx' 


function App() {
  
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login/>}/>
      <Route path="/home" element={<Home/>}/>
    </Routes>
    </BrowserRouter>
     
  )
}

export default App
