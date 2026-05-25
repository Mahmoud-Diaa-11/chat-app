import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { db } from "../../config/firebase";
import { doc, onSnapshot } from "firebase/firestore";

function RightSideChat() {
  const { chatUser, messages } = useContext(AppContext);
  const [lightbox, setLightbox] = useState(null);
  const [lastSeen, setLastSeen] = useState(null);

  useEffect(() => {
    if (!chatUser?.userData?.id && !chatUser?.rId) return;

    const userId = chatUser.rId || chatUser.userData.id;
    if (!userId) return;

    const userRef = doc(db, "users", userId);
    const unSub = onSnapshot(userRef, (snap) => {
      if (snap.exists()) {
        setLastSeen(snap.data().lastSeen ?? null);
      }
    });

    return () => unSub();
  }, [chatUser?.rId]);

  if (!chatUser) return null;

  const effectiveLastSeen = lastSeen ?? chatUser.userData.lastSeen;
  const isOnline = effectiveLastSeen && Date.now() - effectiveLastSeen < 70000;

  const mediaPhotos = messages.filter((m) => m.image).map((m) => m.image);

  return (
    <>
      <div className="flex flex-col h-full overflow-y-auto custom-scrollbar">

        <div className="flex flex-col items-center px-5 pt-8 pb-5 border-b border-white/5">
          <div className="relative">
            <img
              src={chatUser.userData.avatar}
              className="w-20 h-20 rounded-full object-cover ring-2 ring-indigo-500/40 shadow-lg shadow-indigo-900/30"
              alt={chatUser.userData.name}
            />


            <span
              className={`absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full border-2 border-[#0d0e15] transition-colors duration-500 ${
                isOnline ? "bg-emerald-400" : "bg-slate-600"
              }`}
            >
              {isOnline && (
                <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-60" />
              )}
            </span>
          </div>

          <h2 className="mt-4 text-white text-base font-semibold leading-tight text-center">
            {chatUser.userData.name}
          </h2>
          <p className="text-[11px] pt-1 pb-2 text-slate-400">{chatUser.userData.bio}</p>

        </div>

        <div className="flex-1 px-4 py-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Media
            </span>
            <span className="text-[11px] text-slate-500">
              {mediaPhotos.length} {mediaPhotos.length === 1 ? "photo" : "photos"}
            </span>
          </div>

          {mediaPhotos.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-10 h-10 opacity-20"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.2}
              >
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="M21 15l-5-5L5 21" />
              </svg>
              <p className="text-xs text-slate-500">No photos shared yet</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-1.5">
              {mediaPhotos.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setLightbox(src)}
                  className="aspect-square rounded-lg overflow-hidden group relative focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <img
                    src={src}
                    alt={`media-${i}`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-200 rounded-lg flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                    </svg>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-[90vw] max-h-[90vh] animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightbox}
              alt="preview"
              className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl object-contain"
            />
            <button
              onClick={() => setLightbox(null)}
              className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-slate-800 border border-white/10 text-white flex items-center justify-center hover:bg-slate-700 transition-colors"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
}


export default RightSideChat;