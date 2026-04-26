const features = [
  {
    title: "Tailored Solutions",
    desc: "Programs customized to your organization's goals and challenges.",
    icon: "💡",
  },
  {
    title: "Expert Guidance",
    desc: "Learn from industry leaders with real-world success.",
    icon: "👨‍🏫",
  },
  {
    title: "Innovative Framework",
    desc: "Proprietary methods for impactful, application-driven results.",
    icon: "⚙️",
  },
  {
    title: "Advanced Technology",
    desc: "State-of-the-art LMS for seamless learning experiences.",
    icon: "🌐",
  },
  {
    title: "Diverse Offerings",
    desc: "Courses across industries, skill levels, and emerging fields.",
    icon: "📊",
  },
  {
    title: "Proven Impact",
    desc: "Trusted by leading organizations for measurable ROI.",
    icon: "🎯",
  },
  {
    title: "Flexible Delivery",
    desc: "Online and offline options tailored to your needs.",
    icon: "📦",
  },
];

export default function Edge() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        
    
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
          The <span className="text-blue-600">Accredian Edge</span>
        </h2>
        <p className="mt-3 text-gray-600">
          Key Aspects of Our Strategic Training
        </p>

    
        <div className="mt-16 relative">
    
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-blue-100"></div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-8 relative">
            {features.map((item, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                
            
                {index % 2 === 0 && (
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900">
                      {item.title}
                    </h4>
                    <p className="text-sm text-gray-500 mt-1">
                      {item.desc}
                    </p>
                  </div>
                )}

                
                <div className="w-20 h-20 flex items-center justify-center rounded-full border-4 border-blue-200 bg-white shadow-lg text-2xl z-10">
                  {item.icon}
                </div>

                
                {index % 2 !== 0 && (
                  <div className="mt-6">
                    <h4 className="font-semibold text-gray-900">
                      {item.title}
                    </h4>
                    <p className="text-sm text-gray-500 mt-1">
                      {item.desc}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}