import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Tag, ArrowLeft, Bed, Bath, Maximize, Calendar, Phone, Mail, ImageDown } from 'lucide-react';
import CountUp from 'react-countup';
import { resolveImage } from '@/lib/images';
import { Button } from '../components/ui/button';
import listingsData from '../data/listings.json';

const PropertyDetails = () => {
  const { id } = useParams();
  const listing = listingsData.find(l => l.id === Number(id));

  if (!listing) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Property Not Found</h1>
          <Link to="/listings">
            <Button>Back to Listings</Button>
          </Link>
        </div>
      </div>
    );
  }

  const priceNumber = Number(listing.price);

  const getImageSrc = (imageName: string) => {
    if (/^https?:\/\//.test(imageName)) return imageName;
    if (imageName.startsWith('/')) return imageName;
    if (imageName.startsWith('data:')) return imageName;
    return resolveImage(listing.title, listing.type);
  };

  const handleDownloadImage = async () => {
    const url = getImageSrc(listing.image);
    try {
      const res = await fetch(url);
      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = objectUrl;
      a.download = (typeof listing.image === 'string' && listing.image) ? listing.image : 'property.jpg';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(objectUrl);
    } catch (err) {
      console.error('Failed to download image', err);
    }
  };

  return (
    <div className="min-h-screen py-12 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/listings">
          <Button variant="outline" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Listings
          </Button>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl shadow-2xl overflow-hidden"
        >
          {/* Image Section */}
          <div className="relative h-[500px]">
            <img
              src={getImageSrc(listing.image)}
              alt={listing.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement!.classList.add('bg-gradient-to-br', 'from-primary/30', 'to-accent/30');
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute top-6 right-6 flex items-center gap-3">
              <span className="px-5 py-2.5 bg-accent text-accent-foreground font-bold rounded-full shadow-xl text-lg">
                {listing.type}
              </span>
              <Button
                variant="outline"
                size="icon"
                onClick={handleDownloadImage}
                className="bg-white/10 backdrop-blur-sm border-border hover:bg-white/20"
                aria-label="Download property image"
              >
                <ImageDown className="w-5 h-5" />
              </Button>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <h1 className="text-4xl sm:text-5xl font-display font-bold mb-2">{listing.title}</h1>
              <div className="flex items-center gap-2 text-lg">
                <MapPin className="w-5 h-5" />
                <span>{listing.location}</span>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-8 lg:p-12">
            <div className="grid lg:grid-cols-3 gap-8 mb-12">
              {/* Price Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="lg:col-span-2 bg-gradient-to-br from-accent/10 to-accent/5 p-8 rounded-2xl border-2 border-accent/20"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Tag className="w-7 h-7 text-accent" />
                  <span className="text-xl text-muted-foreground font-semibold">Property Price</span>
                </div>
                <div className="text-5xl font-bold gradient-text mb-6">
                  ₹{' '}
                  <CountUp
                    end={priceNumber}
                    duration={2.5}
                    separator=","
                    decimals={0}
                  />
                </div>

                {/* Property Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {listing.bedrooms && (
                    <div className="bg-card p-4 rounded-xl">
                      <Bed className="w-6 h-6 text-accent mb-2" />
                      <div className="text-2xl font-bold">{listing.bedrooms}</div>
                      <div className="text-sm text-muted-foreground">Bedrooms</div>
                    </div>
                  )}
                  {listing.bathrooms && (
                    <div className="bg-card p-4 rounded-xl">
                      <Bath className="w-6 h-6 text-accent mb-2" />
                      <div className="text-2xl font-bold">{listing.bathrooms}</div>
                      <div className="text-sm text-muted-foreground">Bathrooms</div>
                    </div>
                  )}
                  {listing.area && (
                    <div className="bg-card p-4 rounded-xl">
                      <Maximize className="w-6 h-6 text-accent mb-2" />
                      <div className="text-2xl font-bold">{listing.area}</div>
                      <div className="text-sm text-muted-foreground">Sq Ft</div>
                    </div>
                  )}
                  {listing.yearBuilt && listing.yearBuilt !== 'N/A' && (
                    <div className="bg-card p-4 rounded-xl">
                      <Calendar className="w-6 h-6 text-accent mb-2" />
                      <div className="text-2xl font-bold">{listing.yearBuilt}</div>
                      <div className="text-sm text-muted-foreground">Built Year</div>
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Contact Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-primary text-primary-foreground p-8 rounded-2xl"
              >
                <h3 className="text-2xl font-bold mb-6">Contact Details</h3>
                <div className="space-y-4 mb-6">
                  {listing.owner?.name && (
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-lg">Owner: {listing.owner.name}</span>
                    </div>
                  )}
                  {listing.broker?.name && (
                    <div className="flex items-center gap-3">
                      <span className="font-semibold">Broker: {listing.broker.name}</span>
                    </div>
                  )}
                  {listing.broker?.phone && (
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-accent" />
                      <span>{listing.broker.phone}</span>
                    </div>
                  )}
                </div>
                <Link to="/contact">
                  <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground text-lg">
                    Schedule Viewing
                  </Button>
                </Link>
              </motion.div>
            </div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-12"
            >
              <h2 className="text-3xl font-display font-bold mb-6">About This Property</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {listing.description}
              </p>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mb-12"
            >
              <h2 className="text-3xl font-display font-bold mb-6">Key Features</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  '24/7 Security',
                  'Prime Location',
                  'Modern Amenities',
                  'Power Backup',
                  'Water Supply',
                  'Parking Space',
                  'Near Metro',
                  'Parks & Gardens',
                  'Shopping Complex'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 bg-muted/50 p-4 rounded-lg">
                    <div className="w-2 h-2 bg-accent rounded-full" />
                    <span className="font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* CTA Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-gradient-to-r from-primary/10 to-accent/10 p-8 rounded-2xl text-center"
            >
              <h3 className="text-2xl font-bold mb-4">Interested in This Property?</h3>
              <p className="text-muted-foreground mb-6 text-lg">
                Contact our expert team to schedule a viewing or get more information about this property.
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <Link to="/contact">
                  <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8">
                    Contact Us Now
                  </Button>
                </Link>
                <Link to="/listings">
                  <Button size="lg" variant="outline" className="text-lg px-8">
                    View More Properties
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PropertyDetails;
