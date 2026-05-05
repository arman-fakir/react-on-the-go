

import { useEffect, useState } from "react";

const Countries = () => {

    const[countries, setCountries] = useState([])

    useEffect(()=>{
        fetch("https://openapi.programming-hero.com/api/all")
            .then(res => res.json())
            .then(data => setCountries(data))
    },[])

    return (
        <div>
            <h1>in the countries: {countries.length}</h1>
            
        </div>
    );
};

export default Countries;