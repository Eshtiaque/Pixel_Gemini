import { useState } from "react";
import axios from "axios";
import { SendHorizonal, Bot, User } from "lucide-react";

const Chatbot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { text: input, sender: "user" }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent`,
        { contents: [{ parts: [{ text: input }] }] },
        { params: { key: import.meta.env.VITE_GEMINI_API_KEY } }
      );

      const reply =
        response.data.candidates?.[0]?.content?.parts?.[0]?.text || "I couldn't understand that.";

      setMessages([...newMessages, { text: reply, sender: "bot" }]);
    } catch (error) {
      console.error("Error:", error);
      setMessages([...newMessages, { text: "Error getting response.", sender: "bot" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
   <div className="flex items-center justify-center h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-[#CA6673]">  
     <div className="flex flex-col w-full max-w-5xl   mx-auto p-6  bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl shadow-2xl">
      <h2 className="text-lg font-semibold text-center text-indigo-700 mb-6">Chat with <small className="text-2xl font-black">PIXEL</small></h2>
      <div className="flex flex-col space-y-4 overflow-y-auto h-96 p-6 bg-white rounded-2xl shadow-xl mb-6">
        {messages.map((msg, index) => (
          <div key={index} className={`flex items-center space-x-2 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
            {msg.sender === "bot" && <Bot className="text-black font-black w-6 h-6" />}
            <div
              className={`p-2 rounded-lg max-w-xs ${msg.sender === "user" ? "bg-indigo-500 text-white" : "bg-gray-100 text-gray-800"}`}
            >
              {msg.text}
            </div>
            {msg.sender === "user" && <User className="text-black font-black  w-6 h-6 rounded-full " />}
          </div>
        ))}
        {loading && (
          <div className="text-gray-500 text-sm animate-pulse">Pixel is typing...</div>
        )}
      </div>

      <div className="flex  items-center mt-4 space-x-3">
        <input
          type="text"
          className="flex-1 p-2 border border-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ease-in-out bg-slate-200"
          placeholder="Type a message..." 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          className="bg-purple-500 text-white p-2 px-8 rounded-lg hover:bg-indigo-600 transition-all ease-in-out"
        >
          <SendHorizonal className="w-5 h-5" />
        </button>
      </div>
    </div>
   </div>
  );
};

export default Chatbot;
