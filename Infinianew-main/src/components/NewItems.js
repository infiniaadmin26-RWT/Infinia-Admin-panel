import React from "react";

// import data
import { newInStore } from "../data";

// import component
import NewItemsSlider from "./NewItemsSlider";
import { useApiFirst } from "../api";

const NewItems = () => {
  const offering = useApiFirst("/offering"); // edited from Admin > Offering
  const title = (offering && offering.title) || newInStore.title;
  const subtitle = (offering && offering.description) || newInStore.subtitle;
  const link = (offering && offering.buttonText) || newInStore.link;
  const icon = newInStore.icon;
  return (
    <section className=" ssm:mt-6 xl:mt-12 bg-[#212121]">
      <div className=" w-[100%]">
        <div className="flex flex-col lg:flex-row lg:p-5 justify-between">   
          {/* text */}
          <div className="flex md:flex-col items-baseline gap-x-6 mb-6 lg:mb-0  lg:w-[20%] 
          ">
          <h2 className="text-gray-100 font-extrabold text-4xl mb-4 max-w-[245px] ssm:ml-6 ">{title}</h2>
          <p className="max-w-[245px] lg:mb-12 " style={{color: 'white'}}>{subtitle}</p>
          <div className="hidden lg:flex items-center border-2 p-2 ml-2 bg-orange-500 rounded-md" style={offering && offering.buttonColor ? { backgroundColor: offering.buttonColor } : undefined}>
            <a className=" border-primary lg:items-center font-medium transition-all" href="#">{link}</a>
            <div className="text-3xl">
              {icon}
            </div>
          </div>
         
          </div>
           {/* slider */}
           <div className="lg:w-[75%] xl:w-[70%] lg:right-24 ">
        <NewItemsSlider />
           </div>
        </div> 
      </div>
    </section>
  );
};

export default NewItems;