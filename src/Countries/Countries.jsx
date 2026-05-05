import { use, useState } from "react";
import Country from '../country/Country'
import './Countries.css'

const Countries = ({countresPromis}) => {

    const [visitedCountries, setvisitedCountries] = useState([])

    const [visitedCountriesFlags, setVisitedCountriesFlags] = useState([])

    const handleVisitedFlags = (flag) =>{
        const newVisitedCountriesFlags = [...visitedCountriesFlags, flag]
        setVisitedCountriesFlags(newVisitedCountriesFlags)
    }



    const handlevisitedCountries = (country)=>{
        if(!visitedCountries.find(c => c.cca3 === country.cca3)){
            const newVisitedCountries = [...visitedCountries, country]
            setvisitedCountries(newVisitedCountries)
        }
        
    }

    const countriesData = use(countresPromis)
    const countries = countriesData.countries
    
    return (
        <div >
            <h1>in the countries: {countries.length}</h1>
            <h1>count: {visitedCountries.length}</h1>
            <h1>Visited Country Flags: {visitedCountriesFlags.length}</h1>


            <div>
                {
                    visitedCountriesFlags.map(flag => <img src={flag}></img>)
                }
            </div>

            {
                visitedCountries.map(country => <li>{country.name.common}</li>)
            }
            
            <div className="Countries">
                {
                countries.map(country => <Country
                    key={country.cca3?.cca3} 
                    handleVisitedFlags={handleVisitedFlags} 
                    handlevisitedCountries={handlevisitedCountries} 
                    country={country}>
                </Country>)
                }
            </div>
            
        </div>
    );
};

export default Countries;