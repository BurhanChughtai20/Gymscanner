import Text from '../../component/Text' // Assuming this path is correct

const Banner = () => {
  return (
    <div className="flex items-center justify-center py-16">
     <div
  className="w-full max-w-6xl flex flex-col items-center justify-center
             border border-gray-700 rounded-lg p-8 sm:p-16 space-y-4
             shadow-lg mx-4
             bg-[radial-gradient(circle_at_center,_#1f2022,_#252523,_#312f23,_#343323)]"
>

        <div className="text-center">
          {/* Main title */}
          <Text as="h4" className="text-white mb-4">
            Ready to dive in?
          </Text>

          {/* Subtitle/description */}
          <Text as="p" className="text-gray-300 mx-auto mb-8 max-w-md">
            Sign up, select your desired challenge account and Get Funded.
          </Text>

          {/* Call to action button */}
          <button
            className="bg-[#FFD700] hover:bg-[#E0B12F] text-[#1f2022]
                       font-semibold py-3 px-8 rounded-lg shadow-md
                       transition duration-300 ease-in-out"
          >
            Get Funded
          </button>
        </div>
      </div>
    </div>
  )
}

export default Banner
