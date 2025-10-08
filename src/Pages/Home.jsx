import React from "react";
import playstore from "../assets/google-play-store-icon.png";
import appStore from "../assets/apple-app-store-icon.png";
import heroPng from '../assets/hero.png'
import { Link } from "react-router";

const Home = () => {
  return (
    <div className="max-w-[1200px] mx-auto ">
      <div className="text-center">
        <h1 className="text-3xl font-bold mt-7 mb-3.5">
          We Build <br />
          <span className="text-[#632ee3]">Productive</span> Apps
        </h1>
        <p className="text-gray-400">
          AtHERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. <br /> Our goal is to turn your
          ideas into digital experiences that truly make an impact.
        </p>
      </div>
      <div className="max-w-[350px] mx-auto my-5">
        <Link target="_blank" to={'https://play.google.com/store/apps?hl=en'} className="btn m-2  bg-white text-black border-[#e5e5e5]">
          <img className="w-5" src={playstore} alt="" /> Google Play
        </Link>
        <Link target="_blank" to={'https://www.apple.com/app-store/'} className="btn m-2 bg-white text-black border-[#e5e5e5]">
          <img className="w-5" src={appStore} alt="" /> App Store
        </Link>
      </div>
      <div className="max-w-[600px] mx-auto">
        <img className="w-full" src={heroPng} alt="" />
      </div>
    </div>
  );
};

export default Home;
