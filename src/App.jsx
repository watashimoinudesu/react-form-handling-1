import "./App.css";
import { useState } from "react";

function App() {
  const [greetingMessage, setGreetingMessage] = useState("Greeting Message");
  const [inputMsg, setInputMsg] = useState("")

  function updateText() {
    setGreetingMessage(inputMsg)
  }

  return (
    <div className="App">
      <div className="greeting-container">{greetingMessage}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input id="greeting-message" type="text" onChange={(e)=>setInputMsg(e.target.value)}/>
      </div>

      <div className="buttons">
        <button onClick={updateText}>Update text</button>
      </div>
    </div>
  );
}

export default App;
