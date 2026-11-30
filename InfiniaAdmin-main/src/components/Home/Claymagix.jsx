import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

import {
  FiArrowLeft,
  FiLayers,
  FiImage,
  FiUpload,
  FiPlus,
  FiTrash2,
  FiEdit3,
  FiSave,
  FiCheckCircle,
  FiFileText,
  FiRefreshCw,
} from "react-icons/fi";

export default function Claymagix({ darkMode }) {
  const navigate = useNavigate();

  const [infoArray, setInfoArray] = useState([]);
  const [entries, setEntries] = useState([]);

  const [editingIndex, setEditingIndex] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingInfo, setSavingInfo] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [uploading, setUploading] = useState(null);

  const [formState, setFormState] = useState({
    title: "",
    title2: "",
    background: "",
    paragraph: "",
    images: [""],
  });

  const baseUrl = "http://localhost:8080/claymagix";

  const isDark = darkMode;

  const cardStyle = isDark
    ? "bg-slate-900 border-slate-800"
    : "bg-white border-slate-200";

  const textStyle = isDark
    ? "text-white"
    : "text-slate-900";

  const mutedText = isDark
    ? "text-slate-400"
    : "text-slate-500";

  const inputStyle = isDark
    ? "bg-slate-800 border-slate-700 text-white placeholder-slate-500"
    : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400";

  // Initial Form State
  const initialForm = {
    title: "",
    title2: "",
    background: "",
    paragraph: "",
    images: [""],
  };

  // Fetch Claymagix Data
  const fetchData = async () => {
    try {
      setLoading(true);

      const response = await axios.get(baseUrl);

      const data = response?.data?.data || [];

      setEntries(Array.isArray(data) ? data : []);

      if (data.length > 0) {
        const firstEntry = data[0];

        setInfoArray(
          Array.isArray(firstEntry.info)
            ? firstEntry.info
            : []
        );

        setFormState({
          title: firstEntry.title || "",
          title2: firstEntry.title2 || "",
          background: firstEntry.bgimage || "",
          paragraph: firstEntry.para || "",
          images: firstEntry.images?.length
            ? firstEntry.images
            : [""],
        });
      } else {
        setInfoArray([]);
        setFormState(initialForm);
      }
    } catch (error) {
      console.error("Error fetching Claymagix:", error);
      toast.error("Failed to fetch Claymagix data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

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

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle Image Upload
  const handleFileChange = async (e, fieldName, index = null) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image");
      return;
    }

    const uploadKey =
      fieldName === "background"
        ? "background"
        : `image-${index}`;

    setUploading(uploadKey);

    const url = await uploadToCloudinary(file);

    if (url) {
      if (fieldName === "background") {
        setFormState((prev) => ({
          ...prev,
          background: url,
        }));
      } else {
        setFormState((prev) => {
          const updatedImages = [...prev.images];
          updatedImages[index] = url;

          return {
            ...prev,
            images: updatedImages,
          };
        });
      }

      toast.success("Image uploaded successfully");
    }

    setUploading(null);
    e.target.value = "";
  };

  // Add Image Field
  const handleAddImage = () => {
    setFormState((prev) => ({
      ...prev,
      images: [...prev.images, ""],
    }));
  };

  // Remove Image Field
  const handleRemoveImage = (index) => {
    setFormState((prev) => {
      const updatedImages = prev.images.filter(
        (_, imgIndex) => imgIndex !== index
      );

      return {
        ...prev,
        images: updatedImages.length
          ? updatedImages
          : [""],
      };
    });
  };

  // Edit Existing Entry
  const handleEdit = (entry) => {
    setEditingId(entry._id);

    setFormState({
      title: entry.title || "",
      title2: entry.title2 || "",
      background: entry.bgimage || "",
      paragraph: entry.para || "",
      images: entry.images?.length
        ? entry.images
        : [""],
    });

    setInfoArray(
      Array.isArray(entry.info)
        ? entry.info
        : []
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Submit Main Form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!editingId) {
      toast.error("Please select an existing entry to update");
      return;
    }

    try {
      setSaving(true);

      const updatedData = {
        ...formState,
        bgimage: formState.background,
        para: formState.paragraph,
        info: infoArray,
      };

      delete updatedData.background;
      delete updatedData.paragraph;

      await axios.patch(
        `${baseUrl}/update/${editingId}`,
        updatedData
      );

      toast.success("Claymagix updated successfully");

      setEditingId(null);

      await fetchData();
    } catch (error) {
      console.error("Error updating Claymagix:", error);
      toast.error("Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  // Edit Individual Information Section
  const handleEditInfo = (index) => {
    setEditingIndex(index);
  };

  // Update Heading and Points
  const handleUpdateChange = (e, field, index, pointIndex = null) => {
    const { value } = e.target;

    setInfoArray((prev) =>
      prev.map((item, itemIndex) => {
        if (itemIndex !== index) return item;

        if (field === "heading") {
          return {
            ...item,
            heading: value,
          };
        }

        if (field === "points") {
          const updatedPoints = [...(item.points || [])];

          updatedPoints[pointIndex] = value;

          return {
            ...item,
            points: updatedPoints,
          };
        }

        return item;
      })
    );
  };

  // Save Individual Information Section
  const handleSave = async (index) => {
    if (!editingId) {
      toast.error("Please select an entry first");
      return;
    }

    try {
      setSavingInfo(index);

      const updatedData = {
        ...formState,
        bgimage: formState.background,
        para: formState.paragraph,
        info: infoArray,
      };

      delete updatedData.background;
      delete updatedData.paragraph;

      await axios.patch(
        `${baseUrl}/update/${editingId}`,
        updatedData
      );

      toast.success("Information section updated");

      setEditingIndex(null);

      await fetchData();
    } catch (error) {
      console.error("Error saving information:", error);
      toast.error("Failed to save information");
    } finally {
      setSavingInfo(null);
    }
  };

  // Delete Entry
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this entry?"
    );

    if (!confirmDelete) return;

    try {
      setDeleting(id);

      await axios.delete(`${baseUrl}/${id}`);

      toast.success("Entry deleted successfully");

      if (editingId === id) {
        setEditingId(null);
        setFormState(initialForm);
        setInfoArray([]);
      }

      await fetchData();
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Error deleting entry");
    } finally {
      setDeleting(null);
    }
  };

  // Cancel Editing
  const handleCancel = () => {
    setEditingId(null);
    setEditingIndex(null);
    setFormState(initialForm);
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
              Claymagix Management
            </h1>

            <p className={`mt-2 text-sm ${mutedText}`}>
              Manage Claymagix content, images and information sections.
            </p>
          </div>

          <div className="flex gap-3">

            <button
              onClick={fetchData}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border transition-all ${
                isDark
                  ? "border-slate-700 hover:bg-slate-800"
                  : "border-slate-200 hover:bg-slate-100"
              }`}
            >
              <FiRefreshCw />
              Refresh
            </button>

            <button
              onClick={() => navigate(-1)}
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-1 transition-all"
            >
              <FiArrowLeft />
              Back
            </button>

          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>

            <p className={`mt-4 text-sm ${mutedText}`}>
              Loading Claymagix data...
            </p>
          </div>
        ) : (
          <>
            {/* Main Form */}
            <div className={`${cardStyle} border rounded-2xl shadow-sm overflow-hidden mb-8`}>

              <div className="p-5 sm:p-6 border-b border-slate-700/20 flex items-center justify-between">

                <div>
                  <p className="text-xs font-semibold text-indigo-500 uppercase tracking-wider">
                    Main Content
                  </p>

                  <h2 className={`text-xl font-bold mt-1 ${textStyle}`}>
                    {editingId ? "Edit Claymagix Content" : "Claymagix Content"}
                  </h2>
                </div>

                <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-500">
                  <FiEdit3 size={22} />
                </div>

              </div>

              <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-6">

                {/* Title 2 */}
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${textStyle}`}>
                    Title 2
                  </label>

                  <input
                    type="text"
                    name="title2"
                    value={formState.title2}
                    onChange={handleChange}
                    placeholder="Enter title"
                    className={`w-full p-3 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${inputStyle}`}
                  />
                </div>

                {/* Background Image */}
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${textStyle}`}>
                    Background Image
                  </label>

                  {formState.background && (
                    <div className="mb-3 w-full sm:w-72 h-40 rounded-xl overflow-hidden">
                      <img
                        src={formState.background}
                        alt="Background"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <label
                    className={`flex items-center justify-center gap-2 p-4 rounded-xl border-2 border-dashed cursor-pointer transition-all ${
                      isDark
                        ? "border-slate-700 hover:border-indigo-500 bg-slate-800/50"
                        : "border-slate-300 hover:border-indigo-500 bg-slate-50"
                    }`}
                  >
                    {uploading === "background" ? (
                      <>
                        <span className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></span>
                        Uploading...
                      </>
                    ) : (
                      <>
                        <FiUpload className="text-indigo-500" />
                        Upload Background Image
                      </>
                    )}

                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={uploading !== null}
                      onChange={(e) =>
                        handleFileChange(e, "background")
                      }
                    />
                  </label>
                </div>

                {/* Paragraph */}
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${textStyle}`}>
                    Paragraph
                  </label>

                  <textarea
                    name="paragraph"
                    rows="5"
                    value={formState.paragraph}
                    onChange={handleChange}
                    placeholder="Enter paragraph..."
                    className={`w-full p-3 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none ${inputStyle}`}
                  />
                </div>

                {/* Images */}
                <div>
                  <div className="flex items-center justify-between mb-3">

                    <label className={`text-sm font-semibold ${textStyle}`}>
                      Gallery Images
                    </label>

                    <button
                      type="button"
                      onClick={handleAddImage}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-500/10 text-indigo-500 text-sm font-semibold hover:bg-indigo-500/20 transition-all"
                    >
                      <FiPlus />
                      Add Image
                    </button>

                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                    {formState.images.map((image, index) => (
                      <div
                        key={index}
                        className={`rounded-xl border p-3 ${
                          isDark
                            ? "border-slate-700 bg-slate-800/50"
                            : "border-slate-200 bg-slate-50"
                        }`}
                      >

                        <div className="w-full h-36 rounded-lg overflow-hidden bg-slate-200 mb-3">

                          {image ? (
                            <img
                              src={image}
                              alt={`Gallery ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-400">
                              <FiImage size={35} />
                            </div>
                          )}

                        </div>

                        <label className="flex items-center justify-center gap-2 w-full p-3 rounded-lg bg-indigo-500/10 text-indigo-500 font-semibold text-sm cursor-pointer hover:bg-indigo-500/20 transition-all">

                          <FiUpload />
                          Upload Image

                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            disabled={uploading !== null}
                            onChange={(e) =>
                              handleFileChange(e, "images", index)
                            }
                          />

                        </label>

                        <button
                          type="button"
                          onClick={() => handleRemoveImage(index)}
                          className="flex items-center justify-center gap-2 w-full mt-2 p-2 rounded-lg text-red-500 hover:bg-red-500/10 text-sm font-medium transition-all"
                        >
                          <FiTrash2 />
                          Remove Image
                        </button>

                      </div>
                    ))}

                  </div>
                </div>

                {/* Submit */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-700/20">

                  <button
                    type="submit"
                    disabled={!editingId || saving || uploading !== null}
                    className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {saving ? (
                      <>
                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        Updating...
                      </>
                    ) : (
                      <>
                        <FiSave />
                        Update Claymagix
                      </>
                    )}
                  </button>

                  {editingId && (
                    <button
                      type="button"
                      onClick={handleCancel}
                      className={`px-6 py-3 rounded-xl border font-semibold transition-all ${
                        isDark
                          ? "border-slate-700 hover:bg-slate-800"
                          : "border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      Cancel
                    </button>
                  )}

                </div>

                {!editingId && (
                  <p className={`text-xs ${mutedText}`}>
                    Select an existing entry below to edit its content.
                  </p>
                )}

              </form>
            </div>

            {/* Information Sections */}
            <div className="mb-8">

              <div className="mb-5">
                <h2 className={`text-xl font-bold ${textStyle}`}>
                  Information Sections
                </h2>

                <p className={`text-sm mt-1 ${mutedText}`}>
                  Manage individual headings and their points.
                </p>
              </div>

              {infoArray.length === 0 ? (
                <div className={`${cardStyle} border rounded-2xl p-8 text-center`}>
                  <FiLayers className="mx-auto text-4xl text-indigo-500" />

                  <p className={`mt-3 ${mutedText}`}>
                    No information sections available.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

                  {infoArray.map((info, index) => (
                    <div
                      key={info._id || index}
                      className={`${cardStyle} border rounded-2xl p-5 shadow-sm`}
                    >

                      <div className="flex items-center justify-between mb-4">

                        <div>
                          <p className="text-xs font-semibold text-indigo-500 uppercase">
                            Information {index + 1}
                          </p>

                          <h3 className={`font-bold mt-1 ${textStyle}`}>
                            Section Details
                          </h3>
                        </div>

                        <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-500">
                          <FiFileText size={20} />
                        </div>

                      </div>

                      {editingIndex === index ? (
                        <div className="space-y-4">

                          <div>
                            <label className={`block text-sm font-semibold mb-2 ${textStyle}`}>
                              Heading
                            </label>

                            <input
                              type="text"
                              value={info.heading || ""}
                              onChange={(e) =>
                                handleUpdateChange(e, "heading", index)
                              }
                              className={`w-full p-3 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-500 ${inputStyle}`}
                            />
                          </div>

                          <div>
                            <label className={`block text-sm font-semibold mb-2 ${textStyle}`}>
                              Points
                            </label>

                            <div className="space-y-2">

                              {(info.points || []).map((point, pointIndex) => (
                                <input
                                  key={pointIndex}
                                  type="text"
                                  value={point}
                                  onChange={(e) =>
                                    handleUpdateChange(
                                      e,
                                      "points",
                                      index,
                                      pointIndex
                                    )
                                  }
                                  placeholder={`Point ${pointIndex + 1}`}
                                  className={`w-full p-3 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-500 ${inputStyle}`}
                                />
                              ))}

                            </div>
                          </div>

                          <button
                            onClick={() => handleSave(index)}
                            disabled={savingInfo !== null}
                            className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold hover:-translate-y-1 transition-all disabled:opacity-50"
                          >
                            {savingInfo === index ? (
                              "Saving..."
                            ) : (
                              <>
                                <FiSave />
                                Save Changes
                              </>
                            )}
                          </button>

                        </div>
                      ) : (
                        <div>

                          <h3 className={`text-lg font-bold mb-3 ${textStyle}`}>
                            {info.heading}
                          </h3>

                          <div className="space-y-3">

                            {(info.points || []).map((point, pointIndex) => (
                              <div
                                key={pointIndex}
                                className="flex items-start gap-2"
                              >
                                <FiCheckCircle className="text-indigo-500 mt-1 shrink-0" />

                                <p className={`text-sm ${mutedText}`}>
                                  {point}
                                </p>
                              </div>
                            ))}

                          </div>

                          <button
                            onClick={() => handleEditInfo(index)}
                            disabled={!editingId}
                            className="flex items-center justify-center gap-2 w-full mt-5 p-3 rounded-xl bg-indigo-500/10 text-indigo-500 font-semibold hover:bg-indigo-500/20 transition-all disabled:opacity-50"
                          >
                            <FiEdit3 />
                            Edit Section
                          </button>

                        </div>
                      )}

                    </div>
                  ))}

                </div>
              )}

            </div>

            {/* Entries */}
            <div>

              <div className="mb-5">
                <h2 className={`text-xl font-bold ${textStyle}`}>
                  Claymagix Entries
                </h2>

                <p className={`text-sm mt-1 ${mutedText}`}>
                  View, edit and delete existing entries.
                </p>
              </div>

              {entries.length === 0 ? (
                <div className={`${cardStyle} border rounded-2xl p-10 text-center`}>
                  <FiFileText className="mx-auto text-4xl text-indigo-500" />

                  <h3 className={`font-bold mt-3 ${textStyle}`}>
                    No Entries Found
                  </h3>

                  <p className={`text-sm mt-2 ${mutedText}`}>
                    No Claymagix entries are currently available.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

                  {entries.map((entry) => (
                    <div
                      key={entry._id}
                      className={`${cardStyle} border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300`}
                    >

                      <div className="h-44 bg-slate-200 overflow-hidden">

                        {entry.bgimage ? (
                          <img
                            src={entry.bgimage}
                            alt={entry.title2 || "Claymagix"}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-slate-400">
                            <FiImage size={40} />
                          </div>
                        )}

                      </div>

                      <div className="p-5">

                        <p className="text-xs font-semibold text-indigo-500 uppercase">
                          Claymagix Entry
                        </p>

                        <h3 className={`text-lg font-bold mt-2 ${textStyle}`}>
                          {entry.title2 || entry.title || "Untitled Entry"}
                        </h3>

                        <p className={`text-sm mt-2 line-clamp-3 ${mutedText}`}>
                          {entry.para || "No description available."}
                        </p>

                        <div className="flex gap-3 mt-5">

                          <button
                            onClick={() => handleEdit(entry)}
                            className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-indigo-500/10 text-indigo-500 font-semibold hover:bg-indigo-500/20 transition-all"
                          >
                            <FiEdit3 />
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(entry._id)}
                            disabled={deleting === entry._id}
                            className="flex items-center justify-center gap-2 px-4 p-3 rounded-xl bg-red-500/10 text-red-500 font-semibold hover:bg-red-500/20 transition-all disabled:opacity-50"
                          >
                            {deleting === entry._id ? (
                              "..."
                            ) : (
                              <FiTrash2 />
                            )}
                          </button>

                        </div>

                      </div>
                    </div>
                  ))}

                </div>
              )}

            </div>
          </>
        )}

        {/* Footer */}
        <div
          className={`mt-10 pt-6 border-t ${
            isDark
              ? "border-slate-800"
              : "border-slate-200"
          }`}
        >
          <p className={`text-center text-sm ${mutedText}`}>
            © {new Date().getFullYear()} Infinia Admin Panel. All rights reserved.
          </p>
        </div>

      </div>
    </div>
  );
}