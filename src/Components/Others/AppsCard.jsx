import React from "react";
import { Link } from "react-router";

const AppsCard = ({ p }) => {
  return (
    <Link
      to={`/appdetels/${p.id}`}
      className="card bg-base-100 w-80 md:w-60 shadow-xl my-2 mx-auto hover:scale-105 transition ease-in-out"
    >
      <figure>
        <img
          className=" h-[200px] rounded-xl w-full p-2"
          src={p.image}
          alt="Shoes"
        />
      </figure>
      <div className="px-3 py-4">
        <h2 className="card-title">{p.title}</h2>
        <div className="flex justify-between mt-3">
          <button className="btn btn-sm text-green-400">
            <i className="fa-solid fa-download"></i>
            {p.downloads} M
          </button>
          <button className="btn btn-sm text-orange-400">
            <i className="fa-solid fa-star"></i>
            {p.ratingAvg}
          </button>
        </div>
      </div>
    </Link>
  );
};

export default AppsCard;
