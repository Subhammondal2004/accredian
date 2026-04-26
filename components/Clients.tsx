const clients = [
  { name: "TechCorp", logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/rel.png" },
  { name: "GlobalSys", logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/hcl.png" },
  { name: "DataFlow", logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/ibm.png" },
  { name: "CloudNine", logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/crif.png" },
  { name: "InnovateLabs", logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/adp.svg" },
  { name: "FutureTech", logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/bayer.svg" },
  ];

export default function Clients() {
  return (
    <section id="clients" className="py-12 lg:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
        <div className="text-center mb-8 lg:mb-12">
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">
            Our <span className="text-blue-600">Proven Partnerships</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Successful Collaborations With the <span className="text-blue-600">Industry’s Best</span>
          </p>
        </div>

        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 lg:gap-12">
          {clients.map((client, index) => (
            <div
              key={index}
              className="flex items-center justify-center w-14 h-14 lg:w-20 h-20"
            >
            <img src={client.logo}></img>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}