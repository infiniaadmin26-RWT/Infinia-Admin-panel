
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { API_BASE } from "../../config";

export default function AboutLast() {
  const [about, setAbout] = useState([]);

  const [loading, setLoading] = useState(false);
  const [savingId, setSavingId] = useState(null);

  const baseUrl = API_BASE;

  // Handle text changes for individual records
  const handleAboutChange = (e, index) => {
    const { name, value } = e.target;

    setAbout((prev) =>
      prev.map((item, i) =>
        i === index
          ? { ...item, [name]: value }
          : item
      )
    );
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

  // Handle image upload for an individual record
  const handleFileChange = async (e, index) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const url = await uploadToCloudinary(file);

    if (url) {
      setAbout((prev) =>
        prev.map((item, i) =>
          i === index
            ? { ...item, image: url }
            : item
        )
      );

      toast.success("Image uploaded successfully");
    }
  };

  // Fetch all About Last records
  const fetchAbout = async () => {
    setLoading(true);

    try {
      const response = await axios.get(
        `${baseUrl}/aboutlast`
      );

      const data = response.data.data;

      if (Array.isArray(data)) {
        setAbout(data);
      } else if (data) {
        setAbout([data]);
      } else {
        setAbout([]);
      }

    } catch (error) {
      console.error("Error fetching About Last:", error);
      toast.error("Unable to load About Last");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAbout();
  }, []);

  // Update one individual record
  const handleUpdate = async (index) => {
    const aboutItem = about[index];

    if (!aboutItem?._id) {
      toast.error("About Last record not found");
      return;
    }

    setSavingId(aboutItem._id);

    try {
      await axios.patch(
        `${baseUrl}/aboutlast/update/${aboutItem._id}`,
        aboutItem
      );

      toast.success("About Last updated successfully");

    } catch (error) {
      console.error("Error updating About Last:", error);
      toast.error("Something went wrong");
    } finally {
      setSavingId(null);
    }
  };

  return (
    <section className="bg-white rounded-2xl shadow-sm border border-indigo-100 overflow-hidden">

      {/* SECTION HEADER */}
      <div className="bg-slate-950 px-6 py-5">

        <p className="text-indigo-300 text-xs font-semibold tracking-widest uppercase">
          Section 03
        </p>

        <h2 className="text-xl font-bold text-white mt-1">
          About Last Section
        </h2>

        <p className="text-slate-400 text-sm mt-1">
          Manage the remaining content of your About page.
        </p>

      </div>


      {/* RECORDS */}
      <div className="p-6 space-y-6">

        {loading ? (
          <p className="text-center text-gray-500 py-8">
            Loading About Last...
          </p>
        ) : about.length === 0 ? (
          <p className="text-center text-gray-500 py-8">
            No About Last records found.
          </p>
        ) : (

          about.map((item, index) => (

            <div
              key={item._id || index}
              className="border border-gray-200 rounded-xl p-5 bg-gray-50"
            >

              {/* RECORD HEADING */}
              <div className="flex items-center justify-between mb-5">

                <h3 className="text-lg font-bold text-slate-800">
                  About Last #{index + 1}
                </h3>

                <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                  Record {index + 1}
                </span>

              </div>


              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* TITLE */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Title
                  </label>

                  <input
                    type="text"
                    name="title"
                    value={item.title || ""}
                    onChange={(e) =>
                      handleAboutChange(e, index)
                    }
                    placeholder="Enter title"
                    className="w-full p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400"
                  />
                </div>


                {/* IMAGE */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Image
                  </label>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      handleFileChange(e, index)
                    }
                    className="w-full p-3 border border-gray-300 rounded-xl text-sm"
                  />

                  {item.image && (
                    <div className="mt-3 flex items-center gap-3">

                      <img
                        src={item.image}
                        alt={`About Last ${index + 1}`}
                        className="w-20 h-20 object-cover rounded-xl border"
                      />

                      <a
                        href={item.image}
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
                    value={item.description || ""}
                    onChange={(e) =>
                      handleAboutChange(e, index)
                    }
                    placeholder="Enter description"
                    rows={5}
                    className="w-full p-3 border border-gray-300 rounded-xl outline-none resize-y focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400"
                  />

                </div>

              </div>


              {/* INDIVIDUAL UPDATE BUTTON */}
              <div className="flex justify-end mt-5 border-t border-gray-200 pt-5">

                <button
                  type="button"
                  onClick={() => handleUpdate(index)}
                  disabled={
                    savingId !== null ||
                    loading ||
                    !item._id
                  }
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-sm transition-all disabled:opacity-50"
                >
                  {savingId === item._id
                    ? "Updating..."
                    : `Update Record ${index + 1}`}
                </button>

              </div>

            </div>

          ))

        )}

      </div>

    </section>
  );
}
