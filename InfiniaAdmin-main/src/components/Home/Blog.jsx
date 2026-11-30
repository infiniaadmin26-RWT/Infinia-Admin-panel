import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";

export default function Blog({ darkMode }) {

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState({});
  const [uploading, setUploading] = useState({});

  const baseUrl = "https://infiniaback.onrender.com";


  // FETCH BLOGS

  const fetchBlogs = async () => {

    try {

      const response = await axios.get(baseUrl + "/blog");

      const fetchedBlogs = (response.data.data || []).map((blog) => {

        let formattedDate = "";

        if (blog.date && !isNaN(Date.parse(blog.date))) {

          const date = new Date(blog.date);

          formattedDate = [
            date.getFullYear(),
            String(date.getMonth() + 1).padStart(2, "0"),
            String(date.getDate()).padStart(2, "0")
          ].join("-");

        }

        return {
          ...blog,
          date: formattedDate
        };

      });

      setBlogs(fetchedBlogs);

    } catch (error) {

      console.error("Error fetching blogs:", error);

      toast.error("Unable to fetch blogs!");

    } finally {

      setLoading(false);

    }

  };


  // HANDLE INPUT CHANGE

  const handleBlogChange = (index, e) => {

    const { name, value } = e.target;

    setBlogs((prevBlogs) => {

      const updatedBlogs = [...prevBlogs];

      updatedBlogs[index] = {
        ...updatedBlogs[index],
        [name]: value
      };

      return updatedBlogs;

    });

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

  const handleFileChange = async (index, e) => {

    const file = e.target.files[0];

    if (!file) return;

    // Validate image type
    if (!file.type.startsWith("image/")) {

      toast.error("Please select a valid image!");

      e.target.value = "";

      return;

    }

    const blogId = blogs[index]._id;

    setUploading((prev) => ({
      ...prev,
      [blogId]: true
    }));

    try {

      const url = await uploadToCloudinary(file);

      if (url) {

        setBlogs((prevBlogs) => {

          const updatedBlogs = [...prevBlogs];

          updatedBlogs[index] = {
            ...updatedBlogs[index],
            image: url
          };

          return updatedBlogs;

        });

        toast.success("Blog image uploaded successfully!");

      }

    } finally {

      setUploading((prev) => ({
        ...prev,
        [blogId]: false
      }));

      e.target.value = "";

    }

  };


  // UPDATE BLOG

  const handleUpdate = async (index) => {

    const blog = blogs[index];

    if (!blog) {

      toast.error("Blog not found!");

      return;

    }

    try {

      setSaving((prev) => ({
        ...prev,
        [blog._id]: true
      }));

      const response = await axios.patch(
        `${baseUrl}/blog/update/${blog._id}`,
        blog
      );

      if (response.status === 200) {

        toast.success("Blog updated successfully!");

        fetchBlogs();

      } else {

        toast.error("Failed to update blog!");

      }

    } catch (error) {

      toast.error("Something went wrong!");

      console.error("Blog Update Error:", error);

    } finally {

      setSaving((prev) => ({
        ...prev,
        [blog._id]: false
      }));

    }

  };


  // FETCH DATA ON PAGE LOAD

  useEffect(() => {

    fetchBlogs();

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
            Loading Blogs...
          </p>

        </div>

      </div>

    );

  }


  return (

    <div className={`min-h-screen w-full p-4 md:p-6 lg:p-8 transition-colors duration-300 ${pageStyle}`}>

      <Toaster position="top-right" />

      {/* BLOG SECTION */}

      <section className={`${cardStyle} border rounded-2xl shadow-sm overflow-hidden`}>

        {/* SECTION HEADER */}

        <div className="px-5 md:px-7 py-5 border-b border-inherit flex items-center gap-3">

          <div className="w-11 h-11 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center text-2xl">
            ✍️
          </div>

          <div>

            <h2 className="text-lg md:text-xl font-bold">
              Blog Management
            </h2>

            <p className={`text-xs mt-1 ${mutedStyle}`}>
              Edit blog content, update images and manage publishing dates.
            </p>

          </div>

        </div>


        {/* BLOG CARDS */}

        <div className="p-5 md:p-7">

          {blogs.length > 0 ? (

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

              {blogs.map((blog, index) => (

                <div
                  key={blog._id}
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
                        📝
                      </div>

                      <div>

                        <h3 className="font-bold text-base">
                          Blog {index + 1}
                        </h3>

                        <p className={`text-xs ${mutedStyle}`}>
                          Blog Information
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


                  {/* BLOG TITLE */}

                  <div className="mb-5">

                    <label className="block text-sm font-semibold mb-2">
                      📌 Blog Title
                    </label>

                    <input
                      type="text"
                      name="title"
                      placeholder="Enter blog title"
                      className={inputStyle}
                      value={blog.title || ""}
                      onChange={(e) => handleBlogChange(index, e)}
                    />

                  </div>


                  {/* BLOG DESCRIPTION */}

                  <div className="mb-5">

                    <label className="block text-sm font-semibold mb-2">
                      📄 Blog Description
                    </label>

                    <textarea
                      name="description"
                      rows="5"
                      placeholder="Enter blog description"
                      className={`${inputStyle} resize-y`}
                      value={blog.description || ""}
                      onChange={(e) => handleBlogChange(index, e)}
                    />

                    <p className={`text-xs text-right mt-1 ${mutedStyle}`}>
                      {blog.description?.length || 0} characters
                    </p>

                  </div>


                  {/* BLOG IMAGE */}

                  <div className="mb-5">

                    <label className="block text-sm font-semibold mb-3">
                      🖼️ Blog Cover Image
                    </label>


                    {/* IMAGE PREVIEW */}

                    <div className={`w-full h-48 rounded-xl border overflow-hidden flex items-center justify-center mb-4 ${
                      darkMode
                        ? "bg-slate-900 border-slate-700"
                        : "bg-slate-100 border-slate-200"
                    }`}>

                      {blog.image ? (

                        <img
                          src={blog.image}
                          alt={blog.title || "Blog Cover"}
                          className="w-full h-full object-cover"
                        />

                      ) : (

                        <div className="text-center">

                          <div className="text-4xl mb-2">
                            🖼️
                          </div>

                          <p className={`text-sm ${mutedStyle}`}>
                            No image available
                          </p>

                        </div>

                      )}

                    </div>


                    {/* VIEW IMAGE */}

                    {blog.image && (

                      <a
                        href={blog.image}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-sm text-indigo-500 hover:text-violet-500 cursor-pointer mb-3"
                      >
                        View Full Image ↗
                      </a>

                    )}


                    {/* UPLOAD IMAGE */}

                    <label className={`flex items-center justify-center gap-2 p-3 rounded-xl text-sm font-semibold border cursor-pointer transition-all duration-300 ${
                      darkMode
                        ? "bg-slate-800 border-slate-700 hover:bg-slate-700"
                        : "bg-white border-slate-200 hover:bg-indigo-50"
                    }`}>

                      {uploading[blog._id]
                        ? "Uploading Image..."
                        : "📤 Choose New Image"}

                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        disabled={uploading[blog._id]}
                        onChange={(e) => handleFileChange(index, e)}
                      />

                    </label>

                  </div>


                  {/* BLOG DATE */}

                  <div className="mb-6">

                    <label className="block text-sm font-semibold mb-2">
                      📅 Publishing Date
                    </label>

                    <input
                      type="date"
                      name="date"
                      className={inputStyle}
                      value={blog.date || ""}
                      onChange={(e) => handleBlogChange(index, e)}
                    />

                  </div>


                  {/* UPDATE BUTTON */}

                  <div className="pt-4 border-t border-inherit">

                    <button
                      type="button"
                      className={`${buttonStyle} w-full`}
                      onClick={() => handleUpdate(index)}
                      disabled={
                        saving[blog._id] ||
                        uploading[blog._id]
                      }
                    >

                      {saving[blog._id] ? (

                        <>
                          <span className="animate-spin">◌</span>
                          Updating...
                        </>

                      ) : (

                        <>
                          ↻ Update Blog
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
                📰
              </div>

              <h3 className="font-bold text-lg">
                No Blogs Found
              </h3>

              <p className={`text-sm mt-2 ${mutedStyle}`}>
                There are currently no blogs available.
              </p>

            </div>

          )}

        </div>

      </section>


      {/* FOOTER */}

      <div className={`mt-6 text-center text-xs ${mutedStyle}`}>
        © {new Date().getFullYear()} Infinia Admin Panel. All rights reserved.
      </div>

    </div>

  );

}