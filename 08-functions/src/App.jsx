import React from 'react'

const app = () => {
  const pageScrolling = (val) => {
    console.log('scrolling', val);
    if(val < 0) {
      console.log('scrolling up');
    } else {
      console.log('scrolling down');
    }
  }
  return (
    <div className='flex flex-col gap-1' onWheel={function (elem) {
      pageScrolling(elem.deltaY);
    }}>
      <div className='Page1 bg-amber-300 h-screen w-full'>page 1</div>
      <div className='Page1 bg-amber-800 h-screen w-full '>page 2</div>
      <div className='Page1 bg-amber-950 h-screen w-full'>page 3</div>
    </div>
  )
}

export default app
