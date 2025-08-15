import { useState } from "react";

function MessageBoard() {
  const [input, setInput] = useState("")
  const [messages, setMessage] = useState([])

  function handleSubmit(event){
    event.preventDefault()
    setMessage([...messages, input])
    setInput("")
  }

  function handleDelete(messageIndex){
    setMessage(messages.filter((message, index) => index !== messageIndex)) 
  }

  return (
    <div className="app-wrapper">
      <h1 class="app-title">Message board</h1>
      <form class="message-input-container" onSubmit={handleSubmit}>
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={input}
            onChange={(event) => setInput(event.target.value)}
          />
        </label>
        <button 
        className="submit-message-button"
        type="submit">
          Submit
        </button>
      </form>
      <div className="board">
        {messages.map((message, index) => (
          <div className="message" key={index}>
            <h1>{message}</h1>
            <button className="delete-button" onClick={() => handleDelete(index)}>x</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;
