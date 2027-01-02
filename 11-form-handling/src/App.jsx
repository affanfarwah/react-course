import React from 'react'

const App = () => {

  const submitHandler = function(e) {
    e.preventDefault();
    console.log('Form submitted');
  }

  // <form onSubmit={(e) => submitHandler(e)}>
  return (
    <div>
      // this is enough to prevent the default behavior of the form submission, no need to pass the event object explicitly
      <form onSubmit={submitHandler}>
        <input type="text" placeholder='Enter your name'></input>
        <button type="submit">Submit</button>
      </form>

    </div>
  )
}

export default App
