import React from 'react';
import { useNavigate } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import PropertyCard from '../components/PropertyCard';
import Footer from '../components/Footer';
import { Building2, Users, Award, TrendingUp } from 'lucide-react';

const Home: React.FC = () => {
  const navigate = useNavigate();

  const featuredProperties = [
    {
      id: 1,
      title: "Luxury Downtown Penthouse",
      price: "$2,500,000",
      location: "Manhattan, NY",
      bedrooms: 3,
      bathrooms: 2,
      area: "2,500 sq ft",
      image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800",
      type: "Sale"
    },
    {
      id: 2,
      title: "Modern Family Home",
      price: "$850,000",
      location: "Brooklyn, NY",
      bedrooms: 4,
      bathrooms: 3,
      area: "3,200 sq ft",
      image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800",
      type: "Sale"
    },
    {
      id: 3,
      title: "Cozy Studio Apartment",
      price: "$3,200/month",
      location: "Queens, NY",
      bedrooms: 1,
      bathrooms: 1,
      area: "650 sq ft",
      image: "https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=800",
      type: "Rent"
    }
  ];

  const stats = [
    { icon: Building2, value: "500+", label: "Properties Sold" },
    { icon: Users, value: "1000+", label: "Happy Clients" },
    { icon: Award, value: "15+", label: "Years Experience" },
    { icon: TrendingUp, value: "98%", label: "Success Rate" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSlider />

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <stat.icon className="w-12 h-12 text-luxury-gold" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Properties</h2>
            <p className="text-xl text-gray-600">Discover our handpicked selection of premium properties</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>
          <div className="text-center mt-12">
            <button
              onClick={() => navigate('/properties')}
              className="bg-gradient-to-r from-luxury-gold to-yellow-500 hover:from-yellow-500 hover:to-luxury-gold text-black px-8 py-4 rounded-xl font-bold transition-all duration-300 hover:scale-105 shadow-lg"
            >
              View All Properties
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Choose Us?</h2>
              <p className="text-lg text-gray-600 mb-6">
                With over 15 years of experience in the real estate market, we provide exceptional service 
                and expertise to help you find your dream property or sell your current one at the best price.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-luxury-gold rounded-full mr-3"></div>
                  <span className="text-gray-700">Expert market knowledge</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-luxury-gold rounded-full mr-3"></div>
                  <span className="text-gray-700">Personalized service</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-luxury-gold rounded-full mr-3"></div>
                  <span className="text-gray-700">Proven track record</span>
                </li>
              </ul>
              <button
                onClick={() => navigate('/about')}
                className="mt-8 bg-gradient-to-r from-luxury-gold to-yellow-500 hover:from-yellow-500 hover:to-luxury-gold text-black px-6 py-4 rounded-xl font-bold transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Learn More About Us
              </button>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Real Estate Team"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-luxury-dark via-luxury-charcoal to-luxury-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-10" />
        <div className="relative container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Find Your Dream Property?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Let our experienced team help you navigate the real estate market
          </p>
          <button
            onClick={() => navigate('/contact')}
            className="bg-gradient-to-r from-luxury-gold to-yellow-500 hover:from-yellow-500 hover:to-luxury-gold text-black px-8 py-4 rounded-xl font-bold transition-all duration-300 hover:scale-105 shadow-xl"
          >
            Schedule Consultation
          </button>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;