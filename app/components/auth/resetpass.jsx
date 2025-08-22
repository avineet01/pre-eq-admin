import React from 'react'

const Resetpass = () => {
  return (
    <div className="flex flex-col items-center  min-h-screen bg-white mt-8 lg:mt-10">
      <div className="text-center">
        {/* Logo */}
        <div className="mb-6">
        <h2 className="text-5xl font-medium text-black">
          pr.
          <span className=" bg-[url('/pictures/gold.png')] bg-cover bg-center text-transparent bg-clip-text">
            eqt.
          </span>
        </h2>
      </div>

        {/* Card */}
        <div className="bg-white border rounded-lg shadow-sm w-full max-w-md p-8">
           <h3 className="text-2xl font-medium mb-2 text-gray-900 text-left">
            Forgot password
          </h3>
          <p className="text-gray-600 mb-6 text-left">
            Enter your registered email and we will send you a link to reset your password.
          </p>


          {/* Form */}
          <form className='flex flex-col gap-4'>
            <div className="mb-4">
              <label className="block text-left text-sm font-semibold text-gray-700 mb-2">
               Reset your password
              </label>
              <input
                type="password"
                placeholder="Enter new password"
              className="w-full px-4 py-2 border border-gray-200 text-black rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-500"
              />
            </div>

            <div className="mb-4">
              <label className="block text-left text-sm font-semibold text-gray-700 mb-2">
                Confirm password
              </label>
              <input
                type="password"
                placeholder="Confirm password"
              className="w-full px-4 py-2 border border-gray-200 text-black rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-500"
              />
            </div>

            <button
              type="submit"
            className="w-full bg-[#C9A74E] text-white py-3 rounded-lg text-lg font-semibold hover:bg-[#b18e40] transition"
            >
              Continue
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Resetpass