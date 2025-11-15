import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import { Button } from '../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import listingsData from '../data/listings.json';

const Listings = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filterType, setFilterType] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('default');
  const locationQuery = (searchParams.get('location') || '').trim().toLowerCase();

  const filteredByType = filterType === 'All' 
    ? listingsData 
    : listingsData.filter(listing => listing.type === filterType);

  const filteredListings = locationQuery
    ? filteredByType.filter(listing => listing.location.toLowerCase().includes(locationQuery))
    : filteredByType;

  const sortedListings = [...filteredListings].sort((a, b) => {
    switch (sortBy) {
      case 'price-low': return Number(a.price) - Number(b.price);
      case 'price-high': return Number(b.price) - Number(a.price);
      default: return 0;
    }
  });

  const propertyTypes = ['All', 'House', 'Plot', 'Commercial'];

  return (
    <div className="min-h-screen py-12 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-display font-bold mb-4">
            Our <span className="gradient-text">Properties</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Browse through our exclusive collection of premium properties
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-card p-6 rounded-xl shadow-md mb-8">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Filter className="w-5 h-5" />
              <span className="font-semibold">Filter & Sort:</span>
            </div>
            
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Property Type</label>
                <div className="flex gap-2 flex-wrap">
                  {propertyTypes.map((type) => (
                    <Button key={type} variant={filterType === type ? 'default' : 'outline'} size="sm"
                      onClick={() => setFilterType(type)}
                      className={filterType === type ? 'bg-accent hover:bg-accent/90 text-accent-foreground' : ''}>
                      {type}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Sort By</label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="default">Default</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <div className="mt-4 text-sm text-muted-foreground flex items-center gap-3 flex-wrap">
            <span>
              Showing {sortedListings.length} {sortedListings.length === 1 ? 'property' : 'properties'}
            </span>
            {locationQuery && (
              <span className="inline-flex items-center gap-2 px-2 py-1 rounded bg-muted text-foreground">
                Location: "{searchParams.get('location')}"
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    searchParams.delete('location');
                    setSearchParams(searchParams);
                  }}
                >
                  Clear
                </Button>
              </span>
            )}
          </div>
        </motion.div>

        {sortedListings.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedListings.map((listing, index) => (
              <motion.div key={listing.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                <PropertyCard {...listing} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground">No properties found.</p>
            <Button variant="outline" onClick={() => setFilterType('All')} className="mt-4">Clear Filters</Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Listings;
