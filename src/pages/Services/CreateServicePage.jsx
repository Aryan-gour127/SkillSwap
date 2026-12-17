import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, Plus, DollarSign } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';

export const CreateServicePage = () => {
  const { addService } = useApp();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Technology');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(499);
  const [deliveryTime, setDeliveryTime] = useState('2 Days');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    addService({
      title: title.trim(),
      category,
      description: description.trim(),
      price,
      deliveryTime
    });
    navigate('/services');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 select-none">
      <Link to="/services" className="font-mono text-xs font-bold text-charcoal-700 hover:text-charcoal-900 inline-flex items-center gap-1.5">
        <ArrowLeft className="w-4 h-4" /> Back to Services
      </Link>

      <div className="border-3 border-charcoal-900 bg-white p-6 sm:p-8 shadow-editorial-lg space-y-6">
        <div>
          <span className="font-mono text-xs uppercase font-extrabold text-coral-600 bg-coral-50 px-2 py-0.5 border border-coral-200">
            Student Freelancer Portal
          </span>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-charcoal-900 mt-1">
            Offer a Paid Student Service
          </h1>
          <p className="font-sans text-xs text-charcoal-600 mt-1">
            Publish your skill package to peers across 25+ campuses with secure escrow payouts.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
          <div>
            <label className="block uppercase font-bold text-charcoal-800 mb-1">
              Service Title:
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. I will design your portfolio in Figma with design tokens"
              className="w-full px-3 py-2.5 bg-cream-50 border-2 border-charcoal-900 font-sans text-sm outline-none focus:bg-white text-charcoal-900"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block uppercase font-bold text-charcoal-800 mb-1">
                Category:
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 bg-cream-50 border-2 border-charcoal-900 font-sans text-sm outline-none focus:bg-white text-charcoal-900"
              >
                <option>Design</option>
                <option>Technology</option>
                <option>Creative</option>
                <option>Engineering</option>
                <option>Business</option>
                <option>Career</option>
              </select>
            </div>

            <div>
              <label className="block uppercase font-bold text-charcoal-800 mb-1">
                Price in ₹:
              </label>
              <input
                type="number"
                required
                min="199"
                max="9999"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full px-3 py-2 bg-cream-50 border-2 border-charcoal-900 font-mono text-sm font-bold outline-none focus:bg-white text-charcoal-900"
              />
            </div>
          </div>

          <div>
            <label className="block uppercase font-bold text-charcoal-800 mb-1">
              Estimated Delivery Time:
            </label>
            <input
              type="text"
              required
              value={deliveryTime}
              onChange={(e) => setDeliveryTime(e.target.value)}
              placeholder="e.g. 2 Days, 3 Sessions (1 hr each)"
              className="w-full px-3 py-2 bg-cream-50 border-2 border-charcoal-900 font-sans text-sm outline-none focus:bg-white text-charcoal-900"
            />
          </div>

          <div>
            <label className="block uppercase font-bold text-charcoal-800 mb-1">
              Detailed Description & What's Included:
            </label>
            <textarea
              rows={4}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your workflows, tools used, and what deliverables the student buyer receives..."
              className="w-full px-3 py-2 bg-cream-50 border-2 border-charcoal-900 font-sans text-sm outline-none focus:bg-white text-charcoal-900 resize-none"
            />
          </div>

          <div className="pt-4 border-t-2 border-charcoal-900 flex justify-end gap-2">
            <Button variant="secondary" size="md" onClick={() => navigate('/services')}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md">
              Publish Service to Marketplace ⚡
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
