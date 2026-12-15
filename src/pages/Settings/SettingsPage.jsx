import React, { useState, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';
import { readStorageJson, writeStorageJson } from '../../utils/storage';

export const SettingsPage = () => {
  const { currentUser, setCurrentUser, showToast, resetDemoState } = useApp();
  const [name, setName] = useState(currentUser.name);
  const [bio, setBio] = useState(currentUser.bio);
  const [location, setLocation] = useState(currentUser.location);
  const savedPrefs = readStorageJson('skillswap_prefs', { emailNotifs: true, matchAlerts: true });
  const [emailNotifs, setEmailNotifs] = useState(savedPrefs.emailNotifs);
  const [matchAlerts, setMatchAlerts] = useState(savedPrefs.matchAlerts);

  useEffect(() => {
    setName(currentUser.name || '');
    setBio(currentUser.bio || '');
    setLocation(currentUser.location || '');
  }, [currentUser.id, currentUser.name, currentUser.bio, currentUser.location]);

  const handleSave = (e) => {
    e.preventDefault();
    setCurrentUser(prev => ({
      ...prev,
      name: name.trim() || prev.name,
      bio: bio.trim(),
      location: location.trim() || prev.location
    }));
    writeStorageJson('skillswap_prefs', { emailNotifs, matchAlerts });
    showToast("Profile settings updated successfully!");
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 select-none">
      <div className="border-b-2 border-charcoal-900 pb-4">
        <span className="font-mono text-xs uppercase font-extrabold text-coral-600 bg-coral-50 px-2 py-0.5 border border-coral-200">
          Account Preferences
        </span>
        <h1 className="font-display font-black text-3xl text-charcoal-900 mt-1">
          Settings & Privacy
        </h1>
      </div>

      <div className="border-3 border-charcoal-900 bg-white p-6 sm:p-8 shadow-editorial-lg space-y-6">
        <form onSubmit={handleSave} className="space-y-4 font-mono text-xs">
          <div>
            <label className="block uppercase font-bold text-charcoal-800 mb-1">
              Full Name:
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 bg-cream-50 border-2 border-charcoal-900 font-sans text-sm outline-none focus:bg-white text-charcoal-900"
            />
          </div>

          <div>
            <label className="block uppercase font-bold text-charcoal-800 mb-1">
              Campus / Location:
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-3 py-2 bg-cream-50 border-2 border-charcoal-900 font-sans text-sm outline-none focus:bg-white text-charcoal-900"
            />
          </div>

          <div>
            <label className="block uppercase font-bold text-charcoal-800 mb-1">
              Bio & Goals:
            </label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-3 py-2 bg-cream-50 border-2 border-charcoal-900 font-sans text-sm outline-none focus:bg-white text-charcoal-900 resize-none"
            />
          </div>

          {/* Notification toggles */}
          <div className="pt-4 border-t-2 border-charcoal-900 space-y-3">
            <h4 className="font-bold text-charcoal-900 uppercase">Notification Preferences:</h4>
            
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={matchAlerts}
                onChange={(e) => setMatchAlerts(e.target.checked)}
                className="w-4 h-4 accent-coral-500"
              />
              <span className="font-sans text-xs text-charcoal-800">
                Notify me when AI discovers 90%+ matching exchange partners on campus
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={emailNotifs}
                onChange={(e) => setEmailNotifs(e.target.checked)}
                className="w-4 h-4 accent-coral-500"
              />
              <span className="font-sans text-xs text-charcoal-800">
                Send weekly digest of campus skill trends and circle study jams
              </span>
            </label>
          </div>

          <div className="pt-4 border-t-2 border-charcoal-900 flex justify-between items-center">
            <button
              type="button"
              onClick={resetDemoState}
              className="text-xs font-mono font-bold text-red-600 hover:underline flex items-center gap-1"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Reset Demo State
            </button>

            <Button type="submit" variant="primary" size="md">
              Save Changes ⚡
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
