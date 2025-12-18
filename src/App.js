
import './App.css';
import Navbar from './component/Navbar';
import TextForm from './component/TextForm';
import About from './component/About';
import React,{useState} from 'react';
import Alert from './component/Alert';
import Footer from "./component/Footer";

import {
  BrowserRouter as Router,
  Routes,//do not use switch ,not new version ...
  Route
} from "react-router-dom";


function App() {
    const [mode , setMode] = useState('light');
    const[alert , setAlert] = useState(null);
      const showAlert = (message ,type) =>{
        setAlert({
          msg : message,
          type : type
        })
        setTimeout(() => {
        setAlert(null);
          }, 2000);

      }
    const toggleMode = ()=>{
      if(mode === 'light'){                      
        setMode('dark');
        document.body.style.backgroundColor = '#042743';
        showAlert("Dark mode has been enabled","success");
      }else{
        setMode('light');
         document.body.style.backgroundColor = 'white';
         showAlert("light mode has been enabled","success");

      }
    }
 return (
    <>
    <Router>
    <Navbar title="TextUtils" mode={mode} toggleMode={toggleMode}  />
    <Alert alert={alert}/>
    <div className="container my-3">
   <Routes>
  <Route path="/about" element={<About mode={mode} />} />
  <Route
    path="/"
    element={
      <TextForm
        showAlert={showAlert}
        heading="Try TextUtils - word counter, character counter, remove extra spaces"
        mode={mode}
      />
    }
  />
  <Route path="/about" element={<About mode={mode} />} />
</Routes>

    </div>
       <Footer mode={mode} />
    </Router>
    </> 
  );
}

export default App;
