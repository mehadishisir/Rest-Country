import React, { use, useState } from "react";
import Country from "../country/country";
import "./countries.css";

const Countries = ({ countryPromise }) => {
  const [visitedCountries, setVisitedcountries] = useState([]);
  const [visitedFlag, setVisitedFlag] = useState([]);
  const handleFlag = (flag) => {
    const addFlag = [...visitedFlag, flag];
    setVisitedFlag(addFlag);
  };
  const handleVisitClick = (country) => {
    // console.log("handle visit button clicked ", country);
    const newVisitedCountries = [...visitedCountries, country];
    setVisitedcountries(newVisitedCountries);
  };
  const countries = use(countryPromise);
  console.log(countries);
  return (
    <div>
      <h2>Country List {countries.length}</h2>
      <p>Visited country {visitedCountries.length}</p>
      <div className="flag-container">
        {visitedFlag.map((flag, index) => (
          <img key={index} src={flag}></img>
        ))}
      </div>

      <ol>
        {visitedCountries.map((country) => (
          <li key={country.name.common}>{country.name.common}</li>
        ))}
      </ol>
      <div
        className="countries
      "
      >
        {countries.map((country) => (
          <Country
            handleVisitClick={handleVisitClick}
            handleFlag={handleFlag}
            key={country.name.common}
            country={country}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
