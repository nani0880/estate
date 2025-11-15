import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, Download, Plus, LogOut, Pencil, ImagePlus } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import listingsData from '../data/listings.json';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../components/ui/dialog';

interface Property {
  id: number;
  title: string;
  description: string;
  price: string;
  location: string;
  type: string;
  image: string;
  owner?: { name: string };
  broker?: { name: string; phone: string };
}

const Admin = () => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState<Property[]>([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    location: '',
    type: 'House',
    image: '',
    ownerName: '',
    brokerName: '',
    brokerPhone: '',
  });
  const [editing, setEditing] = useState<Property | null>(null);
  const [editFormData, setEditFormData] = useState({
    title: '',
    description: '',
    price: '',
    location: '',
    type: 'House',
    image: '',
    ownerName: '',
    brokerName: '',
    brokerPhone: '',
  });

  useEffect(() => {
    const isAuth = sessionStorage.getItem('adminAuth');
    if (!isAuth) {
      navigate('/');
      return;
    }
    setProperties(listingsData as unknown as Property[]);
  }, [navigate]);

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleEditInputChange = (field: string, value: string) => {
    setEditFormData({ ...editFormData, [field]: value });
  };

  const handleAddProperty = () => {
    if (!formData.title || !formData.description || !formData.price || !formData.location || !formData.type || !formData.image || !formData.ownerName || !formData.brokerName || !formData.brokerPhone) {
      alert('Please fill all fields');
      return;
    }

    const newProperty: Property = {
      id: properties.length + 1,
      title: formData.title,
      description: formData.description,
      price: formData.price,
      location: formData.location,
      type: formData.type,
      image: formData.image,
      owner: { name: formData.ownerName },
      broker: { name: formData.brokerName, phone: formData.brokerPhone },
    };

    setProperties([...properties, newProperty]);
    setFormData({
      title: '',
      description: '',
      price: '',
      location: '',
      type: 'House',
      image: '',
      ownerName: '',
      brokerName: '',
      brokerPhone: '',
    });
  };

  const handleDeleteProperty = (id: number) => {
    setProperties(properties.filter(p => p.id !== id));
  };

  const openEdit = (property: Property) => {
    setEditing(property);
    setEditFormData({
      title: property.title,
      description: property.description,
      price: property.price,
      location: property.location,
      type: property.type,
      image: property.image,
      ownerName: property.owner?.name || '',
      brokerName: property.broker?.name || '',
      brokerPhone: property.broker?.phone || '',
    });
  };

  const handleUpdateProperty = () => {
    if (!editing) return;
    if (!editFormData.title || !editFormData.description || !editFormData.price || !editFormData.location || !editFormData.type || !editFormData.image || !editFormData.ownerName || !editFormData.brokerName || !editFormData.brokerPhone) {
      alert('Please fill all fields');
      return;
    }
    const updated: Property = {
      id: editing.id,
      title: editFormData.title,
      description: editFormData.description,
      price: editFormData.price,
      location: editFormData.location,
      type: editFormData.type,
      image: editFormData.image,
      owner: { name: editFormData.ownerName },
      broker: { name: editFormData.brokerName, phone: editFormData.brokerPhone },
    };
    setProperties((prev) => prev.map(p => p.id === editing.id ? updated : p));
    setEditing(null);
  };

  const handleGenerateJSON = () => {
    const jsonString = JSON.stringify(properties, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'listings.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('adminAuth');
    navigate('/');
  };

  return (
    <div className="min-h-screen py-12 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-8"
        >
          <div>
            <h1 className="text-4xl font-bold mb-2">
              Admin <span className="gradient-text">Panel</span>
            </h1>
            <p className="text-muted-foreground">Manage property listings</p>
          </div>
          <Button onClick={handleLogout} variant="outline">
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Add Property Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card p-6 rounded-lg shadow-lg order-2 lg:order-2"
          >
            <h2 className="text-2xl font-bold mb-6">Add New Property</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Title</label>
                <Input
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="Luxury Villa in Premium Location"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Detailed property description..."
                  rows={3}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Price (₹)</label>
                <Input
                  type="number"
                  value={formData.price}
                  onChange={(e) => handleInputChange('price', e.target.value)}
                  placeholder="12500000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Location</label>
                <Input
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  placeholder="Sector 48, Gurgaon"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Type</label>
                <Select value={formData.type} onValueChange={(value) => handleInputChange('type', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="House">House</SelectItem>
                    <SelectItem value="Plot">Plot</SelectItem>
                    <SelectItem value="Commercial">Commercial</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Property Image</label>
                <div className="flex items-center gap-2">
                  <Input
                    value={formData.image}
                    onChange={(e) => handleInputChange('image', e.target.value)}
                    placeholder="villa-1.jpg or data:url"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => document.getElementById('new-image-file')?.click()}
                    aria-label="Choose image from device"
                  >
                    <ImagePlus className="w-4 h-4" />
                  </Button>
                </div>
                <input
                  id="new-image-file"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = () => handleInputChange('image', reader.result as string);
                      reader.readAsDataURL(file);
                    }
                  }}
                />
                {formData.image && formData.image.startsWith('data:') && (
                  <div className="mt-3">
                    <img src={formData.image} alt="Preview" className="w-full max-h-40 object-cover rounded" />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Owner Name</label>
                  <Input
                    value={formData.ownerName}
                    onChange={(e) => handleInputChange('ownerName', e.target.value)}
                    placeholder="e.g., Rajesh Kumar"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Broker Name</label>
                  <Input
                    value={formData.brokerName}
                    onChange={(e) => handleInputChange('brokerName', e.target.value)}
                    placeholder="e.g., Sandeep Malhotra"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Broker Phone</label>
                <Input
                  value={formData.brokerPhone}
                  onChange={(e) => handleInputChange('brokerPhone', e.target.value)}
                  placeholder="+91 98111 00001"
                />
              </div>

              <Button onClick={handleAddProperty} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                <Plus className="w-4 h-4 mr-2" />
                Add Property
              </Button>
            </div>
          </motion.div>

          {/* Properties List */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card p-6 rounded-lg shadow-lg order-1 lg:order-1"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Properties ({properties.length})</h2>
              {properties.length > 0 && (
                <Button onClick={handleGenerateJSON} size="sm" className="bg-primary hover:bg-primary/90">
                  <Download className="w-4 h-4 mr-2" />
                  Generate JSON
                </Button>
              )}
            </div>

            {properties.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <p>No properties added yet</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[600px] overflow-y-auto">
                {properties.map((property) => (
                  <div
                    key={property.id}
                    className="p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{property.title}</h3>
                        <p className="text-sm text-muted-foreground">{property.location}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => openEdit(property)}
                          className="hover:bg-primary/10"
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDeleteProperty(property.id)}
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="font-semibold text-accent">₹{Number(property.price).toLocaleString('en-IN')}</span>
                      <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">{property.type}</span>
                      <span className="text-muted-foreground">{property.image}</span>
                    </div>
                    <div className="mt-2 text-xs text-muted-foreground">
                      {property.owner?.name && <span>Owner: {property.owner.name}</span>}
                      {property.broker?.name && (
                        <span className="ml-4">Broker: {property.broker.name} {property.broker?.phone && `(${property.broker.phone})`}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
          <Dialog open={!!editing} onOpenChange={(open) => !open && setEditing(null)}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit Property</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Title</label>
                  <Input value={editFormData.title} onChange={(e) => handleEditInputChange('title', e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <Textarea rows={3} value={editFormData.description} onChange={(e) => handleEditInputChange('description', e.target.value)} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Price (₹)</label>
                    <Input type="number" value={editFormData.price} onChange={(e) => handleEditInputChange('price', e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Location</label>
                    <Input value={editFormData.location} onChange={(e) => handleEditInputChange('location', e.target.value)} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Type</label>
                  <Select value={editFormData.type} onValueChange={(v) => handleEditInputChange('type', v)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="House">House</SelectItem>
                      <SelectItem value="Plot">Plot</SelectItem>
                      <SelectItem value="Commercial">Commercial</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Property Image</label>
                  <div className="flex items-center gap-2">
                    <Input value={editFormData.image} onChange={(e) => handleEditInputChange('image', e.target.value)} />
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => document.getElementById('edit-image-file')?.click()}
                      aria-label="Choose image from device"
                    >
                      <ImagePlus className="w-4 h-4" />
                    </Button>
                  </div>
                  <input
                    id="edit-image-file"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = () => handleEditInputChange('image', reader.result as string);
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                  {editFormData.image && editFormData.image.startsWith('data:') && (
                    <div className="mt-3">
                      <img src={editFormData.image} alt="Preview" className="w-full max-h-40 object-cover rounded" />
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Owner Name</label>
                    <Input value={editFormData.ownerName} onChange={(e) => handleEditInputChange('ownerName', e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Broker Name</label>
                    <Input value={editFormData.brokerName} onChange={(e) => handleEditInputChange('brokerName', e.target.value)} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Broker Phone</label>
                  <Input value={editFormData.brokerPhone} onChange={(e) => handleEditInputChange('brokerPhone', e.target.value)} />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
                <Button onClick={handleUpdateProperty} className="bg-accent hover:bg-accent/90 text-accent-foreground">Save Changes</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
};

export default Admin;
