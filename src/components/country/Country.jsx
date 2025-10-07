import React from "react";
import "./country.css";
const Country = ({ country }) => {
  console.log(country);
  return (
    <div className="country">
      <h3>Name:{country.name.common}</h3>
      <div>
        <img src={country.flags.png} />
      </div>
      Population : {country.population}
    </div>
  );
};

export default Country;
