import React, { useContext, useEffect, useState } from "react";
import LeftSideChat from "../../components/LeftSideChat/LeftSideChat";
import RightSideChat from "../../components/RightSideChat/RightSideChat";
import ChatBox from "../../components/ChatBox/ChatBox";
import assets from "../../assets/assets";
import { AppContext } from "../../context/AppContext";

function Chat() {
  const { userData, chatData, chatUser } = useContext(AppContext);
  const [loading, setLoading] = useState(true);
  const [showRightSide, setShowRightSide] = useState(false);

  useEffect(() => {
    if (userData && chatData) {
      setLoading(false);
    }
  }, [chatData, userData]);

  useEffect(() => {
    setShowRightSide(false);
  }, [chatUser]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-radial from-[#1e2030] via-[#0d0e15] to-[#040406] text-slate-100 p-0 md:p-4 lg:p-6 select-none">
      {loading ? (
        <div className="bg-slate-950/40 backdrop-blur-xl border border-white/5 rounded-none md:rounded-3xl w-full max-w-6xl h-screen md:h-[85vh] grid grid-cols-12 overflow-hidden shadow-2xl animate-pulse">
          <div className="col-span-12 md:col-span-4 lg:col-span-3 border-r border-white/5 p-5 flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <div className="h-6 w-24 bg-slate-800 rounded-lg" />
              <div className="h-6 w-6 bg-slate-800 rounded-full" />
            </div>
            <div className="h-10 bg-slate-900/60 rounded-xl" />
            <div className="flex-1 flex flex-col gap-4 mt-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex gap-3 items-center">
                  <div className="h-9 w-9 bg-slate-800 rounded-full" />
                  <div className="flex-1 flex flex-col gap-2">
                    <div className="h-3 w-2/3 bg-slate-800 rounded-md" />
                    <div className="h-2 w-1/2 bg-slate-900 rounded-md" />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden md:flex md:col-span-8 lg:col-span-6 border-r border-white/5 p-5 flex-col justify-between">
            <div className="flex justify-between items-center pb-4 border-b border-white/5">
              <div className="flex gap-3 items-center">
                <div className="h-9 w-9 bg-slate-800 rounded-full" />
                <div className="h-4 w-28 bg-slate-800 rounded-md" />
              </div>
              <div className="h-6 w-6 bg-slate-800 rounded-full" />
            </div>
            <div className="flex-1 flex flex-col gap-4 justify-end py-6">
              <div className="flex justify-end">
                <div className="h-9 w-36 bg-indigo-500/10 rounded-2xl rounded-tr-none" />
              </div>
              <div className="flex">
                <div className="h-9 w-44 bg-slate-800/20 rounded-2xl rounded-tl-none" />
              </div>
            </div>
            <div className="h-11 bg-slate-900/60 rounded-xl" />
          </div>
          <div className="hidden lg:flex lg:col-span-3 p-6 flex-col items-center gap-6">
            <div className="h-20 w-20 bg-slate-800 rounded-full mt-10" />
            <div className="h-4 w-28 bg-slate-800 rounded-md" />
            <div className="h-3 w-36 bg-slate-900 rounded-md" />
          </div>
        </div>
      ) : (
        <div className="relative bg-slate-950/40 backdrop-blur-2xl border-0 md:border border-white/5 shadow-[0_24px_80px_rgba(0,0,0,0.65)] grid grid-cols-12 w-full max-w-6xl h-screen md:h-[85vh] rounded-none md:rounded-3xl overflow-hidden animate-scale-in">

          
          <div
            className={`
              flex flex-col overflow-hidden
              md:border-r border-white/5
              ${chatUser
                ? "hidden md:flex md:col-span-4 lg:col-span-3"
                : "col-span-12 md:col-span-4 lg:col-span-3"}
            `}
          >
            <LeftSideChat />
          </div>

          <div
            className={`
              flex flex-col overflow-hidden
              md:border-r border-white/5
              ${chatUser
                ? "col-span-12 md:col-span-8 lg:col-span-6"
                : "hidden md:flex md:col-span-8 lg:col-span-6"}
            `}
          >
            <ChatBox setShowRightSide={setShowRightSide} />
          </div>

          <div
            className={`
              flex-col overflow-hidden
              lg:col-span-3
              ${showRightSide
                ? "flex absolute inset-0 z-30 bg-[#090d16] lg:static lg:bg-transparent"
                : "hidden lg:flex"}
            `}
          >
            <button
              onClick={() => setShowRightSide(false)}
              className="lg:hidden shrink-0 flex items-center gap-2 px-4 py-3 border-b border-white/5 text-white text-sm hover:bg-white/5 transition-colors"
            >
              <img src={assets.arrow_icon} className="w-4" alt="Back" />
              <span>Back</span>
            </button>

            <RightSideChat />
          </div>

        </div>
      )}
    </div>
  );
}

export default Chat;
