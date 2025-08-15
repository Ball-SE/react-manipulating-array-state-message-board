import { useState } from "react";
function MessageBoard() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  function handleAddMessage(e) {
    e.preventDefault();
    setMessages([...messages, message]);
    setMessage("");
  }

  function handleDeleteMessage(messageIndex) {
    const newMessages = messages.filter((message, index) => index !== messageIndex);
    setMessages(newMessages);
  } 

  return (
    <div className="app-wrapper">
      <h1 class="app-title">Message board</h1>
      <form class="message-input-container" onSubmit={handleAddMessage}>
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            value={message}
            placeholder="Enter message here"
            onChange={(e) => setMessage(e.target.value)}
          />
        </label>
        <button className="submit-message-button" type="submit">Submit</button>
      </form>
      <div class="board">
        {messages.map((message, index) => (
          <div className="message" key={index}>
            <h1>{message}</h1>
            <button className="delete-button" onClick={() => handleDeleteMessage(index)}>x</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;
