import React, { useState } from "react";
import axios from "axios";


const Register = () => {
  const [role, setRole] = useState("CONTRIBUTOR");

  const [formData, setFormData] = useState({
  userName: "",
  emailAddress: "",
  password: "",
  confirmPassword: "",
  donationPreference: "PUBLIC",
  organizationName: "",
  campaignCategory: "",
  governmentId: ""
});


  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  console.log("REGISTER SUBMITTED");
  setLoading(true);

  if (formData.password !== formData.confirmPassword) {
    alert("Passwords do not match!");
    setLoading(false);
    return;
  }

  const payload = {
  userName: formData.userName,
  emailAddress: formData.emailAddress,
  password: formData.password,
  role: role,

  donationPreference:
    role === "CONTRIBUTOR" ? formData.donationPreference : null,

  organizationName:
    role === "CREATOR" ? formData.organizationName : null,

  campaignCategory:
    role === "CREATOR" ? formData.campaignCategory : null,

  governmentId:
    role === "CREATOR" ? formData.governmentId : null,
};


  try {
    await axios.post(
      "http://localhost:8080/api/auth/register",
      payload
    );

    alert("Registration successful 🎉");
    window.location.href = "/login";


  } catch (err) {
    alert(err.response?.data || "Registration failed");
  } finally {
    setLoading(false);
  }
};



  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
      {/* Card Container */}
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 p-8 md:p-10">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black text-blue-600 tracking-tighter mb-2">VAULTRA</h2>
          <p className="text-slate-500 font-medium">Create your account to get started.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Full Name */}
          <input
            type="text"
            name="userName"
            placeholder="Full Name"
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all bg-slate-50/50"
            required
          />

          {/* Email */}
          <input
            type="email"
            name="emailAddress"
            placeholder="Email"
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all bg-slate-50/50"
            required
          />

          {/* Password Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all bg-slate-50/50"
              required
            />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all bg-slate-50/50"
              required
            />
          </div>

          {/* Role Selection */}
          <div className="pt-2">
            <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">I want to be a:</label>
            <select 
              value={role} 
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all bg-white font-medium cursor-pointer"
            >
              <option value="CONTRIBUTOR">Contributor (Backer)</option>
              <option value="CREATOR">Campaign Creator</option>
            </select>
          </div>

          {/* Contributor Fields */}
          {role === "CONTRIBUTOR" && (
            <div className="animate-in fade-in slide-in-from-top-2 duration-300">
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Donation Privacy:</label>
              <select
                name="donationPreference"
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all bg-white cursor-pointer"
              >
                <option value="PUBLIC">Public Donation</option>
                <option value="ANONYMOUS">Anonymous Donation</option>
              </select>
            </div>
          )}

          {/* Creator Fields */}
          {role === "CREATOR" && (
            <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
              <input
                type="text"
                name="organizationName"
                placeholder="Organization / Individual Name"
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all bg-slate-50/50"
                required
              />

              <input
                type="text"
                name="campaignCategory"
                placeholder="Campaign Category (Health, Education...)"
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all bg-slate-50/50"
                required
              />

              <input
                type="text"
                name="governmentId"
                placeholder="Government ID / PAN"
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all bg-slate-50/50"
                required
              />
            </div>
          )}

          {/* Submit Button */}
          <button 
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-[0.98] mt-6"
          >
            Create Vaultra Account
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-slate-500 text-sm mt-8">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 font-bold hover:underline">Sign In</a>
        </p>
      </div>
    </div>
  );
};

export default Register;