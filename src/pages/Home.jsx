import React, { useEffect, useState } from "react";
import p1 from "/1.png";
// Shop data with coordinates - using placeholder images
const cards = [
  {
    img: p1,
    title: "CE Phnom Penh Tmey co-shop",
    phone: "012 338 789",
    location: "ខណ្ឌសែនសុខ  លេខផ្ទះ 46ផ្លូវ1011",
    working: "8:00-20:00",
    map: "https://maps.app.goo.gl/8fHGbVbTrkjovgrt6",
    lat: 11.5678,
    lng: 104.8889,
  },
  {
    img: "https://images.unsplash.com/photo-1555421689-491a97ff2040?w=400&h=300&fit=crop",
    title: "Chip Mong 598 co shop",
    phone: "077 881 772",
    location: "598 ផ្ទះ#6 ខណ័្ឌឬស្សីកែវ",
    working: "9:00-20:00",
    map: "https://maps.app.goo.gl/TFdGoRX5aE2vk1PF6?g_st=it",
    lat: 11.5700,
    lng: 104.9000,
  },
  {
    img: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=400&h=300&fit=crop",
    title: "Borey Peng Im Co shop",
    phone: "077 99 1223",
    location: "ផ្ទះលេខ B132 ផ្លូវលេខ5 ខណ្ឌដង្កោ",
    working: "7:30-19:30",
    map: "https://maps.app.goo.gl/xWKJsdEbXAAYKFJS9?g_st=ipc",
    lat: 11.5620,
    lng: 104.8900,
  },
  {
    img: "https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=400&h=300&fit=crop",
    title: "Northbridge Street 1019CE速递 SMC 摩托贴膜",
    phone: "015 932 168",
    location: "ខណ្ឌសែនសុខ",
    working: "7:30-19:30",
    map: "https://maps.google.com/maps?q=11.552611,104.871035&ll=11.552611,104.871035&z=16",
    lat: 11.5526,
    lng: 104.8710,
  },
  {
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
    title: "Boeung Tompong I",
    phone: "015 955 667",
    location: "លេខផ្ទះ33 ស្ទួន ផ្លូវ24 BT សង្កាត់បឹងទំពន់ទី1 ខណ្ឌ មានជ័យ",
    working: "7:30-19:30",
    map: "https://maps.app.goo.gl/BpX3o2B6pwvVMNEJ8",
    lat: 11.5660,
    lng: 104.8890,
  },
];

const Home = () => {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(cards);
  const [showDropdown, setShowDropdown] = useState(false);
  const [modalImage, setModalImage] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [manualLat, setManualLat] = useState("");
  const [manualLng, setManualLng] = useState("");
  const [mapLink, setMapLink] = useState("");
  const [sorted, setSorted] = useState(false);

  // Filter titles by initials
  const matchesInitials = (query, title) => {
    const queryChars = query.toLowerCase().split("");
    const words = title.toLowerCase().split(/\s+/);
    let qIndex = 0;
    for (let word of words) {
      if (qIndex >= queryChars.length) break;
      if (word[0] === queryChars[qIndex]) qIndex++;
    }
    return qIndex === queryChars.length;
  };

  const handleSuggestionClick = (card) => {
    setQuery(card.title);
    setShowDropdown(false);
    setResult([card]);
    setSorted(false);
  };

  const openModal = (img) => {
    setModalImage(img);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setTimeout(() => setModalImage(null), 300);
  };

  // Search filter
  useEffect(() => {
    if (!query.trim()) {
      setResult(cards);
      setSorted(false);
    } else {
      const lowerQuery = query.toLowerCase();
      setResult(
        cards.filter((card) => {
          const combinedText = `${card.title} ${card.phone} ${card.location} ${card.working}`.toLowerCase();
          return combinedText.includes(lowerQuery) || matchesInitials(query, card.title);
        })
      );
      setSorted(false);
    }
  }, [query]);

  // Haversine formula for distance calculation
  const calculateHaversineDistance = (lat1, lng1, lat2, lng2) => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  // Rank shops by distance (no distance display)
  const rankByDistance = (lat, lng) => {
    const rankedShops = cards.map((card) => ({
      ...card,
      distanceValue: calculateHaversineDistance(lat, lng, card.lat, card.lng),
    }));
    rankedShops.sort((a, b) => a.distanceValue - b.distanceValue);
    setResult(rankedShops);
    setSorted(true);
  };

  // Use geolocation
  const findNearestShops = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported by your browser");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        rankByDistance(latitude, longitude);
      },
      (error) => {
        alert("Unable to retrieve your location. Please check your browser settings.");
        console.error(error);
      }
    );
  };

  const handleManualLocation = () => {
    const lat = parseFloat(manualLat);
    const lng = parseFloat(manualLng);
    if (isNaN(lat) || isNaN(lng)) {
      alert("Please enter valid latitude and longitude values");
      return;
    }
    rankByDistance(lat, lng);
  };

  // Extract coordinates from Google Maps link
  const extractCoordinates = (link) => {
    // Pattern 1: @lat,lng format (e.g., @11.5678,104.8889)
    const atPattern = /@(-?\d+\.?\d*),(-?\d+\.?\d*)/;
    // Pattern 2: q=lat,lng format
    const qPattern = /q=(-?\d+\.?\d*),(-?\d+\.?\d*)/;
    // Pattern 3: ll=lat,lng format
    const llPattern = /ll=(-?\d+\.?\d*),(-?\d+\.?\d*)/;
    // Pattern 4: /place/ with coordinates
    const placePattern = /place\/[^/]*\/.*@(-?\d+\.?\d*),(-?\d+\.?\d*)/;

    let match = link.match(atPattern) || link.match(qPattern) || 
                link.match(llPattern) || link.match(placePattern);
    
    if (match) {
      return {
        lat: parseFloat(match[1]),
        lng: parseFloat(match[2])
      };
    }
    return null;
  };

  const handleMapLink = () => {
    if (!mapLink.trim()) {
      alert("Please enter a Google Maps link");
      return;
    }

    const coords = extractCoordinates(mapLink);
    if (coords) {
      setManualLat(coords.lat.toString());
      setManualLng(coords.lng.toString());
      rankByDistance(coords.lat, coords.lng);
    } else {
      alert("Could not extract coordinates from the link. Please make sure it's a valid Google Maps link with location coordinates.");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-gray-100 p-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Shop Locator</h1>
        <p className="text-gray-600">Find the nearest shop to your location</p>
      </div>

      {/* Search */}
      <div className="relative w-full max-w-2xl mx-auto text-center mb-6 z-50">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowDropdown(true);
          }}
          onFocus={() => setShowDropdown(true)}
          onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
          placeholder="Search for a shop..."
          className="w-full px-6 py-3 border-2 border-gray-300 rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        {showDropdown && query.trim() !== "" && (
          <ul className="absolute w-full bg-white border border-gray-200 mt-2 rounded-lg shadow-xl max-h-60 overflow-y-auto text-left">
            {cards
              .filter((card) => {
                const combinedText = `${card.title} ${card.phone} ${card.location} ${card.working}`.toLowerCase();
                return combinedText.includes(query.toLowerCase()) || matchesInitials(query, card.title);
              })
              .slice(0, 5)
              .map((card, index) => (
                <li
                  key={index}
                  onMouseDown={() => handleSuggestionClick(card)}
                  className="px-4 py-3 cursor-pointer hover:bg-blue-50 transition-colors border-b last:border-b-0"
                >
                  <div className="font-medium">{card.title}</div>
                  <div className="text-sm text-gray-500">{card.location}</div>
                </li>
              ))}
          </ul>
        )}
      </div>

      {/* Location Controls */}
      <div className="text-center my-6 max-w-4xl mx-auto space-y-4">
        {/* Use My Location Button */}
        <div>
          <button
            onClick={findNearestShops}
            className="px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition shadow-md font-medium"
          >
            📍 Use My Location
          </button>
        </div>

        {/* Google Maps Link Input */}
        <div className="flex flex-wrap justify-center gap-3 items-center">
          <input
            type="text"
            placeholder="Paste Google Maps link here..."
            value={mapLink}
            onChange={(e) => setMapLink(e.target.value)}
            className="px-4 py-3 border-2 border-gray-300 rounded-lg flex-1 max-w-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button
            onClick={handleMapLink}
            className="px-6 py-3 bg-green-600 text-white rounded-full hover:bg-green-700 transition shadow-md font-medium"
          >
            🔗 Use Map Link
          </button>
        </div>

        {/* Manual Coordinates */}
        <div className="flex flex-wrap justify-center gap-3">
          <input
            type="number"
            step="any"
            placeholder="Latitude"
            value={manualLat}
            onChange={(e) => setManualLat(e.target.value)}
            className="px-4 py-3 border-2 border-gray-300 rounded-lg w-36 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <input
            type="number"
            step="any"
            placeholder="Longitude"
            value={manualLng}
            onChange={(e) => setManualLng(e.target.value)}
            className="px-4 py-3 border-2 border-gray-300 rounded-lg w-36 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button
            onClick={handleManualLocation}
            className="px-6 py-3 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition shadow-md font-medium"
          >
            📍 Find Nearest
          </button>
        </div>
      </div>

      {/* Sorted Indicator */}
      {sorted && (
        <div className="text-center mb-4">
          <span className="inline-block px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">
            ✓ Sorted by nearest to farthest
          </span>
        </div>
      )}

      {/* Results */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {result.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-5 transform hover:-translate-y-1 relative"
          >
            {sorted && index < 3 && (
              <div className="absolute top-3 right-3 bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm shadow-lg">
                {index + 1}
              </div>
            )}
            <img
              src={card.img}
              alt={card.title}
              onClick={() => openModal(card.img)}
              className="w-full h-52 object-cover rounded-xl mb-4 cursor-pointer hover:opacity-90 transition-opacity"
            />
            <h2 className="text-xl font-bold text-gray-800 mb-3">{card.title}</h2>
            <div className="space-y-2 text-gray-600">
              <p className="flex items-start">
                <span className="mr-2">📞</span>
                <span><strong>Phone:</strong> {card.phone}</span>
              </p>
              <p className="flex items-start">
                <span className="mr-2">📍</span>
                <span><strong>Location:</strong> {card.location}</span>
              </p>
              <p className="flex items-start">
                <span className="mr-2">🕒</span>
                <span><strong>Hours:</strong> {card.working}</span>
              </p>
            </div>
            <a
              href={card.map}
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-4 text-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
            >
              🌍 Open in Google Maps
            </a>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalImage && (
        <div
          className={`fixed inset-0 bg-opacity-75 backdrop-blur-sm flex justify-center items-center z-50 transition-opacity duration-300 ${
            showModal ? "opacity-100" : "opacity-0"
          }`}
          onClick={closeModal}
        >
          <div className="relative max-h-[90vh] max-w-[90vw]">
            <img
              src={modalImage}
              alt="Full view"
              className="max-h-[90vh] max-w-[90vw] rounded-2xl shadow-2xl transform transition-transform duration-300 ease-in-out"
              style={{ transform: showModal ? "scale(1)" : "scale(0.8)" }}
            />
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 bg-white text-gray-800 rounded-full w-10 h-10 flex items-center justify-center hover:bg-gray-200 transition shadow-lg"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;