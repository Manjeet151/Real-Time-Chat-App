import { MessageSquare } from "lucide-react";

const NoChatSelected = () => {
  return (
    <div className="w-full flex flex-1 flex-col items-center justify-center bg-base-100">
      <div className="max-w-md text-center px-6">
        <div className="flex justify-center mb-8">
          <div
            className="
              size-20 rounded-3xl
              bg-primary/10
              flex items-center justify-center
              shadow-lg shadow-primary/10
            "
          >
            <MessageSquare className="size-10 text-primary" />
          </div>
        </div>

        <h2 className="text-4xl font-bold mb-4">
          Welcome to SyncChat!
        </h2>

        <p className="text-lg text-base-content/60 leading-relaxed">
          Select a conversation from the sidebar to start chatting on SyncChat.
        </p>
      </div>
    </div>
  );
};

export default NoChatSelected;