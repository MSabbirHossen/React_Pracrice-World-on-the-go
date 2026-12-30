import React, { use, useState } from "react";
import Country from "../Country/Country";
import "./Countries.css";

const Countries = ({ countriesPromise }) => {
  const [visitedCountries, setVisitedCountries] = useState([]);
  const [visitedFlags, setVisitedFlags] = useState([]);

  // Clicking adds the item, clicking again removes it
  const toggle = (list, item) =>
    list.includes(item) ? list.filter((i) => i !== item) : [...list, item];

  const handleVisitedCountries = (country) => {
    setVisitedCountries((prev) => toggle(prev, country));
  };
  const handleVisitedFlags = (flag) => {
    setVisitedFlags((prev) => toggle(prev, flag));
  };

  const { countries, failed } = use(countriesPromise);

  if (failed) {
    return (
      <>
        <h1>🌍 Explore the World</h1>
        <p className="load-error" role="alert">
          Sorry, the countries could not be loaded. Please check your connection
          and refresh the page.
        </p>
      </>
    );
  }

  return (
    <>
      <h1>🌍 Explore the World</h1>

      {/* Stats Section */}
      <div className="stats-header">
        <div className="stat-item">
          <h3>Total Countries</h3>
          <div className="count">{countries.length}</div>
        </div>
        <div className="stat-item">
          <h3>Visited</h3>
          <div className="count">{visitedCountries.length}</div>
        </div>
        <div className="stat-item">
          <h3>Not Visited</h3>
          <div className="count">
            {countries.length - visitedCountries.length}
          </div>
        </div>
      </div>

      {/* Visited Countries Section */}
      {visitedCountries.length > 0 && (
        <div className="visited-section">
          <h3>✅ Visited Countries</h3>
          <ol className="visited-list">
            {visitedCountries.map((country) => (
              <li key={country.cca3.cca3}>{country.name.common}</li>
            ))}
          </ol>
        </div>
      )}

      {/* Flag Gallery Section */}
      {visitedFlags.length > 0 && (
        <div className="flags-section">
          <h3>🚩 Visited Flags ({visitedFlags.length})</h3>
          <div className="visited-flags-container">
            {visitedFlags.map((flag) => (
              <img key={flag} src={flag} alt="visited flag" />
            ))}
          </div>
        </div>
      )}

      {/* Countries Grid */}
      <div className="countries">
        {countries.map((country) => (
          <Country
            key={country.cca3.cca3}
            country={country}
            visited={visitedCountries.includes(country)}
            flagAdded={visitedFlags.includes(country.flags.flags.png)}
            handleVisitedCountries={handleVisitedCountries}
            handleVisitedFlags={handleVisitedFlags}
          />
        ))}
      </div>
    </>
  );
};

export default Countries;
