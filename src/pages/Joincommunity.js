"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { useJoinModal } from "../context/ModalContext";

const JoinCommunityModal = () => {
  const { isJoinModalOpen, closeJoinModal } = useJoinModal();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    location: "",
    role: "",
    interest: "",
    skills: "",
  });

  if (!isJoinModalOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "fullName") {
      const lettersOnly = value.replace(/[^a-zA-Z\s]/g, "");
      setFormData({ ...formData, fullName: lettersOnly });
      return;
    }

    if (name === "mobile") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setFormData({ ...formData, mobile: digitsOnly });
      return;
    }

    setFormData({ ...formData, [name]: value });
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.fullName.trim())
      return toast.error("Full name is required");
    if (!formData.email.trim())
      return toast.error("Email is required");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      return toast.error("Invalid email address");
    if (!formData.mobile.trim())
      return toast.error("Mobile number is required");
    if (!/^\d{10}$/.test(formData.mobile))
      return toast.error("Mobile number must be exactly 10 digits");
    if (!formData.role)
      return toast.error("Please select your role");
    if (!formData.interest)
      return toast.error("Please select your area of interest");

    toast.success("Successfully joined the Novelle Community!");
    closeJoinModal();
  };

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 px-4">
      {/* Modal Container */}
      <div className="relative w-full max-w-xl bg-white rounded-xl shadow-xl font-serif max-h-[90vh] overflow-hidden">
        <button
          onClick={closeJoinModal}
          className="absolute top-4 right-4 text-xl text-gray-500 hover:text-black z-10"
        >
          ✕
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto max-h-[90vh] p-6 sm:p-8">

          <h2 className="text-2xl sm:text-3xl font-medium text-gray-800">
            Join the Novelle Community
          </h2>
          <p className="text-gray-600 mt-2 mb-6 text-sm sm:text-base">
            Learn. Collaborate. Grow Together.
          </p>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input label="FULL NAME" name="fullName" value={formData.fullName} onChange={handleChange} />
              <Input label="EMAIL" name="email" value={formData.email} onChange={handleChange} />
              <Input label="MOBILE NUMBER" name="mobile" value={formData.mobile} onChange={handleChange} />
              <Input label="CITY / LOCATION" name="location" value={formData.location} onChange={handleChange} />
            </div>

            <Select
              label="YOUR ROLE / IDENTITY"
              description="How do you identify yourself on Novelle?"
              name="role"
              value={formData.role}
              onChange={handleChange}
              options={["Student", "Teacher", "Professional", "Founder", "Other"]}
            />

            <Select
              label="AREA OF INTEREST"
              description="What are you interested in?"
              name="interest"
              value={formData.interest}
              onChange={handleChange}
              options={["Technology", "Education", "Business", "Design", "Community"]}
            />

            <Select
              label="SKILLS / EXPERTISE"
              description="Your Primary Skills or Interests"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              options={["Web Development", "Data Science", "Design", "Marketing", "Teaching", "Data", "Business"]}
            />

            {/* Submit */}
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="bg-[#1a4331] hover:bg-[#143527] text-white px-6 py-2.5 text-base rounded-sm transition"
              >
                Join Community
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default JoinCommunityModal;

const Input = ({ label, ...props }) => (
  <div>
    <label className="block text-xs font-bold tracking-wide mb-1 text-gray-800">
      {label}
    </label>
    <input
      {...props}
      className="w-full bg-[#f3f4f1] px-3 py-2.5 rounded-sm text-sm outline-none focus:ring-2 focus:ring-[#1a4331] focus:border-[#1a4331]"
    />
  </div>
);

const Select = ({ label, description, options, ...props }) => (
  <div>
    <label className="block text-xs font-bold tracking-wide mb-1 text-gray-800">
      {label}
    </label>
    {description && (
      <p className="text-xs text-gray-600 mb-2">{description}</p>
    )}
    <select
      {...props}
      className="w-full bg-[#f3f4f1] px-3 py-2.5 rounded-sm text-sm outline-none focus:ring-2 focus:ring-[#1a4331] focus:border-[#1a4331]"
    >
      <option value="">Select one</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  </div>
);
