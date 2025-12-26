import React from 'react';

const Results = ({ results }) => {
  if (!results.length) return <p>No results found.</p>;

  return (
    <ul>
      {results.map((item, idx) => (
        <li key={idx}>
          <strong>{item.title}</strong>
          <p>{item.definition}</p>
        </li>
      ))}
    </ul>
  );
};

export default Results;
