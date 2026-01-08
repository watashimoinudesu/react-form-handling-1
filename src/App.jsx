import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [inputText, setInputText] = useState("");
  return (
    <div className="App">
      <div className="greeting-container">{message ? message :'Greeting Message'}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input id="greeting-message" type="text" onChange={(e)=>setInputText(e.target.value)}/>
      </div>

      <div className="buttons">
        <button
          onClick={() => {
            setMessage(inputText);
          }}
        >
          Update text
        </button>
      </div>
    </div>
  );
}

export default App;
