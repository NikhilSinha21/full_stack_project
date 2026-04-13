import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import axios from "axios";
import Community from "../components/CommunitySidebar";
import { Home, Settings, LogOut, Send, Users } from "lucide-react";
import ChatCard from "../components/ChatCard";

export default function Homepage() {
  const navigate = useNavigate();
  const [newMessage, setNewMessage] = useState("");

  type Message = {
    _id: string;
    message: string;
    user?: {
      name: string;
      email: string;
    };
  };

  const [messages, setMessages] = useState<Message[]>([]);

  const fetchMessages = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/message/getMessage",
        {
          headers: {
            Authorization: localStorage.getItem("token"),
          },
        }
      );
      setMessages(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // Send message
  const sendMessage = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/message/createMessage",
        { message: newMessage },
        {
          headers: {
            Authorization: localStorage.getItem("token"),
          },
        }
      );

      setNewMessage("");
      fetchMessages();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      {/* BODY */}
      <div className="h-screen bg-[#0d1012] flex overflow-hidden">
        {/* SIDEBAR */}
        <div className="h-screen border-r border-[#3e4142] p-3 flex-1 overflow-hidden flex flex-col gap-4">
          {/* Sidebar buttons with Lucide icons */}
          <div className="flex flex-col gap-4 text-white">
            <div className="flex items-center gap-2 cursor-pointer hover:text-blue-400">
              <Home size={18} />
              Home
            </div>

            <div
              onClick={() => navigate("/communities")}
              className="flex items-center gap-2 cursor-pointer hover:text-blue-400"
            >
              <Users size={18} />
              Communities
            </div>

            <div className="flex items-center gap-2 cursor-pointer hover:text-blue-400">
              <Settings size={18} />
              Settings
            </div>

            <div className="flex items-center gap-2 cursor-pointer text-red-400 hover:text-red-300">
              <LogOut size={18} />
              Sign out
            </div>
          </div>

          {/* Post message box */}
          <div className="flex items-center gap-2 mt-4">
            <input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Share your thoughts"
              className="text-white text-[12px] p-2 border rounded-xl bg-transparent w-full"
            />
            <button
              onClick={sendMessage}
              className="bg-blue-500 text-white p-2 rounded-lg flex items-center gap-1"
            >
              <Send size={16} />
            </button>
          </div>
        </div>

        {/* CONTENT */}
        <div className="flex-4 min-h-screen border-r border-[#3e4142] flex flex-col items-center overflow-y-auto gap-3 custom-scrollbar">
          {messages.map((msg) => (
            <ChatCard key={msg._id} data={msg} />
          ))}
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="flex-[1.5] flex flex-col overflow-hidden">
          <Community />
        </div>
      </div>
    </div>
  );
}
