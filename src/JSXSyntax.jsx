import React from 'react';

function JSXSyntax() {
  const myElement = <h1>I Love JSX!</h1>;
  const myElementNoJSX = React.createElement('h1', {}, 'I do not use JSX!');

  return (
    <div>
      <p>With JSX: {myElement}</p>
      <p>Without JSX: {myElementNoJSX}</p>
    </div>
  );
}

export default JSXSyntax;