import React from "react";
import nofound from '../assets/App-Error.png'
import { Link } from "react-router";
const NofoundError = () => {
  return (
    <div className="max-w-[1200px] mx-auto p-4 ">
      <div>
        <img className="max-w-[300px] mx-auto" src={nofound} alt="" />
      </div>
      <div className="text-center my-3">
        <h1 className="text-4xl font-semibold">OPPS!! APP NOT FOUND</h1>
        <p className="text-gray-500">
          The App you are requesting is not found on our system.  please try another apps
        </p>
        <div className="my-4">
          <Link
            to={"/"}
            className="btn text-white bg-linear-to-r from-[#632ee3] to-[#9f62f2]"
          >
            Go Back!
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NofoundError;
