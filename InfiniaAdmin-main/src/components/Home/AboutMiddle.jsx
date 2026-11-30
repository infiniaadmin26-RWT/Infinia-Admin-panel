
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";

export default function AboutMiddle({ darkMode }) {

  const [about, setAbout] = useState({
    description: "",
    image: "",
    title: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const baseUrl = "https://infiniaback.onrender.com";


  // FETCH ABOUT EXPERTISE DATA

  const fetchAbout = async () => {
    try {

      const response = await axios.get(
        baseUrl + "/aboutExpertise"
      );

      const data = response.data.data;

      if (Array.isArray(data) && data.length > 0) {
        setAbout(data[0]);
      } else if (data && !Array.isArray(data)) {
        setAbout(data);
      }

    } catch (error) {

      console.error("Error fetching About Expertise:", error);
      toast.error("Unable to fetch expertise data!");

    } finally {

      setLoading(false);

    }
  };


  // HANDLE INPUT CHANGE

  const handleAboutChange = (e) => {

    const { name, value } = e.target;

    setAbout((prev) => ({
      ...prev,
      [name]: value,
    }));

  };


  // CLOUDINARY IMAGE UPLOAD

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

      console.error("Cloudinary Error:", error);

      toast.error("Image upload failed!");

      return null;

    }

  };


  // HANDLE IMAGE CHANGE

  const handleFileChange = async (e) => {

    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {

      toast.error("Please select a valid image!");

      e.target.value = "";

      return;

    }

    setUploading(true);

    try {

      const url = await uploadToCloudinary(file);

      if (url) {

        setAbout((prev) => ({
          ...prev,
          image: url,
        }));

        toast.success("Image uploaded successfully!");

      }

    } finally {

      setUploading(false);
      e.target.value = "";

    }

  };


  // UPDATE ABOUT EXPERTISE

  const handleUpdate = async () => {

    if (!about._id) {

      toast.error("About Expertise data not found!");

      return;

    }

    try {

      setSaving(true);

      const response = await axios.patch(
        `${baseUrl}/aboutExpertise/update/${about._id}`,
        about
      );

      if (response.status === 200) {

        toast.success("Expertise section updated successfully!");

      } else {

        toast.error("Failed to update data!");

      }

    } catch (error) {

      toast.error("Something went wrong!");

      console.error("Update Error:", error);

    } finally {

      setSaving(false);

    }

  };


  // FETCH DATA ON PAGE LOAD

  useEffect(() => {

    fetchAbout();

  }, []);


  // THEME STYLES

  const pageStyle = darkMode
    ? "bg-slate-950 text-white"
    : "bg-slate-50 text-slate-900";

  const cardStyle = darkMode
    ? "bg-slate-900 border-slate-800"
    : "bg-white border-slate-200";

  const mutedStyle = darkMode
    ? "text-slate-400"
    : "text-slate-500";


  // INPUT STYLE

  const inputStyle = `
    w-full px-4 py-3 rounded-xl border
    text-sm outline-none transition-all duration-300
    focus:ring-2 focus:ring-indigo-500/30
    focus:border-indigo-500
    ${
      darkMode
        ? "bg-slate-800 border-slate-700 text-white placeholder-slate-500"
        : "bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400"
    }
  `;


  // BUTTON STYLE

  const buttonStyle = `
    flex items-center justify-center gap-2
    px-6 py-3 rounded-xl text-sm font-semibold text-white
    bg-gradient-to-r from-blue-600 to-violet-600
    hover:from-blue-700 hover:to-violet-700
    shadow-lg shadow-indigo-500/20
    transition-all duration-300
    hover:-translate-y-0.5
    active:scale-95
    cursor-pointer
    disabled:opacity-50 disabled:cursor-not-allowed
  `;


  // LOADING SCREEN

  if (loading) {

    return (

      <div className={`min-h-64 flex items-center justify-center rounded-2xl ${pageStyle}`}>

        <div className="text-center">

          <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>

          <p className={mutedStyle}>
            Loading Expertise Section...
          </p>

        </div>

      </div>

    );

  }


  return (

    <div className={`w-full transition-colors duration-300 ${pageStyle}`}>

      {/* EXPERTISE SECTION */}

      <section className={`${cardStyle} border rounded-2xl shadow-sm overflow-hidden`}>

        {/* SECTION HEADER */}

        <div className="px-5 md:px-7 py-5 border-b border-inherit flex items-center gap-3">

          <div className="w-11 h-11 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center text-2xl">
            🎯
          </div>

          <div>

            <h2 className="text-lg md:text-xl font-bold">
              About Expertise Section
            </h2>

            <p className={`text-xs mt-1 ${mutedStyle}`}>
              Manage your company's expertise title, image and description.
            </p>

          </div>

        </div>


        {/* FORM CONTENT */}

        <div className="p-5 md:p-7">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">


            {/* LEFT SIDE - FORM */}

            <div className="space-y-5">


              {/* TITLE */}

              <div>

                <label className="block text-sm font-semibold mb-2">
                  📌 Expertise Title
                </label>

                <input
                  type="text"
                  name="title"
                  placeholder="Enter expertise title"
                  className={inputStyle}
                  value={about.title || ""}
                  onChange={handleAboutChange}
                />

              </div>


              {/* DESCRIPTION */}

              <div>

                <label className="block text-sm font-semibold mb-2">
                  📄 Expertise Description
                </label>

                <textarea
                  name="description"
                  rows="9"
                  placeholder="Enter expertise description..."
                  className={`${inputStyle} resize-y`}
                  value={about.description || ""}
                  onChange={handleAboutChange}
                />

                <p className={`text-xs text-right mt-1 ${mutedStyle}`}>
                  {about.description?.length || 0} characters
                </p>

              </div>


            </div>


            {/* RIGHT SIDE - IMAGE */}

            <div>

              <label className="block text-sm font-semibold mb-3">
                🖼️ Expertise Image
              </label>


              {/* IMAGE PREVIEW */}

              <div className={`w-full h-64 md:h-72 rounded-2xl border overflow-hidden flex items-center justify-center ${
                darkMode
                  ? "bg-slate-800 border-slate-700"
                  : "bg-slate-100 border-slate-200"
              }`}>

                {about.image ? (

                  <img
                    src={about.image}
                    alt="Expertise"
                    className="w-full h-full object-cover"
                  />

                ) : (

                  <div className="text-center">

                    <div className="text-5xl mb-3">
                      🖼️
                    </div>

                    <p className={`text-sm ${mutedStyle}`}>
                      No image available
                    </p>

                  </div>

                )}

              </div>


              {/* VIEW IMAGE */}

              {about.image && (

                <a
                  href={about.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm text-indigo-500 hover:text-violet-500 cursor-pointer mt-3"
                >
                  View Full Image ↗
                </a>

              )}


              {/* UPLOAD IMAGE */}

              <label className={`flex items-center justify-center gap-2 p-4 rounded-xl text-sm font-semibold border cursor-pointer transition-all duration-300 mt-4 ${
                darkMode
                  ? "bg-slate-800 border-slate-700 hover:bg-slate-700"
                  : "bg-slate-50 border-slate-200 hover:bg-indigo-50"
              }`}>

                {uploading
                  ? "Uploading Image..."
                  : "📤 Choose New Image"}

                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  disabled={uploading}
                  onChange={handleFileChange}
                />

              </label>


              <p className={`text-xs mt-3 ${mutedStyle}`}>
                Upload a new expertise image using Cloudinary.
              </p>

            </div>

          </div>


          {/* UPDATE BUTTON */}

          <div className="mt-8 pt-6 border-t border-inherit">

            <button
              type="button"
              className={`${buttonStyle} w-full md:w-auto md:min-w-52`}
              onClick={handleUpdate}
              disabled={saving || uploading}
            >

              {saving ? (

                <>
                  <span className="animate-spin">◌</span>
                  Updating...
                </>

              ) : (

                <>
                  ↻ Update Expertise
                </>

              )}

            </button>

          </div>

        </div>

      </section>

    </div>

  );

}
