import React from "react";
import useData from "../useData.js/useData";
import AppsCard from "../Components/AppsCard";

const Apps = () => {
  const apps = useData();
//   console.log(apps);
  return (
    <div className="max-w-[1200px] mx-auto px-3 my-4">
      <div className="text-center my-5">
        <h1 className="text-3xl font-bold">Our All Applications</h1>
        <p className="text-gray-400">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>
      <div className="flex justify-between items-center my-4">
        <h1 className="font-bold">({apps.length}) Apps Found</h1>
        <label className="input">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input type="search" required placeholder="Search" />
        </label>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4">
        {
            apps.map(p=> <AppsCard key={p.id} p={p}></AppsCard>)
        }
      </div>
    </div>
  );
};

export default Apps;
