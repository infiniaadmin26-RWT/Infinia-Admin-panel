
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { API_BASE } from "../../config";

export default function AboutMiddle() {
  const [about, setAbout] = useState({
    title: "",
    image: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const baseUrl = API_BASE;

  // Handle text input changes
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

  // Handle image selection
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

  // Fetch About Expertise
  const fetchAbout = async () => {
    setLoading(true);

    try {
      const response = await axios.get(
        `${baseUrl}/aboutExpertise`
      );

      const data = response.data.data;
      const aboutData = Array.isArray(data) ? data[0] : data;

      if (aboutData) {
        setAbout({
          title: "",
          image: "",
          description: "",
          ...aboutData,
        });
      }
    } catch (error) {
      console.error("Error fetching About Expertise:", error);
      toast.error("Unable to load About Expertise");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAbout();
  }, []);

  // Update About Expertise
  const handleUpdate = async () => {
    if (!about?._id) {
      toast.error("About Expertise record not found");
      return;
    }

    setSaving(true);

    try {
      await axios.patch(
        `${baseUrl}/aboutExpertise/update/${about._id}`,
        about
      );

      toast.success("About Expertise updated successfully");
    } catch (error) {
      console.error("Error updating About Expertise:", error);
      toast.error("Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="bg-white rounded-2xl shadow-sm border border-indigo-100 overflow-hidden">

      {/* SECTION HEADER */}
      <div className="bg-slate-950 px-6 py-5">

        <p className="text-indigo-300 text-xs font-semibold tracking-widest uppercase">
          Section 02
        </p>

        <h2 className="text-xl font-bold text-white mt-1">
          About Expertise Section
        </h2>

        <p className="text-slate-400 text-sm mt-1">
          Manage your expertise content and its image.
        </p>

      </div>


      {/* FORM */}
      <div className="p-6">

        {loading ? (
          <p className="text-center text-gray-500 py-8">
            Loading About Expertise...
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* TITLE */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Title
              </label>

              <input
                type="text"
                name="title"
                value={about.title || ""}
                onChange={handleAboutChange}
                placeholder="Enter expertise title"
                className="w-full p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400"
              />
            </div>


            {/* IMAGE */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Expertise Image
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
                    alt="Expertise"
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


            {/* DESCRIPTION */}
            <div className="md:col-span-2">

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Description
              </label>

              <textarea
                name="description"
                value={about.description || ""}
                onChange={handleAboutChange}
                placeholder="Enter expertise description"
                rows={5}
                className="w-full p-3 border border-gray-300 rounded-xl outline-none resize-y focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400"
              />

            </div>

          </div>
        )}


        {/* UPDATE BUTTON */}
        <div className="flex justify-end mt-6 border-t border-gray-100 pt-5">

          <button
            type="button"
            onClick={handleUpdate}
            disabled={saving || loading}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-sm transition-all disabled:opacity-50"
          >
            {saving ? "Updating..." : "Update Expertise"}
          </button>

        </div>

      </div>

    </section>
  );
}
