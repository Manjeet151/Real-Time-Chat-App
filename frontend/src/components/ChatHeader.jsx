import { X } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";

const ChatHeader = () => {
  const { selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();

  const isOnline = onlineUsers.includes(selectedUser._id);

  return (
    <div className="h-16 px-4 border-b border-base-300 bg-base-100">
      <div className="flex items-center justify-between h-full">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src={selectedUser.profilePic || "/avatar.png"}
              alt={selectedUser.fullName}
              className="size-10 rounded-full object-cover"
            />

            {isOnline && (
              <span className="absolute bottom-0 right-0 size-3 bg-success rounded-full ring-2 ring-base-100" />
            )}
          </div>

          <div>
            <h3 className="font-semibold leading-tight">
              {selectedUser.fullName}
            </h3>

            <p
              className={`text-sm ${
                isOnline ? "text-success" : "text-base-content/60"
              }`}
            >
              {isOnline ? "Online" : "Offline"}
            </p>
          </div>
        </div>

        <button
          onClick={() => setSelectedUser(null)}
          className="btn btn-ghost btn-sm btn-circle"
        >
          <X className="size-5" />
        </button>
      </div>
    </div>
  );
};

export default ChatHeader;