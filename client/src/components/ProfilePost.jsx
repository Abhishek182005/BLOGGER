import React from 'react'

const ProfilePost = () => {
  return (
    <div className='w-full flex mt-8 space-x-2'>
      {/* Left Section */}
      <div className='w-[35%] h-[200px] flex justify-center items-center'>
        <img src='' alt='' className='w-full h-full object-cover ' />
      </div>

      {/* Right Section */}
      <div className='flex flex-col w-[65%]'>
        <h1 className='text-xl font-bold md:mb-2 mb-1 md:text-2xl'>
          10 USES OF ARTIFICIAL INTELLIGENCE
        </h1>
        <div className='flex mb-2 text-sm font-semibold text-gray-500 items-center justify-between space-x-4 md:mb-4'>
          <p>@abc</p>
          <div className='flex space-x-2'>
            <p>16/06/2024</p>
            <p>15:35</p>
          </div>
        </div>
        <p className='text-sm md:text-lg'>
          This is one of the technologies that Google uses to introduce it to
          you and other people living on this planet.
        </p>
      </div>
    </div>
  );
}

export default ProfilePost
