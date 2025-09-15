"use client";

import React, { useEffect, useRef, useState } from "react";
import { GoogleMap, Marker, useLoadScript } from "@react-google-maps/api";

interface Props {
  providerId?: string; // ✅ identify which provider's polygon to load
  address?: string;
  city?: string;
  province?: string;
  country?: string;
}

interface LatLng {
  lat: number;
  lng: number;
}

const containerStyle = { width: "100%", height: "500px" };
const defaultCenter = { lat: 49.2784262, lng: -123.0155276 };

export default function WorkAreaMap({
  providerId,
  address,
  city,
  province,
  country,

}: Props) {
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [center, setCenter] =
    useState<google.maps.LatLngLiteral>(defaultCenter);
  const polygonRef = useRef<google.maps.Polygon | null>(null);

  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: process.env.NEXT_PUBLIC_PLACES_API_KEY || "",
    libraries: ["drawing"],
  });

  // ✅ Center map using address
  useEffect(() => {
    const timeout = setTimeout(() => {
      const fullAddress = `${address}, ${city}, ${province}, ${country}`;
      const isAnyAddressFieldProvided = address || city || province || country;

      if (!isAnyAddressFieldProvided) {
        setCenter(defaultCenter);
        return;
      }

      fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
          fullAddress
        )}&key=${process.env.NEXT_PUBLIC_PLACES_API_KEY}`
      )
        .then((res) => res.json())
        .then((data) => {
          if (data.status === "OK" && data.results.length > 0) {
            const location = data.results[0].geometry.location;
            setCenter(location);
          } else {
            setCenter(defaultCenter);
          }
        })
        .catch(() => setCenter(defaultCenter));
    }, 500);

    return () => clearTimeout(timeout);
  }, [address, city, province, country]);

  // ✅ Polygon Drawing
  useEffect(() => {
    if (!isLoaded || !map) return;
    if (!window.google?.maps?.drawing) {
      console.error("Drawing library not available.");
      return;
    }

    const dm = new window.google.maps.drawing.DrawingManager({
      drawingMode: window.google.maps.drawing.OverlayType.POLYGON,
      drawingControl: true,
      drawingControlOptions: {
        position: window.google.maps.ControlPosition.TOP_CENTER,
        drawingModes: [window.google.maps.drawing.OverlayType.POLYGON],
      },
      polygonOptions: { editable: true, draggable: true },
    });

    dm.setMap(map);

    const listener = window.google.maps.event.addListener(
      dm,
      "overlaycomplete",
      (event: google.maps.drawing.OverlayCompleteEvent) => {
        if (polygonRef.current) {
          polygonRef.current.setMap(null);
        }

        if (event.type === window.google.maps.drawing.OverlayType.POLYGON) {
          polygonRef.current = event.overlay as google.maps.Polygon;
          dm.setDrawingMode(null);
        }
      }
    );

    return () => {
      if (listener) window.google.maps.event.removeListener(listener);
      dm.setMap(null);
    };
  }, [isLoaded, map]);

  // ✅ Save polygon
  const savePolygon = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    if (!polygonRef.current) {
      alert("Draw a polygon first.");
      return;
    }

    const coords: LatLng[] = polygonRef.current
      .getPath()
      .getArray()
      .map((p) => ({ lat: p.lat(), lng: p.lng() }));

    if (coords.length > 0) {
      coords.push({ ...coords[0] }); // close loop
    }
    console.log('coords', coords);

    // try {
    //   const res = await fetch(`/api/polygons/${providerId}`, {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify({ coordinates: coords }),
    //   });
    //   if (!res.ok) throw new Error("Failed to save polygon");
    //   const data = await res.json();
    //   console.log("✅ Polygon saved:", data);
    //   alert("Work Area Saved Successfully.");
    // } catch (err) {
    //   console.error("❌ Error saving polygon:", err);
    //   alert("Error saving polygon");
    // }
  };

  // ✅ Load polygon from API
  const loadPolygon = async () => {
    if (!map) return;

    try {
      const res = await fetch(`/api/polygons/${providerId}`);
      if (!res.ok) throw new Error("Failed to load polygon");
      const data = await res.json();

      if (!data?.coordinates || data.coordinates.length === 0) {
        alert("No saved polygon found");
        return;
      }

      // Clear old polygon if exists
      if (polygonRef.current) polygonRef.current.setMap(null);

      const newPoly = new window.google.maps.Polygon({
        paths: data.coordinates,
        map,
        editable: true,
        draggable: true,
      });

      polygonRef.current = newPoly;

      // ✅ Re-center map to polygon bounds
      const bounds = new window.google.maps.LatLngBounds();
      data.coordinates.forEach((c: LatLng) => bounds.extend(c));
      map.fitBounds(bounds);

      console.log("✅ Polygon loaded");
    } catch (err) {
      console.error("❌ Error loading polygon:", err);
      alert("Error loading polygon");
    }
  };

  // useEffect(() => {
  //   loadPolygon()
  // }, [])

  if (loadError) return <div>Map failed to load</div>;
  if (!isLoaded) return <div>Loading map...</div>;

  return (
    <div className="w-[90%] mx-auto mb-4">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={14}
        onLoad={setMap}
        onUnmount={() => setMap(null)}
      >
        {/* ✅ Always show marker at address */}
        <Marker position={center} />
      </GoogleMap>

      <br />
      {/* <button
        onClick={(e) => savePolygon(e)}
        className="bg-blue-600 text-white px-4 py-2 rounded mr-2"
      >
        Save Work Area
      </button>
      <button
        onClick={loadPolygon}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Load Work Area
      </button> */}
    </div>
  );
}
