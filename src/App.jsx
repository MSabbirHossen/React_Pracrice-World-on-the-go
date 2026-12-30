import { Suspense } from "react";
import "./App.css";
import Countries from "./components/countries/Countries";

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

function App() {
  return (
    <>
      <Suspense fallback={"Loading..."}>
        <Countries countriesPromise={countriesPromise}></Countries>
      </Suspense>
    </>
  );
}

export default App;
