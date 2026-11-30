import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";

export default function AboutLast({ darkMode }) {
  const [about, setAbout] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingIndex, setSavingIndex] = useState(null);
  const [uploadingIndex, setUploadingIndex] = useState(null);

  const baseUrl = "https://infiniaback.onrender.com";

  const pageStyle = darkMode
    ? "bg-slate-950 text-white"
    : "bg-slate-50 text-slate-900";

  const cardStyle = darkMode
    ? "bg-slate-900 border-slate-800"
    : "bg-white border-slate-200";

  const mutedStyle = darkMode
    ? "text-slate-400"
    : "text-slate-500";

  const inputStyle = `w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all duration-300 focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 ${
    darkMode
      ? "bg-slate-800 border-slate-700 text-white placeholder-slate-500"
      : "bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400"
  }`;

  const buttonStyle =
    "px-6 py-2.5 rounded-xl text-white font-semibold text-sm bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 shadow-lg shadow-indigo-500/20 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  const handleAboutChange = (e, index) => {
    const { name, value } = e.target;

    setAbout((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [name]: value } : item
      )
    );
  };

  const uploadToCloudinary = async (file) => {
    const formData = new FormData();

    formData.append("file", file);
    formData.append("upload_preset", "myCloud");
    formData.append("cloud_name", "dnevtbn0x");

    try {
      const response = await axios.post(
        "https://api.cloudinary.com/v1_1/dnevtbn0x/image/upload",
        formData
      );

      return response.data.secure_url;
    } catch (error) {
      console.error("Cloudinary upload error:", error);
      toast.error("Error uploading image");
      return null;
    }
  };

  const handleFileChange = async (e, index) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image");
      e.target.value = "";
      return;
    }

    setUploadingIndex(index);

    try {
      const url = await uploadToCloudinary(file);

      if (url) {
        setAbout((prev) =>
          prev.map((item, i) =>
            i === index ? { ...item, image: url } : item
          )
        );

        toast.success("Image uploaded successfully");
      }
    } finally {
      setUploadingIndex(null);
      e.target.value = "";
    }
  };

  const fetchAbout = async () => {
    try {
      setLoading(true);

      const response = await axios.get(`${baseUrl}/aboutlast`);
      const data = response.data.data;

      setAbout(
        Array.isArray(data)
          ? data
          : data
          ? [data]
          : []
      );
    } catch (error) {
      console.error("Error fetching About Last:", error);
      toast.error("Failed to load About Last section");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAbout();
  }, []);

  const handleUpdate = async (index) => {
    const aboutItem = about[index];

    if (!aboutItem || !aboutItem._id) {
      toast.error("About data not found");
      return;
    }

    try {
      setSavingIndex(index);

      await axios.patch(
        `${baseUrl}/aboutlast/update/${aboutItem._id}`,
        aboutItem
      );

      toast.success("About Last section updated successfully");
    } catch (error) {
      console.error("Error updating About Last:", error);
      toast.error("Something went wrong while updating");
    } finally {
      setSavingIndex(null);
    }
  };

  return (
    <div className={`w-full min-w-0 p-4 sm:p-6 rounded-2xl ${pageStyle}`}>
      {/* Heading */}
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-bold tracking-wide">
          About Last Section
        </h2>

        <p className={`text-sm mt-1 ${mutedStyle}`}>
          Manage the title, image and description of the final About section.
        </p>
      </div>

      {loading ? (
        <div className={`p-10 text-center rounded-2xl border ${cardStyle}`}>
          <div className="w-9 h-9 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className={mutedStyle}>Loading About Last section...</p>
        </div>
      ) : about.length === 0 ? (
        <div className={`p-8 text-center rounded-2xl border ${cardStyle}`}>
          <p className={mutedStyle}>No About Last data found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {about.map((item, index) => (
            <div
              key={item._id || index}
              className={`rounded-2xl border p-4 sm:p-6 shadow-sm transition-all duration-300 hover:shadow-xl ${cardStyle}`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
                <div>
                  <h3 className="text-lg font-semibold">
                    About Content {index + 1}
                  </h3>
                  <p className={`text-xs mt-1 ${mutedStyle}`}>
                    Edit your About section details below.
                  </p>
                </div>

                <span className="w-fit px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-500">
                  Content
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Title */}
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${mutedStyle}`}>
                    Section Title
                  </label>

                  <input
                    className={inputStyle}
                    name="title"
                    type="text"
                    placeholder="Enter section title"
                    value={item.title || ""}
                    onChange={(e) => handleAboutChange(e, index)}
                  />
                </div>

                {/* Image Upload */}
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${mutedStyle}`}>
                    Section Image
                  </label>

                  <label className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl border-2 border-dashed border-indigo-400/50 bg-indigo-500/5 hover:bg-indigo-500/10 transition cursor-pointer">
                    <span className="text-sm font-medium text-indigo-500">
                      {uploadingIndex === index
                        ? "Uploading image..."
                        : "Choose Image"}
                    </span>

                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={uploadingIndex === index}
                      onChange={(e) => handleFileChange(e, index)}
                    />
                  </label>

                  {uploadingIndex === index && (
                    <p className="text-xs text-indigo-500 mt-2">
                      Please wait while your image uploads...
                    </p>
                  )}
                </div>

                {/* Image Preview */}
                <div className="lg:col-span-2">
                  <label className={`block text-sm font-semibold mb-2 ${mutedStyle}`}>
                    Image Preview
                  </label>

                  {item.image ? (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <img
                        src={item.image}
                        alt="About section preview"
                        className="w-full sm:w-48 h-36 object-cover rounded-xl border border-slate-500/20"
                      />

                      <a
                        href={item.image}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-indigo-500 hover:text-indigo-400 underline cursor-pointer"
                      >
                        View Full Image ↗
                      </a>
                    </div>
                  ) : (
                    <div className={`p-5 rounded-xl border border-dashed text-sm ${mutedStyle}`}>
                      No image uploaded yet.
                    </div>
                  )}
                </div>

                {/* Description */}
                <div className="lg:col-span-2">
                  <label className={`block text-sm font-semibold mb-2 ${mutedStyle}`}>
                    Description
                  </label>

                  <textarea
                    className={`${inputStyle} min-h-36 resize-y`}
                    name="description"
                    rows="5"
                    placeholder="Enter section description"
                    value={item.description || ""}
                    onChange={(e) => handleAboutChange(e, index)}
                  />
                </div>
              </div>

              {/* Update Button */}
              <div className="flex justify-end mt-6 pt-5 border-t border-slate-500/20">
                <button
                  type="button"
                  className={buttonStyle}
                  onClick={() => handleUpdate(index)}
                  disabled={
                    savingIndex === index ||
                    uploadingIndex === index
                  }
                >
                  {savingIndex === index
                    ? "Updating..."
                    : "Update Section"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}