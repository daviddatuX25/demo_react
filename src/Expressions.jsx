import React from 'react';

function Car() {
  const hp = 218 * 1.36;
  function kwtohp(kw) {
    return kw * 1.36;
  }
  const myobj = { name: "Fiat", model: "500", color: "white" };

  return (
    <div>
      <h1>My car</h1>
      <p>It has {218 * 1.36} horsepower</p>
      <p>It has {hp} horsepower (variable)</p>
      <p>It has {kwtohp(218)} horsepower (function)</p>
      <h1>My car is a {myobj.color} {myobj.name} {myobj.model}</h1>
    </div>
  );
}

export default Car;