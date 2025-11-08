import React, { useEffect, useState } from "react";

const shops = [
  { name: "Chhuk Meas", lat: 11.574913, lng: 104.848484 },
  { name: "Chip Mong", lat: 11.580000, lng: 104.850000 },
  { name: "Meas Fresh Fruits", lat: 11.570000, lng: 104.845000 },
];

export default function NearestShops() {
  const [nearest, setNearest] = useState([]);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((pos) => {
      const userLat = pos.coords.latitude;
      const userLng = pos.coords.longitude;

      const sorted = shops
        .map((shop) => ({
          ...shop,
          distance: getDistance(userLat, userLng, shop.lat, shop.lng),
        }))
        .sort((a, b) => a.distance - b.distance);

      setNearest(sorted);
    });
  }, []);

  function getDistance(lat1, lng1, lat2, lng2) {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  return (
    <div>
      <h1>Nearest Shops</h1>
      <ul>
        {nearest.map((shop, i) => (
          <li key={i}>
            {shop.name} - {shop.distance.toFixed(2)} km
          </li>
        ))}
      </ul>
    </div>
  );
}