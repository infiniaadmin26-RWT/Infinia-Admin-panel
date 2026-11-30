import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";

export default function Testimonial({ darkMode }) {

  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState({});
  const [uploading, setUploading] = useState({});

  const baseUrl = "https://infiniaback.onrender.com";


  // FETCH TESTIMONIALS

  const fetchTestimonials = async () => {
    try {

      const response = await axios.get(baseUrl + "/testimonial");

      setTestimonials(response.data.data || []);

    } catch (error) {

      console.error("Error fetching testimonials:", error);
      toast.error("Unable to fetch testimonials!");

    } finally {

      setLoading(false);
    }
  };


  // HANDLE INPUT CHANGE

  const handleTestimonialChange = (e, id) => {

    const { name, value } = e.target;

    setTestimonials((prevTestimonials) =>
      prevTestimonials.map((testimonial) =>
        testimonial._id === id
          ? { ...testimonial, [name]: value }
          : testimonial
      )
    );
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

      console.error("Error uploading to Cloudinary:", error);

      toast.error("Error uploading image");

      return null;
    }
  };


  // HANDLE IMAGE CHANGE

  const handleFileChange = async (e, type, id) => {

    const file = e.target.files[0];

    if (!file) return;

    const uploadKey = `${id}-${type}`;

    setUploading((prev) => ({
      ...prev,
      [uploadKey]: true,
    }));

    try {

      const url = await uploadToCloudinary(file);

      if (url) {

        setTestimonials((prevTestimonials) =>
          prevTestimonials.map((testimonial) =>
            testimonial._id === id
              ? { ...testimonial, [type]: url }
              : testimonial
          )
        );

        toast.success(
          `${type === "icon" ? "Icon" : "Customer image"} uploaded successfully!`
        );
      }

    } finally {

      setUploading((prev) => ({
        ...prev,
        [uploadKey]: false,
      }));

      e.target.value = "";
    }
  };


  // UPDATE TESTIMONIAL

  const handleUpdate = async (id) => {

    const testimonialToUpdate = testimonials.find(
      (testimonial) => testimonial._id === id
    );

    if (!testimonialToUpdate) {

      toast.error("Testimonial not found!");

      return;
    }

    try {

      setSaving((prev) => ({
        ...prev,
        [id]: true,
      }));

      const response = await axios.patch(
        `${baseUrl}/testimonial/update/${id}`,
        testimonialToUpdate
      );

      if (response.status === 200) {

        toast.success("Testimonial updated successfully!");

        fetchTestimonials();

      } else {

        toast.error("Failed to update testimonial!");
      }

    } catch (error) {

      toast.error("Something went wrong!");

      console.error(
        "Error updating testimonial:",
        error
      );

    } finally {

      setSaving((prev) => ({
        ...prev,
        [id]: false,
      }));
    }
  };


  // FETCH DATA ON PAGE LOAD

  useEffect(() => {

    fetchTestimonials();

  }, []);


  // THEME STYLES

  const page = darkMode
    ? "bg-slate-950 text-white"
    : "bg-slate-50 text-slate-900";

  const card = darkMode
    ? "bg-slate-900 border-slate-800"
    : "bg-white border-slate-200";

  const muted = darkMode
    ? "text-slate-400"
    : "text-slate-500";


  // INPUT STYLE

  const inputStyle = `
    w-full min-w-0 rounded-xl border px-4 py-3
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

      <div className={`min-h-screen flex items-center justify-center ${page}`}>

        <div className="text-center">

          <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>

          <p className={muted}>
            Loading testimonials...
          </p>

        </div>

      </div>
    );
  }


  return (

    <div className={`min-h-screen w-full p-4 md:p-6 lg:p-8 transition-colors duration-300 ${page}`}>

      <Toaster position="top-right" />


      {/* TESTIMONIAL SECTION */}

      <section className={`${card} border rounded-2xl shadow-sm overflow-hidden`}>

        {/* SECTION HEADER */}

        <div className="px-5 md:px-7 py-5 border-b border-inherit flex items-center gap-3">

          <div className="w-11 h-11 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center text-2xl">
            💬
          </div>

          <div>

            <h2 className="text-lg md:text-xl font-bold">
              Testimonial Section
            </h2>

            <p className={`text-xs mt-1 ${muted}`}>
              Manage customer names, locations, images and reviews.
            </p>

          </div>

        </div>


        {/* TESTIMONIAL CARDS */}

        <div className="p-5 md:p-7">

          {testimonials.length > 0 ? (

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {testimonials.map((testimonial, index) => (

                <div
                  key={testimonial._id}
                  className={`rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                    darkMode
                      ? "bg-slate-800/60 border-slate-700 hover:border-indigo-500/50"
                      : "bg-slate-50 border-slate-200 hover:border-indigo-300"
                  }`}
                >

                  {/* CARD HEADER */}

                  <div className="flex items-center justify-between mb-6">

                    <div className="flex items-center gap-3">

                      <div className="w-11 h-11 rounded-xl bg-violet-500/10 text-violet-500 flex items-center justify-center text-xl">
                        👤
                      </div>

                      <div>

                        <h3 className="font-bold text-base">
                          Customer {index + 1}
                        </h3>

                        <p className={`text-xs ${muted}`}>
                          Testimonial Details
                        </p>

                      </div>

                    </div>

                    <span className={`text-xs px-3 py-1.5 rounded-lg font-semibold ${
                      darkMode
                        ? "bg-indigo-500/10 text-indigo-400"
                        : "bg-indigo-50 text-indigo-600"
                    }`}>
                      #{index + 1}
                    </span>

                  </div>


                  {/* CUSTOMER NAME */}

                  <div className="mb-4">

                    <label className="block text-sm font-semibold mb-2">
                      👤 Customer Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      placeholder="Enter customer name"
                      className={inputStyle}
                      value={testimonial.name || ""}
                      onChange={(e) =>
                        handleTestimonialChange(e, testimonial._id)
                      }
                    />

                  </div>


                  {/* CUSTOMER CITY */}

                  <div className="mb-4">

                    <label className="block text-sm font-semibold mb-2">
                      📍 Customer City
                    </label>

                    <input
                      type="text"
                      name="city"
                      placeholder="Enter customer city"
                      className={inputStyle}
                      value={testimonial.city || ""}
                      onChange={(e) =>
                        handleTestimonialChange(e, testimonial._id)
                      }
                    />

                  </div>


                  {/* CUSTOMER TITLE */}

                  <div className="mb-6">

                    <label className="block text-sm font-semibold mb-2">
                      📝 Customer Review / Title
                    </label>

                    <textarea
                      name="title"
                      rows="3"
                      placeholder="Enter customer review"
                      className={`${inputStyle} resize-none`}
                      value={testimonial.title || ""}
                      onChange={(e) =>
                        handleTestimonialChange(e, testimonial._id)
                      }
                    />

                  </div>


                  {/* IMAGE MANAGEMENT */}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">

                    {/* CUSTOMER ICON */}

                    <div className={`rounded-xl border p-4 ${
                      darkMode
                        ? "border-slate-700 bg-slate-900/50"
                        : "border-slate-200 bg-white"
                    }`}>

                      <label className="block text-sm font-semibold mb-3">
                        🎨 Customer Icon
                      </label>

                      <div className="flex items-center justify-center h-28 mb-3">

                        {testimonial.icon ? (

                          <img
                            src={testimonial.icon}
                            alt="Customer Icon"
                            className="h-20 w-20 object-contain rounded-xl"
                          />

                        ) : (

                          <div className={`h-20 w-20 rounded-xl flex items-center justify-center text-3xl ${darkMode ? "bg-slate-800" : "bg-slate-100"}`}>
                            👤
                          </div>

                        )}

                      </div>


                      <a
                        href={testimonial.icon || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          if (!testimonial.icon) e.preventDefault();
                        }}
                        className="block text-center text-xs text-indigo-500 hover:text-violet-500 cursor-pointer mb-3"
                      >
                        View Icon ↗
                      </a>


                      <label className={`flex items-center justify-center gap-2 p-3 rounded-xl text-xs font-semibold border cursor-pointer transition-all ${
                        darkMode
                          ? "bg-slate-800 border-slate-700 hover:bg-slate-700"
                          : "bg-slate-50 border-slate-200 hover:bg-indigo-50"
                      }`}>

                        {uploading[`${testimonial._id}-icon`]
                          ? "Uploading..."
                          : "📤 Upload Icon"}

                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          disabled={uploading[`${testimonial._id}-icon`]}
                          onChange={(e) =>
                            handleFileChange(
                              e,
                              "icon",
                              testimonial._id
                            )
                          }
                        />

                      </label>

                    </div>


                    {/* CUSTOMER IMAGE */}

                    <div className={`rounded-xl border p-4 ${
                      darkMode
                        ? "border-slate-700 bg-slate-900/50"
                        : "border-slate-200 bg-white"
                    }`}>

                      <label className="block text-sm font-semibold mb-3">
                        🖼️ Customer Image
                      </label>

                      <div className="flex items-center justify-center h-28 mb-3">

                        {testimonial.image ? (

                          <img
                            src={testimonial.image}
                            alt="Customer"
                            className="h-20 w-20 object-cover rounded-full border-2 border-indigo-500/30"
                          />

                        ) : (

                          <div className={`h-20 w-20 rounded-full flex items-center justify-center text-3xl ${darkMode ? "bg-slate-800" : "bg-slate-100"}`}>
                            🖼️
                          </div>

                        )}

                      </div>


                      <a
                        href={testimonial.image || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          if (!testimonial.image) e.preventDefault();
                        }}
                        className="block text-center text-xs text-indigo-500 hover:text-violet-500 cursor-pointer mb-3"
                      >
                        View Image ↗
                      </a>


                      <label className={`flex items-center justify-center gap-2 p-3 rounded-xl text-xs font-semibold border cursor-pointer transition-all ${
                        darkMode
                          ? "bg-slate-800 border-slate-700 hover:bg-slate-700"
                          : "bg-slate-50 border-slate-200 hover:bg-indigo-50"
                      }`}>

                        {uploading[`${testimonial._id}-image`]
                          ? "Uploading..."
                          : "📤 Upload Image"}

                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          disabled={uploading[`${testimonial._id}-image`]}
                          onChange={(e) =>
                            handleFileChange(
                              e,
                              "image",
                              testimonial._id
                            )
                          }
                        />

                      </label>

                    </div>

                  </div>


                  {/* UPDATE BUTTON */}

                  <div className="pt-4 border-t border-inherit">

                    <button
                      className={`${buttonStyle} w-full`}
                      onClick={() => handleUpdate(testimonial._id)}
                      disabled={
                        saving[testimonial._id] ||
                        uploading[`${testimonial._id}-icon`] ||
                        uploading[`${testimonial._id}-image`]
                      }
                    >

                      {saving[testimonial._id] ? (
                        <>
                          <span className="animate-spin">◌</span>
                          Updating...
                        </>
                      ) : (
                        <>
                          ↻ Update Testimonial
                        </>
                      )}

                    </button>

                  </div>

                </div>

              ))}

            </div>

          ) : (

            <div className={`p-12 text-center rounded-xl border border-dashed ${
              darkMode
                ? "border-slate-700"
                : "border-slate-300"
            }`}>

              <div className="text-4xl mb-3">
                💬
              </div>

              <h3 className="font-bold text-lg">
                No Testimonials Found
              </h3>

              <p className={`text-sm mt-2 ${muted}`}>
                There are currently no customer testimonials available.
              </p>

            </div>

          )}

        </div>

      </section>


      {/* FOOTER */}

      <div className={`mt-6 text-center text-xs ${muted}`}>
        © {new Date().getFullYear()} Infinia Admin Panel. All rights reserved.
      </div>

    </div>

  );
}