import { useEffect, useState } from "react";
import { loadApps, romeveFromInstall } from "../Utills/LocalStorage";
import NofoundError from "./NofoundError";
import InsTalledApp from "../Components/Others/InsTalledApp";
import { ToastContainer, toast } from "react-toastify";
import SkeletonLoader from "../Components/Others/SkeletonLoader";

const Installation = () => {
  const [installedapp, setInstalledapp] = useState(() => loadApps());
  const [sortApps, setSortApps] = useState("none");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, []);

  const handelRemove = (id) => {
    toast("Apps Installed");
    romeveFromInstall(id);
    setInstalledapp((prev) => prev.filter((a) => a.id !== id));
  };

  if (!installedapp.length) return <NofoundError></NofoundError>;

  const sortedApps = () => {
    if (sortApps === "size-asc") {
      return [...installedapp].sort((a, b) => a.size - b.size);
    } else if (sortApps === "size-desc") {
      return [...installedapp].sort((a, b) => b.size - a.size);
    } else {
      return installedapp;
    }
  };
  return (
    <>
      {loading ? (
        <SkeletonLoader />
      ) : (
        <div className="max-w-[1200px] mx-auto p-4">
        <div>
          <div className="text-center my-5">
            <h1 className="text-3xl font-bold">Your Installed Apps</h1>
            <p className="text-gray-500">
              Explore All Trending Apps on the Market developed by us
            </p>
          </div>
          <div className="flex justify-between">
            <h1 className="font-semibold">{installedapp.length} Apps Found</h1>
            <label className="from-control w-full max-w-xs">
              <select
                className="select select-bordered"
                value={sortApps}
                onChange={(e) => setSortApps(e.target.value)}
              >
                <option value="none">Sort By Size</option>
                <option value="size-asc">Low-&gt;High</option>
                <option value="size-desc">High-&gt;Low</option>
              </select>
            </label>
          </div>
        </div>
        <div className="">
          {sortedApps().map((p) => (
            <InsTalledApp
              handelRemove={handelRemove}
              key={p.id}
              p={p}
            ></InsTalledApp>
          ))}
        </div>
        <ToastContainer />
      </div>
      )}
      
    </>
  );
};

export default Installation;
