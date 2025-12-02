import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function App() {
  const [username, setUsername] = useState("");
  const [isSet, setIsSet] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("chat message", (data) => {
      setMessages((prev) => [...prev, data]);
    });
  }, []);

  const saveUsername = () => {
    if (!username.trim()) return;
    setIsSet(true);
  };

  const sendMessage = () => {
    if (!message.trim()) return;

    socket.emit("chat message", {
      user: username,
      text: message,
      time: new Date().toLocaleTimeString(),
    });

    setMessage("");
  };

  if (!isSet) {
    return (
      <div style={{ padding: 20 }}>
        <h1>Enter Username</h1>
        <input
          type="text"
          placeholder="Your name..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button onClick={saveUsername}>Start Chat</button>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Real-time Chat</h1>

      <div
        style={{
          border: "1px solid black",
          padding: 10,
          minHeight: 300,
          marginBottom: 10,
          overflowY: "auto",
        }}
      >
        {messages.map((msg, i) => (
          <div key={i} style={{ marginBottom: 5 }}>
            <strong>{msg.user}</strong> <em>{msg.time}</em>
            <div>{msg.text}</div>
          </div>
        ))}
      </div>

      <input
        type="text"
        placeholder="Write message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default App;
