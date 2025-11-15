import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Shield, TrendingUp, Users, Building2, Award, CheckCircle2, Phone, Search } from 'lucide-react';
import { useState } from 'react';
import { useTypewriter } from '../hooks/useTypewriter';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import PropertyCard from '../components/PropertyCard';
import listingsData from '../data/listings.json';
import CountUp from 'react-countup';
import heroImage from '../assets/hero-property.jpg';
import brokerImage from '../assets/broker-1.jpg';

const Home = () => {
  const navigate = useNavigate();
  const [searchLocation, setSearchLocation] = useState('');
  const typewriterText = useTypewriter([
    'Find Your Dream Home',
    'Premium Plots & Houses',
    'Trusted Real Estate Services',
    'Investment Opportunities',
  ]);

  const featuredListings = listingsData.slice(0, 6);

  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Homeowner",
      content: "PrimeProperties helped us find our dream villa. Their professional service and attention to detail made the entire process smooth and stress-free.",
      rating: 5
    },
    {
      name: "Priya Sharma",
      role: "Investor",
      content: "Excellent investment advice and premium property selection. I've purchased two commercial plots through them and couldn't be happier.",
      rating: 5
    },
    {
      name: "Amit Patel",
      role: "Business Owner",
      content: "Found the perfect commercial space for my retail business. The team was knowledgeable and helped me negotiate a great deal.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Luxury Property" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/60" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block mb-4">
                <span className="px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-semibold backdrop-blur-sm">
                  Premium Real Estate Services
                </span>
              </div>
              <h1 className="text-5xl sm:text-7xl font-display font-bold mb-6 text-primary-foreground">
                <span className="block mb-3">Discover</span>
                <span className="text-accent inline-block min-h-[1.2em]">
                  {typewriterText}
                  <span className="animate-pulse-glow">|</span>
                </span>
              </h1>
              <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed max-w-xl">
                Your journey to the perfect property starts here. Explore exceptional homes, premium plots, and investment opportunities in prime locations.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link to="/listings">
                  <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6">
                    Browse Properties <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary text-lg px-8 py-6">
                    <Phone className="mr-2 w-5 h-5" />
                    Contact Us
                  </Button>
                </Link>
              </div>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-8 max-w-xl">
                <div className="bg-card/90 backdrop-blur-sm p-3 rounded-xl shadow-xl flex items-center gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      value={searchLocation}
                      onChange={(e) => setSearchLocation(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && searchLocation.trim()) {
                          navigate(`/listings?location=${encodeURIComponent(searchLocation.trim())}`);
                        }
                      }}
                      placeholder="Search by location (e.g., Sector 48)"
                      className="pl-10"
                    />
                  </div>
                  <Button
                    onClick={() => {
                      if (searchLocation.trim()) {
                        navigate(`/listings?location=${encodeURIComponent(searchLocation.trim())}`);
                      }
                    }}
                    className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  >
                    Search
                  </Button>
                </div>
              </motion.div>
            </motion.div>

            {/* Stats Cards */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:grid grid-cols-2 gap-4"
            >
              {[
                { icon: Building2, label: 'Properties Listed', value: 150 },
                { icon: Users, label: 'Happy Clients', value: 500 },
                { icon: Award, label: 'Awards Won', value: 12 },
                { icon: Star, label: 'Client Rating', value: 4.9, suffix: '/5' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="bg-card/90 backdrop-blur-sm p-6 rounded-xl shadow-xl"
                >
                  <stat.icon className="w-10 h-10 text-accent mb-3" />
                  <div className="text-3xl font-bold mb-1">
                    <CountUp end={stat.value} duration={2.5} decimals={stat.suffix ? 1 : 0} />
                    {stat.suffix || '+'}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4">
              Why Choose <span className="gradient-text">PrimeProperties</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience excellence in real estate services with our commitment to quality
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: Star, 
                title: 'Premium Selection', 
                desc: 'Curated properties from trusted developers in prime locations with verified documentation' 
              },
              { 
                icon: Shield, 
                title: 'Verified Listings', 
                desc: 'All properties are thoroughly verified, legal, and compliant with regulations' 
              },
              { 
                icon: TrendingUp, 
                title: 'Best Investment', 
                desc: 'Expert guidance on property investment with transparent pricing and market insights' 
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="bg-card p-8 rounded-xl text-center shadow-md hover:shadow-2xl transition-all"
              >
                <div className="inline-flex p-5 bg-accent/10 rounded-2xl mb-6">
                  <feature.icon className="w-10 h-10 text-accent" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4">
              Featured <span className="gradient-text">Properties</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Handpicked selection of premium properties available now
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredListings.map((listing, index) => (
              <motion.div
                key={listing.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <PropertyCard {...listing} />
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/listings">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                View All Properties <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Broker Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative">
                <div className="absolute -top-6 -left-6 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
                <img 
                  src={brokerImage} 
                  alt="Expert Broker" 
                  className="relative rounded-2xl shadow-2xl w-full max-w-md mx-auto"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl sm:text-5xl font-display font-bold mb-6">
                Expert Real Estate <span className="text-accent">Consultation</span>
              </h2>
              <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed">
                With over 15 years of experience in the real estate industry, our team provides personalized service and expert guidance for all your property needs.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  'Personalized property recommendations',
                  'Complete legal assistance and documentation',
                  'Negotiation and deal closure support',
                  'Post-purchase assistance and support'
                ].map((point, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0" />
                    <span className="text-lg">{point}</span>
                  </motion.div>
                ))}
              </div>
              <Link to="/contact">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6">
                  Schedule Consultation <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4">
              Client <span className="gradient-text">Testimonials</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              What our satisfied clients say about us
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-card p-8 rounded-xl shadow-md"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="font-bold text-lg">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary via-primary/95 to-primary/90 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-display font-bold mb-6">
              Ready to Find Your Perfect Property?
            </h2>
            <p className="text-2xl text-primary-foreground/90 mb-10 leading-relaxed">
              Let our expert team help you discover the home or investment of your dreams
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link to="/contact">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-10 py-7 animate-pulse-glow">
                  Get Started Today <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/listings">
                <Button size="lg" variant="outline" className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary text-lg px-10 py-7">
                  Browse Properties
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
