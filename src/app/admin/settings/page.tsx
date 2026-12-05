'use client';

import React, { useState } from 'react';
import { Settings, Save, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function AdminSettingsPage() {
  const { siteSettings, updateSiteSettings } = useStore();

  const [businessName, setBusinessName] = useState(siteSettings.business_name);
  const [tagline, setTagline] = useState(siteSettings.tagline);
  const [phone, setPhone] = useState(siteSettings.phone);
  const [whatsapp, setWhatsapp] = useState(siteSettings.whatsapp);
  const [instagram, setInstagram] = useState(siteSettings.instagram);
  const [upiId, setUpiId] = useState(siteSettings.upi_id);
  const [mapsUrl, setMapsUrl] = useState(siteSettings.google_maps_url);
  const [mapsEmbed, setMapsEmbed] = useState(siteSettings.google_maps_embed || '');
  const [description, setDescription] = useState(siteSettings.description);
  const [addressDisplay, setAddressDisplay] = useState(siteSettings.address_display);
  const [savedMsg, setSavedMsg] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings({
      business_name: businessName.trim(),
      tagline: tagline.trim(),
      phone: phone.trim(),
      whatsapp: whatsapp.trim(),
      instagram: instagram.trim(),
      upi_id: upiId.trim(),
      google_maps_url: mapsUrl.trim(),
      google_maps_embed: mapsEmbed.trim(),
      description: description.trim(),
      address_display: addressDisplay.trim(),
    });

    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs">
        <span className="text-xs font-bold uppercase tracking-wider text-[#c8102e] bg-red-50 px-3 py-1 rounded-full">
          Store Configuration
        </span>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight mt-2">
          Site Identity &amp; Contact Settings
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          Update your store phone numbers, UPI ID, Instagram handle, and address details.
        </p>
      </div>

      {savedMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2 font-bold shadow-xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Site settings saved and applied to entire website!</span>
        </div>
      )}

      {/* Main Settings Form */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-6 sm:p-8 max-w-3xl">
        <form onSubmit={handleSave} className="space-y-5 text-xs">
          {/* Business Name & Tagline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold uppercase tracking-wider text-gray-700 mb-1">
                Business Name *
              </label>
              <input
                type="text"
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full text-sm p-3 border border-gray-300 rounded-xl focus:border-[#c8102e] focus:outline-hidden font-bold"
              />
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-gray-700 mb-1">
                Tagline *
              </label>
              <input
                type="text"
                required
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full text-sm p-3 border border-gray-300 rounded-xl focus:border-[#c8102e] focus:outline-hidden"
              />
            </div>
          </div>

          {/* Phone & WhatsApp */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold uppercase tracking-wider text-gray-700 mb-1">
                Phone Number *
              </label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full text-sm p-3 border border-gray-300 rounded-xl focus:border-[#c8102e] focus:outline-hidden font-mono"
              />
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-gray-700 mb-1">
                WhatsApp Number *
              </label>
              <input
                type="text"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                className="w-full text-sm p-3 border border-gray-300 rounded-xl focus:border-[#c8102e] focus:outline-hidden font-mono"
              />
            </div>
          </div>

          {/* UPI ID & Instagram */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold uppercase tracking-wider text-gray-700 mb-1">
                UPI ID (For Customer Orders) *
              </label>
              <input
                type="text"
                required
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className="w-full text-sm p-3 border border-gray-300 rounded-xl focus:border-[#c8102e] focus:outline-hidden font-mono font-bold text-red-600"
              />
              <p className="text-[11px] text-gray-400 mt-1">
                Orders and payment instructions will use this exact UPI ID.
              </p>
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-gray-700 mb-1">
                Instagram Handle *
              </label>
              <input
                type="text"
                required
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
                className="w-full text-sm p-3 border border-gray-300 rounded-xl focus:border-[#c8102e] focus:outline-hidden font-semibold"
              />
            </div>
          </div>

          {/* Address Display */}
          <div>
            <label className="block font-bold uppercase tracking-wider text-gray-700 mb-1">
              Shop Address (Display) *
            </label>
            <input
              type="text"
              required
              value={addressDisplay}
              onChange={(e) => setAddressDisplay(e.target.value)}
              className="w-full text-sm p-3 border border-gray-300 rounded-xl focus:border-[#c8102e] focus:outline-hidden"
            />
          </div>

          {/* Google Maps Directions URL & Embed */}
          <div className="space-y-3">
            <div>
              <label className="block font-bold uppercase tracking-wider text-gray-700 mb-1">
                Google Maps Location URL (Get Directions Link)
              </label>
              <input
                type="url"
                value={mapsUrl}
                onChange={(e) => setMapsUrl(e.target.value)}
                placeholder="https://maps.google.com/?q=..."
                className="w-full text-sm p-3 border border-gray-300 rounded-xl font-mono text-xs"
              />
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-gray-700 mb-1">
                Google Maps Embed iframe URL
              </label>
              <input
                type="text"
                value={mapsEmbed}
                onChange={(e) => setMapsEmbed(e.target.value)}
                placeholder="https://www.google.com/maps/embed?pb=..."
                className="w-full text-sm p-3 border border-gray-300 rounded-xl font-mono text-xs"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block font-bold uppercase tracking-wider text-gray-700 mb-1">
              Business Description / About Summary
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full text-sm p-3 border border-gray-300 rounded-xl focus:border-[#c8102e] focus:outline-hidden"
            />
          </div>

          <div className="pt-4 border-t border-gray-200">
            <button
              type="submit"
              className="py-3 px-6 bg-[#c8102e] hover:bg-[#9e0c22] text-white font-extrabold text-sm rounded-xl transition-all shadow-md active:scale-98 flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>SAVE SITE SETTINGS</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
