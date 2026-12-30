import React from "react";
import "./Country.css";

const Country = ({
  country,
  visited,
  flagAdded,
  handleVisitedCountries,
  handleVisitedFlags,
}) => {
  const area = country.area.area;
  // Some places (Antarctica, Macau) have no capital in the API
  const capital = country.capital?.capital?.[0] ?? "N/A";

  return (
    <div className={`country ${visited && "visited-country"}`}>
      <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
      <h2>Name: {country.name.common}</h2>
      <h4>Capital: {capital}</h4>
      <p>
        Area: {(area / 1000).toFixed(0)}k km²
        <span
          className={`land-badge ${area > 300000 ? "big" : "small"}`}
        >
          {area > 300000 ? "🌍 Big Land" : "🏝️ Small Land"}
        </span>
      </p>
      <p>Population: {(country.population.population / 1000000).toFixed(1)}M</p>

      <div className="button-container">
        <button
          className={`${visited && "visited-btn"}`}
          onClick={() => handleVisitedCountries(country)}
        >
          {visited ? "✓ Visited" : "Mark Visited"}
        </button>
        <button
          className="flag-btn"
          onClick={() => handleVisitedFlags(country.flags.flags.png)}
        >
          {flagAdded ? "✓ Added" : "Add Flag"}
        </button>
      </div>
    </div>
  );
};

export default Country;

