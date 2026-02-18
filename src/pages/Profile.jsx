import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { Edit3, X, Save, Upload, Github, Linkedin } from "lucide-react";

const Profile = () => {
  const { getUserId } = useAuth();
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({
    fullName: "",
    rollNumber: "",
    email: "",
    phoneNumber: "",
    role: "",
    department: "",
    year: "",
    section: "",
    bio: "",
    skillsKnown: "",
    skillsWanted: "",
    interests: "",
    github: "",
    linkedin: "",
    profileImage: "",
    isActive: true,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [uploading, setUploading] = useState(false);

  const loadProfile = async () => {
    setError("");
    setLoading(true);
    try {
      const userId = getUserId();
      if (!userId) {
        throw new Error("User not available.");
      }
      const response = await api.get(`/api/users/${userId}`);
      const user = response.data?.data?.user;
      setProfile(user || null);
      setForm({
        fullName: user?.fullName || "",
        rollNumber: user?.rollNumber || "",
        email: user?.email || "",
        phoneNumber: user?.phoneNumber || "",
        role: user?.role || "",
        department: user?.department || "",
        year: user?.year || "",
        section: user?.section || "",
        bio: user?.bio || "",
        skillsKnown: (user?.skillsKnown || []).map((skill) => skill.name).join(", "),
        skillsWanted: (user?.skillsWanted || []).map((skill) => skill.name).join(", "),
        interests: (user?.interests || []).join(", "),
        github: user?.github || "",
        linkedin: user?.linkedin || "",
        profileImage: user?.profileImage || "",
        isActive: user?.isActive ?? true,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, [getUserId]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const normalizedValue =
      name === "isActive" ? value === "true" || value === true : value;
    setForm((prev) => ({ ...prev, [name]: normalizedValue }));
  };

  const parseSkills = (value) =>
    value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)
      .map((name) => ({ name }));

  const parseList = (value) =>
    value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

  const handleImageChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    setError("");
    setStatus("");
    setUploading(true);
    try {
      const userId = getUserId();
      if (!userId) {
        throw new Error("User not available.");
      }
      const formData = new FormData();
      formData.append("image", file);
      const response = await api.post(`/api/users/${userId}/profile-image`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      const imageUrl = response.data?.data?.profileImage;
      setForm((prev) => ({ ...prev, profileImage: imageUrl || prev.profileImage }));
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setStatus("");
    setSaving(true);
    try {
      const userId = getUserId();
      if (!userId) {
        throw new Error("User not available.");
      }
      await api.put(`/api/users/${userId}`, {
        fullName: form.fullName,
        phoneNumber: form.phoneNumber,
        role: form.role,
        department: form.department,
        year: form.year,
        section: form.section,
        bio: form.bio,
        skillsKnown: parseSkills(form.skillsKnown),
        skillsWanted: parseSkills(form.skillsWanted),
        interests: parseList(form.interests),
        github: form.github,
        linkedin: form.linkedin,
        profileImage: form.profileImage,
        isActive: form.isActive,
      });
      setStatus("Profile updated successfully.");
      await loadProfile();
      setEditMode(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg)]">
        <div className="text-center">
          <div className="inline-block w-8 h-8 border-4 border-[var(--color-border)] border-t-[var(--color-primary)] rounded-full animate-spin mb-3"></div>
          <p className="text-[var(--color-muted)] text-sm">Loading your profile...</p>
        </div>
      </div>
    );
  }

  const displayValue = (value) => (value ? value : "—");
  const skillsKnownList = profile?.skillsKnown?.length
    ? profile.skillsKnown.map((skill) => skill.name).filter(Boolean).join(", ")
    : "—";
  const skillsWantedList = profile?.skillsWanted?.length
    ? profile.skillsWanted.map((skill) => skill.name).filter(Boolean).join(", ")
    : "—";
  const interestsList = profile?.interests?.length ? profile.interests.join(", ") : "—";

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8 px-4 sm:px-6 lg:px-8 animate-fadeIn">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-[var(--color-text)] mb-1">Profile</h1>
            <p className="text-[var(--color-muted)] text-sm">Manage your professional information</p>
          </div>
          <button
            type="button"
            onClick={() => {
              if (!editMode) {
                setStatus("");
                setError("");
              }
              setEditMode((prev) => !prev);
              if (editMode && profile) {
                setForm({
                  fullName: profile?.fullName || "",
                  rollNumber: profile?.rollNumber || "",
                  email: profile?.email || "",
                  phoneNumber: profile?.phoneNumber || "",
                  role: profile?.role || "",
                  department: profile?.department || "",
                  year: profile?.year || "",
                  section: profile?.section || "",
                  bio: profile?.bio || "",
                  skillsKnown: (profile?.skillsKnown || [])
                    .map((skill) => skill.name)
                    .join(", "),
                  skillsWanted: (profile?.skillsWanted || [])
                    .map((skill) => skill.name)
                    .join(", "),
                  interests: (profile?.interests || []).join(", "),
                  github: profile?.github || "",
                  linkedin: profile?.linkedin || "",
                  profileImage: profile?.profileImage || "",
                  isActive: profile?.isActive ?? true,
                });
              }
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-white bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
          >
            {editMode ? (
              <>
                <X size={18} />
                Cancel
              </>
            ) : (
              <>
                <Edit3 size={18} />
                Edit Profile
              </>
            )}
          </button>
        </div>

        {/* Status Messages */}
        {error && (
          <div className="mb-6 p-4 rounded-lg bg-[var(--color-error)]/10 border border-[var(--color-error)]/20 animate-slideDown">
            <p className="text-[var(--color-error)] text-sm font-medium">{error}</p>
          </div>
        )}
        {status && (
          <div className="mb-6 p-4 rounded-lg bg-[var(--color-success)]/10 border border-[var(--color-success)]/20 animate-slideDown">
            <p className="text-[var(--color-success)] text-sm font-medium">{status}</p>
          </div>
        )}

        {!editMode ? (
          // View Mode
          <div className="space-y-6">
            {/* Profile Header Card */}
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-[var(--color-border)] shadow-xl p-8">
              <div className="flex flex-col sm:flex-row gap-8 items-start sm:items-center">
                <div className="flex-shrink-0">
                  {profile?.profileImage ? (
                    <img
                      src={profile.profileImage}
                      alt={profile.fullName}
                      className="w-32 h-32 rounded-xl shadow-lg object-cover border-4 border-[var(--color-primary)]/20"
                    />
                  ) : (
                    <div className="w-32 h-32 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] flex items-center justify-center text-white text-3xl font-bold">
                      {profile?.fullName?.charAt(0) || "U"}
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-[var(--color-text)] mb-2">
                    {displayValue(profile?.fullName)}
                  </h2>
                  <p className="text-[var(--color-primary)] font-semibold text-lg mb-4">
                    {displayValue(profile?.role)}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {profile?.github && (
                      <a
                        href={profile.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--color-primary)]/10 hover:bg-[var(--color-primary)]/20 text-[var(--color-primary)] font-semibold text-sm transition-colors duration-200"
                      >
                        <Github size={16} />
                        GitHub
                      </a>
                    )}
                    {profile?.linkedin && (
                      <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--color-primary)]/10 hover:bg-[var(--color-primary)]/20 text-[var(--color-primary)] font-semibold text-sm transition-colors duration-200"
                      >
                        <Linkedin size={16} />
                        LinkedIn
                      </a>
                    )}
                    <span
                      className={`px-3 py-1.5 rounded-lg font-semibold text-sm ${
                        profile?.isActive
                          ? "bg-[var(--color-success)]/10 text-[var(--color-success)]"
                          : "bg-[var(--color-muted)]/10 text-[var(--color-muted)]"
                      }`}
                    >
                      {profile?.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Basic Info */}
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-[var(--color-border)] shadow-xl p-6">
                <h3 className="text-lg font-bold text-[var(--color-text)] mb-4 pb-3 border-b border-[var(--color-border)]">
                  Basic Information
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wide">
                      Full Name
                    </p>
                    <p className="text-[var(--color-text)] font-medium">{displayValue(profile?.fullName)}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wide">
                      Email
                    </p>
                    <p className="text-[var(--color-text)] font-medium">{displayValue(profile?.email)}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wide">
                      Phone Number
                    </p>
                    <p className="text-[var(--color-text)] font-medium">{displayValue(profile?.phoneNumber)}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wide">
                      Roll Number
                    </p>
                    <p className="text-[var(--color-text)] font-medium">{displayValue(profile?.rollNumber)}</p>
                  </div>
                </div>
              </div>

              {/* Academic Info */}
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-[var(--color-border)] shadow-xl p-6">
                <h3 className="text-lg font-bold text-[var(--color-text)] mb-4 pb-3 border-b border-[var(--color-border)]">
                  Academic Information
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wide">
                      Department
                    </p>
                    <p className="text-[var(--color-text)] font-medium">{displayValue(profile?.department)}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wide">
                      Year
                    </p>
                    <p className="text-[var(--color-text)] font-medium">{displayValue(profile?.year)}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wide">
                      Section
                    </p>
                    <p className="text-[var(--color-text)] font-medium">{displayValue(profile?.section)}</p>
                  </div>
                </div>
              </div>

              {/* About */}
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-[var(--color-border)] shadow-xl p-6 lg:col-span-2">
                <h3 className="text-lg font-bold text-[var(--color-text)] mb-4 pb-3 border-b border-[var(--color-border)]">
                  About You
                </h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wide mb-1">
                      Bio
                    </p>
                    <p className="text-[var(--color-text)] leading-relaxed">
                      {displayValue(profile?.bio) === "—" ? (
                        <span className="text-[var(--color-muted)]">No bio added yet</span>
                      ) : (
                        displayValue(profile?.bio)
                      )}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wide mb-1">
                      Interests
                    </p>
                    <p className="text-[var(--color-text)] leading-relaxed">
                      {interestsList === "—" ? (
                        <span className="text-[var(--color-muted)]">No interests added</span>
                      ) : (
                        interestsList
                      )}
                    </p>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-[var(--color-border)] shadow-xl p-6 lg:col-span-2">
                <h3 className="text-lg font-bold text-[var(--color-text)] mb-4 pb-3 border-b border-[var(--color-border)]">
                  Skills
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wide mb-2">
                      Known Skills
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {skillsKnownList === "—" ? (
                        <span className="text-[var(--color-muted)] text-sm">No skills added</span>
                      ) : (
                        skillsKnownList.split(",").map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-primary)]/20 text-[var(--color-primary)]"
                          >
                            {skill.trim()}
                          </span>
                        ))
                      )}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wide mb-2">
                      Wanted Skills
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {skillsWantedList === "—" ? (
                        <span className="text-[var(--color-muted)] text-sm">No skills wanted</span>
                      ) : (
                        skillsWantedList.split(",").map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-primary)]/10 text-[var(--color-primary)] border border-[var(--color-primary)]/30"
                          >
                            {skill.trim()}
                          </span>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-[var(--color-border)] shadow-xl p-6 lg:col-span-2">
                <h3 className="text-lg font-bold text-[var(--color-text)] mb-4 pb-3 border-b border-[var(--color-border)]">
                  Activity & Stats
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[var(--color-primary)]">
                      {profile?.projectsCreated?.length ?? 0}
                    </div>
                    <p className="text-xs text-[var(--color-muted)] mt-1">Projects Created</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[var(--color-primary)]">
                      {profile?.projectsJoined?.length ?? 0}
                    </div>
                    <p className="text-xs text-[var(--color-muted)] mt-1">Projects Joined</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[var(--color-primary)]">
                      {profile?.rating ?? 0}
                    </div>
                    <p className="text-xs text-[var(--color-muted)] mt-1">Rating</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[var(--color-primary)]">
                      {profile?.totalRatings ?? 0}
                    </div>
                    <p className="text-xs text-[var(--color-muted)] mt-1">Total Ratings</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          // Edit Mode
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Profile Image Section */}
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-[var(--color-border)] shadow-xl p-6">
              <h3 className="text-lg font-bold text-[var(--color-text)] mb-4 pb-3 border-b border-[var(--color-border)]">
                Profile Picture
              </h3>
              <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
                <div className="flex-shrink-0">
                  {form.profileImage ? (
                    <img
                      src={form.profileImage}
                      alt="Preview"
                      className="w-24 h-24 rounded-lg shadow-lg object-cover border-4 border-[var(--color-primary)]/20"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-lg bg-[var(--color-border)] flex items-center justify-center text-[var(--color-muted)]">
                      <Upload size={24} />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <label htmlFor="profileImage" className="block text-sm font-semibold text-[var(--color-text)] mb-2">
                    Upload New Picture
                  </label>
                  <input
                    id="profileImage"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    disabled={uploading}
                    className="block w-full text-sm text-[var(--color-muted)] file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[var(--color-primary)]/10 file:text-[var(--color-primary)] hover:file:bg-[var(--color-primary)]/20 cursor-pointer"
                  />
                  {uploading && <p className="text-xs text-[var(--color-muted)] mt-2">Uploading...</p>}
                </div>
              </div>
            </div>

            {/* Basic Information */}
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-[var(--color-border)] shadow-xl p-6">
              <h3 className="text-lg font-bold text-[var(--color-text)] mb-4 pb-3 border-b border-[var(--color-border)]">
                Basic Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="fullName" className="block text-sm font-semibold text-[var(--color-text)]">
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg border border-[var(--color-border)] bg-white/50 text-[var(--color-text)] placeholder-[var(--color-muted)] text-sm transition-all duration-300 focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:bg-white hover:border-[var(--color-primary)]/50"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="email" className="block text-sm font-semibold text-[var(--color-text)]">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    disabled
                    className="w-full px-4 py-2 rounded-lg border border-[var(--color-border)] bg-white/50 text-[var(--color-text)] placeholder-[var(--color-muted)] text-sm transition-all duration-300 focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:bg-white hover:border-[var(--color-primary)]/50 opacity-70 cursor-not-allowed"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="phoneNumber" className="block text-sm font-semibold text-[var(--color-text)]">
                    Phone Number
                  </label>
                  <input
                    id="phoneNumber"
                    name="phoneNumber"
                    value={form.phoneNumber}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg border border-[var(--color-border)] bg-white/50 text-[var(--color-text)] placeholder-[var(--color-muted)] text-sm transition-all duration-300 focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:bg-white hover:border-[var(--color-primary)]/50"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="rollNumber" className="block text-sm font-semibold text-[var(--color-text)]">
                    Roll Number
                  </label>
                  <input
                    id="rollNumber"
                    name="rollNumber"
                    value={form.rollNumber}
                    onChange={handleChange}
                    disabled
                    className="w-full px-4 py-2 rounded-lg border border-[var(--color-border)] bg-white/50 text-[var(--color-text)] placeholder-[var(--color-muted)] text-sm transition-all duration-300 focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:bg-white hover:border-[var(--color-primary)]/50 opacity-70 cursor-not-allowed"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="role" className="block text-sm font-semibold text-[var(--color-text)]">
                    Role
                  </label>
                  <input
                    id="role"
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg border border-[var(--color-border)] bg-white/50 text-[var(--color-text)] placeholder-[var(--color-muted)] text-sm transition-all duration-300 focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:bg-white hover:border-[var(--color-primary)]/50"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="isActive" className="block text-sm font-semibold text-[var(--color-text)]">
                    Status
                  </label>
                  <select
                    id="isActive"
                    name="isActive"
                    value={form.isActive}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg border border-[var(--color-border)] bg-white/50 text-[var(--color-text)] text-sm transition-all duration-300 focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:bg-white hover:border-[var(--color-primary)]/50"
                  >
                    <option value={true}>Active</option>
                    <option value={false}>Inactive</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Academic Information */}
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-[var(--color-border)] shadow-xl p-6">
              <h3 className="text-lg font-bold text-[var(--color-text)] mb-4 pb-3 border-b border-[var(--color-border)]">
                Academic Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label htmlFor="department" className="block text-sm font-semibold text-[var(--color-text)]">
                    Department
                  </label>
                  <input
                    id="department"
                    name="department"
                    value={form.department}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg border border-[var(--color-border)] bg-white/50 text-[var(--color-text)] placeholder-[var(--color-muted)] text-sm transition-all duration-300 focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:bg-white hover:border-[var(--color-primary)]/50"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="year" className="block text-sm font-semibold text-[var(--color-text)]">
                    Year
                  </label>
                  <input
                    id="year"
                    name="year"
                    value={form.year}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg border border-[var(--color-border)] bg-white/50 text-[var(--color-text)] placeholder-[var(--color-muted)] text-sm transition-all duration-300 focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:bg-white hover:border-[var(--color-primary)]/50"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="section" className="block text-sm font-semibold text-[var(--color-text)]">
                    Section
                  </label>
                  <input
                    id="section"
                    name="section"
                    value={form.section}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg border border-[var(--color-border)] bg-white/50 text-[var(--color-text)] placeholder-[var(--color-muted)] text-sm transition-all duration-300 focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:bg-white hover:border-[var(--color-primary)]/50"
                  />
                </div>
              </div>
            </div>

            {/* About Section */}
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-[var(--color-border)] shadow-xl p-6">
              <h3 className="text-lg font-bold text-[var(--color-text)] mb-4 pb-3 border-b border-[var(--color-border)]">
                About You
              </h3>
              <div className="space-y-4">
                <div className="space-y-1">
                  <label htmlFor="bio" className="block text-sm font-semibold text-[var(--color-text)]">
                    Bio
                  </label>
                  <textarea
                    id="bio"
                    name="bio"
                    rows="4"
                    value={form.bio}
                    onChange={handleChange}
                    placeholder="Tell us about yourself..."
                    className="w-full px-4 py-2 rounded-lg border border-[var(--color-border)] bg-white/50 text-[var(--color-text)] placeholder-[var(--color-muted)] text-sm transition-all duration-300 focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:bg-white hover:border-[var(--color-primary)]/50 resize-none"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="interests" className="block text-sm font-semibold text-[var(--color-text)]">
                    Interests (comma separated)
                  </label>
                  <input
                    id="interests"
                    name="interests"
                    value={form.interests}
                    onChange={handleChange}
                    placeholder="e.g., Web Development, Design, AI"
                    className="w-full px-4 py-2 rounded-lg border border-[var(--color-border)] bg-white/50 text-[var(--color-text)] placeholder-[var(--color-muted)] text-sm transition-all duration-300 focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:bg-white hover:border-[var(--color-primary)]/50"
                  />
                </div>
              </div>
            </div>

            {/* Skills Section */}
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-[var(--color-border)] shadow-xl p-6">
              <h3 className="text-lg font-bold text-[var(--color-text)] mb-4 pb-3 border-b border-[var(--color-border)]">
                Skills
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="skillsKnown" className="block text-sm font-semibold text-[var(--color-text)]">
                    Skills Known (comma separated)
                  </label>
                  <input
                    id="skillsKnown"
                    name="skillsKnown"
                    value={form.skillsKnown}
                    onChange={handleChange}
                    placeholder="e.g., JavaScript, React, Node.js"
                    className="w-full px-4 py-2 rounded-lg border border-[var(--color-border)] bg-white/50 text-[var(--color-text)] placeholder-[var(--color-muted)] text-sm transition-all duration-300 focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:bg-white hover:border-[var(--color-primary)]/50"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="skillsWanted" className="block text-sm font-semibold text-[var(--color-text)]">
                    Skills Wanted (comma separated)
                  </label>
                  <input
                    id="skillsWanted"
                    name="skillsWanted"
                    value={form.skillsWanted}
                    onChange={handleChange}
                    placeholder="e.g., Python, Machine Learning"
                    className="w-full px-4 py-2 rounded-lg border border-[var(--color-border)] bg-white/50 text-[var(--color-text)] placeholder-[var(--color-muted)] text-sm transition-all duration-300 focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:bg-white hover:border-[var(--color-primary)]/50"
                  />
                </div>
              </div>
            </div>

            {/* Links Section */}
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-[var(--color-border)] shadow-xl p-6">
              <h3 className="text-lg font-bold text-[var(--color-text)] mb-4 pb-3 border-b border-[var(--color-border)]">
                Social Links
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="github" className="block text-sm font-semibold text-[var(--color-text)]">
                    GitHub URL
                  </label>
                  <input
                    id="github"
                    name="github"
                    value={form.github}
                    onChange={handleChange}
                    placeholder="https://github.com/username"
                    className="w-full px-4 py-2 rounded-lg border border-[var(--color-border)] bg-white/50 text-[var(--color-text)] placeholder-[var(--color-muted)] text-sm transition-all duration-300 focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:bg-white hover:border-[var(--color-primary)]/50"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="linkedin" className="block text-sm font-semibold text-[var(--color-text)]">
                    LinkedIn URL
                  </label>
                  <input
                    id="linkedin"
                    name="linkedin"
                    value={form.linkedin}
                    onChange={handleChange}
                    placeholder="https://linkedin.com/in/username"
                    className="w-full px-4 py-2 rounded-lg border border-[var(--color-border)] bg-white/50 text-[var(--color-text)] placeholder-[var(--color-muted)] text-sm transition-all duration-300 focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:bg-white hover:border-[var(--color-primary)]/50"
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg font-semibold text-white bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg hover:shadow-xl"
              >
                {saving ? (
                  <>
                    <span className="inline-block w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={18} />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }

        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Profile;