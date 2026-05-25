import React, { useContext, useEffect, useState } from "react";
import assets from "../../assets/assets";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../../config/firebase";
import { uploadImage } from "../../lib/upload";
import { AppContext } from "../../context/AppContext";

function ProfileUpdate() {
  const { setUserData, userData } = useContext(AppContext);
  const navigate = useNavigate();

  const [image, setImage] = useState("");
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [uid, setUid] = useState("");
  const [preview, setPreview] = useState("");

  useEffect(() => {
    onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUid(user.uid);

        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();

          setName(data.name || "");
          setBio(data.bio || "");
          setImage(data.avatar || "");
          setPreview(data.avatar || "");
        }
      } else {
        navigate("/");
      }
    });
  }, []);

  const handleImageChange = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setPreview(URL.createObjectURL(file));

    const url = await uploadImage(file);
    setImage(url);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await updateDoc(doc(db, "users", auth.currentUser.uid), {
      name,
      bio,
      avatar: image,
      email: auth.currentUser.email,
      id: auth.currentUser.uid,
    });
    const data = await getDoc(doc(db, "users", auth.currentUser.uid));
    setUserData(data?.data());
    console.log(userData);
    navigate("/chat");

    alert("Profile Updated Successfully 🚀");
  };

  return (
    <div className="profile min-h-screen flex items-center justify-center bg-radial from-[#1e2030] via-[#0d0e15] to-[#040406] text-slate-100 p-6 select-none animate-fade-in">
      <div className="profile-container w-full max-w-2xl bg-slate-950/45 backdrop-blur-2xl border border-white/5 rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-10 shadow-[0_24px_70px_rgba(0,0,0,0.6)] animate-fade-in-up">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 flex-1 w-full">
          <h3 className="text-xl font-bold bg-linear-to-r from-slate-100 via-indigo-200 to-indigo-100 bg-clip-text text-transparent mb-1">
            Profile Details
          </h3>

          <label
            className="flex items-center gap-4 text-slate-400 hover:text-slate-200 cursor-pointer group p-1.5 rounded-2xl hover:bg-white/5 transition-all duration-200 w-fit"
            htmlFor="avatar"
          >
            <input
              type="file"
              id="avatar"
              accept=".png,.jpg,.jpeg"
              hidden
              onChange={handleImageChange}
            />
            <img
              className="w-12 h-12 rounded-full border border-white/10 aspect-square object-cover group-hover:scale-105 transition-transform duration-200 shadow-md"
              src={preview || assets.avatar_icon}
              alt="avatar"
            />
            <span className="text-xs font-medium">Update Profile Picture</span>
          </label>

          <input
            className="w-full bg-slate-900/60 border border-white/5 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/15 text-slate-100 p-3.5 rounded-2xl text-sm outline-none placeholder:text-slate-500 transition-all font-medium"
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <textarea
            className="w-full bg-slate-900/60 border border-white/5 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/15 text-slate-100 p-3.5 rounded-2xl text-sm outline-none placeholder:text-slate-500 transition-all h-28 resize-none custom-scrollbar leading-relaxed font-medium"
            placeholder="Write profile bio..."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            required
          />

          <button
            className="w-full p-4 bg-indigo-600 hover:bg-indigo-500 hover:scale-[1.01] active:scale-[0.99] text-white font-semibold rounded-2xl cursor-pointer transition-all duration-200 shadow-[0_4px_24px_rgba(99,102,241,0.35)] mt-2"
            type="submit"
          >
            Save Profile
          </button>
        </form>

        <div className="shrink-0 flex items-center justify-center p-2 rounded-full border border-white/5 bg-slate-900/10 shadow-inner">
          <img
            className="profile-pic w-36 h-36 rounded-full border-2 border-white/10 shadow-2xl object-cover aspect-square hover:scale-105 transition-transform duration-300"
            src={preview || assets.logo_icon}
            alt="preview"
          />
        </div>
      </div>
    </div>
  );
}

export default ProfileUpdate;
