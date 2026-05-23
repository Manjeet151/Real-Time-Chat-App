import { useRef, useState } from "react";
import { useChatStore } from "../store/useChatStore";
import { Image, Send, X, Mic, Square, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

const MessageInput = () => {
  const [text, setText] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const [audioPreview, setAudioPreview] = useState(null);
  const [isRecording, setIsRecording] = useState(false);

  const fileInputRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const {
    sendMessage,
    startTyping,
    stopTyping,
    isSendingMessage,
  } = useChatStore();

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB");
      return;
    }

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setImagePreview(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImagePreview(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      const mediaRecorder = new MediaRecorder(stream);

      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, {
          type: "audio/webm",
        });

        const reader = new FileReader();

        reader.onloadend = () => {
          setAudioPreview(reader.result);
        };

        reader.readAsDataURL(audioBlob);

        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();

      setIsRecording(true);

      toast.success("Recording started");
    } catch (error) {
      console.error(error);
      toast.error("Microphone permission denied");
    }
  };

  const stopRecording = () => {
    if (!mediaRecorderRef.current) return;

    mediaRecorderRef.current.stop();

    setIsRecording(false);

    toast.success("Recording stopped");
  };

  const removeAudio = () => {
    setAudioPreview(null);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (
      (!text.trim() && !imagePreview && !audioPreview) ||
      isSendingMessage
    ) {
      return;
    }

    try {
      await sendMessage({
        text: text.trim(),
        image: imagePreview,
        audio: audioPreview,
      });

      setText("");
      setImagePreview(null);
      setAudioPreview(null);

      stopTyping();

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  return (
    <div className="border-t border-base-300 bg-base-100 px-4 py-4">
      {imagePreview && (
        <div className="mb-4 flex items-center gap-3">
          <div className="relative">
            <img
              src={imagePreview}
              alt="Preview"
              className="w-24 h-24 object-cover rounded-2xl border border-base-300"
            />

            <button
              onClick={removeImage}
              type="button"
              className="
                absolute -top-2 -right-2
                btn btn-xs btn-circle
                bg-base-100 border border-base-300
              "
            >
              <X className="size-3" />
            </button>
          </div>
        </div>
      )}

      {audioPreview && (
        <div className="mb-4 flex items-center gap-3">
          <audio controls src={audioPreview} className="max-w-[260px]" />

          <button
            onClick={removeAudio}
            type="button"
            className="btn btn-sm btn-circle"
          >
            <X className="size-4" />
          </button>
        </div>
      )}

      <form
        onSubmit={handleSendMessage}
        className="
          flex items-center gap-3
          bg-base-200
          border border-base-300
          rounded-2xl
          px-3 py-2
        "
      >
        <button
          type="button"
          disabled={isSendingMessage}
          className="
            hidden sm:flex
            btn btn-circle btn-sm
            bg-base-100 border border-base-300
            hover:bg-base-300
          "
          onClick={() => fileInputRef.current?.click()}
        >
          <Image className="size-5" />
        </button>

        <input
          type="file"
          accept="image/*"
          className="hidden"
          ref={fileInputRef}
          onChange={handleImageChange}
        />

        <input
          type="text"
          className="
            flex-1 bg-transparent
            outline-none
            text-sm sm:text-base
            placeholder:text-base-content/50
          "
          placeholder="Write a message..."
          value={text}
          onChange={(e) => {
            setText(e.target.value);

            if (e.target.value.trim()) {
              startTyping();
            } else {
              stopTyping();
            }
          }}
        />

        <button
          type="button"
          disabled={isSendingMessage}
          className={`
            btn btn-circle btn-sm border border-base-300
            ${
              isRecording
                ? "bg-red-500 text-white hover:bg-red-600"
                : "bg-base-100 hover:bg-base-300"
            }
          `}
          onClick={isRecording ? stopRecording : startRecording}
        >
          {isRecording ? (
            <Square className="size-4" />
          ) : (
            <Mic className="size-4" />
          )}
        </button>

        <button
          type="submit"
          disabled={
            (!text.trim() && !imagePreview && !audioPreview) ||
            isSendingMessage
          }
          className="
            btn btn-circle btn-sm
            bg-primary text-primary-content
            border-none
            hover:scale-105 transition-transform
          "
        >
          {isSendingMessage ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Send className="size-4" />
          )}
        </button>
      </form>
    </div>
  );
};

export default MessageInput;