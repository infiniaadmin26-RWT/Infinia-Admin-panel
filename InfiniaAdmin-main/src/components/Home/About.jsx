
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";

import AboutMiddle from "./AboutMiddle";
import AboutLast from "./AboutLast";
import { API_BASE } from "../../config";

export default function About() {
  const [about, setAbout] = useState({
    title: "",
    infinia: "",
    image: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const baseUrl = API_BASE;

  // Handle About Head text changes
  const handleAboutChange = (e) => {
    const { name, value } = e.target;

    setAbout((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Upload image to Cloudinary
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

  // Handle About Head image upload
  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const url = await uploadToCloudinary(file);

    if (url) {
      setAbout((prev) => ({
        ...prev,
        image: url,
      }));

      toast.success("Image uploaded successfully");
    }
  };

  // Fetch About Head data
  const fetchAbout = async () => {
    setLoading(true);

    try {
      const response = await axios.get(`${baseUrl}/abouthead`);

      const data = response.data.data;
      const aboutData = Array.isArray(data) ? data[0] : data;

      if (aboutData) {
        setAbout({
          title: "",
          infinia: "",
          image: "",
          description: "",
          ...aboutData,
        });
      }
    } catch (error) {
      console.error("Error fetching About Head:", error);
      toast.error("Unable to load About Head");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAbout();
  }, []);

  // Update About Head
  const handleUpdate = async () => {
    if (!about?._id) {
      toast.error("About Head record not found");
      return;
    }

    setSaving(true);

    try {
      await axios.patch(
        `${baseUrl}/abouthead/update/${about._id}`,
        about
      );

      toast.success("About Head updated successfully");
    } catch (error) {
      console.error("Error updating About Head:", error);
      toast.error("Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

      {/* PAGE HEADER */}
      <div className="border-b border-indigo-100 pb-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600 mb-2">
          Website Content Management
        </p>

        <h1 className="text-3xl font-bold text-slate-800">
          About Management
        </h1>

        <p className="text-gray-500 mt-2">
          Manage and update all sections of your Infinia About page
          from one place.
        </p>
      </div>


      {/* ABOUT HEAD SECTION */}
      <section className="bg-white rounded-2xl shadow-sm border border-indigo-100 overflow-hidden">

        <div className="bg-slate-950 px-6 py-5">
          <p className="text-indigo-300 text-xs font-semibold tracking-widest uppercase">
            Section 01
          </p>

          <h2 className="text-xl font-bold text-white mt-1">
            About Head Section
          </h2>

          <p className="text-slate-400 text-sm mt-1">
            Manage the main introduction of your About page.
          </p>
        </div>

        <div className="p-6">

          {loading ? (
            <p className="text-center text-gray-500 py-8">
              Loading About Head...
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={about.title || ""}
                  onChange={handleAboutChange}
                  placeholder="Enter title"
                  className="w-full p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Heading
                </label>

                <input
                  type="text"
                  name="infinia"
                  value={about.infinia || ""}
                  onChange={handleAboutChange}
                  placeholder="Enter heading"
                  className="w-full p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  About Image
                </label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full p-3 border border-gray-300 rounded-xl text-sm"
                />

                {about.image && (
                  <div className="mt-3 flex items-center gap-3">
                    <img
                      src={about.image}
                      alt="About Head"
                      className="w-20 h-20 object-cover rounded-xl border"
                    />

                    <a
                      href={about.image}
                      target="_blank"
                      rel="noreferrer"
                      className="text-indigo-600 text-sm font-semibold hover:underline"
                    >
                      View Image
                    </a>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description
                </label>

                <textarea
                  name="description"
                  value={about.description || ""}
                  onChange={handleAboutChange}
                  placeholder="Enter About description"
                  rows={5}
                  className="w-full p-3 border border-gray-300 rounded-xl outline-none resize-y focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400"
                />
              </div>

            </div>
          )}

          <div className="flex justify-end mt-6 border-t border-gray-100 pt-5">

            <button
              type="button"
              onClick={handleUpdate}
              disabled={saving || loading}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-sm transition-all disabled:opacity-50"
            >
              {saving ? "Updating..." : "Update About Head"}
            </button>

          </div>

        </div>
      </section>


      {/* ABOUT EXPERTISE SECTION */}
      <AboutMiddle />


      {/* ABOUT LAST SECTION */}
      <AboutLast />

    </div>
  );
}
