'use client';
import { useEffect, useRef } from 'react';
import toast from 'react-hot-toast';

interface Props {
    onPlaceSelect: (fields: {
        address: string;
        city?: string;
        state?: string;
        zipCode?: string;
    }) => void;
}

const serviceCenters = [
    { name: "Philadelphia", zip: "19115", lat: 40.0825, lng: -75.0534 },
    { name: "Lakewood", zip: "08701", lat: 40.0828, lng: -74.2090 },
    { name: "Aventura", zip: "33180", lat: 25.9565, lng: -80.1446 },
];

function isWithinServiceArea(lat: number, lng: number, radiusMiles = 50) {
    const toRad = (value: number) => (value * Math.PI) / 180;
    const haversine = (lat1: number, lon1: number, lat2: number, lon2: number) => {
        const R = 3958.8; // miles
        const dLat = toRad(lat2 - lat1);
        const dLon = toRad(lon2 - lon1);
        const a =
            Math.sin(dLat / 2) ** 2 +
            Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
        return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    };
    return serviceCenters.some(center => {
        const distance = haversine(lat, lng, center.lat, center.lng);
        return distance <= radiusMiles;
    });
}

export default function LocationPicker({ onPlaceSelect }: Props) {
    const inputRef = useRef<HTMLInputElement | null>(null);
    const mapRef = useRef<HTMLDivElement | null>(null);
    const markerRef = useRef<google.maps.Marker | null>(null);
    const mapInstance = useRef<google.maps.Map | null>(null);
    const isProcessingRef = useRef(false);

    useEffect(() => {
        if (typeof window === 'undefined' || !window.google) return;

        const autocomplete = new window.google.maps.places.Autocomplete(inputRef.current!, {
            fields: ['address_components', 'geometry', 'formatted_address'],
        });

        autocomplete.addListener('place_changed', () => {
            if (isProcessingRef.current) return;
            isProcessingRef.current = true;

            const place = autocomplete.getPlace();
            if (!place.geometry || !place.address_components) {
                isProcessingRef.current = false;
                return;
            }

            const latLng = place.geometry.location;
            if (!latLng) {
                isProcessingRef.current = false;
                return;
            }

            const lat = latLng.lat();
            const lng = latLng.lng();

            if (!isWithinServiceArea(lat, lng)) {
                toast.error("Sorry, we currently do not operate in this area.");

                // Clear Formik fields via onPlaceSelect
                onPlaceSelect({
                    address: '',
                    city: '',
                    state: '',
                    zipCode: '',
                });

                // Clear the input field
                if (inputRef.current) {
                    inputRef.current.value = '';
                }

                isProcessingRef.current = false;
                return;
            }


            const components: Record<string, string> = {};
            place.address_components.forEach((comp) => {
                if (comp.types.includes('locality')) components.city = comp.long_name;
                if (comp.types.includes('administrative_area_level_1')) components.state = comp.short_name;
                if (comp.types.includes('postal_code')) components.zipCode = comp.long_name;
            });

            if (!place.formatted_address) {
                isProcessingRef.current = false;
                return;
            }

            onPlaceSelect({
                address: place.formatted_address,
                city: components.city,
                state: components.state,
                zipCode: components.zipCode,
            });

            if (mapInstance.current && markerRef.current) {
                mapInstance.current.setCenter(latLng);
                markerRef.current.setPosition(latLng);
            }

            // Reset the flag after 300ms to allow future selections
            setTimeout(() => {
                isProcessingRef.current = false;
            }, 300);
        });

        const defaultCenter = { lat: 40.73061, lng: -73.935242 };

        mapInstance.current = new google.maps.Map(mapRef.current!, {
            center: defaultCenter,
            zoom: 12,
        });

        markerRef.current = new google.maps.Marker({
            map: mapInstance.current,
            position: defaultCenter,
        });

        mapInstance.current.addListener('click', (e: any) => {
            const latLng = e.latLng;
            if (!latLng) return;

            const lat = latLng.lat();
            const lng = latLng.lng();

            if (!isWithinServiceArea(lat, lng)) {
                toast.error("Sorry, we currently do not operate in this area.");
                onPlaceSelect({
                    address: '',
                    city: '',
                    state: '',
                    zipCode: '',
                });

                if (inputRef.current) {
                    inputRef.current.value = '';
                }
                return;
            }

            const geocoder = new google.maps.Geocoder();
            markerRef.current!.setPosition(latLng);
            mapInstance.current!.panTo(latLng);

            geocoder.geocode({ location: latLng }, (results, status) => {
                if (status === 'OK' && results?.[0]) {
                    const result = results[0];
                    const components: Record<string, string> = {};

                    result.address_components.forEach((comp) => {
                        if (comp.types.includes('locality')) components.city = comp.long_name;
                        if (comp.types.includes('administrative_area_level_1')) components.state = comp.short_name;
                        if (comp.types.includes('postal_code')) components.zipCode = comp.long_name;
                    });

                    onPlaceSelect({
                        address: result.formatted_address,
                        city: components.city,
                        state: components.state,
                        zipCode: components.zipCode,
                    });

                    if (inputRef.current) {
                        inputRef.current.value = result.formatted_address;
                    }
                }
            });
        });
    }, [onPlaceSelect]);

    return (
        <div className="space-y-4">
            <label className="block text-sm font-medium mb-1 text-gray-700">
                Address <span className="text-red-500">*</span>
            </label>
            <input
                ref={inputRef}
                type="text"
                placeholder="Search address"
                className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#265A58] text-black placeholder-black"
            />
            <div
                ref={mapRef}
                className="w-full h-[300px] rounded border border-gray-300"
            />
        </div>
    );
}
