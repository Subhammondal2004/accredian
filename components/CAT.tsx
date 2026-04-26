export default function CAT() {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 text-center">

        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
          The <span className="text-blue-600">CAT Framework</span>
        </h2>
        <p className="mt-3 text-lg text-gray-600">
          Our Proven Approach to{" "}
          <span className="text-blue-600 font-medium">
            Learning Excellence
          </span>
        </p>

        <div className="relative mt-20 flex flex-col lg:flex-row items-center justify-between gap-16">

        
          <svg
            className="hidden lg:block absolute top-1/2 left-0 w-full h-[300px] -translate-y-1/2"
            viewBox="0 0 1200 300"
            fill="none"
          >
            <path
              d="M100 150 
                 C 250 20, 350 20, 450 150 
                 S 650 280, 800 150 
                 S 1000 20, 1100 150"
              stroke="#3B82F6"
              strokeWidth="6"
              fill="none"
            />
          </svg>

          <div className="relative flex flex-col items-center">
            <div className="w-72 h-72 rounded-full border-[6px] border-blue-500 flex flex-col justify-center items-center bg-white">
              <div className="text-blue-600 mb-4">
                💡
              </div>
              <h3 className="text-2xl font-bold">Concept</h3>
              <p className="text-gray-600 text-sm mt-2 px-6">
                Foundational knowledge for deep subject understanding.
              </p>
            </div>


            <div className="hidden lg:block absolute top-10 right-6 w-4 h-4 bg-blue-500 rounded-full"></div>
          </div>

          <div className="relative flex flex-col items-center">
            <div className="w-72 h-72 rounded-full border-[6px] border-blue-500 flex flex-col justify-center items-center bg-white">
              <div className="text-blue-600 mb-4">
                ⚙️
              </div>
              <h3 className="text-2xl font-bold">Application</h3>
              <p className="text-gray-600 text-sm mt-2 px-6">
                Practical implementation through real-world scenarios.
              </p>
            </div>

            <div className="hidden lg:block absolute bottom-16 left-6 w-4 h-4 bg-blue-500 rounded-full"></div>
          </div>

          
          <div className="relative flex flex-col items-center">
            <div className="w-72 h-72 rounded-full border-[6px] border-blue-500 flex flex-col justify-center items-center bg-white">
              <div className="text-blue-600 mb-4">
                ⚙️
              </div>
              <h3 className="text-2xl font-bold">Tools</h3>
              <p className="text-gray-600 text-sm mt-2 px-6">
                Resources and techniques for effective skill mastery.
              </p>
            </div>

            
            <div className="hidden lg:block absolute bottom-10 left-10 w-4 h-4 bg-blue-500 rounded-full"></div>
          </div>

        </div>
      </div>
    </section>
  );
}