import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function CountryDetail(){
  const params = useParams();
  const countryName = params.countryName;
  let [countryDetail,setCountryDetail] = useState ({});
  console.log("Country Name:", params.countryName);
  useEffect(() => {
    // Fetch country details using the countryName
    axios.get(`https://restcountries.com/v3.1/name/${countryName}`)
      .then((response) => {
        console.log("Country Details:", response.data);
        setCountryDetail(response.data[0]); // Assuming the API returns an array
        // Handle the country details here
      })
      .catch((error) => {
        console.error("Error fetching country details:", error);
      });
  }, [countryName]);
  return (
    <section className="country-detail">
      <p>Details for country: {countryName}</p>
      {/* Country detail content will go here */}
      <div className="country-detail-content">
       <div>

        {/* You can display more information about the country here */}
        {countryDetail.flags && (
          <img src={countryDetail.flags.png} alt={countryDetail.flags.alt || countryName} />
        )}
        </div>
        {/* <p>Native Names: {countryDetail.name.nativeName.eng.official}</p> */}
        <p>Capital: {countryDetail.capital?countryDetail.capital[0]:''}</p>
        <p>Region: {countryDetail.region}</p>
        <p>Subregion: {countryDetail.subregion}</p>
        <p>Population: {countryDetail.population ? countryDetail.population.toLocaleString() : ''}</p>
        <p>Area: {countryDetail.area ? (<>{countryDetail.area.toLocaleString()} km<sup>2</sup></>) : ""}</p>
      </div>
    </section>
  );
}