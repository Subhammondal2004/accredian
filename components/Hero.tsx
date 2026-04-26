export default function Hero() {
  const features = [
    "Tailored Solutions",
    "Industry Insights",
    "Expert Guidance",
  ];

  return (
    <section className="bg-gray-50 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 p-8 lg:p-16">
        
            <div className="flex flex-col justify-center">
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
                Next-Gen{" "}
                <span className="text-blue-600">Expertise</span> For Your{" "}
                <span className="text-blue-600">Enterprise</span>
              </h1>
              
              <p className="mt-6 text-lg text-gray-600">
                Cultivate high-performance teams through expert learning.
              </p>

              
              <ul className="mt-8 space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-green-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </li>
                ))}
              </ul>


              <div className="mt-10">
                <button className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/25 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/30 transition-all duration-300 transform hover:-translate-y-0.5">
                  Enquire Now
                </button>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="relative w-full max-w-md lg:max-w-full aspect-square lg:aspect-auto lg:h-full">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Corporate professionals"
                  className="w-full h-full object-cover rounded-2xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}