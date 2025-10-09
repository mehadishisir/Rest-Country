import React, { useState } from "react";
import "./country.css";
const Country = ({ country, handleVisitClick, handleFlag }) => {
  //   console.log(handleVisitClick);
  const [visited, setVisited] = useState(false);
  const handleClick = () => {
    // if(visited === true){
    //     setVisited(false);
    // }else{
    //     setVisited(true);
    // }
    setVisited(!visited);
    handleVisitClick(country);
  };
  return (
    <div className={`country ${visited && "country-visited"}`}>
      <h3>Name:{country.name.common}</h3>
      <div className="flex">
        <img src={country.flags.png} />
        Population : {country.population}
        <button onClick={handleClick}>
          {visited ? "visited" : "Not Visited"}
        </button>
        <button onClick={() => handleFlag(country.flags.png)}>
          Collect Flag
        </button>
      </div>
    </div>
  );
};

export default Country;
