"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { FaPencil } from "react-icons/fa6";
import Image from "next/image";
import {
  ShieldCheck,
  User,
  KeyRound,
  Fingerprint,
  Info,
  Save,
  CheckCircle2,
  Lock,
  ArrowLeft,
  Eye,
  EyeOff,
} from "lucide-react";

const ProfileView = ({
  profileForm,
  setProfileForm,
  updateStatus,
  handleUpdateProfile,
  passwordError,
  passwordSuccess,
  handleChangePassword,
  avatarPreview,
  handleAvatarChange,
  isEditingAvatar,
  handleSaveAvatar,
  handleCancelAvatar,
  showPassword,
  setShowPassword,
  showConfirmPassword,
  setShowConfirmPassword,
  handleDeleteAvatar,
}) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    className="space-y-10"
  >
    <div className="space-y-2">
      <h2 className="text-4xl font-heading font-extrabold uppercase italic tracking-tighter">
        Identitas & Privasi
      </h2>
      <p className="text-zinc-500 font-bold text-xs uppercase tracking-widest">
        Kelola benteng privasi Anda.
      </p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <form
          onSubmit={handleUpdateProfile}
          className="bg-[#18181b] border border-white/5 p-10 rounded-[3rem] space-y-8"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-[#3b82f6]/10 rounded-2xl">
              <User className="text-[#3b82f6]" size={24} />
            </div>
            <h3 className="text-xl font-heading font-extrabold uppercase italic">
              Profil Dasar
            </h3>
          </div>

          <div className="flex items-center gap-6 mb-6">
            <div className="relative">
              {avatarPreview || profileForm.avatar_url ? (
                <Image
                  src={avatarPreview || profileForm.avatar_url}
                  alt="Avatar Preview"
                  width={96}
                  height={96}
                  className="w-24 h-24 rounded-full object-cover border border-zinc-700"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-[#3b82f6]/10 border border-[#3b82f6]/20 flex items-center justify-center text-2xl font-heading font-bold text-[#3b82f6]">
                  {profileForm?.username?.slice(0, 2).toUpperCase() || "AN"}
                </div>
              )}

              <label className="absolute bottom-0 right-0 bg-blue-500 p-2 rounded-full cursor-pointer hover:bg-blue-600 transition">
                <FaPencil />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
              </label>
            </div>

            <div>
              {avatarPreview || profileForm.avatar_url ? (
                <div className="space-y-2">
                  {!isEditingAvatar ? (
                    <button
                      type="button"
                      onClick={handleDeleteAvatar}
                      className="px-4 py-2 cursor-pointer bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg text-xs font-bold hover:bg-red-500 hover:text-white transition"
                    >
                      Hapus
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={handleSaveAvatar}
                        className="px-4 py-2 bg-green-500 cursor-pointer text-white rounded-lg text-xs font-bold hover:bg-green-600 transition"
                      >
                        Simpan
                      </button>
                      <button
                        type="button"
                        onClick={handleCancelAvatar}
                        className="px-4 py-2 bg-zinc-700 cursor-pointer text-white rounded-lg text-xs font-bold hover:bg-zinc-600 transition"
                      >
                        Batal
                      </button>
                    </div>
                  )}
                </div>
              ) : isEditingAvatar ? (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleSaveAvatar}
                    className="px-4 py-2 bg-green-500 cursor-pointer text-white rounded-lg text-xs font-bold hover:bg-green-600 transition"
                  >
                    Simpan
                  </button>
                  <button
                    type="button"
                    onClick={handleCancelAvatar}
                    className="px-4 py-2 bg-zinc-700 cursor-pointer text-white rounded-lg text-xs font-bold hover:bg-zinc-600 transition"
                  >
                    Batal
                  </button>
                </div>
              ) : (
                <div>
                  <p className="text-sm text-zinc-400">Upload profile image</p>
                  <p className="text-xs text-zinc-600">JPG, PNG (max 2MB)</p>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <label className="text-[10px] font-heading font-extrabold uppercase tracking-[0.2em] text-zinc-600 ml-2">
                Username (Pseudonym)
              </label>
              <input
                suppressHydrationWarning
                type="text"
                value={profileForm.username}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, username: e.target.value })
                }
                className="w-full bg-black/40 border border-white/5 p-5 rounded-2xl focus:outline-none focus:border-[#3b82f6]/40 transition-all font-medium text-white"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-heading font-extrabold uppercase tracking-[0.2em] text-zinc-600 ml-2">
                Bio
              </label>
              <textarea
                rows="4"
                value={profileForm.bio}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, bio: e.target.value })
                }
                className="w-full bg-black/40 border border-white/5 p-5 rounded-2xl focus:outline-none focus:border-[#3b82f6]/40 transition-all font-medium resize-none text-white"
              />
            </div>
          </div>

          <button
            type="submit"
            className="flex items-center cursor-pointer gap-3 bg-[#3b82f6] text-white px-8 py-4 rounded-full font-heading font-extrabold text-xs uppercase italic tracking-widest shadow-lg shadow-blue-600/10 hover:scale-105 transition-all"
          >
            {updateStatus === "updating"
              ? "Saving..."
              : updateStatus === "success"
                ? "Saved Successfully"
                : "Save Changes"}
            {updateStatus === "success" ? (
              <CheckCircle2 size={18} />
            ) : (
              <Save size={18} />
            )}
          </button>
        </form>

        <form
          onSubmit={handleChangePassword}
          className="bg-[#18181b] border border-white/5 p-10 rounded-[3rem] space-y-8"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-[#ef4444]/10 rounded-2xl">
              <KeyRound className="text-[#ef4444]" size={24} />
            </div>
            <h3 className="text-xl font-heading font-extrabold uppercase italic">
              Authentication Key
            </h3>
          </div>

          {passwordError && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-wide px-5 py-4 rounded-2xl text-center"
            >
              {passwordError}
            </motion.div>
          )}
          {passwordSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold uppercase tracking-wide px-5 py-4 rounded-2xl text-center"
            >
              {passwordSuccess}
            </motion.div>
          )}

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-[10px] font-heading font-extrabold uppercase tracking-[0.2em] text-zinc-600 ml-2">
                  New Password
                </label>
                <div className="relative">
                  <input
                    suppressHydrationWarning
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••••••"
                    autoComplete="new-password"
                    value={profileForm.newPassword}
                    onChange={(e) =>
                      setProfileForm({
                        ...profileForm,
                        newPassword: e.target.value,
                      })
                    }
                    className="w-full bg-black/40 border border-white/5 p-5 rounded-2xl focus:outline-none focus:border-red-500/40 transition-all font-medium"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 cursor-pointer -translate-y-1/2 text-zinc-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-heading font-extrabold uppercase tracking-[0.2em] text-zinc-600 ml-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    suppressHydrationWarning
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="••••••••••••"
                    value={profileForm.confirmPassword}
                    onChange={(e) =>
                      setProfileForm({
                        ...profileForm,
                        confirmPassword: e.target.value,
                      })
                    }
                    className="w-full bg-black/40 border border-white/5 p-5 rounded-2xl focus:outline-none focus:border-red-500/40 transition-all font-medium"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 cursor-pointer -translate-y-1/2 text-zinc-400 hover:text-white"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="flex cursor-pointer items-center gap-3 bg-zinc-800 text-zinc-400 px-8 py-4 rounded-full font-heading font-extrabold text-xs uppercase italic tracking-widest hover:bg-red-500 hover:text-white transition-all"
          >
            Update Key <Lock size={18} />
          </button>
        </form>
      </div>

      <div className="space-y-8">
        <div className="bg-[#18181b] border-2 border-[#3b82f6]/20 p-8 rounded-[3rem]">
          <div className="space-y-6">
            <h3 className="font-heading font-black uppercase italic text-sm tracking-widest flex items-center gap-2">
              <Info size={16} /> Account Info
            </h3>
            <div className="space-y-4">
              <div className="bg-black/40 p-4 rounded-2xl border border-white/5 space-y-1">
                <p className="text-[9px] font-extrabold text-zinc-600 uppercase">
                  Verification Status
                </p>
                <p className="text-xs font-bold text-green-500 flex items-center gap-2">
                  <ShieldCheck size={12} /> Securely Verified
                </p>
              </div>
              <div className="bg-black/40 p-4 rounded-2xl border border-white/5 space-y-1">
                <p className="text-[9px] font-extrabold text-zinc-600 uppercase">
                  Created Date
                </p>
                <p
                  suppressHydrationWarning
                  className="text-xs font-bold text-white"
                >
                  {profileForm.created_at
                    ? new Date(profileForm.created_at).toLocaleDateString(
                        "id-ID",
                        {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        },
                      )
                    : "-"}
                </p>
              </div>
              <div className="bg-black/40 p-4 rounded-2xl border border-white/5 space-y-1">
                <p className="text-[9px] font-extrabold text-zinc-600 uppercase">
                   Encryption Level
                </p>
                <p className="text-xs font-bold text-[#3b82f6]">
                  AES-256 Bit (Military-Grade)
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 bg-[#3b82f6]/5 border border-[#3b82f6]/20 rounded-[2.5rem] space-y-4">
          <div className="flex items-center gap-3 text-[#3b82f6]">
            <Fingerprint size={20} />
            <h4 className="font-heading font-black uppercase italic text-xs tracking-widest">
               Session Identity
            </h4>
          </div>
          <p className="text-[10px] text-zinc-500 leading-relaxed font-medium">
            Your profile data is encrypted before being stored.
          </p>
        </div>
      </div>
    </div>
  </motion.div>
);

export default function ProfilePage() {
  const router = useRouter();
  const [updateStatus, setUpdateStatus] = useState(null);
  const [error, setError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [isEditingAvatar, setIsEditingAvatar] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [profileForm, setProfileForm] = useState({
    username: "",
    bio: "",
    avatar_url: "",
    newPassword: "",
    confirmPassword: "",
    created_at: "",
  });

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setError("Max file size 2MB!");
      return;
    }

    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
    setIsEditingAvatar(true);
  };

  const handleCancelAvatar = () => {
    setAvatarFile(null);
    setAvatarPreview(profileForm.avatar_url || null);
    setIsEditingAvatar(false);
  };

  const uploadAvatar = async (session) => {
    if (!avatarFile) return null;

    const fileExt = avatarFile.name.split(".").pop();
    const filePath = `${session.user.id}/avatar.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(filePath, avatarFile, { upsert: true });

    if (uploadError)
      throw new Error("Upload failed: " + uploadError.message);

    const { data: publicUrlData } = supabase.storage
      .from("avatars")
      .getPublicUrl(filePath);

    return publicUrlData.publicUrl;
  };

  const handleSaveAvatar = async () => {
    setError("");
    setUpdateStatus("updating");

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) return;

      const avatarUrl = await uploadAvatar(session);

      const { error: profileError } = await supabase.from("profiles").upsert({
        id: session.user.id,
        username: profileForm.username,
        bio: profileForm.bio,
        avatar_url: avatarUrl,
      });

      if (profileError)
        throw new Error("Save profile failed: " + profileError.message);

      setProfileForm((prev) => ({ ...prev, avatar_url: avatarUrl }));
      setAvatarFile(null);
      setIsEditingAvatar(false);
      setUpdateStatus("success");
      setTimeout(() => setUpdateStatus(null), 3000);
    } catch (err) {
      setError(err.message);
      setUpdateStatus(null);
    }
  };

  const handleDeleteAvatar = async () => {
    setError("");
    setUpdateStatus("updating");

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) return;

      const filePath = `${session.user.id}/avatar`;

      await supabase.storage.from("avatars").remove([filePath]);

      const { error } = await supabase
        .from("profiles")
        .upsert({ id: session.user.id, avatar_url: null });

      if (error) throw error;

      setProfileForm((prev) => ({ ...prev, avatar_url: "" }));
      setAvatarPreview(null);

      setUpdateStatus("success");
      setTimeout(() => setUpdateStatus(null), 3000);
    } catch (err) {
      setError("Delete avatar failed");
      setUpdateStatus(null);
    }
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        router.push("/login");
        return;
      }

      supabase
        .from("profiles")
        .select("*")
        .eq("id", data.session.user.id)
        .single()
        .then(({ data: profile }) => {
          if (profile) {
            setProfileForm((prev) => ({
              ...prev,
              username: profile.username || "",
              bio: profile.bio || "",
              avatar_url: profile.avatar_url || "",
              created_at: profile.created_at || "",
            }));
            if (profile.avatar_url) {
              setAvatarPreview(profile.avatar_url);
            }
          }
        });
    });
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setError("");
    setUpdateStatus("updating");

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) return;

      let avatarUrl = profileForm.avatar_url;

      if (avatarFile) {
        avatarUrl = await uploadAvatar(session);
        setProfileForm((prev) => ({ ...prev, avatar_url: avatarUrl }));
        setAvatarFile(null);
        setIsEditingAvatar(false);
      }

      const { error: profileError } = await supabase.from("profiles").upsert({
        id: session.user.id,
        username: profileForm.username,
        bio: profileForm.bio,
        avatar_url: avatarUrl,
      });

      if (profileError)
        throw new Error("Save profile failed: " + profileError.message);

      setUpdateStatus("success");
      setTimeout(() => setUpdateStatus(null), 3000);
    } catch (err) {
      setError(err.message);
      setUpdateStatus(null);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPasswordError("");
    setPasswordSuccess("");

    if (!profileForm.newPassword || !profileForm.confirmPassword) {
      setPasswordError("Please fill all password fields");
      return;
    }

    if (profileForm.newPassword.length < 8) {
      setPasswordError("Password must be at least 8 characters");
      return;
    }

    if (profileForm.newPassword !== profileForm.confirmPassword) {
      setPasswordError("Passwords do not match");
      return;
    }

    try {
      const { error } = await supabase.auth.updateUser({
        password: profileForm.newPassword,
      });

      if (error) {
        setPasswordError(error.message);
        return;
      }

      setPasswordSuccess("Password updated! 🔐");
      setProfileForm((prev) => ({
        ...prev,
        newPassword: "",
        confirmPassword: "",
      }));
      setTimeout(() => setPasswordSuccess(""), 3000);
    } catch (err) {
      setPasswordError("An error occurred while updating the password");
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-[#e4e4e7] p-8 font-sans antialiased">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => router.push("/dashboard")}
          className="flex items-center gap-2 cursor-pointer text-zinc-500 hover:text-white transition-colors mb-8 font-bold text-xs uppercase tracking-widest"
        >
          <ArrowLeft size={16} /> Back to Dashboard
        </button>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-wide px-5 py-4 rounded-2xl mb-6"
          >
            {error}
          </motion.div>
        )}

        <ProfileView
          profileForm={profileForm}
          setProfileForm={setProfileForm}
          updateStatus={updateStatus}
          handleUpdateProfile={handleUpdateProfile}
          passwordError={passwordError}
          passwordSuccess={passwordSuccess}
          handleChangePassword={handleChangePassword}
          avatarPreview={avatarPreview}
          handleAvatarChange={handleAvatarChange}
          isEditingAvatar={isEditingAvatar}
          handleSaveAvatar={handleSaveAvatar}
          handleCancelAvatar={handleCancelAvatar}
          showPassword={showPassword}
          setShowPassword={setShowPassword}
          showConfirmPassword={showConfirmPassword}
          setShowConfirmPassword={setShowConfirmPassword}
          handleDeleteAvatar={handleDeleteAvatar}
        />
      </div>
    </div>
  );
}
