import React, { use } from "react";
import Country from "../country/country";
import "./countries.css";

const Countries = ({ countryPromise }) => {
  const countries = use(countryPromise);
  console.log(countries);
  return (
    <div>
      <h2>Country List {countries.length}</h2>
      <div
        className="countries
      "
      >
        {countries.map((country) => (
          <Country key={country.name.common} country={country}></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
