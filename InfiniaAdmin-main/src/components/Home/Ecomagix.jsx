import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiImage,
  FiUpload,
  FiSave,
  FiLayers,
  FiCheckCircle,
} from "react-icons/fi";

export default function Ecomagix({ darkMode }) {
  const [ecomagix, setEcomagix] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(null);
  const [uploading, setUploading] = useState(null);

  const navigate = useNavigate();

  const baseUrl = "https://infiniaback.onrender.com";

  const isDark = darkMode;

  const cardStyle = isDark
    ? "bg-slate-900 border-slate-800"
    : "bg-white border-slate-200";

  const textStyle = isDark ? "text-white" : "text-slate-900";

  const mutedText = isDark ? "text-slate-400" : "text-slate-500";

  const inputStyle = isDark
    ? "bg-slate-800 border-slate-700 text-white placeholder-slate-500"
    : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400";

  // Fetch Ecomagix Data
  const fetchEcomagix = async () => {
    try {
      setLoading(true);

      const response = await axios.get(`${baseUrl}/ecomagix`);

      const data = response.data.data.map((item) => ({
        ...item,
        images: (item.images || []).map((image) =>
          typeof image === "string"
            ? { url: image, description: "" }
            : image
        ),
        points: item.points || [],
      }));

      setEcomagix(data);
    } catch (error) {
      console.error("Error fetching Ecomagix:", error);
      toast.error("Failed to load Ecomagix data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEcomagix();
  }, []);

  // Handle Input Changes
  const handleEcomagixChange = (e, id) => {
    const { name, value, dataset } = e.target;

    setEcomagix((prev) =>
      prev.map((item) =>
        item._id === id
          ? {
              ...item,
              [name]:
                name === "points"
                  ? item.points.map((point, index) =>
                      index === Number(dataset.index) ? value : point
                    )
                  : value,
            }
          : item
      )
    );
  };

  // Upload Image to Cloudinary
  const uploadToCloudinary = async (file) => {
    const formData = new FormData();

    formData.append("file", file);
    formData.append("upload_preset", "myCloud");

    try {
      const response = await axios.post(
        "https://api.cloudinary.com/v1_1/dnevtbn0x/image/upload",
        formData
      );

      return response.data.secure_url;
    } catch (error) {
      console.error("Cloudinary upload error:", error);
      toast.error("Image upload failed");
      return null;
    }
  };

  // Handle Image Upload
  const handleFileChange = async (e, id, index) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image");
      return;
    }

    setUploading(`${id}-${index}`);

    const url = await uploadToCloudinary(file);

    if (url) {
      setEcomagix((prev) =>
        prev.map((item) =>
          item._id === id
            ? {
                ...item,
                images: item.images.map((image, imgIndex) =>
                  imgIndex === index ? { ...image, url } : image
                ),
              }
            : item
        )
      );

      toast.success("Image uploaded successfully");
    }

    setUploading(null);
    e.target.value = "";
  };

  // Update Ecomagix Data
  const handleUpdate = async (id) => {
    const itemToUpdate = ecomagix.find((item) => item._id === id);

    if (!itemToUpdate) {
      toast.error("Ecomagix data not found");
      return;
    }

    try {
      setSaving(id);

      // Convert image objects back to URL strings
      const updatedData = {
        ...itemToUpdate,
        images: itemToUpdate.images.map((image) => image.url),
      };

      await axios.patch(
        `${baseUrl}/ecomagix/update/${id}`,
        updatedData
      );

      toast.success("Ecomagix updated successfully");
    } catch (error) {
      console.error("Error updating Ecomagix:", error);
      toast.error("Something went wrong");
    } finally {
      setSaving(null);
    }
  };

  return (
    <div
      className={`min-h-screen p-4 sm:p-6 lg:p-8 transition-colors duration-300 ${
        isDark
          ? "bg-slate-950 text-white"
          : "bg-slate-50 text-slate-900"
      }`}
    >
      <Toaster position="top-right" />

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-500">
                <FiLayers size={22} />
              </div>
              
            </div>

            <h1 className={`text-2xl sm:text-3xl font-bold ${textStyle}`}>
              Ecomagix Management
            </h1>

            <p className={`mt-2 text-sm ${mutedText}`}>
              Manage Ecomagix content, images and key information.
            </p>
          </div>

          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-1 transition-all"
          >
            <FiArrowLeft />
            Back
          </button>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>

            <p className={`mt-4 text-sm ${mutedText}`}>
              Loading Ecomagix data...
            </p>
          </div>
        ) : ecomagix.length === 0 ? (
          <div className={`${cardStyle} border rounded-2xl p-12 text-center`}>
            <FiLayers className="mx-auto text-4xl text-indigo-500" />

            <h3 className={`text-xl font-bold mt-4 ${textStyle}`}>
              No Ecomagix Data Found
            </h3>

            <p className={`text-sm mt-2 ${mutedText}`}>
              There is no Ecomagix content available right now.
            </p>
          </div>
        ) : (

          /* Ecomagix Cards */
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

            {ecomagix.map((item, itemIndex) => (
              <div
                key={item._id}
                className={`${cardStyle} border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300`}
              >

                {/* Card Header */}
                <div className="p-5 border-b border-slate-700/20 flex items-center justify-between">

                  <div>
                    <p className="text-xs font-semibold text-indigo-500 uppercase tracking-wider">
                      Ecomagix Section {itemIndex + 1}
                    </p>

                    <h2 className={`text-lg font-bold mt-1 ${textStyle}`}>
                      Section Details
                    </h2>
                  </div>

                  <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-500">
                    <FiLayers size={22} />
                  </div>

                </div>

                <div className="p-5 space-y-6">

                  {/* Name */}
                  <div>
                    <label className={`block text-sm font-semibold mb-2 ${textStyle}`}>
                      Section Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={item.name || ""}
                      onChange={(e) =>
                        handleEcomagixChange(e, item._id)
                      }
                      placeholder="Enter section name"
                      className={`w-full p-3 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${inputStyle}`}
                    />
                  </div>

                  {/* Images */}
                  <div>
                    <div className="flex items-center justify-between mb-3">

                      <label className={`text-sm font-semibold ${textStyle}`}>
                        Section Images
                      </label>

                      <span className={`text-xs ${mutedText}`}>
                        {item.images.length} Images
                      </span>

                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                      {item.images.map((image, index) => (
                        <div
                          key={index}
                          className={`rounded-xl border p-3 ${
                            isDark
                              ? "border-slate-700 bg-slate-800/50"
                              : "border-slate-200 bg-slate-50"
                          }`}
                        >

                          {/* Image Preview */}
                          <div className="w-full h-40 rounded-lg overflow-hidden bg-slate-200 mb-3">

                            {image.url ? (
                              <img
                                src={image.url}
                                alt={`Ecomagix ${index + 1}`}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-slate-400">
                                <FiImage size={35} />
                              </div>
                            )}

                          </div>

                          {/* Image Upload */}
                          <label
                            className={`flex items-center justify-center gap-2 w-full p-3 rounded-lg cursor-pointer font-medium text-sm transition-all ${
                              isDark
                                ? "bg-slate-700 hover:bg-slate-600 text-white"
                                : "bg-white border border-slate-200 hover:bg-slate-100 text-slate-700"
                            }`}
                          >

                            {uploading === `${item._id}-${index}` ? (
                              <>
                                <span className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></span>
                                Uploading...
                              </>
                            ) : (
                              <>
                                <FiUpload />
                                Upload Image
                              </>
                            )}

                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              disabled={uploading !== null}
                              onChange={(e) =>
                                handleFileChange(e, item._id, index)
                              }
                            />

                          </label>

                          {image.url && (
                            <a
                              href={image.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block text-center text-xs text-indigo-500 mt-3 hover:underline"
                            >
                              View Full Image
                            </a>
                          )}

                        </div>
                      ))}

                    </div>
                  </div>

                  {/* Points */}
                  <div>
                    <label className={`block text-sm font-semibold mb-3 ${textStyle}`}>
                      Section Points
                    </label>

                    <div className="space-y-3">

                      {item.points.map((point, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3"
                        >

                          <div className="text-indigo-500">
                            <FiCheckCircle size={18} />
                          </div>

                          <input
                            type="text"
                            name="points"
                            data-index={index}
                            value={point}
                            onChange={(e) =>
                              handleEcomagixChange(e, item._id)
                            }
                            placeholder={`Enter point ${index + 1}`}
                            className={`w-full p-3 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${inputStyle}`}
                          />

                        </div>
                      ))}

                    </div>
                  </div>

                  {/* Update Button */}
                  <div className="pt-4 border-t border-slate-700/20">

                    <button
                      onClick={() => handleUpdate(item._id)}
                      disabled={saving !== null || uploading !== null}
                      className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >

                      {saving === item._id ? (
                        <>
                          <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                          Updating...
                        </>
                      ) : (
                        <>
                          <FiSave size={18} />
                          Update Ecomagix
                        </>
                      )}

                    </button>

                  </div>

                </div>
              </div>
            ))}

          </div>
        )}

        {/* Footer */}
        <div className={`mt-10 pt-6 border-t ${
          isDark ? "border-slate-800" : "border-slate-200"
        }`}>
          <p className={`text-center text-sm ${mutedText}`}>
            © {new Date().getFullYear()} Infinia Admin Panel. All rights reserved.
          </p>
        </div>

      </div>
    </div>
  );
}