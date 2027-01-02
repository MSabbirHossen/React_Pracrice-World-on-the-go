import { Suspense, useSyncExternalStore } from "react";
import "./App.css";
import Countries from "./components/countries/Countries";
import { DeveloperInfo } from "./components/developer/DeveloperInfo";

const countriesPromise = fetch(
  "https://openapi.programming-hero.com/api/all"
)
  .then((res) => {
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    return res.json();
  })
  .then((data) => {
    // The API used to return { countries: [...] } and now returns a plain array
    const countries = Array.isArray(data) ? data : data?.countries;
    if (!Array.isArray(countries)) throw new Error("Unexpected API response");
    return { countries };
  })
  .catch((error) => {
    console.error("Could not load countries:", error);
    return { countries: [], failed: true };
  });

// The page has no router, so the developer page lives at #developer
const watchHash = (onChange) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};

function App() {
  const hash = useSyncExternalStore(watchHash, () => window.location.hash);

  if (hash === "#developer") {
    return (
      <>
        <a href="#">Back to the countries</a>
        <DeveloperInfo />
      </>
    );
  }

  return (
    <>
      <Suspense fallback={"Loading..."}>
        <Countries countriesPromise={countriesPromise}></Countries>
      </Suspense>
      <footer className="site-footer">
        <a href="#developer">About the developer</a>
      </footer>
    </>
  );
}

export default App;
