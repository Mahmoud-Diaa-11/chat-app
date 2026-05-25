import React, { useContext, useEffect, useRef, useState } from "react";
import UserDetailsModal from "../UserDetailsModal/UserDetailsModal";
import assets from "../../assets/assets";
import ChatInput from "../ChatInput/ChatInput";
import { AppContext } from "../../context/AppContext";
import { db } from "../../config/firebase";
import {
  arrayUnion,
  doc,
  getDoc,
  onSnapshot,
  updateDoc,
} from "firebase/firestore";
import { toast } from "react-toastify";
import { uploadImage } from "../../lib/upload";

function ChatBox({ setShowRightSide }) {
  const {
    userData,
    messagesId,
    messages,
    chatUser,
    setMessages,
    setChatUser,
  } = useContext(AppContext);

  const [input, setInput] = useState("");
  const [showUserDetails, setShowUserDetails] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (!messagesId) return;
    const unSub = onSnapshot(doc(db, "messages", messagesId), (res) => {
      setMessages(res.data()?.messages || []);
    });
    return () => unSub();
  }, [messagesId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "instant" });
  }, [messagesId]);

  const updateChatData = async (lastMessage) => {
    const userIds = [chatUser.rId, userData.id];
    for (const id of userIds) {
      const ref = doc(db, "chats", id);
      const snap = await getDoc(ref);
      if (!snap.exists()) continue;
      const data = snap.data();
      const index = data.chatData.findIndex((c) => c.messageId === messagesId);
      if (index === -1) continue;
      data.chatData[index].lastMessage = lastMessage;
      data.chatData[index].updatedAt = Date.now();
      if (data.chatData[index].rId === userData.id) {
        data.chatData[index].messageSeen = false;
      }
      await updateDoc(ref, { chatData: data.chatData });
    }
  };

  const sendMessage = async () => {
    try {
      if (!input.trim() || !messagesId) return;
      await updateDoc(doc(db, "messages", messagesId), {
        messages: arrayUnion({
          sId: userData.id,
          text: input,
          createdAt: new Date(),
        }),
      });
      await updateChatData(input.slice(0, 30));
      setInput("");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const sendImage = async (e) => {
    try {
      const file = e.target.files[0];
      if (!file || !messagesId) return;
      const url = await uploadImage(file);
      await updateDoc(doc(db, "messages", messagesId), {
        messages: arrayUnion({
          sId: userData.id,
          image: url,
          createdAt: new Date(),
        }),
      });
      await updateChatData("Image");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const convertTime = (timestamp) => {
    if (!timestamp) return "";
    const d = timestamp.toDate();
    let h = d.getHours();
    let m = d.getMinutes();
    m = m < 10 ? "0" + m : m;
    return h > 12 ? `${h - 12}:${m} pm` : `${h}:${m} am`;
  };

  if (!chatUser) {
    return (
      <div className="flex items-center justify-center h-full text-slate-500 text-sm flex-col gap-3">
        <img src={assets.logo_icon} className="w-12 opacity-30" alt="logo" />
        <p>Select a conversation to start chatting</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full min-h-0">

      <div className="shrink-0 flex items-center justify-between px-4 py-3 border-b border-white/5 bg-slate-950/30">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setChatUser(null)}
            className="md:hidden p-1.5 rounded-lg hover:bg-white/5 text-white transition-colors"
            aria-label="Back"
          >
            <img src={assets.arrow_icon} className="w-4" alt="Back" />
          </button>

          <button
            className="focus:outline-none"
            onClick={() => setShowUserDetails(true)}
          >
            <img
              src={chatUser.userData.avatar}
              className="w-9 h-9 cursor-pointer rounded-full object-cover border border-white/10"
              alt="profile"
            />
          </button>

          <div>
            <p className="text-white text-sm font-medium leading-tight">
              {chatUser.userData.name}
            </p>
            <span className="text-[11px] text-slate-400">
              {Date.now() - chatUser.userData.lastSeen < 70000
                ? "Online"
                : "Offline"}
            </span>
          </div>
        </div>

        <button
          onClick={() => setShowRightSide(true)}
          className="lg:hidden p-1.5 rounded-lg hover:bg-white/5 text-white transition-colors"
          aria-label="Info"
        >
          <img src={assets.help_icon} className="w-5 opacity-70 cursor-pointer" alt="Info" />
        </button>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto p-4 flex flex-col gap-3">
        {messages.map((msg, i) => {
          const isMe = msg.sId === userData.id;
          return (
            <div
              key={i}
              className={`flex gap-2 items-end max-w-[80%] ${
                isMe ? "self-end flex-row-reverse" : "self-start"
              }`}
            >
              <img
                src={isMe ? userData.avatar : chatUser.userData.avatar}
                className="w-7 h-7 rounded-full object-cover shrink-0"
                alt="avatar"
              />
              <div>
                {msg.image ? (
                  <img
                    src={msg.image}
                    className="max-w-[220px] rounded-xl"
                    alt="shared"
                  />
                ) : (
                  <p
                    className={`px-4 py-2 rounded-2xl text-sm leading-relaxed ${
                      isMe
                        ? "bg-indigo-600 text-white rounded-br-sm"
                        : "bg-slate-800 text-white rounded-bl-sm"
                    }`}
                  >
                    {msg.text}
                  </p>
                )}
                <span className="text-[10px] text-slate-500 mt-1 block">
                  {convertTime(msg.createdAt)}
                </span>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {showUserDetails && (
        <UserDetailsModal
          user={chatUser?.userData}
          onClose={() => setShowUserDetails(false)}
        />
      )}

      <ChatInput
        input={input}
        setInput={setInput}
        sendMessage={sendMessage}
        sendImage={sendImage}
      />
    </div>
  );
}

export default ChatBox;