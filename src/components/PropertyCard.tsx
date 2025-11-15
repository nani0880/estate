import { Link } from 'react-router-dom';
import { MapPin, Tag, Bed, Bath, Maximize } from 'lucide-react';
import { motion } from 'framer-motion';
import { resolveImage } from '@/lib/images';

interface PropertyCardProps {
  id: number;
  title: string;
  price: string;
  location: string;
  type: string;
  image: string;
  bedrooms?: number;
  bathrooms?: number;
  area?: string;
}

const PropertyCard = ({ id, title, price, location, type, image, bedrooms, bathrooms, area }: PropertyCardProps) => {
  const formatPrice = (price: string) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(Number(price));
  };

  const getImageSrc = (imageName: string) => {
    if (/^https?:\/\//.test(imageName)) return imageName;
    if (imageName.startsWith('/')) return imageName;
    if (imageName.startsWith('data:')) return imageName;
    return resolveImage(title, type);
  };

  const placeholderSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'>
    <defs>
      <linearGradient id='g' x1='0' x2='1' y1='0' y2='1'>
        <stop offset='0%' stop-color='hsl(222, 47%, 92%)' />
        <stop offset='100%' stop-color='hsl(43, 96%, 85%)' />
      </linearGradient>
    </defs>
    <rect width='100%' height='100%' fill='url(#g)' />
    <g fill='hsl(222, 22%, 40%)'>
      <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='24' font-family='Arial, sans-serif'>Image Unavailable</text>
    </g>
  </svg>`;
  const placeholderSrc = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(placeholderSvg)}`;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group bg-card rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all"
    >
      <Link to={`/listing/${id}`}>
        <div className="relative h-56 overflow-hidden">
          <img
            src={getImageSrc(image)}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            onError={(e) => {
              e.currentTarget.src = placeholderSrc as unknown as string;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1.5 bg-accent text-accent-foreground text-xs font-semibold rounded-full shadow-lg">
              {type}
            </span>
          </div>
        </div>
        
        <div className="p-6">
          <h3 className="font-bold text-xl text-foreground mb-3 group-hover:text-accent transition-colors line-clamp-2 min-h-[3.5rem]">
            {title}
          </h3>
          
          <div className="flex items-center gap-2 text-muted-foreground mb-4">
            <MapPin className="w-4 h-4 flex-shrink-0" />
            <span className="text-sm line-clamp-1">{location}</span>
          </div>

          {/* Property Details */}
          {(bedrooms || bathrooms || area) && (
            <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground pb-4 border-b border-border">
              {bedrooms && (
                <div className="flex items-center gap-1.5">
                  <Bed className="w-4 h-4" />
                  <span>{bedrooms} Beds</span>
                </div>
              )}
              {bathrooms && (
                <div className="flex items-center gap-1.5">
                  <Bath className="w-4 h-4" />
                  <span>{bathrooms} Baths</span>
                </div>
              )}
              {area && (
                <div className="flex items-center gap-1.5">
                  <Maximize className="w-4 h-4" />
                  <span>{area} sqft</span>
                </div>
              )}
            </div>
          )}
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-accent" />
              <span className="text-2xl font-bold gradient-text">{formatPrice(price)}</span>
            </div>
            
            <span className="text-accent text-sm font-semibold group-hover:underline group-hover:translate-x-1 transition-all">
              View Details →
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default PropertyCard;
