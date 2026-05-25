import React, { useContext, useEffect, useState } from "react";
import assets from "../../assets/assets";
import { useNavigate } from "react-router-dom";
import {
  arrayUnion,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { db, logout } from "../../config/firebase";
import { AppContext } from "../../context/AppContext";
import { toast } from "react-toastify";
function LeftSideChat() {
  const navigate = useNavigate();
  const {
    userData,
    chatData,
    chatser,
    setChatUser,
    setMessagesId,
    messagesId,
  } = useContext(AppContext);

  const [user, setUser] = useState(null);

  const [showSearch, setShowSearch] = useState(false);

  const inputHandler = async (e) => {
    try {
      const input = e.target.value.toLowerCase();
      if (input) {
        setShowSearch(true);
        const userRef = collection(db, "users");
        const q = query(userRef, where("username", "==", input));
        const querySnap = await getDocs(q);
        if (!querySnap.empty && querySnap.docs[0].data().id !== userData.id) {
          let userExist = false;
          chatData.map((user) => {
            if (user.rId === querySnap.docs[0].data().id) {
              userExist = true;
            }
          });
          if (!userExist) {
            setUser(querySnap.docs[0].data());
          }
        } else {
          setUser(null);
        }
      } else {
        setShowSearch(false);
      }
    } catch (error) {}
  };

  const addChat = async () => {
    const messageRef = collection(db, "messages");
    const chatRef = collection(db, "chats");

    try {
  
      const newMessageRef = doc(messageRef);

      await setDoc(newMessageRef, {
        createdAt: serverTimestamp(),
        messages: [],
      });

    
      await setDoc(
        doc(chatRef, user.id),
        {
          chatData: arrayUnion({
            messageId: newMessageRef.id,
            lastMessage: "",
            rId: userData.id,
            updatedAt: Date.now(),
            messageSeen: true,
          }),
        },
        { merge: true },
      );

  
      await setDoc(
        doc(chatRef, userData.id),
        {
          chatData: arrayUnion({
            messageId: newMessageRef.id,
            lastMessage: "",
            rId: user.id,
            updatedAt: Date.now(),
            messageSeen: true,
          }),
        },
        { merge: true },
      );
      const uSnap = await getDoc(doc(db, "users", user.id));
      const uData = uSnap.data();
      setChatUser({
        messageId: newMessageRef.id,
        userData: uData,
        messageSeen: true,
        updatedAt: Date.now(),
        rId: user.id,
        lastMessage: "",
      });
      toast.success("Chat Added");
      setShowSearch(false);
      setUser(null);
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const setChat = async (item) => {
    try {
      setMessagesId(item.messageId);
      setChatUser(item);
      const userChatsRef = doc(db, "chats", userData.id);
      const userChatsSnapShot = await getDoc(userChatsRef);
      const userChatsData = userChatsSnapShot.data();
      const chatIndex = userChatsData.chatData.findIndex(
        (chat) => chat.messageId === item.messageId,
      );
      userChatsData.chatData[chatIndex].messageSeen = true;
      await updateDoc(userChatsRef, {
        chatData: userChatsData.chatData,
      });
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    const updateChatUserData = async () => {
      if (chatUser) {
        const userRef = doc(db, "users", chatUser.userData.id);
        const userSnap = await getDoc(userRef);
        const userData = userSnap.data();
        setChatUser((prevChatUser) => ({
          ...prevChatUser,
          userData: userData,
        }));
      }
    };
  }, [chatData]);

  return (
    <div className="flex flex-col h-full bg-[#090d16]/40 text-slate-100 animate-fade-in">
    
      <div className="p-5 border-b border-white/5">
        <div className="flex items-center justify-between">
          <img
            className="h-6 w-auto opacity-95 filter drop-shadow-[0_2px_8px_rgba(99,102,241,0.2)]"
            src={assets.logo}
            alt="Chat Logo"
          />


          <div className="menu group relative py-2.5">
            <div className="p-1.5 rounded-lg  cursor-pointer transition-all duration-200">
              <img
                className="h-5 w-5 opacity-80  transition-opacity"
                src={assets.menu_icon}
                alt="Settings Menu"
              />
            </div>

            <div className="sub-menu group-hover:block hidden absolute right-0 mt-2 w-40 p-1.5 rounded-2xl bg-slate-900/95 backdrop-blur-xl border border-white/10 text-slate-200 shadow-2xl z-50 animate-scale-in">
              <p
                onClick={() => navigate("/profile")}
                className="cursor-pointer flex items-center px-3 py-2 text-xs font-medium rounded-xl hover:bg-white/5 hover:text-white transition-all"
              >
                Edit Profile
              </p>
              <hr className="border-white/5 my-1" />
              <p
                onClick={async () => await logout()}
                className="cursor-pointer flex items-center px-3 py-2 text-xs font-medium rounded-xl text-rose-400 hover:bg-rose-500/10 transition-all"
              >
                Logout
              </p>
            </div>
          </div>
        </div>

        <div className="ls-search bg-slate-900/50 border border-white/5 flex items-center gap-3 mt-5 px-3.5 py-2.5 rounded-2xl focus-within:border-indigo-500/50 focus-within:ring-2 focus-within:ring-indigo-500/15 transition-all duration-300">
          <img
            className="w-4 h-4 opacity-50"
            src={assets.search_icon}
            alt="Search"
          />
          <input
            className="w-full text-white placeholder:text-slate-500 caret-white outline-none border-0 text-sm bg-transparent"
            type="search"
            placeholder="Search users..."
            onChange={inputHandler}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar px-3 py-4 space-y-1">
        {showSearch && user ? (
          <div
            onClick={addChat}
            className="group flex items-center gap-3.5 p-3 rounded-2xl cursor-pointer bg-indigo-600/10 hover:bg-indigo-600/20 border border-indigo-500/20 hover:border-indigo-500/40 transition-all duration-300 animate-fade-in-up"
          >
            <div className="relative">
              <img
                className="w-10 h-10 rounded-full border border-white/10 group-hover:scale-105 transition-transform duration-300 object-cover"
                src={user.avatar}
                alt={user.name}
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-slate-950 rounded-full"></span>
            </div>
            <div className="flex flex-col">
              <p className="text-sm font-semibold text-indigo-300">
                {user.name}
              </p>
              <span className="text-[10px] text-indigo-400/80 font-medium">
                Click to add chat
              </span>
            </div>
          </div>
        ) : (
          chatData.map((item, index) => {
            const isSelected = item?.messageId === messagesId;
            const isUnread = !item?.messageSeen && !isSelected;

            return (
              <div
                onClick={() => setChat(item)}
                key={index}
                className={`group flex items-center gap-3.5 px-3.5 py-3 rounded-2xl cursor-pointer transition-all duration-300 ${
                  isSelected
                    ? "bg-indigo-600/20 border border-indigo-500/25 text-white"
                    : "hover:bg-white/5 border border-transparent text-slate-300 hover:text-white"
                }`}
              >
                <div className="relative shrink-0">
                  <img
                    className={`w-10 h-10 rounded-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                      isUnread
                        ? "ring-2 ring-emerald-500 ring-offset-2 ring-offset-slate-950"
                        : isSelected
                          ? "ring-1 ring-indigo-500"
                          : "border border-white/10"
                    }`}
                    src={item?.userData?.avatar}
                    alt={item?.userData?.name}
                  />
                  {Date.now() - item?.userData?.lastSeen < 60000 && (
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-slate-950 rounded-full"></span>
                  )}
                </div>

                <div className="info flex flex-col flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <p
                      className={`text-sm font-semibold truncate ${isSelected ? "text-white" : "text-slate-200"}`}
                    >
                      {item?.userData?.name}
                    </p>
                    {isUnread && (
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
                    )}
                  </div>
                  <span
                    className={`text-xs truncate mt-0.5 ${
                      isUnread
                        ? "text-emerald-400 font-medium"
                        : isSelected
                          ? "text-indigo-200"
                          : "text-slate-400 group-hover:text-slate-300"
                    }`}
                  >
                    {item?.lastMessage || "No messages yet"}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default LeftSideChat;
