import countryFacts from '../api/countryData.json'
export const About = () => {
    return (
        <div >
            <h1 className='heading'>
                Here are the Interesting Facts 
            <br />
           we're proud of</h1>
        <section className='container grid grid-three-column card-outer'>
            {
                countryFacts.map((country) => (
                    <div className='card ' key={country.id}>
                        <div className='bg-green-box container-card'>
                        <h1 className='card-country'>{country.countryName}</h1>
                        <p><span className='card-description'>Capital: </span> {country.capital}</p>
                        <p><span className='card-description'>
                            Population: 
                            </span>
                            {country.population}
                            </p>
                        <p><span className='card-description'>Interesting Fact: </span> {country.interestingFact}</p>
                    </div>
                    </div>


                )
                )
            }
        </section>
        </div>
    )
}