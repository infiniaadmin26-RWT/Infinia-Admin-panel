import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";

import AboutMiddle from "./AboutMiddle";
import AboutLast from "./AboutLast";

export default function About({ darkMode }) {

  const [about, setAbout] = useState({
    name: "",
    city: "",
    image: "",
    title: "",
    infinia: "",
    description: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const baseUrl = "https://infiniaback.onrender.com";


  // FETCH ABOUT DATA

  const fetchAbout = async () => {

    try {

      const response = await axios.get(baseUrl + "/abouthead");

      const aboutData = response.data.data?.[0];

      if (aboutData) {
        setAbout(aboutData);
      }

    } catch (error) {

      console.error("Error fetching About:", error);

      toast.error("Unable to fetch About section!");

    } finally {

      setLoading(false);

    }

  };


  // HANDLE INPUT CHANGE

  const handleAboutChange = (e) => {

    const { name, value } = e.target;

    setAbout((prevAbout) => ({
      ...prevAbout,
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

      console.error("Cloudinary Upload Error:", error);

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

        setAbout((prevAbout) => ({
          ...prevAbout,
          image: url,
        }));

        toast.success("Image uploaded successfully!");

      }

    } finally {

      setUploading(false);

      e.target.value = "";

    }

  };


  // UPDATE ABOUT DATA

  const handleUpdate = async () => {

    if (!about._id) {

      toast.error("About data not found!");

      return;

    }

    try {

      setSaving(true);

      const response = await axios.patch(
        `${baseUrl}/abouthead/update/${about._id}`,
        about
      );

      if (response.status === 200) {

        toast.success("About section updated successfully!");

      } else {

        toast.error("Failed to update About section!");

      }

    } catch (error) {

      toast.error("Something went wrong!");

      console.error("About Update Error:", error);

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
    w-full min-w-0 px-4 py-3 rounded-xl border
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
    px-5 py-3 rounded-xl text-sm font-semibold text-white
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

      <div className={`min-h-screen flex items-center justify-center ${pageStyle}`}>

        <div className="text-center">

          <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>

          <p className={mutedStyle}>
            Loading About Section...
          </p>

        </div>

      </div>

    );

  }


  return (

    <div className={`min-h-screen w-full p-4 md:p-6 lg:p-8 transition-colors duration-300 ${pageStyle}`}>

      {/* ABOUT HEAD SECTION */}

      <section className={`${cardStyle} border rounded-2xl shadow-sm overflow-hidden mb-7`}>

        {/* SECTION HEADER */}

        <div className="px-5 md:px-7 py-5 border-b border-inherit flex items-center gap-3">

          <div className="w-11 h-11 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center text-2xl">
            🏢
          </div>

          <div>

            <h2 className="text-lg md:text-xl font-bold">
              About Head Section
            </h2>

            <p className={`text-xs mt-1 ${mutedStyle}`}>
              Manage company title, heading, image and description.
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
                  📌 Section Title
                </label>

                <input
                  type="text"
                  name="title"
                  placeholder="Enter section title"
                  className={inputStyle}
                  value={about.title || ""}
                  onChange={handleAboutChange}
                />

              </div>


              {/* HEADING */}

              <div>

                <label className="block text-sm font-semibold mb-2">
                  ✍️ Company Heading
                </label>

                <input
                  type="text"
                  name="infinia"
                  placeholder="Enter company heading"
                  className={inputStyle}
                  value={about.infinia || ""}
                  onChange={handleAboutChange}
                />

              </div>


              {/* DESCRIPTION */}

              <div>

                <label className="block text-sm font-semibold mb-2">
                  📄 Company Description
                </label>

                <textarea
                  name="description"
                  rows="7"
                  placeholder="Enter company description..."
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
                🖼️ About Section Image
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
                    alt="About Company"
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
                Upload a new company image using Cloudinary.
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
                  ↻ Update About Section
                </>

              )}

            </button>

          </div>

        </div>

      </section>


      {/* ABOUT MIDDLE SECTION */}

      <div className="mb-7">

        <AboutMiddle darkMode={darkMode} />

      </div>


      {/* ABOUT LAST SECTION */}

      <div>

        <AboutLast darkMode={darkMode} />

      </div>


      {/* FOOTER */}

      <div className={`mt-8 text-center text-xs ${mutedStyle}`}>
        © {new Date().getFullYear()} Infinia Admin Panel. All rights reserved.
      </div>

    </div>

  );

}