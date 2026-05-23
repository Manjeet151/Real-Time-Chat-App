import { useEffect, useState } from "react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import SidebarSkeleton from "./skeletons/SidebarSkeleton";
import { Search, Users } from "lucide-react";

const Sidebar = () => {
  const { getUsers, users, selectedUser, setSelectedUser, isUsersLoading } =
    useChatStore();

  const { onlineUsers } = useAuthStore();

  const [showOnlineOnly, setShowOnlineOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  const filteredUsers = users.filter((user) => {
    const matchesSearch = user.fullName
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    const matchesOnline = showOnlineOnly
      ? onlineUsers.includes(user._id)
      : true;

    return matchesSearch && matchesOnline;
  });

  if (isUsersLoading) return <SidebarSkeleton />;

  return (
    <aside className="h-full w-20 lg:w-72 border-r border-base-300 bg-base-100 flex flex-col transition-all duration-200">
      <div className="border-b border-base-300 w-full p-4 space-y-4">
        <div className="hidden lg:block relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-base-content/50" />

          <input
            type="text"
            placeholder="Search by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="
              input input-bordered w-full h-11 pl-10
              rounded-lg
              bg-base-100
              focus:outline-none
              focus:ring-1
              focus:ring-primary
            "
          />
        </div>

        <div className="flex items-center gap-2">
          <Users className="size-5" />
          <span className="font-medium hidden lg:block">Contacts</span>
        </div>

        <div className="hidden lg:flex items-center justify-between gap-2">
          <span className="text-sm text-base-content/80">Show Online Only</span>

          <input
            type="checkbox"
            checked={showOnlineOnly}
            onChange={(e) => setShowOnlineOnly(e.target.checked)}
            className="toggle toggle-primary toggle-sm"
          />
        </div>
      </div>

      <div className="overflow-y-auto w-full py-2">
        {filteredUsers.map((user) => (
          <button
            key={user._id}
            onClick={() => setSelectedUser(user)}
            className={`
              w-full px-3 py-3 flex items-center gap-3
              transition-all
              hover:bg-base-200
              ${
                selectedUser?._id === user._id
                  ? "bg-base-200 border-l-4 border-primary"
                  : "border-l-4 border-transparent"
              }
            `}
          >
            <div className="relative mx-auto lg:mx-0">
              <img
                src={user.profilePic || "/avatar.png"}
                alt={user.fullName}
                className="size-12 object-cover rounded-full"
              />

              {onlineUsers.includes(user._id) && (
                <span className="absolute bottom-0 right-0 size-3 bg-success rounded-full ring-2 ring-base-100" />
              )}
            </div>

            <div className="hidden lg:block text-left min-w-0">
              <div className="font-semibold truncate">{user.fullName}</div>

              <div
                className={`text-sm ${
                  onlineUsers.includes(user._id)
                    ? "text-success"
                    : "text-base-content/50"
                }`}
              >
                {onlineUsers.includes(user._id) ? "Online" : "Offline"}
              </div>
            </div>
          </button>
        ))}

        {filteredUsers.length === 0 && (
          <div className="hidden lg:block text-center text-base-content/50 py-6 text-sm">
            No users found
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;