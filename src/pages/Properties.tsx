import React, { useState, useMemo } from 'react';
import { Search, Filter, X, ChevronLeft, ChevronRight } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import Footer from '../components/Footer';

const Properties: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [bedrooms, setBedrooms] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const propertiesPerPage = 9;

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const properties = [
    {
      id: 1,
      title: "Luxury Downtown Penthouse with Panoramic Views",
      price: "$2,500,000",
      location: "Manhattan, NY",
      bedrooms: 3,
      bathrooms: 2,
      area: "2,500 sq ft",
      image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800",
      type: "Sale",
      category: "Penthouse",
      featured: true
    },
    {
      id: 2,
      title: "Modern Family Home with Garden",
      price: "$850,000",
      location: "Brooklyn, NY",
      bedrooms: 4,
      bathrooms: 3,
      area: "3,200 sq ft",
      image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800",
      type: "Sale",
      category: "Family Home"
    },
    {
      id: 3,
      title: "Cozy Studio Apartment in Prime Location",
      price: "$3,200/month",
      location: "Queens, NY",
      bedrooms: 1,
      bathrooms: 1,
      area: "650 sq ft",
      image: "https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=800",
      type: "Rent",
      category: "Studio"
    },
    {
      id: 4,
      title: "Spacious Industrial Loft",
      price: "$4,500/month",
      location: "SoHo, NY",
      bedrooms: 2,
      bathrooms: 2,
      area: "1,800 sq ft",
      image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800",
      type: "Rent",
      category: "Loft",
      featured: true
    },
    {
      id: 5,
      title: "Victorian House with Historic Charm",
      price: "$1,200,000",
      location: "Park Slope, NY",
      bedrooms: 5,
      bathrooms: 3,
      area: "4,000 sq ft",
      image: "https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=800",
      type: "Sale",
      category: "Victorian"
    },
    {
      id: 6,
      title: "Modern Condo with City Views",
      price: "$2,800/month",
      location: "Long Island City, NY",
      bedrooms: 2,
      bathrooms: 2,
      area: "1,200 sq ft",
      image: "https://images.pexels.com/photos/2581922/pexels-photo-2581922.jpeg?auto=compress&cs=tinysrgb&w=800",
      type: "Rent",
      category: "Condo"
    },
    {
      id: 7,
      title: "Luxury Townhouse with Private Garden",
      price: "$3,800,000",
      location: "Upper East Side, NY",
      bedrooms: 6,
      bathrooms: 4,
      area: "5,500 sq ft",
      image: "https://images.pexels.com/photos/1396125/pexels-photo-1396125.jpeg?auto=compress&cs=tinysrgb&w=800",
      type: "Sale",
      category: "Townhouse",
      featured: true
    },
    {
      id: 8,
      title: "Charming Brownstone with Original Details",
      price: "$1,800,000",
      location: "Fort Greene, NY",
      bedrooms: 4,
      bathrooms: 3,
      area: "3,500 sq ft",
      image: "https://images.pexels.com/photos/1396126/pexels-photo-1396126.jpeg?auto=compress&cs=tinysrgb&w=800",
      type: "Sale",
      category: "Brownstone"
    },
    {
      id: 9,
      title: "High-Rise Apartment with Amenities",
      price: "$5,200/month",
      location: "Midtown, NY",
      bedrooms: 3,
      bathrooms: 2,
      area: "1,900 sq ft",
      image: "https://images.pexels.com/photos/2581922/pexels-photo-2581922.jpeg?auto=compress&cs=tinysrgb&w=800",
      type: "Rent",
      category: "High-Rise"
    },
    {
      id: 10,
      title: "Waterfront Villa with Private Beach",
      price: "$5,500,000",
      location: "Hamptons, NY",
      bedrooms: 7,
      bathrooms: 5,
      area: "8,000 sq ft",
      image: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800",
      type: "Sale",
      category: "Villa",
      featured: true
    },
    {
      id: 11,
      title: "Contemporary Duplex with Rooftop",
      price: "$6,800/month",
      location: "Tribeca, NY",
      bedrooms: 4,
      bathrooms: 3,
      area: "2,800 sq ft",
      image: "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=800",
      type: "Rent",
      category: "Duplex"
    },
    {
      id: 12,
      title: "Art Deco Apartment with Original Features",
      price: "$950,000",
      location: "Chelsea, NY",
      bedrooms: 2,
      bathrooms: 2,
      area: "1,400 sq ft",
      image: "https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800",
      type: "Sale",
      category: "Art Deco"
    }
  ];

  const filteredProperties = useMemo(() => {
    return properties.filter(property => {
      const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          property.location.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesType = selectedType === 'All' || property.type === selectedType;
      
      const matchesBedrooms = bedrooms === 'All' || 
                            (bedrooms === '1' && property.bedrooms === 1) ||
                            (bedrooms === '2' && property.bedrooms === 2) ||
                            (bedrooms === '3' && property.bedrooms === 3) ||
                            (bedrooms === '4+' && property.bedrooms >= 4);
      
      let matchesPrice = true;
      if (priceRange !== 'All') {
        const priceValue = parseInt(property.price.replace(/[$,\/month]/g, ''));
        switch (priceRange) {
          case 'Under $500k':
            matchesPrice = priceValue < 500000;
            break;
          case '$500k - $1M':
            matchesPrice = priceValue >= 500000 && priceValue <= 1000000;
            break;
          case '$1M - $2M':
            matchesPrice = priceValue >= 1000000 && priceValue <= 2000000;
            break;
          case 'Over $2M':
            matchesPrice = priceValue > 2000000;
            break;
          case 'Under $3k/month':
            matchesPrice = property.type === 'Rent' && priceValue < 3000;
            break;
          case '$3k - $5k/month':
            matchesPrice = property.type === 'Rent' && priceValue >= 3000 && priceValue <= 5000;
            break;
          case 'Over $5k/month':
            matchesPrice = property.type === 'Rent' && priceValue > 5000;
            break;
        }
      }
      
      return matchesSearch && matchesType && matchesBedrooms && matchesPrice;
    });
  }, [searchTerm, selectedType, priceRange, bedrooms, properties]);

  // Pagination logic
  const totalPages = Math.ceil(filteredProperties.length / propertiesPerPage);
  const startIndex = (currentPage - 1) * propertiesPerPage;
  const endIndex = startIndex + propertiesPerPage;
  const currentProperties = filteredProperties.slice(startIndex, endIndex);

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedType, priceRange, bedrooms]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedType('All');
    setPriceRange('All');
    setBedrooms('All');
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Scroll to the properties grid section
    const propertiesSection = document.getElementById('properties-grid');
    if (propertiesSection) {
      propertiesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 pt-24">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-luxury-dark via-luxury-charcoal to-luxury-dark overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-10" />
        <div className="relative container mx-auto px-4 text-center">
          <div className="inline-block mb-6">
            <span className="text-luxury-gold font-semibold text-sm uppercase tracking-wider bg-luxury-gold/10 px-6 py-3 rounded-full border border-luxury-gold/20">Premium Collection</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 animate-fade-in">
            Luxury Properties
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Discover exceptional properties in the world's most prestigious locations
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Filters Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12 border border-gray-100">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* Search */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search properties..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold transition-all duration-300 text-gray-900 bg-white"
                />
              </div>
            </div>

            {/* Filter Controls */}
            <div className="flex flex-wrap gap-4">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold transition-all duration-300 bg-white text-gray-900 font-medium"
              >
                <option value="All">All Types</option>
                <option value="Sale">For Sale</option>
                <option value="Rent">For Rent</option>
              </select>

              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold transition-all duration-300 bg-white text-gray-900 font-medium"
              >
                <option value="All">All Prices</option>
                {selectedType === 'Sale' || selectedType === 'All' ? (
                  <>
                    <option value="Under $500k">Under $500k</option>
                    <option value="$500k - $1M">$500k - $1M</option>
                    <option value="$1M - $2M">$1M - $2M</option>
                    <option value="Over $2M">Over $2M</option>
                  </>
                ) : null}
                {selectedType === 'Rent' || selectedType === 'All' ? (
                  <>
                    <option value="Under $3k/month">Under $3k/month</option>
                    <option value="$3k - $5k/month">$3k - $5k/month</option>
                    <option value="Over $5k/month">Over $5k/month</option>
                  </>
                ) : null}
              </select>

              <select
                value={bedrooms}
                onChange={(e) => setBedrooms(e.target.value)}
                className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold transition-all duration-300 bg-white text-gray-900 font-medium"
              >
                <option value="All">Any Bedrooms</option>
                <option value="1">1 Bedroom</option>
                <option value="2">2 Bedrooms</option>
                <option value="3">3 Bedrooms</option>
                <option value="4+">4+ Bedrooms</option>
              </select>

              <button
                onClick={clearFilters}
                className="px-6 py-3 bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-gray-800 rounded-xl transition-all duration-300 font-semibold border border-gray-300"
              >
                Clear All
              </button>
            </div>
          </div>

          {/* Results Summary */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-gray-600 text-lg">
                Showing <span className="font-bold text-luxury-gold">{startIndex + 1}-{Math.min(endIndex, filteredProperties.length)}</span> of <span className="font-bold text-luxury-gold">{filteredProperties.length}</span> properties
              </p>
              {totalPages > 1 && (
                <p className="text-gray-600">
                  Page <span className="font-bold text-luxury-gold">{currentPage}</span> of <span className="font-bold text-luxury-gold">{totalPages}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Properties Grid */}
        <div id="properties-grid" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-12">
          {currentProperties.map((property) => (
            <PropertyCard key={property.id} {...property} />
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center space-x-3 mb-8">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex items-center px-6 py-3 bg-white border-2 border-gray-300 rounded-xl hover:bg-gray-50 hover:border-luxury-gold disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 font-bold text-gray-800 shadow-md"
            >
              <ChevronLeft className="w-5 h-5 mr-1" />
              Previous
            </button>

            {/* Page Numbers */}
            <div className="flex space-x-2 mx-4">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                
                return (
                  <button
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    className={`px-4 py-3 rounded-xl font-semibold transition-all duration-300 ${
                      currentPage === pageNum
                        ? 'bg-gradient-to-r from-luxury-gold to-yellow-500 text-black shadow-lg font-bold'
                        : 'bg-white text-gray-800 border-2 border-gray-300 hover:bg-gray-50 hover:border-luxury-gold shadow-md'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex items-center px-6 py-3 bg-white border-2 border-gray-300 rounded-xl hover:bg-gray-50 hover:border-luxury-gold disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 font-bold text-gray-800 shadow-md"
            >
              Next
              <ChevronRight className="w-5 h-5 ml-1" />
            </button>
          </div>
        )}

        {/* No Results */}
        {filteredProperties.length === 0 && (
          <div className="text-center py-20">
            <div className="text-gray-400 mb-6">
              <Search className="w-20 h-20 mx-auto" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">No properties found</h3>
            <p className="text-gray-600 mb-8 text-lg">
              Try adjusting your search criteria or clearing the filters to see more properties
            </p>
            <button
              onClick={clearFilters}
              className="bg-gradient-to-r from-luxury-gold to-yellow-500 text-black px-8 py-4 rounded-xl hover:from-yellow-500 hover:to-luxury-gold transition-all duration-300 font-bold text-lg"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Properties;