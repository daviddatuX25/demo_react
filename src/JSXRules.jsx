import React from 'react';

function JSXRules() {
  const myElement = <h1>React is {5 + 5} times better with JSX</h1>;
  const list = (
    <ul>
      <li>Apples</li>
      <li>Bananas</li>
      <li>Cherries</li>
    </ul>
  );

  return (
    <div>
      {myElement}
      {list}
      <div>
        <p>A</p>
        <p>B</p>
      </div>
      <>
        <p>A</p>
        <p>B</p>
      </>
      <input type="text" /> {/* comment */}
    </div>
  );
}

export default JSXRules;