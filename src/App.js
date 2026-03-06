import './App.css';
import Navbar from './Navbar.js'
import TextBox from './TextBox.js'
import Alert from './Alert.js'

import React, { useState } from 'react';

function App() {

  const [mode, setmode] = useState("light")
  const [text, settext] = useState("enter dark mode")
  const [style, setStyle] = useState({ color: 'black' })
  const [alert, setAlert] = useState(null)

  function displayalert(message, type) {
    setAlert({
      msg: message,
      ty: type
    })

    setTimeout(() => {
      setAlert(null)
    }, 2000)
  }

  function toggle() {
    if (mode === 'light') {
      setmode('dark')
      document.body.style.backgroundColor = '#2c3136'
      settext("enter light mode")
      setStyle({ color: 'white' })
      displayalert("Dark mode has been enabled", "Success")
      document.title = "TextUtils-Dark Mode"
    }
    else {
      setmode('light')
      document.body.style.backgroundColor = 'white'
      settext("enter dark mode")
      setStyle({ color: 'black' })
      displayalert("Light mode has been enabled", "Success")
      document.title = "TextUtils-Light Mode"
    }
  }

  return (
    <>
      
        <Navbar
          aboutText="About"
          title="TextUtils"
          toggleMode={toggle}
          mode={mode}
          TEXT={text}
          STYLE={style}
        />

        <Alert heading={alert} />
    
        <div className="container">
                  <TextBox heading="text area"/> 

      </div>
    
          
    </>
  );
}

export default App;
