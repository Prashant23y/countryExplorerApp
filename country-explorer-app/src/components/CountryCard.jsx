import React from "react";
import { Link } from "react-router-dom";

function CountryCard({country}){
    const {name, population, region, capital,flags,cca3} = country;

    return (
        <Link to = {`/country/${encodeURIComponent(name.common)}`}
        className="card" key={cca3}>
            <img src={flags.png} alt={`${name.common}flag`} />
            <div className="card">
                <h3>{name.common}</h3>
                <p>Population: {population.toLocaleString()}</p>
                <p>Capital: {capital}</p>
            </div>
        </Link>
    );
}

export default CountryCard;