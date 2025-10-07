import React, { use } from "react";
import Country from "../country/country";

const Countries = ({ countryPromise }) => {
  const countries = use(countryPromise);
  console.log(countries);
  return (
    <div>
      <h2>Country List</h2>
      {countries.map((country) => (
        <Country key={country.name.common} country={country}></Country>
      ))}
    </div>
  );
};

export default Countries;
