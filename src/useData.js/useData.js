import axios from "axios";
import React, { useEffect, useState } from "react";

const useData = () => {
  const [apps, setApps] = useState([]);

  useEffect(()=>{
    axios("/data.json").then(data=> setApps(data.data))
  },[])
  return  apps 
};

export default useData;
