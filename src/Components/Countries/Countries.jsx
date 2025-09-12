import './countries.css' 
import { useEffect, useState } from "react";

const Countries = () => {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/photos")
      .then(res => res.json())
      .then(data => setCountries(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Countries: {countries.length}</h2>
      {countries.map(country => (
        <div key={country.id}>
          <h4>{country.title}</h4>
          <p>{country.body}</p>
        </div>
      ))}
    </div>
  );
};

export default Countries;
