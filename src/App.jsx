import { Suspense } from "react";
import "./App.css";
import Countries from "./components/countries/countries";
const countryPromise = fetch(
  "https://restcountries.com/v3.1/all?fields=name,flags,region,population"
).then((res) => res.json());

function App() {
  return (
    <>
      <Suspense fallback={<h2>Mehadi Vai asche........</h2>}>
        <Countries countryPromise={countryPromise} />
      </Suspense>
    </>
  );
}

export default App;
