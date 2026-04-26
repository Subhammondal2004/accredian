const domains = [
  {
    title: "Product & Innovation Hub",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" d="M12 3v2m0 14v2m9-9h-2M5 12H3m14.95 6.364l-1.414-1.414M6.464 6.464L5.05 5.05m12.728 0l-1.414 1.414M6.464 17.536l-1.414 1.414" />
      </svg>
    ),
  },
  {
    title: "Gen-AI Mastery",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" d="M9 3h6v6H9zM3 9h6v6H3zM15 9h6v6h-6zM9 15h6v6H9z" />
      </svg>
    ),
  },
  {
    title: "Leadership Elevation",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" d="M16 14a4 4 0 10-8 0m-4 7a8 8 0 0116 0" />
      </svg>
    ),
  },
  {
    title: "Tech & Data Insights",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" d="M4 20V10m6 10V4m6 16v-6" />
      </svg>
    ),
  },
  {
    title: "Operations Excellence",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" d="M12 8v8m4-4H8" />
      </svg>
    ),
  },
  {
    title: "Digital Enterprise",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
        <path strokeWidth={1.5} d="M3 12h18M12 3a15 15 0 010 18M12 3a15 15 0 000 18" />
      </svg>
    ),
  },
  {
    title: "Fintech Innovation Lab",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <rect x="3" y="7" width="18" height="10" rx="2" strokeWidth={1.5} />
        <circle cx="12" cy="12" r="1.5" />
      </svg>
    ),
  },
];

export default function Features() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
            Our <span className="text-blue-600">Domain Expertise</span>
          </h2>
          <p className="mt-3 text-gray-600 text-lg">
            <span className="text-blue-600 font-medium">
              Specialized Programs
            </span>{" "}
            Designed to Fuel Innovation
          </p>
        </div>

    
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {domains.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-200 p-8 text-center shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="flex justify-center mb-4 text-blue-600">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                {item.title}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}