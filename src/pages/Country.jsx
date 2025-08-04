import axios from 'axios';
import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
export const Country=()=>{
  let [searchText, setSearchText] = useState("");
  let [countryData, setCountryData] = useState([]);
  let [filteredData, setFilteredData] = useState([]);
  useEffect(() => {
  axios
   .get("https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags")
   .then((res) => {
     console.log("✅ data:", res.data);
     setCountryData(res.data);
     setFilteredData(res.data); // Initialize filtered data with all countries
   })
   .catch((err) => {
     if (err.response) {
       // The request was made and the server responded
       console.error("Status code:", err.response.status);
       console.error("Response body:", err.response.data);
     } else if (err.request) {
       // The request was made but no response was received
       console.error("No response received:", err.request);
     } else {
       // Something else happened in setting up the request
       console.error("Error:", err.message);
     }
   });
  }, []);
  const handleSearch = () => {
    console.log("Searching for:", searchText);
  setFilteredData(
    countryData.filter((country) =>
      country.name.common.toLowerCase().includes(searchText.toLowerCase())
    )); // Filter the country data based on the search text 
  if (searchText === "") {
      // If search text is empty, reset to original data
      setFilteredData(countryData);
    }
  }
   

  
    return(
        <section>
          <div className='search-container'>
          <input className='countrySearch' type="search" placeholder='Serach country by country name' value={searchText} onChange={(e)=>{setSearchText(e.target.value)}} />
          <button className='searchBtn' onClick={handleSearch}>Search</button>
          </div>
            <div className="container">
                <h1 className='heading'>Country List</h1>
                
                <ul className='grid grid-three-column country-list'>
                   { filteredData.map((country, index) => (
                        <li key={index} className='country-item'> 
                        <img src={country.flags.png} alt={country.flags.alt} />
                        <h2>{country.name.common}</h2>
                        <p>Capital: {country.capital ? country.capital[0] : "N/A"}</p>
                        <p>Region: {country.region}</p>
                        <p>Population: {country.population.toLocaleString()}</p>
                        <NavLink to={`/country/${country.name.official}`} className='moreLink'  >
                          <button className='moreButton'>Show more</button>
                        </NavLink>
                        </li>
                  ))}   
                </ul>
            </div>
        </section>
    )
}