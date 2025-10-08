import React from "react";

const AppsCard = ({p}) => {
  return (
    <div className="card bg-base-100 w-80 md:w-60 shadow-xl my-2 mx-auto">
      <figure>
        <img

        className="w-full h-[150px] bg-gray-400 rounded-xl"
          src={p.image}
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{p.title}</h2>
        <div className="flex justify-between">
            <p><i className="fa-solid fa-download"></i>{p.downloads} M</p>
            <p><i className="fa-solid fa-star"></i>{p.ratingAvg}</p>
        </div>
      </div>
    </div>
  );
};

export default AppsCard;
