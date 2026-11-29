import React, { useState } from 'react'

// import swiper react component
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "../slider.css";
import styled from 'styled-components';
// import required modules
import { Navigation, Pagination, Autoplay } from "swiper";

const SubProduct = ({ products }) => {
    const [hoverOn, setHoverOn] = useState(false);
    const setHoverHandler = () => {
        setHoverOn(true);
    }

    const { image, image1, image2, name, point1, point2, point3 } = products;
    // From API (Admin > Ecomagix): products.images (urls) + products.points (strings)
    const imgs = products.images && products.images.length
      ? products.images
      : [image, image1, image2].filter(Boolean).map((i) => i.type);
    const pts = products.points && products.points.length
      ? products.points
      : [point1, point2, point3].filter(Boolean);
    return (
        <div>
            <DIV
                onMouseEnter={() => setHoverHandler()}
                onMouseLeave={() => setHoverOn(false)}
                className="w-full max-w-[290px] h-[430px] text-left"
            // key={index}
            >
                <Swiper
                    modules={[Navigation, Autoplay]}
                    // navigation={true}
                    autoplay={true}
                    // pagination={{ clickable: true }}
                    className="border-2 border-orange-300 hover:cursor-pointer hover:border-accent rounded-[18px] w-full max-w-[285px] h-full max-h-[292px] flex items-center justify-center mb-[15px] relative transition"
                >
                    <div className=" " >
                        {
                            hoverOn && imgs.length > 1 ? (
                                <>
                                    {imgs.map((src, i) => (
                                        <SwiperSlide key={i}>
                                            <div className="flex justify-center lg:h-[100%] items-center ">
                                                <img className="ssm:mt-10" src={src} alt="" />
                                            </div>
                                        </SwiperSlide>
                                    ))}
                                </>
                            ) : (<SwiperSlide>
                                <div className="flex justify-center lg:h-[100%] items-center ">
                                    <img className="ssm:mt-10" src={imgs[0]} alt="" />
                                </div>
                            </SwiperSlide>)
                        }
                    </div>
                </Swiper>

                <div className="font-semibold lg:text-xl gap-5">{name}</div>
                <div className="items-center gap-x-3">
                    {pts.map((pt, i) => (
                        <div key={i} className={i === 0 ? undefined : "text-[15px] text-gray"}>{i + 1}){pt}</div>
                    ))}
                </div>
            </DIV>
        </div>
    )
}

export default SubProduct


const DIV = styled.div`


  @media only screen and (max-width: 499px) {
    /* .image_sliding_eco{
      margin-top: 100px;
  } */
}

  /* Mobile Devices (portrait and landscape) */
  @media only screen and (min-width: 500px) and (max-width: 768px) {
   
  }

  /* Tablet Devices */
  @media only screen and (min-width: 769px) and (max-width: 1024px) {
    
  }
  @media only screen and (min-width: 1025px) and (max-width: 1299px) {
    
  } 


`