import { useEffect, useState } from "react";
import axios from "axios";
import CommunityName from "./CommunityName";

type Community = {
  _id: string;
  name: string;
  description: string;
  members: string[];
};

export default function Community() {
  const [communities, setCommunities] = useState<Community[]>([]);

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

  return (
    <div className="p-3 flex flex-col gap-2 text-white">
      
      {/* HEADER */}
      <div className="flex justify-between items-center border-b border-gray-700 pb-2">
        <h2 className="text-sm font-bold">Communities</h2>

        <span className="text-xs text-gray-400">
          {communities.length} total
        </span>
      </div>

      {/* LIST */}
      <div className="flex flex-col overflow-y-auto">
        {communities.length === 0 ? (
          <p className="text-gray-500 text-xs mt-2">
            No communities yet
          </p>
        ) : (
          communities.map((c) => (
            <CommunityName
              key={c._id}
              name={c.name}
              members={c.members.length}
              description={c.description}
              communityId={c._id}
            />
          ))
        )}
      </div>
    </div>
  );
}