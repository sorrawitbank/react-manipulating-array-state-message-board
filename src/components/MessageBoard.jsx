import { useState } from "react";

function MessageBoard() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    "Hello all ! This is first message.",
  ]);

  function handleAddMessage() {
    if (!input) return;
    setMessages((prev) => [...prev, input]);
    setInput("");
  }

  function handleDeleteMessage(index) {
    const newMessages = [...messages];
    newMessages.splice(index, 1);
    setMessages(newMessages);
  }

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <div className="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Enter message here"
          />
        </label>
        <button onClick={handleAddMessage} className="submit-message-button">
          Submit
        </button>
      </div>
      <div className="board">
        {messages.map((message, index) => (
          <div key={index} className="message">
            <h1>{message}</h1>
            <button
              onClick={() => handleDeleteMessage(index)}
              className="delete-button"
            >
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;
