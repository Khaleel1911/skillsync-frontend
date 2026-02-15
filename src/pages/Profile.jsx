import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { getUserId } = useAuth();
  const [form, setForm] = useState({
    bio: "",
    skillsKnown: "",
    skillsWanted: "",
    github: "",
    linkedin: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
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
        setForm({
          bio: user?.bio || "",
          skillsKnown: (user?.skillsKnown || []).map((skill) => skill.name).join(", "),
          skillsWanted: (user?.skillsWanted || []).map((skill) => skill.name).join(", "),
          github: user?.github || "",
          linkedin: user?.linkedin || "",
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [getUserId]);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const parseSkills = (value) =>
    value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)
      .map((name) => ({ name }));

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
        bio: form.bio,
        skillsKnown: parseSkills(form.skillsKnown),
        skillsWanted: parseSkills(form.skillsWanted),
        github: form.github,
        linkedin: form.linkedin,
      });
      setStatus("Profile updated successfully.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="page">Loading profile...</div>;
  }

  return (
    <div className="page">
      <h1>Profile</h1>
      {error ? <p className="error">{error}</p> : null}
      {status ? <p className="success">{status}</p> : null}
      <form className="form" onSubmit={handleSubmit}>
        <label htmlFor="bio">Bio</label>
        <textarea id="bio" name="bio" rows="4" value={form.bio} onChange={handleChange} />

        <label htmlFor="skillsKnown">Skills Known (comma separated)</label>
        <input id="skillsKnown" name="skillsKnown" value={form.skillsKnown} onChange={handleChange} />

        <label htmlFor="skillsWanted">Skills Wanted (comma separated)</label>
        <input id="skillsWanted" name="skillsWanted" value={form.skillsWanted} onChange={handleChange} />

        <label htmlFor="github">GitHub</label>
        <input id="github" name="github" value={form.github} onChange={handleChange} />

        <label htmlFor="linkedin">LinkedIn</label>
        <input id="linkedin" name="linkedin" value={form.linkedin} onChange={handleChange} />

        <button type="submit" className="button" disabled={saving}>
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default Profile;

