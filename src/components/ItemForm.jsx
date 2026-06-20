// ============================================================
// Item Form Component
// Shared form for reporting both lost and found items
// ============================================================

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, MapPin, Calendar, Tag, FileText, Phone, ArrowLeft, Loader } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { isFirebaseConfigured, db, storage } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { categories } from '../utils/demoData';

const ItemForm = ({ type }) => {
  const navigate = useNavigate();
  const { currentUser, userProfile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  const [formData, setFormData] = useState({
    itemName: '',
    description: '',
    category: '',
    location: '',
    date: new Date().toISOString().split('T')[0],
    contact: userProfile?.email || userProfile?.phone || ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let imageUrl = '';

      // Upload image to Firebase Storage if configured
      if (imageFile && isFirebaseConfigured()) {
        const storageRef = ref(storage, `items/${Date.now()}_${imageFile.name}`);
        await uploadBytes(storageRef, imageFile);
        imageUrl = await getDownloadURL(storageRef);
      }

      const itemData = {
        itemName: formData.itemName,
        description: formData.description,
        category: formData.category,
        type: type,
        location: formData.location,
        date: formData.date,
        imageUrl: imageUrl,
        contact: formData.contact,
        userId: currentUser?.uid || 'demo-user',
        userName: userProfile?.name || 'Demo User',
        createdAt: new Date().toISOString()
      };

      if (isFirebaseConfigured()) {
        // Save to Firestore
        await addDoc(collection(db, 'items'), itemData);
      } else {
        // Demo mode: save to localStorage
        const existing = JSON.parse(localStorage.getItem('demoItems') || '[]');
        itemData.id = `item-${Date.now()}`;
        if (imagePreview) {
          itemData.imageUrl = imagePreview;
        }
        existing.push(itemData);
        localStorage.setItem('demoItems', JSON.stringify(existing));
      }

      navigate('/');
    } catch (error) {
      console.error('Error submitting item:', error);
      alert('Failed to submit item. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const isLost = type === 'lost';
  const title = isLost ? 'Report Lost Item' : 'Report Found Item';

  return (
    <div className="page report-page">
      {/* Header */}
      <div className="page-header">
        <button className="back-button" onClick={() => navigate(-1)} id="back-btn">
          <ArrowLeft size={22} />
        </button>
        <h1>{title}</h1>
      </div>

      <form className="item-form" onSubmit={handleSubmit}>
        {/* Image Upload */}
        <div className="form-group">
          <label className="image-upload-area" id="image-upload-label">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              hidden
              id="image-upload-input"
            />
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" className="image-preview" />
            ) : (
              <div className="image-upload-placeholder">
                <Upload size={32} />
                <span>Upload Item Image</span>
                <small>Tap to browse photos</small>
              </div>
            )}
          </label>
        </div>

        {/* Item Name */}
        <div className="form-group">
          <label>
            <Tag size={16} />
            Item Name *
          </label>
          <input
            type="text"
            name="itemName"
            value={formData.itemName}
            onChange={handleChange}
            placeholder={isLost ? "What did you lose?" : "What did you find?"}
            required
            id="input-item-name"
          />
        </div>

        {/* Description */}
        <div className="form-group">
          <label>
            <FileText size={16} />
            Description *
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Provide details to help identify the item..."
            rows={4}
            required
            id="input-description"
          />
        </div>

        {/* Category */}
        <div className="form-group">
          <label>
            <Tag size={16} />
            Category *
          </label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            id="input-category"
          >
            <option value="" disabled>Select a category</option>
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>{cat.label}</option>
            ))}
          </select>
        </div>

        {/* Location */}
        <div className="form-group">
          <label>
            <MapPin size={16} />
            {isLost ? 'Location where it was lost *' : 'Location where it was found *'}
          </label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g., Central Library, 2nd Floor"
            required
            id="input-location"
          />
        </div>

        {/* Date */}
        <div className="form-group">
          <label>
            <Calendar size={16} />
            {isLost ? 'Date lost *' : 'Date found *'}
          </label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            id="input-date"
          />
        </div>

        {/* Contact */}
        <div className="form-group">
          <label>
            <Phone size={16} />
            Contact Information *
          </label>
          <input
            type="text"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            placeholder="Email or phone number"
            required
            id="input-contact"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className={`btn btn-primary btn-full ${isLost ? 'btn-lost' : 'btn-found'}`}
          disabled={loading}
          id="submit-item-btn"
        >
          {loading ? (
            <>
              <Loader className="spin" size={18} />
              Submitting...
            </>
          ) : (
            `Submit ${isLost ? 'Lost' : 'Found'} Report`
          )}
        </button>
      </form>
    </div>
  );
};

export default ItemForm;
