import { Link } from "react-router-dom";
import type { Property } from "../types/Property";

type Props = {
    property: Property;
}

function PropertyCard({ property }: Props) {
    return (
        <Link to={`/property/${property.id}`} className="block group">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group-hover:border-blue-200">
                {/* Image Container */}
                <div className="relative overflow-hidden">
                    <img 
                        loading="lazy"
                        src={property.image} 
                        alt={property.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* Price Badge */}
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-1 shadow-sm">
                        <span className="text-blue-600 font-bold text-lg">
                            ${property.price.toLocaleString()}
                        </span>
                    </div>
                    {/* Bedrooms Badge */}
                    <div className="absolute top-4 right-4 bg-black/70 text-white rounded-lg px-2 py-1 text-sm backdrop-blur-sm">
                        🛏 {property.bedrooms}
                    </div>
                </div>
                
                {/* Content */}
                <div className="p-5">
                    <h3 className="font-semibold text-gray-900 text-lg mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                        {property.title}
                    </h3>
                    
                    <div className="flex items-center text-gray-600 text-sm mb-3">
                        <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="line-clamp-1">{property.location}</span>
                    </div>

                    {/* Additional Info */}
                    <div className="flex items-center justify-between text-sm text-gray-500 border-t border-gray-100 pt-3">
                        <div className="flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                            {property.bedrooms} {property.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}
                        </div>
                        
                        {/* View Details CTA */}
                        <span className="text-blue-600 font-medium group-hover:translate-x-1 transition-transform">
                            View Details →
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
}

export default PropertyCard;