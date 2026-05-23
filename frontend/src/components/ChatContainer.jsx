import { useChatStore } from "../store/useChatStore";
import { useEffect, useRef } from "react";

import ChatHeader from "./ChatHeader";
import MessageInput from "./MessageInput";
import MessageSkeleton from "./skeletons/MessageSkeleton";
import { useAuthStore } from "../store/useAuthStore";
import { formatMessageTime } from "../lib/utils";

const ChatContainer = () => {
  const {
    messages,
    getMessages,
    isMessagesLoading,
    selectedUser,
    subscribeToMessages,
    unsubscribeFromMessages,
    isTyping,
    subscribeToTyping,
    unsubscribeFromTyping,
  } = useChatStore();

  const { authUser } = useAuthStore();
  const messageEndRef = useRef(null);

  useEffect(() => {
    getMessages(selectedUser._id);

    subscribeToMessages();
    subscribeToTyping();

    return () => {
      unsubscribeFromMessages();
      unsubscribeFromTyping();
    };
  }, [
    selectedUser._id,
    getMessages,
    subscribeToMessages,
    unsubscribeFromMessages,
    subscribeToTyping,
    unsubscribeFromTyping,
  ]);

  useEffect(() => {
    if (messageEndRef.current && messages) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  if (isMessagesLoading) {
    return (
      <div className="flex-1 flex flex-col overflow-hidden bg-base-100">
        <ChatHeader />
        <MessageSkeleton />
        <MessageInput />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-base-100">
      <ChatHeader />

      <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 space-y-5 bg-base-200/40">
        {messages.map((message) => {
          const isMine = message.senderId === authUser._id;

          return (
            <div
              key={message._id}
              className={`chat ${isMine ? "chat-end" : "chat-start"}`}
            >
              <div className="chat-image avatar">
                <div className="size-9 sm:size-10 rounded-full border border-base-300 overflow-hidden">
                  <img
                    src={
                      isMine
                        ? authUser.profilePic || "/avatar.png"
                        : selectedUser.profilePic || "/avatar.png"
                    }
                    alt="profile pic"
                  />
                </div>
              </div>

              <div className="chat-header mb-1">
                <time className="text-xs text-base-content/50">
                  {formatMessageTime(message.createdAt)}
                </time>
              </div>

              <div
                className={`
                  chat-bubble flex flex-col
                  max-w-[82vw] sm:max-w-sm md:max-w-md
                  rounded-2xl px-4 py-2.5
                  shadow-sm
                  ${
                    isMine
                      ? "bg-primary text-primary-content"
                      : "bg-base-100 text-base-content border border-base-300"
                  }
                `}
              >
                {message.image && (
                  <img
                    src={message.image}
                    alt="Attachment"
                    className="max-w-[220px] sm:max-w-[260px] rounded-xl mb-2"
                  />
                )}

                {message.audio && (
                  <audio
                    controls
                    src={message.audio}
                    className="mt-1 max-w-[240px] sm:max-w-[280px]"
                  />
                )}

                {message.text && (
                  <p className="text-sm sm:text-base leading-relaxed break-words">
                    {message.text}
                  </p>
                )}
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="chat chat-start">
            <div className="chat-image avatar">
              <div className="size-9 sm:size-10 rounded-full border border-base-300 overflow-hidden">
                <img
                  src={selectedUser.profilePic || "/avatar.png"}
                  alt="profile pic"
                />
              </div>
            </div>

            <div className="chat-bubble bg-base-100 text-base-content border border-base-300 rounded-2xl shadow-sm text-sm italic opacity-80">
              {selectedUser.fullName} is typing...
            </div>
          </div>
        )}

        <div ref={messageEndRef} />
      </div>

      <MessageInput />
    </div>
  );
};

export default ChatContainer;