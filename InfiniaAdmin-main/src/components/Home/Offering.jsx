import axios from "axios";
import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

const Offering = ({ darkMode }) => {

  const [data, setData] = useState({
    description: "",
    images: [],
    title: "",
    buttonText: "",
    buttonColor: "",
  });

  const [imgArr, setImgArr] = useState([]);
  const [popupVisible, setPopupVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [newImageName, setNewImageName] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState({});

  // FETCH OFFERING DATA

  const fetchHero = async () => {
    try {
      const res = await axios.get(
        "https://infinia-backend.onrender.com/offering"
      );

      const offeringData = res.data.data[0];

      setData(offeringData);
      setImgArr(offeringData.images || []);

    } catch (error) {
      console.log(error.message);
      toast.error("Unable to fetch offering data!");
    } finally {
      setLoading(false);
    }
  };


  // HANDLE INPUT CHANGE

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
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

      console.error("Error uploading to Cloudinary:", error);
      toast.error("Error uploading image");

      return null;
    }
  };


  // HANDLE IMAGE CHANGE

  const handleFileChange = async (e, index) => {

    const file = e.target.files[0];

    if (!file) return;

    setUploading((prev) => ({
      ...prev,
      [index]: true,
    }));

    try {

      const url = await uploadToCloudinary(file);

      if (url) {

        setImgArr((prevArr) => {

          const updatedArr = [...prevArr];

          updatedArr[index] = {
            ...updatedArr[index],
            url,
          };

          return updatedArr;
        });

        toast.success("Image uploaded successfully!");
      }

    } finally {

      setUploading((prev) => ({
        ...prev,
        [index]: false,
      }));

      e.target.value = "";
    }
  };


  // UPDATE OFFERING DATA

  const handleUpdate = async () => {

    if (!data._id) {
      toast.error("Offering data not found!");
      return;
    }

    try {

      setSaving(true);

      const updatedData = {
        ...data,
        images: imgArr,
      };

      const res = await axios.put(
        `https://infiniaback.onrender.com/offering/update/${data._id}`,
        updatedData
      );

      toast.success("Offering updated successfully!");

    } catch (error) {

      toast.error("Something went wrong!");
      console.log(error.message);

    } finally {

      setSaving(false);
    }
  };


  // IMAGE PREVIEW

  const handleImageClick = (image, index) => {

    setSelectedImage({
      ...image,
      index,
    });

    setNewImageName(image.name || "");
    setPopupVisible(true);
  };


  // CLOSE POPUP

  const handlePopupClose = () => {

    setPopupVisible(false);
    setSelectedImage(null);
    setNewImageName("");
  };


  // IMAGE NAME CHANGE

  const handleImageNameChange = (e) => {
    setNewImageName(e.target.value);
  };


  // UPDATE IMAGE NAME

  const handleImageUpdate = () => {

    if (selectedImage) {

      setImgArr((prevArr) => {

        const updatedArr = prevArr.map((img, idx) =>

          idx === selectedImage.index
            ? { ...img, name: newImageName }
            : img

        );

        return updatedArr;
      });

      handlePopupClose();

      toast.success("Image name updated!");
    }
  };


  useEffect(() => {
    fetchHero();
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
            Loading offering data...
          </p>

        </div>

      </div>
    );
  }


  return (

    <div className={`min-h-screen w-full p-4 md:p-6 lg:p-8 transition-colors duration-300 ${page}`}>

      <Toaster position="top-right" />


      {/* OFFERING SECTION */}

      <section className={`${card} border rounded-2xl shadow-sm overflow-hidden`}>

        {/* SECTION HEADER */}

        <div className="px-5 md:px-7 py-5 border-b border-inherit flex items-center gap-3">

          <div className="w-11 h-11 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center text-2xl">
            ✨
          </div>

          <div>

            <h2 className="text-lg md:text-xl font-bold">
              Offering Section
            </h2>

            <p className={`text-xs mt-1 ${muted}`}>
              Manage your products, services and offering details.
            </p>

          </div>

        </div>


        {/* OFFERING FORM */}

        <div className="p-5 md:p-7">

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">


            {/* TITLE */}

            <div>

              <label className="block text-sm font-semibold mb-3">
                📄 Offering Title
              </label>

              <input
                type="text"
                name="title"
                placeholder="Enter offering title"
                className={inputStyle}
                value={data.title || ""}
                onChange={handleChange}
              />

            </div>


            {/* DESCRIPTION */}

            <div>

              <label className="block text-sm font-semibold mb-3">
                📝 Description
              </label>

              <textarea
                name="description"
                rows="4"
                placeholder="Enter offering description"
                className={`${inputStyle} resize-none`}
                value={data.description || ""}
                onChange={handleChange}
              />

            </div>


            {/* BUTTON TEXT */}

            <div>

              <label className="block text-sm font-semibold mb-3">
                🖱️ Button Text
              </label>

              <input
                type="text"
                name="buttonText"
                placeholder="Enter button text"
                className={inputStyle}
                value={data.buttonText || ""}
                onChange={handleChange}
              />

              <div className={`mt-4 p-4 rounded-xl border border-dashed ${
                darkMode
                  ? "border-slate-700 bg-slate-800/50"
                  : "border-slate-300 bg-slate-50"
              }`}>

                <p className={`text-xs mb-3 ${muted}`}>
                  Button Preview
                </p>

                <button
                  type="button"
                  style={{
                    backgroundColor: data.buttonColor || "#4f46e5",
                  }}
                  className="px-5 py-2 rounded-lg text-sm font-semibold text-white cursor-pointer"
                >
                  {data.buttonText || "Button Preview"}
                </button>

              </div>

            </div>


            {/* BUTTON COLOR */}

            <div>

              <label className="block text-sm font-semibold mb-3">
                🎨 Button Color
              </label>

              <div className="flex gap-3">

                <input
                  type="color"
                  name="buttonColor"
                  value={
                    /^#[0-9A-Fa-f]{6}$/.test(data.buttonColor)
                      ? data.buttonColor
                      : "#4f46e5"
                  }
                  onChange={handleChange}
                  className="h-12 w-16 rounded-lg border border-slate-300 cursor-pointer"
                />

                <input
                  type="text"
                  name="buttonColor"
                  placeholder="#4f46e5"
                  className={inputStyle}
                  value={data.buttonColor || ""}
                  onChange={handleChange}
                />

              </div>

            </div>


            {/* ACTION */}

            <div>

              <label className="block text-sm font-semibold mb-3">
                ⚡ Action
              </label>

              <div className={`p-5 rounded-xl border ${
                darkMode
                  ? "bg-slate-800/50 border-slate-700"
                  : "bg-slate-50 border-slate-200"
              }`}>

                <div className="text-3xl mb-3">
                  🚀
                </div>

                <p className={`text-xs mb-4 ${muted}`}>
                  Save all your offering section changes.
                </p>

                <button
                  className={`${buttonStyle} w-full`}
                  onClick={handleUpdate}
                  disabled={saving}
                >

                  {saving ? "Updating..." : "↻ Update Offering"}

                </button>

              </div>

            </div>

          </div>


          {/* IMAGE MANAGEMENT */}

          <div className="mt-10">

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">

              <div>

                <h3 className="text-lg font-bold">
                  🖼️ Image Management
                </h3>

                <p className={`text-xs mt-1 ${muted}`}>
                  Click on an image to edit its name or upload a replacement.
                </p>

              </div>

              <span className={`text-xs font-semibold px-4 py-2 rounded-lg ${
                darkMode
                  ? "bg-indigo-500/10 text-indigo-400"
                  : "bg-indigo-50 text-indigo-600"
              }`}>
                {imgArr.length} Images
              </span>

            </div>


            {/* IMAGE CARDS */}

            {imgArr.length > 0 ? (

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">

                {imgArr.map((item, index) => (

                  <div
                    key={index}
                    className={`rounded-2xl border overflow-hidden group transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                      darkMode
                        ? "bg-slate-800 border-slate-700"
                        : "bg-white border-slate-200"
                    }`}
                  >

                    {/* IMAGE */}

                    <div
                      className="relative h-48 overflow-hidden bg-slate-200 cursor-pointer"
                      onClick={() => handleImageClick(item, index)}
                    >

                      <img
                        src={item.url}
                        alt={item.name || `Offering ${index + 1}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">

                        <span className="text-white opacity-0 group-hover:opacity-100 text-sm font-semibold">
                          ✏️ Edit Image
                        </span>

                      </div>

                    </div>


                    {/* IMAGE DETAILS */}

                    <div className="p-4">

                      <h4 className="font-semibold text-sm truncate mb-3">
                        {item.name || `Offering Image ${index + 1}`}
                      </h4>

                      <label className={`flex items-center justify-center gap-2 p-3 rounded-xl text-sm font-medium border cursor-pointer transition-all duration-300 ${
                        darkMode
                          ? "bg-slate-700 border-slate-600 hover:bg-slate-600"
                          : "bg-slate-50 border-slate-200 hover:bg-indigo-50 hover:border-indigo-300"
                      }`}>

                        {uploading[index] ? (
                          "Uploading..."
                        ) : (
                          <>📤 Replace Image</>
                        )}

                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          disabled={uploading[index]}
                          onChange={(e) => handleFileChange(e, index)}
                        />

                      </label>

                    </div>

                  </div>

                ))}

              </div>

            ) : (

              <div className={`p-10 text-center rounded-xl border border-dashed ${
                darkMode
                  ? "border-slate-700"
                  : "border-slate-300"
              }`}>

                <p className={muted}>
                  No offering images available.
                </p>

              </div>

            )}

          </div>


          {/* BOTTOM UPDATE BUTTON */}

          <div className="mt-8 flex justify-end">

            <button
              className={`${buttonStyle} w-full sm:w-auto sm:min-w-52`}
              onClick={handleUpdate}
              disabled={saving}
            >
              {saving ? "Updating..." : "↻ Save All Changes"}
            </button>

          </div>

        </div>

      </section>


      {/* IMAGE EDIT POPUP */}

      {popupVisible && selectedImage && (

        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">

          <div className={`w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden border ${
            darkMode
              ? "bg-slate-900 border-slate-700 text-white"
              : "bg-white border-slate-200 text-slate-900"
          }`}>

            {/* POPUP HEADER */}

            <div className="p-5 border-b border-inherit flex items-center justify-between">

              <div>

                <h3 className="text-lg font-bold">
                  Edit Image
                </h3>

                <p className={`text-xs mt-1 ${muted}`}>
                  Update your offering image details.
                </p>

              </div>

              <button
                onClick={handlePopupClose}
                className="text-xl cursor-pointer hover:text-red-500 transition-colors"
              >
                ✕
              </button>

            </div>


            {/* POPUP CONTENT */}

            <div className="p-5">

              <img
                src={selectedImage.url}
                alt="Selected"
                className="w-full h-64 object-cover rounded-xl mb-5"
              />


              <label className="block text-sm font-semibold mb-3">
                Image Name
              </label>

              <input
                type="text"
                placeholder="Enter new image name"
                value={newImageName}
                onChange={handleImageNameChange}
                className={inputStyle}
              />


              {/* POPUP BUTTONS */}

              <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">

                <button
                  className={`px-5 py-3 rounded-xl text-sm font-semibold border cursor-pointer transition-all ${
                    darkMode
                      ? "border-slate-700 hover:bg-slate-800"
                      : "border-slate-300 hover:bg-slate-100"
                  }`}
                  onClick={handlePopupClose}
                >
                  Cancel
                </button>

                <button
                  className={buttonStyle}
                  onClick={handleImageUpdate}
                >
                  ✓ Update Name
                </button>

              </div>

            </div>

          </div>

        </div>

      )}


      {/* FOOTER */}

      <div className={`mt-6 text-center text-xs ${muted}`}>
        © {new Date().getFullYear()} Infinia Admin Panel. All rights reserved.
      </div>

    </div>

  );
};

export default Offering;