import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Bed, Bath, Square, ArrowRight } from 'lucide-react';

interface PropertyCardProps {
  id: number;
  title: string;
  price: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  image: string;
  featured?: boolean;
  category?: string;
}

const PropertyCard: React.FC<PropertyCardProps> = ({
  id,
  title,
  price,
  location,
  bedrooms,
  bathrooms,
  area,
  image,
  featured = false,
  category = 'Luxury Property'
}) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/property/${id}`);
  };

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
      {/* Image Container - Fixed Height */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Featured Badge */}
        {featured && (
          <div className="absolute top-4 left-4 bg-gradient-to-r from-luxury-gold to-yellow-500 text-black px-3 py-1 rounded-full text-xs font-bold shadow-lg">
            ⭐ Featured
          </div>
        )}
        
        {/* Category Badge */}
        <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
          {category}
        </div>
        
        {/* Price */}
        <div className="absolute bottom-4 left-4">
          <div className="bg-luxury-gold/95 backdrop-blur-sm text-black px-4 py-2 rounded-xl shadow-lg">
            <span className="text-xl font-bold">{price}</span>
          </div>
        </div>
      </div>
      
      {/* Content Container - Fixed Height */}
      <div className="p-6 h-64 flex flex-col">
        {/* Title */}
        <h3 className="text-xl font-serif font-bold text-gray-900 mb-3 group-hover:text-luxury-gold transition-colors duration-300 line-clamp-2 leading-tight">
          {title}
        </h3>
        
        {/* Location */}
        <div className="flex items-center text-gray-600 mb-4">
          <MapPin className="w-4 h-4 mr-2 text-luxury-gold flex-shrink-0" />
          <span className="font-medium truncate">{location}</span>
        </div>
        
        {/* Property Details */}
        <div className="flex items-center justify-between text-gray-600 mb-6 bg-gray-50 rounded-xl p-3">
          <div className="flex items-center">
            <Bed className="w-4 h-4 mr-1 text-luxury-gold" />
            <span className="font-semibold text-sm">{bedrooms}</span>
          </div>
          <div className="flex items-center">
            <Bath className="w-4 h-4 mr-1 text-luxury-gold" />
            <span className="font-semibold text-sm">{bathrooms}</span>
          </div>
          <div className="flex items-center">
            <Square className="w-4 h-4 mr-1 text-luxury-gold" />
            <span className="font-semibold text-sm">{area}</span>
          </div>
        </div>
        
        {/* CTA Button - Always at bottom */}
        <div className="mt-auto">
          <button 
            onClick={handleViewDetails}
            className="w-full bg-gradient-to-r from-luxury-gold to-yellow-500 hover:from-yellow-600 hover:to-luxury-gold text-black py-3 rounded-xl font-bold transition-all duration-300 hover:scale-[1.02] hover:shadow-lg flex items-center justify-center space-x-2"
          >
            <span>View Details</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;