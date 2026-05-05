import { useState } from "react";
import './Country.css'

const Country = ({country, handlevisitedCountries, handleVisitedFlags}) => {

    
    const [visited, setVisited] = useState(false)
    
     

    const handleVisited = () =>{
        
        // basic system
        // if(visited){
        //     setVisited(false)
        // }else{
        //     setVisited(true)
        // }

        // second system
        // setVisited(visited ? false : true)

        // Third system
        setVisited(!visited)
        handlevisitedCountries(country)
    }

    return (
        <>
        
        <div className={`countryStyle ${visited && 'country-visited '}`}>
            <img src={country.flags?.flags?.png} alt={country.flags?.flags?.alt} />
            <h3>Name: {country.name?.common}</h3>
            <p>population: {country.population?.population}</p>
            <p>region: {country.region.region}</p>
            <p>area: {country.area.area} {country.area.area > 300000 ? 'big country' : 'small country'}</p>
            <button className="countryBtn" onClick={handleVisited}>{visited ? 'visited' : 'not visited'}</button> <br />
            <button className="countryBtn" onClick={()=> handleVisitedFlags(country.flags?.flags?.png)}>Add Visited Flags</button>
            
        </div>
        </>
    );
};

export default Country;