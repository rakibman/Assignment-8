import React, { useState } from "react";
import { useEffect} from "react";
import { Link, useParams } from "react-router";
import dawnloadimg from "../assets/icon-downloads.png";
import starimg from "../assets/icon-ratings.png";
import reviewimg from "../assets/icon-review.png";
import Chart from "../Components/Others/Chart";
import { buttonCtl, updateApps } from "../Utills/LocalStorage";
import { ToastContainer, toast } from "react-toastify";
import ErrorPage from "./ErrorPage";
import useData from "../Utills/useData";

const AppsDetels = () => {
  const { id } = useParams();
  const { apps } = useData();

  const app = apps.find((a) => String(a.id) === id);
  const [exist, setExist] = useState(false);
  useEffect(() => {
    const appe = localStorage.getItem("installed");
    const appes = JSON.parse(appe);
    const findApp = appes.find(a=> a.id == id)
    if(findApp){
      setExist(true)
    }
    console.log(findApp);
  }, [id]);
  const handelInstall = (app) => {
    
    // console.log(lcData);
    updateApps(app);
    toast("Apps Installed");
    const inst = buttonCtl();
  
    setExist(true)
  };
  return !app ? (
    <ErrorPage></ErrorPage>
  ) : (
    <div className="max-w-[1200px] mx-auto px-4">
      <div className=" my-3 flex gap-9 border-b-2 border-gray-400">
        <div className="max-w-1/3">
          <img className="w-[250px] rounded-xl" src={app?.image} alt="" />
        </div>
        <div className="w-full">
          <h1 className="text-3xl font-bold">{app?.title}</h1>
          <h3 className="text-gray-600">
            Developed by{" "}
            <span className="text-[#632ee3] font-semibold">
              {app?.companyName}
            </span>
          </h3>
          <hr className="text-gray-400 mt-4" />

          <div className="flex gap-6 my-3.5">
            <div>
              <img src={dawnloadimg} alt="" />
              <p>Dawnloads</p>
              <h1 className="text-3xl font-bold">{app?.downloads}M</h1>
            </div>
            <div>
              <img src={starimg} alt="" />
              <p>Average Ratings</p>
              <h1 className="text-3xl font-bold">{app?.ratingAvg}</h1>
            </div>
            <div>
              <img src={reviewimg} alt="" />
              <p>Total Reviews</p>
              <h1 className="text-3xl font-bold">{app?.reviews}K</h1>
            </div>
          </div>
          <Link
            disabled={exist}
            onClick={() => {
              handelInstall(app), buttonCtl(app);
            }}
            className="btn btn-success my-4"
          >
            {!exist ? `Install Now (${app?.size} MB)` : "installed"}
          </Link>
          <ToastContainer />
        </div>
      </div>
      <div className="h-[400px]">
        <Chart app={app}></Chart>
      </div>
      <div>
        <h3 className="text-xl my-7">Decription</h3>
        <p>{app?.description}</p>
      </div>
    </div>
  );
};

export default AppsDetels;
