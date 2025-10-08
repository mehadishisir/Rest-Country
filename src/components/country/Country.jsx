import React, { useState } from "react";
import "./country.css";
const Country = ({ country }) => {
  const [visited, setVisited] = useState(false);
  const handleClick = () => {
    // if(visited === true){
    //     setVisited(false);
    // }else{
    //     setVisited(true);
    // }
    setVisited(!visited);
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
      </div>
    </div>
  );
};

export default Country;
