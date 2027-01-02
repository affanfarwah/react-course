import React,{useState} from 'react'

const App = () => {

  const [title, setTitle] = useState('');

  const submitHandler = function(e) {
    e.preventDefault();
    console.log('Form submitted by ', title);
    setTitle('');
  }

  return (
    <div>
      <form onSubmit={submitHandler}>
        <input type="text" placeholder='Enter your name' value={title} onChange={function(e) {
          console.log(e.target.value);
          setTitle(e.target.value);
        }}></input>
        <button type="submit">Submit</button>
      </form>

    </div>
  )
}

export default App
