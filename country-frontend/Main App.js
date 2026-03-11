import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetchCountries();
  }, []);

  const fetchCountries = async () => {
    const res = await axios.get("http://localhost:8080/countries");
    setCountries(res.data);
  };

  const filtered = countries.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{padding:"20px"}}>

      <h2>Countries</h2>

      <input
        placeholder="Search country..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <table border="1" width="100%" style={{marginTop:"20px"}}>
        <thead>
          <tr>
            <th>Flag</th>
            <th>Name</th>
            <th>Capital</th>
            <th>Region</th>
            <th>Population</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((c,i) => (
            <tr key={i} onClick={()=>setSelected(c)}>

              <td>
                <img src={c.flag} width="40"/>
              </td>

              <td>{c.name}</td>
              <td>{c.capital}</td>
              <td>{c.region}</td>
              <td>{c.population}</td>

            </tr>
          ))}
        </tbody>
      </table>

      {selected && (
        <div style={{
          position:"fixed",
          top:"30%",
          left:"40%",
          background:"white",
          padding:"20px",
          border:"1px solid black"
        }}>

          <h3>{selected.name}</h3>
          <p>Capital: {selected.capital}</p>
          <p>Region: {selected.region}</p>
          <p>Population: {selected.population}</p>

          <button onClick={()=>setSelected(null)}>Close</button>

        </div>
      )}

    </div>
  );
}

export default App;