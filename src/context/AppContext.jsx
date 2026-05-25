import { createContext, useEffect, useState } from "react";
import { auth, db } from "../config/firebase";
import { doc, onSnapshot, updateDoc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export const AppContext = createContext();

export default function AppContextProvider({ children }) {
  const navigate = useNavigate();

  const [userData, setUserData] = useState(null);
  const [chatData, setChatData] = useState([]);

  const [messagesId, setMessagesId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [chatUser, setChatUser] = useState(null);

  
  const loadUserData = async (uid) => {
    try {
      const userRef = doc(db, "users", uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) return;

      const data = userSnap.data();

      setUserData({ ...data, uid });


      if (data?.avatar && data?.name) {
        navigate("/chat");
      } else {
        navigate("/profile");
      }

      await updateDoc(userRef, {
        lastSeen: Date.now(),
      });
    } catch (error) {
      console.log(error);
    }
  };

  
  useEffect(() => {
    if (!userData?.uid) return;

    const userRef = doc(db, "users", userData.uid);

    const interval = setInterval(async () => {
      if (auth.currentUser) {
        await updateDoc(userRef, {
          lastSeen: Date.now(),
        });
      }
    }, 60000);

    return () => clearInterval(interval);
  }, [userData]);

  
  useEffect(() => {
    if (!userData?.uid) return;

    const chatRef = doc(db, "chats", userData.uid);

    const unSub = onSnapshot(chatRef, async (res) => {
      const chatItems = res.data()?.chatData || [];

      
      const promises = chatItems.map(async (item) => {
        const userRef = doc(db, "users", item.rId);
        const userSnap = await getDoc(userRef);

        return {
          ...item,
          userData: userSnap.data(),
        };
      });

      const tempData = await Promise.all(promises);

      setChatData(tempData.sort((a, b) => b.updatedAt - a.updatedAt));
    });

    return () => unSub();
  }, [userData]);

  return (
    <AppContext.Provider
      value={{
        userData,
        setUserData,
        chatData,
        setChatData,
        loadUserData,
        messagesId,  
        setMessagesId,
        messages,
        setMessages,
        chatUser,
        setChatUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
