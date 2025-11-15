import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Clock, MessageSquare } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { useToast } from '../hooks/use-toast';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message Sent! 🎉", description: "We'll get back to you within 24 hours." });
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-display font-bold mb-4">Get In <span className="gradient-text">Touch</span></h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Have questions? We're here to help you find your perfect property</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-card p-8 rounded-2xl shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-accent/10 rounded-full"><MessageSquare className="w-6 h-6 text-accent" /></div>
              <h2 className="text-2xl font-bold">Send Us a Message</h2>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Your Name *</label>
                <Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email *</label>
                <Input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <Input value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message *</label>
                <Textarea rows={5} value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} required />
              </div>
              <Button type="submit" size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground text-lg">
                Send Message <Send className="ml-2 w-5 h-5" />
              </Button>
            </form>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <div className="bg-card p-8 rounded-2xl shadow-xl space-y-6">
              <h2 className="text-2xl font-bold">Contact Information</h2>
              <div className="flex items-start gap-4">
                <div className="p-4 bg-accent/10 rounded-xl"><Phone className="w-6 h-6 text-accent" /></div>
                <div><h3 className="font-semibold text-lg">Phone</h3><p className="text-muted-foreground">+91 98765 43210</p></div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-4 bg-accent/10 rounded-xl"><Mail className="w-6 h-6 text-accent" /></div>
                <div><h3 className="font-semibold text-lg">Email</h3><p className="text-muted-foreground">info@primeproperties.com</p></div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-4 bg-accent/10 rounded-xl"><MapPin className="w-6 h-6 text-accent" /></div>
                <div><h3 className="font-semibold text-lg">Office</h3><p className="text-muted-foreground">Sector 48, Gurgaon 122018</p></div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-4 bg-accent/10 rounded-xl"><Clock className="w-6 h-6 text-accent" /></div>
                <div><h3 className="font-semibold text-lg">Hours</h3><p className="text-muted-foreground">Mon-Sat: 9AM-7PM</p></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
