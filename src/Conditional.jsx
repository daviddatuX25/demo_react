import React from 'react';

function Fruit() {
  const x = 5;
  let y = "Apple";
  if (x < 10) { y = "Banana"; }

  return (
    <div>
      <h1>{y}</h1>
      <h1>{x < 10 ? "Banana" : "Apple"}</h1>
    </div>
  );
}

export default Fruit;