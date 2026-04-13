import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

type Community = {
  _id: string;
  name: string;
  description: string;
  members: string[];
};

export default function CommunityPage() {
  const [communities, setCommunities] = useState<Community[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const userId = token
    ? JSON.parse(atob(token.split(".")[1])).id
    : null;

  const requireAuth = () => {
    if (!token) {
      alert("You need to login to perform this action");
      return false;
    }
    return true;
  };

  const fetchCommunities = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/community/all"
      );
      setCommunities(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchCommunities();
  }, []);

  const createCommunity = async () => {
    if (!requireAuth()) return;
    if (!name.trim()) return;

    try {
      await axios.post(
        "http://localhost:5000/api/community/create",
        { name, description },
        { headers: { Authorization: token } }
      );

      setName("");
      setDescription("");
      fetchCommunities();
    } catch (err) {
      console.log(err);
    }
  };

  const toggleCommunity = async (id: string, joined: boolean) => {
    if (!requireAuth()) return;

    try {
      if (joined) {
        await axios.post(
          `http://localhost:5000/api/community/leave/${id}`,
          {},
          { headers: { Authorization: token } }
        );
      } else {
        await axios.post(
          `http://localhost:5000/api/community/join/${id}`,
          {},
          { headers: { Authorization: token } }
        );
      }

      fetchCommunities();
    } catch (err) {
      console.log(err);
    }
  };

  const filtered = communities.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0d1012] text-white p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Communities</h1>
        <span className="text-xs text-gray-400">
          {communities.length} total
        </span>
      </div>

      {/* CREATE COMMUNITY */}
      <div className="bg-[#151a1f] border border-gray-800 rounded-xl p-4 mb-6">
        <h2 className="text-sm font-semibold text-gray-300 mb-3">
          Create Community
        </h2>

        <div className="flex flex-col gap-2">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Community name"
            className="p-2 rounded bg-[#0d1012] border border-gray-700 outline-none"
          />

          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            className="p-2 rounded bg-[#0d1012] border border-gray-700 outline-none"
          />

          <button
            onClick={createCommunity}
            className="bg-blue-600 hover:bg-blue-500 transition p-2 rounded mt-2"
          >
            Create
          </button>
        </div>
      </div>

      {/* SEARCH */}
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search communities..."
        className="w-full mb-4 p-2 rounded bg-[#151a1f] border border-gray-800 outline-none"
      />

      {/* LIST */}
      <div className="flex flex-col gap-1">

        {filtered.length === 0 ? (
          <div className="text-center text-gray-500 mt-10 text-sm">
            No communities found
          </div>
        ) : (
          filtered.map((c) => {
            const joined = userId ? c.members.includes(userId) : false;
            const isLoggedIn = !!token;

            return (
              <div
                key={c._id}
                className={`flex items-center gap-3 px-3 py-2 border-b border-gray-800 hover:bg-[#14181c] transition ${
                  joined ? "bg-[#10161c]" : ""
                }`}
              >

                {/* AVATAR */}
                <img
                  src={`https://i.pravatar.cc/100?u=${c._id}`}
                  alt={c.name}
                  className="w-9 h-9 rounded-full border border-gray-600 object-cover"
                />

                {/* TEXT */}
                <div className="flex flex-col leading-tight flex-1">
                  <div className="flex justify-between items-center text-center">
                    <span 
                      onClick={() => navigate(`/community/${c._id}`)} 
                      className="text-white text-sm font-semibold hover:text-blue-400 cursor-pointer"
                    >
                      {c.name}
                    </span>

                    <span className="text-gray-400 text-[10px]">
                      {c.members.length} Members
                    </span>
                  </div>

                  {c.description && (
                    <span className="text-gray-500 text-[11px] line-clamp-1">
                      {c.description}
                    </span>
                  )}
                </div>

                {/* ACTION BUTTONS */}
                <div className="flex items-center gap-2">

                  {/* VIEW */}
                  <button
                    onClick={() => navigate(`/community/${c._id}`)}
                    className="text-[11px] px-2 py-1 rounded-md bg-blue-600 hover:bg-blue-500 transition"
                  >
                    View
                  </button>

                  {/* JOIN / LEAVE */}
                  <button
                    onClick={() => {
                      if (!isLoggedIn) {
                        alert("Login required");
                        return;
                      }
                      toggleCommunity(c._id, joined);
                    }}
                    className={`text-[11px] px-3 py-1 rounded-md transition ${
                      !isLoggedIn
                        ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                        : joined
                        ? "bg-gray-700 hover:bg-gray-600 text-white"
                        : "bg-green-600 hover:bg-green-500 text-white"
                    }`}
                  >
                    {!isLoggedIn ? "Login" : joined ? "Leave" : "Join"}
                  </button>
                </div>

                {/* STATUS DOT */}
                <div
                  className={`w-2 h-2 rounded-full ${
                    joined ? "bg-green-500" : "bg-gray-600"
                  }`}
                />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}