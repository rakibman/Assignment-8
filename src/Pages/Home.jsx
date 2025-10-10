import React from "react";
import playstore from "../assets/google-play-store-icon.png";
import appStore from "../assets/apple-app-store-icon.png";
import heroPng from "../assets/hero.png";
import { Link } from "react-router";
import AppsCard from "../Components/Others/AppsCard";
import useData from "../Utills/useData";
import SkeletonLoader from "../Components/Others/SkeletonLoader";

const Home = () => {
  const { apps, loading } = useData();
  const slicedApp = apps.slice(0, 8);
  return (
    <>
      {loading ? (
        <SkeletonLoader count={8} />
      ) : (
        <div className="max-w-[1280px] mx-auto">
          {/* Taitle section  */}
          <div className="text-center px-4">
            <h1 className="text-3xl font-bold mt-7 mb-3.5">
              We Build <br />
              <span className="text-[#632ee3]">Productive</span> Apps
            </h1>
            <p className="text-gray-500">
              AtHERO.IO, we craft innovative apps designed to make everyday life
              simpler, smarter, and more exciting. <br /> Our goal is to turn
              your ideas into digital experiences that truly make an impact.
            </p>
          </div>
          {/* button section  */}
          <div className="max-w-[350px] mx-auto my-5 px-3">
            <Link
              target="_blank"
              to={"https://play.google.com/store/apps?hl=en"}
              className="btn m-2  bg-white text-black border-[#e5e5e5]"
            >
              <img className="w-5" src={playstore} alt="" /> Google Play
            </Link>
            <Link
              target="_blank"
              to={"https://www.apple.com/app-store/"}
              className="btn m-2 bg-white text-black border-[#e5e5e5]"
            >
              <img className="w-5" src={appStore} alt="" /> App Store
            </Link>
          </div>
          {/* Hero section  */}
          <div className="max-w-[600px] mx-auto px-3">
            <img className="w-full" src={heroPng} alt="" />
          </div>
          {/* Trusted section  */}
          <div className="bg-linear-to-r from-[#632ee3] to-[#9f62f2] text-white text-center py-7">
            <h1 className="text-3xl font-bold">
              Trusted by Millions, Built for You
            </h1>
            <div className="grid md:grid-cols-3 ">
              <div className="text-center my-2">
                <p className="text-gray-300">Total Downloads</p>
                <h1 className="text-5xl font-bold">29.6M</h1>
                <p className="text-gray-300">21% more than last month</p>
              </div>
              <div className="text-center my-2">
                <p className="text-gray-300">Total Reviews</p>
                <h1 className="text-5xl font-bold">906K</h1>
                <p className="text-gray-300">46% more than last month</p>
              </div>
              <div className="text-center my-2">
                <p className="text-gray-300">Total Downloads</p>
                <h1 className="text-5xl font-bold">29.6M</h1>
                <p className="text-gray-300">21% more than last month</p>
              </div>
            </div>
          </div>
          <div className="max-w-[1200px] mx-auto text-center">
            <div className="my-3.5">
              <h1 className="text-2xl font-bold">Trending Apps</h1>
              <p className="text-gray-500">
                Explore All Trending Apps on the Market developed by us
              </p>
            </div>
            <div>
              <div className="grid md:grid-cols-4 ">
                {slicedApp.map((p) => (
                  <AppsCard key={p.id} p={p}></AppsCard>
                ))}
              </div>
            </div>
            <div className="text-center my-4">
              <Link
                to={"/apps"}
                className=" btn bg-linear-to-r from-[#632ee3] to-[#9f62f2] "
              >
                {" "}
                Show All
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Home;
