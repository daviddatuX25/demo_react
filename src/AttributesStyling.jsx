import React from 'react';

function Car() {
  const myfunc = () => { alert('Hello World'); };
  const styles = { color: 'red', fontSize: '20px' };

  return (
    <div>
      <h1 className="myClass">Hello World</h1>
      <button onClick={myfunc}>Click me</button>
      <button onClick={myfunc} disabled>Click me</button>
      <button onClick={myfunc} disabled={true}>Click me</button>
      <button onClick={myfunc} disabled={false}>Click me</button>
      <h1 style={styles}>Styled Text</h1>
    </div>
  );
}

export default Car;