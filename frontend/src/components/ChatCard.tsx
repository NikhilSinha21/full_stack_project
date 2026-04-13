import { useState, useEffect } from "react";
import { ThumbsUp, ThumbsDown, Share2, MessageSquare } from "lucide-react";
import axios from "axios";

type MessageType = {
  message: string;
  user?: {
    name: string;
    email: string;
  };
  _id: string;
  likes: string[];
  dislikes: string[];
};

export default function ChatCard({ data }: { data: MessageType }) {
  const [liked, setLiked] = useState(data.likes.includes("yourUserId"));
  const [disliked, setDisliked] = useState(data.dislikes.includes("yourUserId"));
  const [loading, setLoading] = useState(false);

  const isLoggedIn = !!localStorage.getItem("token");

  const handleLike = async () => {
    if (!isLoggedIn) {
      alert("You must log in to like a message.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      console.error("No token found!");
      return;
    }

    setLoading(true);

    setLiked(!liked);
    if (disliked) setDisliked(false); // If disliked, remove dislike

    const url = `http://localhost:5000/api/message/likeMessage/${data._id}`;
    try {
      await axios.post(
        url,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (error) {
      console.error("Error liking message:", error);
      setLiked(liked);
      if (disliked) setDisliked(true); // Revert the dislike
    } finally {
      setLoading(false); // Stop loading
    }
  };

  const handleDislike = async () => {
    if (!isLoggedIn) {
      alert("You must log in to dislike a message.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      console.error("No token found!");
      return;
    }

    setLoading(true); // Start loading

    setDisliked(!disliked);
    if (liked) setLiked(false); // If liked, remove like

    const url = `http://localhost:5000/api/message/dislikeMessage/${data._id}`;
    try {
      await axios.post(
        url,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (error) {
      console.error("Error disliking message:", error);
      setDisliked(disliked);
      if (liked) setLiked(true); // Revert the like
    } finally {
      setLoading(false); // Stop loading
    }
  };

  // Share
  const handleShare = () => {
    alert("Shared!"); 
  };

  // Reply
  const handleReply = () => {
    alert("Reply clicked!"); 
  };

  useEffect(() => {
    const userId = "yourUserId";
    setLiked(data.likes.includes(userId));
    setDisliked(data.dislikes.includes(userId));
  }, [data.likes, data.dislikes]);

  return (
    <div className="mt-3 hover:bg-gray-800 w-full p-3 rounded-b-sm border-b border-gray-800">

    {/* user detail */}
      <div className="flex">
        <img
          src={`https://i.pravatar.cc/100?u=${data._id}`}
          alt="avatar"
          className="w-8 h-8 rounded-full border-2 border-white mb-2 ml-2 mr-4"
        />
        <div className="flex flex-col">
          <span className="text-white text-[15px] font-semibold">
            {data.user?.name || "unknown Writer"}
          </span>
          <span className="text-gray-400 text-[10px]">
            {data.user?.email || "no email"}
          </span>
        </div>
      </div>

      <div className="w-full p-3 rounded-lg">
        <p className="text-white">{data.message}</p>
      </div>

      <div className="flex mt-2 space-x-3">
        {/* Like Button */}
        <button
          className={`flex items-center gap-1 px-4 py-2 rounded-md border transition-all duration-200 ${liked ? 'bg-blue-500 text-white' : 'border-white text-white'} hover:bg-blue-600 active:bg-blue-700 focus:outline-none`}
          onClick={handleLike}
          disabled={loading} // Disable the button while loading
        >
          {loading && liked ? (
            <span className="spinner" /> // Spinner when loading
          ) : (
            <ThumbsUp size={18} />
          )}
          {data.likes.length > 0 ? (
            <span className="ml-2 text-gray-300 text-xs">{data.likes.length}</span>
          ) : (
            <span className="text-sm">Like</span>
          )}
        </button>

        {/* Dislike Button */}
        <button
          className={`flex items-center gap-1 px-4 py-2 rounded-md border transition-all duration-200 ${disliked ? 'bg-red-500 text-white' : 'border-white text-white'} hover:bg-red-600 active:bg-red-700 focus:outline-none`}
          onClick={handleDislike}
          disabled={loading} // Disable the button while loading
        >
          {loading && disliked ? (
            <span className="spinner" /> // Spinner when loading
          ) : (
            <ThumbsDown size={18} />
          )}
          {data.dislikes.length > 0 ? (
            <span className="ml-2 text-gray-300 text-xs">{data.dislikes.length}</span>
          ) : (
            <span className="text-sm">Dislike</span>
          )}
        </button>

        {/* Share Button */}
        <button
          className="flex items-center gap-1 px-4 py-2 rounded-md border text-white hover:bg-gray-700 active:bg-gray-800 transition-all duration-200 focus:outline-none"
          onClick={handleShare}
        >
          <Share2 size={18} />
          <span className="text-sm">Share</span>
        </button>

        {/* Reply Button */}
        <button
          className="flex items-center gap-1 px-4 py-2 rounded-md border text-white hover:bg-gray-700 active:bg-gray-800 transition-all duration-200 focus:outline-none"
          onClick={handleReply}
        >
          <MessageSquare size={18} />
          <span className="text-sm">Reply</span>
        </button>
      </div>
    </div>
  );
}