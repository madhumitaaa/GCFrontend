import { useState, useRef, useEffect } from "react";

export default function Chat() {
  const [contacts] = useState([
    { id: 1, name: "Alice Johnson", lastMessage: "See you tomorrow!" },
    { id: 2, name: "Bob Smith", lastMessage: "Got it, thanks!" },
    { id: 3, name: "Charlie Davis", lastMessage: "Let’s meet at 5pm." }
  ]);

  const [selectedContact, setSelectedContact] = useState(null);
  const [messages, setMessages] = useState({});
  const [newMessage, setNewMessage] = useState("");

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, selectedContact]);

  const handleSend = () => {
    if (!newMessage.trim() || !selectedContact) return;

    const chatId = selectedContact.id;
    const updatedMessages = {
      ...messages,
      [chatId]: [
        ...(messages[chatId] || []),
        {
          sender: "me",
          text: newMessage,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        }
      ]
    };

    setMessages(updatedMessages);
    setNewMessage("");
  };

  return (
    <div className="flex h-[80vh] bg-gray-100 rounded-xl shadow-lg overflow-hidden">
      {/* Contacts Sidebar */}
      <div className="w-72 bg-white border-r">
        <div className="px-4 py-3 border-b bg-gray-50 font-semibold text-gray-800">
          Messages
        </div>
        <div className="overflow-y-auto h-[calc(80vh-3.25rem)]">
          {contacts.map((contact) => (
            <button
              key={contact.id}
              className={`w-full text-left p-4 border-b hover:bg-blue-50 transition ${
                selectedContact?.id === contact.id ? "bg-blue-50" : ""
              }`}
              onClick={() => setSelectedContact(contact)}
            >
              <h3 className="font-medium text-gray-900">{contact.name}</h3>
              <p className="text-sm text-gray-500 truncate">{contact.lastMessage}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      <div className="flex flex-col flex-1">
        {selectedContact ? (
          <>
            {/* Header */}
            <div className="p-4 bg-white border-b">
              <div className="font-semibold text-gray-800">
                Chat with <span className="text-blue-600">{selectedContact.name}</span>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 p-5 overflow-y-auto bg-gradient-to-b from-white to-blue-50">
              {(messages[selectedContact.id] || []).map((msg, idx) => (
                <div
                  key={idx}
                  className={`mb-3 flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`px-3 py-2 rounded-2xl max-w-xs shadow-sm ${
                      msg.sender === "me"
                        ? "bg-blue-600 text-white rounded-br-sm"
                        : "bg-white text-gray-800 border border-gray-200 rounded-bl-sm"
                    }`}
                  >
                    <p className="leading-snug">{msg.text}</p>
                    <span
                      className={`text-[11px] block mt-1 ${
                        msg.sender === "me" ? "text-blue-100" : "text-gray-400"
                      }`}
                    >
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t flex gap-2">
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-300"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
              />
              <button
                onClick={handleSend}
                className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 active:bg-blue-800 transition"
              >
                Send
              </button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500 bg-white">
            Select a contact to start chatting
          </div>
        )}
      </div>
    </div>
  );
}

