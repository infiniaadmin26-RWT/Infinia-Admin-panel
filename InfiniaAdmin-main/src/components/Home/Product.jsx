
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

export default function Product({ darkMode }) {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const baseUrl = "https://infiniaback.onrender.com";


  // FETCH PRODUCTS

  const fetchProduct = async () => {

    try {

      setLoading(true);

      const response = await axios.get(`${baseUrl}/product`);

      setProducts(response.data.data || []);

    } catch (error) {

      console.error("Error fetching products:", error);

      toast.error("Failed to fetch products!");

    } finally {

      setLoading(false);

    }

  };


  // EDIT PRODUCT

  const handleUpdateProduct = (product) => {

    if (product) {

      navigate("/productedit", {
        state: { product }
      });

    } else {

      toast.error("Product transfer failed!");

    }

  };


  // FETCH DATA ON PAGE LOAD

  useEffect(() => {

    fetchProduct();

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


  // LOADING SCREEN

  if (loading) {

    return (

      <div className={`min-h-screen flex items-center justify-center ${pageStyle}`}>

        <div className="text-center">

          <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>

          <p className={mutedStyle}>
            Loading Products...
          </p>

        </div>

      </div>

    );

  }


  return (

    <div className={`min-h-screen w-full p-4 md:p-6 lg:p-8 transition-colors duration-300 ${pageStyle}`}>

      <Toaster position="top-right" />


      {/* PRODUCT SECTION */}

      <section className={`${cardStyle} border rounded-2xl shadow-sm overflow-hidden`}>


        {/* SECTION HEADER */}

        <div className="px-5 md:px-7 py-5 border-b border-inherit flex items-center justify-between gap-3">

          <div className="flex items-center gap-3">

            <div className="w-11 h-11 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center text-2xl">
              🛍️
            </div>

            <div>

              <h2 className="text-lg md:text-xl font-bold">
                Product Management
              </h2>

              <p className={`text-xs mt-1 ${mutedStyle}`}>
                View, manage and update your products.
              </p>

            </div>

          </div>


          {/* PRODUCT COUNT */}

          <span className={`text-xs px-3 py-2 rounded-lg font-semibold ${
            darkMode
              ? "bg-indigo-500/10 text-indigo-400"
              : "bg-indigo-50 text-indigo-600"
          }`}>
            Total Products: {products.length}
          </span>

        </div>


        {/* PRODUCT CARDS */}

        <div className="p-5 md:p-7">

          {products.length > 0 ? (

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

              {products.map((item, index) => (

                <div
                  key={item._id}
                  className={`group rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                    darkMode
                      ? "bg-slate-800/60 border-slate-700 hover:border-indigo-500/50"
                      : "bg-slate-50 border-slate-200 hover:border-indigo-300"
                  }`}
                >


                  {/* PRODUCT IMAGE */}

                  <div className={`h-48 w-full flex items-center justify-center overflow-hidden ${
                    darkMode
                      ? "bg-slate-900"
                      : "bg-slate-100"
                  }`}>

                    {item.image ? (

                      <img
                        src={item.image}
                        alt={item.title || "Product"}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                    ) : (

                      <div className="text-center">

                        <div className="text-5xl mb-2">
                          🛍️
                        </div>

                        <p className={`text-sm ${mutedStyle}`}>
                          No image available
                        </p>

                      </div>

                    )}

                  </div>


                  {/* PRODUCT INFORMATION */}

                  <div className="p-5">


                    {/* PRODUCT NUMBER */}

                    <div className="flex items-center justify-between mb-3">

                      <span className={`text-xs px-3 py-1.5 rounded-lg font-semibold ${
                        darkMode
                          ? "bg-indigo-500/10 text-indigo-400"
                          : "bg-indigo-50 text-indigo-600"
                      }`}>
                        Product #{index + 1}
                      </span>

                      <span className={`text-xs ${mutedStyle}`}>
                        ID: {item._id?.slice(-5)}
                      </span>

                    </div>


                    {/* PRODUCT TITLE */}

                    <h3 className="font-bold text-base md:text-lg mb-4 line-clamp-2 min-h-[48px]">

                      {item.title || "Untitled Product"}

                    </h3>


                    {/* EDIT BUTTON */}

                    <button
                      type="button"
                      onClick={() => handleUpdateProduct(item)}
                      className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 shadow-lg shadow-indigo-500/20 transition-all duration-300 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                    >

                      ✏️ Edit Product

                    </button>


                  </div>

                </div>

              ))}

            </div>

          ) : (

            /* EMPTY PRODUCTS */

            <div className={`p-12 text-center rounded-xl border border-dashed ${
              darkMode
                ? "border-slate-700"
                : "border-slate-300"
            }`}>

              <div className="text-5xl mb-4">
                🛍️
              </div>

              <h3 className="font-bold text-lg">
                No Products Found
              </h3>

              <p className={`text-sm mt-2 ${mutedStyle}`}>
                There are currently no products available.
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
