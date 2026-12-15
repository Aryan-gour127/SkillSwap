import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Building, BookOpen, MapPin, ArrowRight } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { SkillSwapLogo, Starburst } from '../../components/common/GraphicAccents';
import { useApp } from '../../context/AppContext';

export const RegisterPage = () => {
  const { setCurrentUser, showToast } = useApp();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: 'Aryan Gour',
    college: 'IIT Delhi',
    department: 'Computer Science & Design',
    year: '3rd Year',
    email: 'aryan.gour@iitd.ac.in',
    location: 'New Delhi',
    password: 'password123'
  });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const generatedUsername = formData.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '')
      .slice(0, 20);

    setCurrentUser(prev => ({
      ...prev,
      name: formData.name,
      username: generatedUsername || prev.username,
      college: formData.college,
      department: formData.department,
      year: formData.year,
      email: formData.email,
      location: formData.location
    }));

    showToast("Account created! Let's personalize your Skill Passport.");
    navigate('/onboarding');
  };

  return (
    <div className="min-h-screen bg-cream-100 flex flex-col justify-between py-8 px-4 sm:px-6 select-none relative overflow-hidden">
      <Starburst className="absolute top-8 left-8 w-24 h-24 text-coral-500 opacity-20" points={12} />

      <div className="max-w-xl w-full mx-auto space-y-6">
        <div className="text-center">
          <Link to="/" className="inline-block">
            <SkillSwapLogo size="lg" />
          </Link>
          <h2 className="font-display font-black text-2xl sm:text-3xl text-charcoal-900 mt-3">
            Join the Campus Skill Economy
          </h2>
          <p className="font-mono text-xs text-charcoal-600 mt-1">
            Exchange skills, teach for credits, and build your digital passport.
          </p>
        </div>

        <div className="border-3 border-charcoal-900 bg-white p-6 sm:p-8 shadow-editorial-lg">
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-xs uppercase font-bold text-charcoal-800 mb-1">
                  Full Name:
                </label>
                <input
                  type="text"
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Aryan Gour"
                  className="w-full px-3 py-2 bg-cream-50 border-2 border-charcoal-900 font-sans text-sm outline-none focus:bg-white text-charcoal-900"
                />
              </div>

              <div>
                <label className="block font-mono text-xs uppercase font-bold text-charcoal-800 mb-1">
                  College / University:
                </label>
                <input
                  type="text"
                  required
                  name="college"
                  value={formData.college}
                  onChange={handleChange}
                  placeholder="e.g. IIT Delhi, BITS, DTU"
                  className="w-full px-3 py-2 bg-cream-50 border-2 border-charcoal-900 font-sans text-sm outline-none focus:bg-white text-charcoal-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-xs uppercase font-bold text-charcoal-800 mb-1">
                  Department / Course:
                </label>
                <input
                  type="text"
                  required
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  placeholder="e.g. Computer Science"
                  className="w-full px-3 py-2 bg-cream-50 border-2 border-charcoal-900 font-sans text-sm outline-none focus:bg-white text-charcoal-900"
                />
              </div>

              <div>
                <label className="block font-mono text-xs uppercase font-bold text-charcoal-800 mb-1">
                  Year of Study:
                </label>
                <select
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-cream-50 border-2 border-charcoal-900 font-sans text-sm outline-none focus:bg-white text-charcoal-900"
                >
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>4th Year</option>
                  <option>Postgraduate / PhD</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-xs uppercase font-bold text-charcoal-800 mb-1">
                  College Email:
                </label>
                <input
                  type="email"
                  required
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@college.edu.in"
                  className="w-full px-3 py-2 bg-cream-50 border-2 border-charcoal-900 font-mono text-sm outline-none focus:bg-white text-charcoal-900"
                />
              </div>

              <div>
                <label className="block font-mono text-xs uppercase font-bold text-charcoal-800 mb-1">
                  Location / Campus:
                </label>
                <input
                  type="text"
                  required
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. New Delhi"
                  className="w-full px-3 py-2 bg-cream-50 border-2 border-charcoal-900 font-sans text-sm outline-none focus:bg-white text-charcoal-900"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs uppercase font-bold text-charcoal-800 mb-1">
                Password:
              </label>
              <input
                type="password"
                required
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-3 py-2 bg-cream-50 border-2 border-charcoal-900 font-mono text-sm outline-none focus:bg-white text-charcoal-900"
              />
            </div>

            <div className="pt-2">
              <Button type="submit" variant="primary" size="lg" className="w-full">
                Continue to Skill Setup (Step 1/6) →
              </Button>
            </div>
          </form>
        </div>

        <div className="text-center font-mono text-xs text-charcoal-700">
          Already registered?{' '}
          <Link to="/login" className="font-bold text-coral-600 hover:underline">
            Log In Here →
          </Link>
        </div>
      </div>

      <div className="text-center font-mono text-[11px] text-charcoal-500 pt-4">
        SkillSwap Campus Network · Verified Student Auth
      </div>
    </div>
  );
};
