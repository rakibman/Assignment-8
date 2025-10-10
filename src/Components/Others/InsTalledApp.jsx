import React from 'react';
import { Link } from 'react-router';

const InsTalledApp = ({p,handelRemove}) => {
    return (
        <div className="my-3 flex items-center justify-between p-2 rounded-xl shadow-2xl">
            <div className="flex items-center gap-4">
              <div>
                <img className="w-[100px] rounded-sm" src={p.image} alt="" />
              </div>
              <div>
                <h1>{p.title}</h1>
                <div className="flex gap-2.5">
                  <p  className="text-green-400">
                    <i className="fa-solid fa-download"></i>
                    {p.downloads} 
                  </p>
                  <p className="text-orange-400">
                    <i className="fa-solid fa-star"></i>
                    {p.ratingAvg}
                  </p>
                  <p className="text-gray-500">{p.size} MB</p>
                </div>
              </div>
            </div>
            <div>
              <Link onClick={()=>handelRemove(p.id)} className="btn bg-[#00D390]">Uninstall</Link>
            </div>
          </div>
    );
};

export default InsTalledApp;