import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

type Community = {
  _id: string;
  name: string;
  description: string;
  members: { _id: string; name: string; email: string }[];
};

export default function CommunityDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [community, setCommunity] = useState<Community | null>(null);
  const [isMember, setIsMember] = useState(false);
  const token = localStorage.getItem("token");
  const userId = token ? JSON.parse(atob(token.split(".")[1])).id : null;

  const fetchCommunity = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/community/${id}`,
        { headers: { Authorization: token } }
      );
      setCommunity(res.data);
      if (userId) {
        const isUserMember = res.data.members.some(
          (member: any) => member._id === userId
        );
        setIsMember(isUserMember);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (id) fetchCommunity();
  }, [id]);

  const handleJoinLeave = async () => {
    if (!token) {
      alert("You need to login to join or leave a community.");
      navigate("/login");
      return;
    }

    try {
      if (isMember) {
        // Leave the community
        await axios.post(
          `http://localhost:5000/api/community/leave/${id}`,
          {},
          { headers: { Authorization: token } }
        );
        setIsMember(false);
      } else {
        // Join the community
        await axios.post(
          `http://localhost:5000/api/community/join/${id}`,
          {},
          { headers: { Authorization: token } }
        );
        setIsMember(true);
      }
    } catch (err) {
      console.log(err);
    }
  };

  if (!community) {
    return (
      <div className="p-6 text-white">
        Loading community...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0d1012] text-white p-6">
      {/* HEADER */}
      <div className="flex items-center gap-4 mb-6">
        <img
          src={`https://i.pravatar.cc/100?u=${community._id}`}
          className="w-14 h-14 rounded-full border"
        />
        <div>
          <h1 className="text-2xl font-bold">{community.name}</h1>
          <p className="text-gray-400 text-sm">{community.members.length} members</p>
        </div>
      </div>

      {/* DESCRIPTION */}
      <div className="bg-[#151a1f] border border-gray-800 p-4 rounded-lg">
        <p className="text-gray-300">
          {community.description || "No description available"}
        </p>
      </div>

      {/* JOIN/LEAVE BUTTON */}
      <div className="flex justify-between items-center mt-6">
        <div className="text-sm text-gray-400">Members</div>
        <button
          onClick={handleJoinLeave}
          className={`text-sm px-4 py-2 rounded-lg ${
            isMember
              ? "bg-red-500 hover:bg-red-400 text-white"
              : "bg-green-500 hover:bg-green-400 text-white"
          }`}
        >
          {isMember ? "Leave" : "Join"}
        </button>
      </div>

      {/* MEMBERS */}
      <div className="mt-6">
        <h2 className="text-sm text-gray-400 mb-2">Members</h2>
        <div className="flex flex-wrap gap-3">
          {community.members.map((m) => (
            <div
              key={m._id}
              className="px-3 py-1 bg-[#151a1f] border border-gray-800 rounded-full text-xs"
            >
              {m.name} {/* Render member's name */}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}