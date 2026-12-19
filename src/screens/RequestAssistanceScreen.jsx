import React, { useState, useEffect } from 'react';
import { ArrowLeft, MapPin, Crosshair, ChevronDown, Phone } from 'lucide-react';
import { SERVICES, HOTLINE_TEL, HOTLINE_DISPLAY } from '../data/appData';
import CarWithSpeedLines from '../components/CarWithSpeedLines';
import { TowTruckIcon } from '../components/Icons';

export default function RequestAssistanceScreen({
  onBack,
  preselectedService,
  onSubmitRequest,
}) {
  const [location, setLocation] = useState('Current Location');
  const [problemType, setProblemType] = useState(preselectedService || '');
  const [details, setDetails] = useState('');
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (preselectedService) {
      setProblemType(preselectedService);
    }
  }, [preselectedService]);

  const handleDetectLocation = () => {
    setLocating(true);
    setError('');
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude.toFixed(4);
          const lng = pos.coords.longitude.toFixed(4);
          setLocation(`Detected GPS (${lat}, ${lng})`);
          setLocating(false);
        },
        () => {
          setLocation('Western Express Hwy, Andheri East, Mumbai');
          setLocating(false);
        },
        { timeout: 3500 }
      );
    } else {
      setTimeout(() => {
        setLocation('Western Express Hwy, Andheri East, Mumbai');
        setLocating(false);
      }, 500);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const chosenServiceId = problemType || 'towing';
    if (!location.trim()) {
      setError('Please enter your breakdown location.');
      return;
    }
    onSubmitRequest({
      location: location.trim(),
      serviceId: chosenServiceId,
      details: details.trim(),
    });
  };

  return (
    <div className="min-h-full flex flex-col justify-between bg-[#F7F8FA]">
      <div>
        {/* Header */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-4 py-3.5 flex items-center justify-between border-b border-[#F1F3F6]">
          <button
            type="button"
            onClick={onBack}
            className="p-1.5 -ml-1 rounded-xl hover:bg-gray-100 text-[#14171F] cursor-pointer"
            aria-label="Go Back"
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
          </button>
          <h1 className="font-display font-bold text-[16px] text-[#14171F]">
            Request Assistance
          </h1>
          <div className="w-8" />
        </header>

        {/* White Car Showcase */}
        <div className="bg-white pt-3 pb-4 px-4 border-b border-[#F1F3F6]">
          <CarWithSpeedLines className="w-full max-w-[270px] mx-auto" />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-4 pt-4 pb-6 space-y-4">
          {/* Your Location */}
          <div>
            <label className="block font-display font-bold text-[13.5px] text-[#14171F] mb-1.5">
              Your Location
            </label>
            <div className="relative flex items-center bg-white rounded-2xl border border-[#E6E8EE] shadow-[0_2px_10px_rgba(17,24,39,0.03)] px-3.5 py-3 focus-within:border-[#F4C430]">
              <MapPin className="w-5 h-5 text-[#14171F] shrink-0 mr-2.5" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter breakdown location"
                className="w-full bg-transparent text-[16px] font-medium text-[#14171F] placeholder:text-gray-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleDetectLocation}
                title="Detect Current GPS Location"
                className="ml-2 p-1 rounded-lg hover:bg-[#FFF5D1] text-[#374151] transition cursor-pointer"
                aria-label="Detect GPS Location"
              >
                <Crosshair className={`w-5 h-5 ${locating ? 'animate-spin text-[#D99B07]' : ''}`} />
              </button>
            </div>
          </div>

          {/* Problem Type */}
          <div>
            <label className="block font-display font-bold text-[13.5px] text-[#14171F] mb-1.5">
              Problem Type
            </label>
            <div className="relative flex items-center bg-white rounded-2xl border border-[#E6E8EE] shadow-[0_2px_10px_rgba(17,24,39,0.03)] px-3.5 py-3 focus-within:border-[#F4C430]">
              <TowTruckIcon className="w-7 h-6 shrink-0 mr-2.5" />
              <select
                value={problemType}
                onChange={(e) => setProblemType(e.target.value)}
                className="w-full appearance-none bg-transparent text-[16px] font-semibold text-[#14171F] focus:outline-none cursor-pointer pr-6"
              >
                <option value="">Select Service</option>
                {SERVICES.map((svc) => (
                  <option key={svc.id} value={svc.id}>
                    {svc.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-[#4B5563] absolute right-3.5 pointer-events-none" />
            </div>
          </div>

          {/* Additional Details */}
          <div>
            <label className="block font-display font-bold text-[13.5px] text-[#14171F] mb-1.5">
              Additional Details (Optional)
            </label>
            <textarea
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Any special request..."
              className="w-full bg-white rounded-2xl border border-[#E6E8EE] shadow-[0_2px_10px_rgba(17,24,39,0.03)] px-3.5 py-3 text-[16px] font-medium text-[#14171F] placeholder:text-gray-400 focus:outline-none focus:border-[#F4C430] resize-none"
            />
          </div>

          {error && (
            <p className="text-xs font-semibold text-red-600 px-1">{error}</p>
          )}

          {/* Call Now / Dispatch CTA */}
          <div className="pt-2 space-y-2">
            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#FFE159] via-[#F7CC33] to-[#F4B91A] text-[#14171F] font-display font-extrabold text-[15.5px] shadow-[0_8px_22px_rgba(244,185,26,0.38)] hover:brightness-95 active:scale-[0.98] transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Phone className="w-4 h-4 fill-current" />
              Call Now
            </button>

            <div className="text-center">
              <a
                href={`tel:${HOTLINE_TEL}`}
                className="text-[11.5px] font-semibold text-[#6B7280] hover:text-[#14171F] underline-offset-2 hover:underline"
              >
                Or dial 24x7 helpline directly: {HOTLINE_DISPLAY}
              </a>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
