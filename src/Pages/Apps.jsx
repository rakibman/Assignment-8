import React, { useState } from "react";
import AppsCard from "../Components/Others/AppsCard";
import NofoundError from "./NofoundError";
import useData from "../Utills/useData";
import SkeletonLoader from "../Components/Others/SkeletonLoader";

const Apps = () => {
  const { apps, loading } = useData();
  const [search, setSearch] = useState("");
  const term = search.trim().toLocaleLowerCase();

  const searchApps = term
    ? apps.filter((app) => app.title.toLocaleLowerCase().includes(term))
    : apps;
  return (
    <>
      {loading ? (
        <SkeletonLoader count={20} />
      ) : (
        <div className="max-w-[1200px] mx-auto px-3 my-4">
          <div className="text-center my-5">
            <h1 className="text-3xl font-bold">Our All Applications</h1>
            <p className="text-gray-400">
              Explore All Apps on the Market developed by us. We code for
              Millions
            </p>
          </div>
          <div className="flex justify-between items-center my-4">
            <h1 className="font-bold">({searchApps.length}) Apps Found</h1>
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
              <input
                onChange={(e) => setSearch(e.target.value)}
                type="search"
                placeholder="Search Product"
              />
            </label>
          </div>
          {searchApps.length === 0 ? (
            <NofoundError></NofoundError>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {searchApps.map((p) => (
                <AppsCard key={p.id} p={p} />
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default Apps;
