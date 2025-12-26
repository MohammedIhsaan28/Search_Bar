"use client";
import { useState } from "react";
import axios from "axios";

export default function Home() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    const res = await axios.post("http://localhost:8000/search", { query });
    setResults(res.data.results);
  };
  

  return (
    <main className="p-4 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Legal Section Search</h1>
      <input
        type="text"
        className="border p-2 w-full mb-2"
        placeholder="Enter search term..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={handleSearch}
      >
        Search
      </button>

      <ul className="mt-4 space-y-2">
        {results.length === 0 && query !== "" && <li>No results found.</li>}
        {results.map((item, idx) => (
          <li key={idx} className="p-3 border rounded shadow">
            <h2 className="font-semibold">{item.title}</h2>
            <p>{item.definition}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
