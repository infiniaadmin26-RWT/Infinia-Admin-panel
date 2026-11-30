
import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";

export default function Event({ darkMode }) {

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState({});
  const [uploading, setUploading] = useState({});

  const baseUrl = "https://infiniaback.onrender.com";
  // const baseUrl = "http://localhost:8080";


  // FETCH EVENTS

  const fetchEvents = async () => {
    try {

      setLoading(true);

      const response = await axios.get(baseUrl + "/events");

      setEvents(response.data.data || []);

    } catch (error) {

      console.error("Error fetching events:", error);
      toast.error("Unable to fetch events!");

    } finally {

      setLoading(false);

    }
  };


  // HANDLE EVENT CHANGE

  const handleEventChange = (index, e) => {

    const { name, value } = e.target;

    setEvents((prevEvents) => {

      const updatedEvents = [...prevEvents];

      updatedEvents[index] = {
        ...updatedEvents[index],
        [name]: value
      };

      return updatedEvents;

    });

  };


  // HANDLE NESTED EVENT CHANGE

  const handleNestedEvent = (index, e) => {

    const { name, value } = e.target;

    setEvents((prevEvents) => {

      const updatedEvents = [...prevEvents];

      const currentEvent = updatedEvents[index];

      updatedEvents[index] = {
        ...currentEvent,

        events: [
          {
            ...(currentEvent.events?.[0] || {}),
            [name]: value
          },

          ...(currentEvent.events?.slice(1) || [])
        ]
      };

      return updatedEvents;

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

    if (!file.type.startsWith("image/")) {

      toast.error("Please select a valid image!");

      e.target.value = "";

      return;

    }

    const eventId = events[index]._id;

    setUploading((prev) => ({
      ...prev,
      [eventId]: true
    }));

    try {

      const url = await uploadToCloudinary(file);

      if (url) {

        setEvents((prevEvents) => {

          const updatedEvents = [...prevEvents];

          const currentEvent = updatedEvents[index];

          updatedEvents[index] = {
            ...currentEvent,

            events: [
              {
                ...(currentEvent.events?.[0] || {}),
                image: url
              },

              ...(currentEvent.events?.slice(1) || [])
            ]
          };

          return updatedEvents;

        });

        toast.success("Event image uploaded successfully!");

      }

    } finally {

      setUploading((prev) => ({
        ...prev,
        [eventId]: false
      }));

      e.target.value = "";

    }

  };


  // UPDATE EVENT

  const handleUpdate = async (index) => {

    const event = events[index];

    if (!event) {

      toast.error("Event not found!");

      return;

    }

    try {

      setSaving((prev) => ({
        ...prev,
        [event._id]: true
      }));

      const response = await axios.patch(
        `${baseUrl}/events/update/${event._id}`,
        event
      );

      if (response.status === 200) {

        toast.success("Event updated successfully!");

      } else {

        toast.error("Failed to update event!");

      }

    } catch (error) {

      toast.error("Something went wrong!");

      console.error("Event Update Error:", error);

    } finally {

      setSaving((prev) => ({
        ...prev,
        [event._id]: false
      }));

    }

  };


  // FETCH DATA ON PAGE LOAD

  useEffect(() => {

    fetchEvents();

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
            Loading Events...
          </p>

        </div>

      </div>

    );

  }


  return (

    <div className={`min-h-screen w-full p-4 md:p-6 lg:p-8 transition-colors duration-300 ${pageStyle}`}>

      <Toaster position="top-right" />


      {/* EVENT SECTION */}

      <section className={`${cardStyle} border rounded-2xl shadow-sm overflow-hidden`}>


        {/* SECTION HEADER */}

        <div className="px-5 md:px-7 py-5 border-b border-inherit flex items-center gap-3">

          <div className="w-11 h-11 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center text-2xl">
            🎉
          </div>

          <div>

            <h2 className="text-lg md:text-xl font-bold">
              Event Management
            </h2>

            <p className={`text-xs mt-1 ${mutedStyle}`}>
              Edit event details, update images and manage descriptions.
            </p>

          </div>

        </div>


        {/* EVENT CARDS */}

        <div className="p-5 md:p-7">

          {events.length > 0 ? (

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

              {events.map((event, index) => (

                <div
                  key={event._id}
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
                        🎉
                      </div>

                      <div>

                        <h3 className="font-bold text-base">
                          Event {index + 1}
                        </h3>

                        <p className={`text-xs ${mutedStyle}`}>
                          Event Information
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


                  {/* EVENT TITLE */}

                  <div className="mb-5">

                    <label className="block text-sm font-semibold mb-2">
                      📌 Event Title
                    </label>

                    <input
                      type="text"
                      name="title"
                      placeholder="Enter event title"
                      className={inputStyle}
                      value={event.title || ""}
                      onChange={(e) => handleEventChange(index, e)}
                    />

                  </div>


                  {/* EVENT DESCRIPTION */}

                  <div className="mb-5">

                    <label className="block text-sm font-semibold mb-2">
                      📄 Event Description
                    </label>

                    <textarea
                      name="description"
                      rows="5"
                      placeholder="Enter event description"
                      className={`${inputStyle} resize-y`}
                      value={event.events?.[0]?.description || ""}
                      onChange={(e) => handleNestedEvent(index, e)}
                    />

                    <p className={`text-xs text-right mt-1 ${mutedStyle}`}>
                      {event.events?.[0]?.description?.length || 0} characters
                    </p>

                  </div>


                  {/* EVENT IMAGE */}

                  <div className="mb-5">

                    <label className="block text-sm font-semibold mb-3">
                      🖼️ Event Cover Image
                    </label>


                    {/* IMAGE PREVIEW */}

                    <div className={`w-full h-48 rounded-xl border overflow-hidden flex items-center justify-center mb-4 ${
                      darkMode
                        ? "bg-slate-900 border-slate-700"
                        : "bg-slate-100 border-slate-200"
                    }`}>

                      {event.events?.[0]?.image ? (

                        <img
                          src={event.events[0].image}
                          alt={event.title || "Event Cover"}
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

                    {event.events?.[0]?.image && (

                      <a
                        href={event.events[0].image}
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

                      {uploading[event._id]
                        ? "Uploading Image..."
                        : "📤 Choose New Image"}

                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        disabled={uploading[event._id]}
                        onChange={(e) => handleFileChange(index, e)}
                      />

                    </label>

                  </div>


                  {/* UPDATE BUTTON */}

                  <div className="pt-4 border-t border-inherit">

                    <button
                      type="button"
                      className={`${buttonStyle} w-full`}
                      onClick={() => handleUpdate(index)}
                      disabled={
                        saving[event._id] ||
                        uploading[event._id]
                      }
                    >

                      {saving[event._id] ? (

                        <>
                          <span className="animate-spin">◌</span>
                          Updating...
                        </>

                      ) : (

                        <>
                          ↻ Update Event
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
                🎉
              </div>

              <h3 className="font-bold text-lg">
                No Events Found
              </h3>

              <p className={`text-sm mt-2 ${mutedStyle}`}>
                There are currently no events available.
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
