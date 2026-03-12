import { useEffect, useState } from "react";

export default function BuildingMap() {
  const [mapUrl, setMapUrl] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        const url = `https://maps.google.com/maps?q=${lat},${lon}&z=18&output=embed`;
        setMapUrl(url);
      },
      (err) => {
        setError("Location permission denied or unavailable.");
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Building Map</h2>

      {error && <p>{error}</p>}

      {mapUrl ? (
        <iframe
          title="map"
          src={mapUrl}
          width="100%"
          height="500"
          style={{ border: "0", borderRadius: "10px" }}
        ></iframe>
      ) : (
        <p>Getting your location...</p>
      )}
    </div>
  );
}