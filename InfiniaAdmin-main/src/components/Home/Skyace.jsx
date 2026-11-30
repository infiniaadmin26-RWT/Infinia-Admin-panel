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
  FiX,
} from "react-icons/fi";

export default function Skyace({ darkMode }) {
  const navigate = useNavigate();

  const baseUrl = "https://infiniaback.onrender.com/skyace";

  const [entries, setEntries] = useState([]);
  const [infoArray, setInfoArray] = useState([]);
  const [features, setFeatures] = useState([]);

  const [editingId, setEditingId] = useState(null);
  const [editingIndex, setEditingIndex] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingInfo, setSavingInfo] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [uploading, setUploading] = useState(null);

  const initialForm = {
    title: "",
    heading: "",
    background: "",
    images: [],
  };

  const [formState, setFormState] = useState(initialForm);

  const isDark = darkMode;

  // Theme Styles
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

  // Fetch Skyace Data
  const fetchData = async () => {
    try {
      setLoading(true);

      const response = await axios.get(baseUrl);

      const data = response?.data?.data || [];

      const entriesData = Array.isArray(data) ? data : [];

      setEntries(entriesData);

      if (entriesData.length > 0) {
        const firstEntry = entriesData[0];

        setFormState({
          title: firstEntry.title || "",
          heading: firstEntry.heading || "",
          background: firstEntry.bgimage || "",
          images: firstEntry.images || [],
        });

        setInfoArray(
          Array.isArray(firstEntry.info)
            ? firstEntry.info
            : []
        );

        setFeatures(
          Array.isArray(firstEntry.features)
            ? firstEntry.features
            : []
        );
      } else {
        setFormState(initialForm);
        setInfoArray([]);
        setFeatures([]);
      }
    } catch (error) {
      console.error("Error fetching Skyace:", error);
      toast.error("Failed to fetch Skyace data");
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
        setFormState((prev) => ({
          ...prev,
          images: [...prev.images, url],
        }));
      }

      toast.success("Image uploaded successfully");
    }

    setUploading(null);
    e.target.value = "";
  };

  // Remove Gallery Image
  const handleRemoveImage = (index) => {
    setFormState((prev) => ({
      ...prev,
      images: prev.images.filter(
        (_, imgIndex) => imgIndex !== index
      ),
    }));
  };

  // Edit Existing Entry
  const handleEdit = (entry) => {
    setEditingId(entry._id);

    setFormState({
      title: entry.title || "",
      heading: entry.heading || "",
      background: entry.bgimage || "",
      images: entry.images || [],
    });

    setInfoArray(
      Array.isArray(entry.info)
        ? entry.info
        : []
    );

    setFeatures(
      Array.isArray(entry.features)
        ? entry.features
        : []
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Prepare API Data
  const getUpdatedData = () => {
    return {
      ...formState,
      bgimage: formState.background,
      info: infoArray,
      features: features,
    };
  };

  // Submit Main Form
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const updatedData = getUpdatedData();

      if (editingId) {
        await axios.patch(
          `${baseUrl}/update/${editingId}`,
          updatedData
        );

        toast.success("Skyace updated successfully");
      } else {
        await axios.post(baseUrl, updatedData);

        toast.success("Skyace created successfully");
      }

      setEditingId(null);
      setEditingIndex(null);

      await fetchData();

    } catch (error) {
      console.error("Error submitting Skyace:", error);
      toast.error("Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  // Edit Information Section
  const handleEditInfo = (index) => {
    setEditingIndex(index);
  };

  // Update Information Section
  const handleUpdateInfo = (e, id) => {
    const { name, value } = e.target;

    setInfoArray((prev) =>
      prev.map((item) =>
        item._id === id
          ? { ...item, [name]: value }
          : item
      )
    );
  };

  // Update Features
  const handleUpdateFeature = (e, id) => {
    const { value } = e.target;

    setFeatures((prev) =>
      prev.map((item) =>
        item._id === id
          ? { ...item, title: value }
          : item
      )
    );
  };

  // Save Information Section
  const handleSaveInfo = async (index) => {
    if (!editingId) {
      toast.error("Please select an entry first");
      return;
    }

    try {
      setSavingInfo(index);

      await axios.patch(
        `${baseUrl}/update/${editingId}`,
        getUpdatedData()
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

  // Save Features
  const handleSaveFeatures = async () => {
    if (!editingId) {
      toast.error("Please select an entry first");
      return;
    }

    try {
      setSavingInfo("features");

      await axios.patch(
        `${baseUrl}/update/${editingId}`,
        getUpdatedData()
      );

      toast.success("Features updated successfully");

      await fetchData();

    } catch (error) {
      console.error("Error updating features:", error);
      toast.error("Failed to update features");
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
        setFeatures([]);
        setEditingIndex(null);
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
    setInfoArray([]);
    setFeatures([]);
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
              Skyace Management
            </h1>

            <p className={`mt-2 text-sm ${mutedText}`}>
              Manage Skyace content, images, information and features.
            </p>
          </div>

          <div className="flex gap-3">

            <button
              onClick={fetchData}
              disabled={loading}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border transition-all ${
                isDark
                  ? "border-slate-700 hover:bg-slate-800"
                  : "border-slate-200 hover:bg-slate-100"
              }`}
            >
              <FiRefreshCw className={loading ? "animate-spin" : ""} />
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
              Loading Skyace data...
            </p>

          </div>

        ) : (

          <>

            {/* Main Content Form */}
            <div className={`${cardStyle} border rounded-2xl shadow-sm overflow-hidden mb-8`}>

              <div className="p-5 sm:p-6 border-b border-slate-700/20 flex items-center justify-between">

                <div>
                  <p className="text-xs font-semibold text-indigo-500 uppercase tracking-wider">
                    Main Content
                  </p>

                  <h2 className={`text-xl font-bold mt-1 ${textStyle}`}>
                    {editingId ? "Edit Skyace Content" : "Create Skyace Content"}
                  </h2>
                </div>

                <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-500">
                  <FiEdit3 size={22} />
                </div>

              </div>

              <form
                onSubmit={handleSubmit}
                className="p-5 sm:p-6 space-y-6"
              >

                {/* Title */}
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${textStyle}`}>
                    Title
                  </label>

                  <input
                    type="text"
                    name="title"
                    value={formState.title}
                    onChange={handleChange}
                    placeholder="Enter title"
                    className={`w-full p-3 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-500 ${inputStyle}`}
                  />
                </div>

                {/* Heading */}
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${textStyle}`}>
                    Heading
                  </label>

                  <input
                    type="text"
                    name="heading"
                    value={formState.heading}
                    onChange={handleChange}
                    placeholder="Enter heading"
                    className={`w-full p-3 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-500 ${inputStyle}`}
                  />
                </div>

                {/* Background Image */}
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${textStyle}`}>
                    Background Image
                  </label>

                  {formState.background && (
                    <div className="mb-3 w-full sm:w-80 h-44 rounded-xl overflow-hidden">
                      <img
                        src={formState.background}
                        alt="Skyace Background"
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

                {/* Gallery Images */}
                <div>

                  <div className="flex items-center justify-between mb-3">

                    <label className={`text-sm font-semibold ${textStyle}`}>
                      Gallery Images
                    </label>

                    <span className={`text-xs ${mutedText}`}>
                      {formState.images.length} Images
                    </span>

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

                        <div className="w-full h-40 rounded-lg overflow-hidden bg-slate-200">

                          <img
                            src={image}
                            alt={`Skyace ${index + 1}`}
                            className="w-full h-full object-cover"
                          />

                        </div>

                        <div className="flex items-center justify-between mt-3">

                          <span className={`text-sm font-medium ${textStyle}`}>
                            Image {index + 1}
                          </span>

                          <button
                            type="button"
                            onClick={() => handleRemoveImage(index)}
                            className="p-2 rounded-lg text-red-500 hover:bg-red-500/10 transition-all"
                          >
                            <FiTrash2 />
                          </button>

                        </div>

                      </div>

                    ))}

                  </div>

                  <label className="flex items-center justify-center gap-2 mt-4 p-4 rounded-xl border-2 border-dashed border-indigo-400/50 text-indigo-500 cursor-pointer hover:bg-indigo-500/5 transition-all">

                    {uploading?.startsWith("image-") ? (
                      "Uploading..."
                    ) : (
                      <>
                        <FiPlus />
                        <FiUpload />
                        Add Gallery Image
                      </>
                    )}

                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={uploading !== null}
                      onChange={(e) =>
                        handleFileChange(e, "images")
                      }
                    />

                  </label>

                </div>

                {/* Submit */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-700/20">

                  <button
                    type="submit"
                    disabled={saving || uploading !== null}
                    className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >

                    {saving ? (
                      <>
                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        Saving...
                      </>
                    ) : (
                      <>
                        <FiSave />
                        {editingId ? "Update Skyace" : "Create Skyace"}
                      </>
                    )}

                  </button>

                  {editingId && (
                    <button
                      type="button"
                      onClick={handleCancel}
                      className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl border font-semibold transition-all ${
                        isDark
                          ? "border-slate-700 hover:bg-slate-800"
                          : "border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      <FiX />
                      Cancel
                    </button>
                  )}

                </div>

              </form>
            </div>

            {/* Information Sections */}
            <div className="mb-8">

              <div className="mb-5">

                <h2 className={`text-xl font-bold ${textStyle}`}>
                  Information Sections
                </h2>

                <p className={`text-sm mt-1 ${mutedText}`}>
                  Manage individual information titles and descriptions.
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
                              Title
                            </label>

                            <input
                              type="text"
                              name="title"
                              value={info.title || ""}
                              onChange={(e) =>
                                handleUpdateInfo(e, info._id)
                              }
                              className={`w-full p-3 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-500 ${inputStyle}`}
                            />
                          </div>

                          <div>
                            <label className={`block text-sm font-semibold mb-2 ${textStyle}`}>
                              Description
                            </label>

                            <textarea
                              name="description"
                              rows="4"
                              value={info.description || ""}
                              onChange={(e) =>
                                handleUpdateInfo(e, info._id)
                              }
                              className={`w-full p-3 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-500 resize-none ${inputStyle}`}
                            />
                          </div>

                          <div className="flex gap-2">

                            <button
                              onClick={() => handleSaveInfo(index)}
                              disabled={savingInfo !== null}
                              className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold disabled:opacity-50"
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

                            <button
                              onClick={() => setEditingIndex(null)}
                              className="px-4 rounded-xl bg-red-500/10 text-red-500"
                            >
                              <FiX />
                            </button>

                          </div>

                        </div>

                      ) : (

                        <div>

                          <h3 className={`text-lg font-bold mb-3 ${textStyle}`}>
                            {info.title}
                          </h3>

                          <p className={`text-sm leading-6 ${mutedText}`}>
                            {info.description}
                          </p>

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

            {/* Features Section */}
            <div className="mb-8">

              <div className="mb-5">

                <h2 className={`text-xl font-bold ${textStyle}`}>
                  Skyace Features
                </h2>

                <p className={`text-sm mt-1 ${mutedText}`}>
                  Manage the features displayed on your website.
                </p>

              </div>

              <div className={`${cardStyle} border rounded-2xl p-5 shadow-sm`}>

                {features.length === 0 ? (

                  <p className={`text-center py-5 ${mutedText}`}>
                    No features available.
                  </p>

                ) : (

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                    {features.map((feature, index) => (

                      <div
                        key={feature._id || index}
                        className={`p-4 rounded-xl border ${
                          isDark
                            ? "border-slate-700 bg-slate-800/50"
                            : "border-slate-200 bg-slate-50"
                        }`}
                      >

                        <div className="flex items-center gap-2 mb-3">

                          <FiCheckCircle className="text-indigo-500" />

                          <span className={`text-xs font-semibold ${mutedText}`}>
                            FEATURE {index + 1}
                          </span>

                        </div>

                        <input
                          type="text"
                          value={feature.title || ""}
                          onChange={(e) =>
                            handleUpdateFeature(e, feature._id)
                          }
                          disabled={!editingId}
                          className={`w-full p-3 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-500 ${inputStyle}`}
                        />

                      </div>

                    ))}

                  </div>

                )}

                <button
                  onClick={handleSaveFeatures}
                  disabled={!editingId || savingInfo !== null}
                  className="flex items-center justify-center gap-2 w-full mt-5 p-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold disabled:opacity-50 transition-all"
                >
                  {savingInfo === "features" ? (
                    "Saving..."
                  ) : (
                    <>
                      <FiSave />
                      Save Features
                    </>
                  )}
                </button>

                {!editingId && (
                  <p className={`text-xs text-center mt-3 ${mutedText}`}>
                    Select an existing entry below to edit features.
                  </p>
                )}

              </div>

            </div>

            {/* Existing Entries */}
            <div>

              <div className="mb-5">

                <h2 className={`text-xl font-bold ${textStyle}`}>
                  Skyace Entries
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
                    No Skyace entries are currently available.
                  </p>

                </div>

              ) : (

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

                  {entries.map((entry) => (

                    <div
                      key={entry._id}
                      className={`${cardStyle} border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300`}
                    >

                      {/* Entry Image */}
                      <div className="h-44 bg-slate-200 overflow-hidden">

                        {entry.bgimage ? (

                          <img
                            src={entry.bgimage}
                            alt={entry.title || "Skyace"}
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
                          Skyace Entry
                        </p>

                        <h3 className={`text-lg font-bold mt-2 ${textStyle}`}>
                          {entry.title || "Untitled Entry"}
                        </h3>

                        <p className={`text-sm mt-2 line-clamp-3 ${mutedText}`}>
                          {entry.heading || "No heading available."}
                        </p>

                        <div className="flex items-center justify-between mt-3">

                          <span className={`text-xs ${mutedText}`}>
                            {entry.images?.length || 0} Gallery Images
                          </span>

                          <span className={`text-xs ${mutedText}`}>
                            {entry.info?.length || 0} Info Sections
                          </span>

                        </div>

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
