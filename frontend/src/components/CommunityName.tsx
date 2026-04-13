import { useNavigate } from "react-router-dom";

type CommunityNameProps = {
  name: string;
  members?: number;
  avatarUrl?: string;
  description?: string;
  communityId: string; // Add communityId prop to pass the unique ID
};

export default function CommunityName({
  name,
  members = 0,
  description = "",
  communityId,
}: CommunityNameProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/community/${communityId}`);
  };

  return (
    <div
      onClick={handleClick}
      className="flex items-center gap-3 px-3 py-2 border-b border-gray-700 hover:bg-[#14181c] transition cursor-pointer"
    >
      {/* AVATAR */}
      <img
        src={`https://i.pravatar.cc/100?u=${communityId}`}
        alt={name}
        className="w-9 h-9 rounded-full border border-gray-500 object-cover"
      />

      {/* TEXT */}
      <div className="flex flex-col leading-tight flex-1">
        <div className="flex justify-between items-center">
          <span className="text-white text-sm font-semibold hover:text-blue-400">
            {name}
          </span>

          <span className="text-gray-400 text-[10px]">
            {members.toLocaleString()} Members
          </span>
        </div>

        {/* DESCRIPTION */}
        {description && (
          <span className="text-gray-500 text-[11px] line-clamp-1">
            {description}
          </span>
        )}
      </div>
    </div>
  );
}