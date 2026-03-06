import React,{useState} from 'react';


export default function TextBox(props) {
  function handleUpperCase()
  {
    console.log("button was clicked");
    
    setText(text.toUpperCase())

    props.heading("Converted to Uppercase","Successful")
    
  }
  function handleLowerCase()
  {
    console.log("convert to lowercase")
    setText(text.toLowerCase())
        props.heading("Converted to Lowercase","Successful")

  }
  function handlechange(e)
  {
    console.log("on change")
    setText(e.target.value)
  }
  const [text,setText]=useState('enter the text')
     

  return (
    <>
    
     
      <h1>Enter your text here</h1>

      <div className="mb-3">
        <label htmlFor="mybox" className="form-label">
          Example textarea
        </label>

        <textarea
          className="form-control"
          id="mybox"
          rows="8"
          value={text}
          onChange={handlechange}
        ></textarea>
        <br/>
        <button className="press mx-2" onClick={handleUpperCase}>convert to UpperCase</button>
                <button className="press mx-3" onClick={handleLowerCase}>convert to LowerCase</button>

      </div>
      <div className="container my-3" >
      <h1>Your text summary</h1>
      <p> {text.split(" ").length} words and {text.length} characters
        <br/>
           {0.008*text.length}minutes to read        
      </p>
     <h3>Preview</h3>
     <p>{text.length>0?text:'enter the text to be previewed'}</p>

        </div>
    </>
  );
}

