import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";


const CreateCampaign = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    targetAmount: "",
    durationDays: "",
    category: "Technology",
    tags: "",
    imageUrl: "",
    additionalDescription: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

   const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");

      const data = new FormData();
      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("targetAmount", formData.targetAmount);
      data.append("durationDays", formData.durationDays);
      data.append("category", formData.category);
      data.append("tags", formData.tags);
      data.append("additionalDescription", formData.additionalDescription);
      data.append("image", formData.imageUrl); // FILE

      const response = await fetch(
        "http://localhost:8080/api/creator/campaigns",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: data,
        }
      );

      if (!response.ok) {
        throw new Error("Failed to create campaign");
      }

      await response.json();

      alert("Campaign created successfully 🎉");
      navigate("/creator/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 1. Add this to your state at the top
const [imagePreview, setImagePreview] = useState(null);

// 2. Add this handler for the file input
const handleFileChange = (e) => {
  const file = e.target.files[0];
  if (file) {
    // This creates a temporary URL so you can show the user what they uploaded
    setImagePreview(URL.createObjectURL(file));
    
    // If your backend takes a file, store the file object. 
    // If it takes a URL, you'll need to upload to Cloudinary/S3 first.
    setFormData({ ...formData, imageUrl: file }); 
  }
};


  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        
        {/* Header Section */}
        <div className="px-8 pt-8 pb-6 border-b border-gray-50">
          <h1 className="text-2xl font-bold text-gray-900">Create New Campaign</h1>
          <p className="text-gray-500 mt-1">Launch your crowdfunding campaign and bring ideas to life.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          
          {/* Notification Box: Creation Fee */}
          <div className="flex items-start p-4 bg-blue-50 border border-blue-100 rounded-xl">
            <div className="shrink-0">
              <span className="text-blue-500 text-xl">ℹ️</span>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-semibold text-blue-800">Creation Fee</h3>
              <p className="text-sm text-blue-600 mt-1">
                A fee of <span className="font-bold">$25.00</span> is required to list a new campaign on Vaultra.
              </p>
            </div>
          </div>

          {/* Campaign Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Campaign Title</label>
            <input 
              type="text" 
              name='title'
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Eco-Friendly Solar Charger"
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          {/* Short Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Short Description</label>
            <input 
              type="text" 
              name='description'
              value={formData.description}
              onChange={handleChange}
              placeholder="A brief summary of your project..."
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          {/* Row 1: Target Amount & Duration */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Target Amount ($)</label>
              <input 
                type="number" 
                name='targetAmount'
                value={formData.targetAmount}
                onChange={handleChange}
                placeholder="0.00"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Duration (Days)</label>
              <input 
                type="number" 
                name='durationDays'
                value={formData.durationDays}
                onChange={handleChange}
                placeholder="30"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          {/* Row 2: Category & Tags */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                name='category'
                value={formData.category}
                onChange={handleChange}
              >
                <option>Technology</option>
                <option>Environment</option>
                <option>Art & Design</option>
                <option>Education</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
              <input 
                type="text" 
                name='tags'
                value={formData.tags}
                onChange={handleChange}
                placeholder="e.g. Solar, Green, Tech"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          {/* Image Upload Section */}
          {/* Image Upload Section */}
<div>
  <label className="block text-sm font-medium text-gray-700 mb-1">Campaign Image</label>
  <div 
    onClick={() => document.getElementById('fileInput').click()}
    className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-200 border-dashed rounded-xl hover:border-blue-400 transition-colors cursor-pointer relative overflow-hidden"
  >
    {imagePreview ? (
      <img src={imagePreview} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
    ) : (
      <div className="space-y-1 text-center">
        <span className="text-gray-400 text-3xl">📷</span>
        <div className="flex text-sm text-gray-600">
          <span className="font-medium text-blue-600 hover:text-blue-500">Upload a file</span>
          <p className="pl-1 text-gray-400">or drag and drop</p>
        </div>
        <p className="text-xs text-gray-400">PNG, JPG, GIF up to 10MB</p>
      </div>
    )}
    {/* Hidden native input */}
    <input 
      id="fileInput"
      type="file" 
      className="hidden" 
      onChange={handleFileChange} 
      accept="image/*"
    />
  </div>
</div>

          {/* Additional Information */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Additional Information</label>
            <textarea 
              rows="4" 
              name='additionalDescription'
              value={formData.additionalDescription}
              onChange={handleChange}
              placeholder="Tell your story... Why does this project matter?"
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            Create Campaign
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateCampaign;