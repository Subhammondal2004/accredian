export default function Stats() {
  const stats = [
    { value: "10k+", label: "Professionals trained for exceptional career success" },
    { value: "200+", label: "Sessions delivered with unmatched learning excellence" },
    { value: "5k+", label: "Active learners engaged in dynamic courses" },
  ];

  return (
    <section id="stats" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
            Our <span className="text-blue-600">Track Record</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            The Numbers Behind <span className="text-blue-600">Our Success</span>
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gray-50 text-center"
            >
              <div className="text-3xl rounded-2xl p-2 lg:p-4 lg:text-4xl font-bold text-blue-600">
                {stat.value}
              </div>
              <div className="mt-2 text-sm lg:text-base text-gray-600">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}