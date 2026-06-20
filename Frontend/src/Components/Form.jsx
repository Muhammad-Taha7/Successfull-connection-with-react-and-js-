import React from 'react'

export const Form = () => {
  return (
    <div className="taha bg-gray-800 h-[100vh] w-full">
        <div className="mid-form flex justify-center  items-center h-screen">
            <form className=' rounded-2xl flex flex-col justify-center w-[30rem] gap-5 border border-2 border-white p-5'>
                    <h2 className='text-center text-white text-2xl '>Login</h2>
                    <label  className='text-white'>Enter your name: </label>
                    <input type="text" placeholder='Enter your user name'className='border  border-white rounded-2xl text-white p-3 w-full' />
                       <label  className='text-white'>Enter your name: </label>
                    <input type="email" placeholder='Enter your email address here'className='border  border-white rounded-2xl text-white p-3 w-full' />
                    <div className="btn bg-blue-600 w-full text-center p-3 rounded-2xl text-white">Submit</div>
            </form>
        </div>
    </div>
  )
}
        