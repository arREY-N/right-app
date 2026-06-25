import { Location as LocationModel } from "@/features/shared/location-domain/models/Location";
import * as Location from 'expo-location';
import { useEffect, useRef, useState } from "react";

export const useLocationController = () => {
    const [domainError, setDomainError] = useState<string | null>(null);
    const [isLocationLoading, setIsLocationLoading] = useState(false);
    const [location, setLocation] = useState<LocationModel>();

    const locationSubscription = useRef<Location.LocationSubscription | null>(null);

    const startLocationTracking = async () => {
        try {
            setDomainError(null);
            setIsLocationLoading(true);
            
            console.log('Requesting location permissions...');
            const { status } = await Location.requestForegroundPermissionsAsync();

            console.log('Location permission status:', status);
            if (status !== 'granted') {
                throw new Error('Location permission denied. Please enable location services to submit a report.');
            }

            // 🌟 STEP 1: Get the immediate snapshot right now to unlock the UI instantly
            console.log('Fetching instant current position snapshot...');
            const initialPosition = await Location.getCurrentPositionAsync({
                accuracy: Location.Accuracy.Balanced,
            });
            
            const { latitude, longitude } = initialPosition.coords;
            console.log('Initial location received:', { latitude, longitude });

            // Run an immediate lookup
            const initialGeo = await Location.reverseGeocodeAsync({ latitude, longitude });
            console.log('Initial reverse geocode result:', initialGeo);
            if (initialGeo && initialGeo.length > 0) {
                const address = initialGeo[0];
                setLocation({
                    street: address.street || address.name || '',
                    barangay: 0,
                    city: (address.city as LocationModel['city']) || 'Unknown',
                    region: (address.region as LocationModel['region']) || 'Unknown',
                    latitude,
                    longitude,
                });
                console.log('in 46', {
                    street: address.street || address.name || '',
                    barangay: 0,
                    city: (address.city as LocationModel['city']) || 'Unknown',
                    region: (address.region as LocationModel['region']) || 'Unknown',
                    latitude,
                    longitude,
                });
                
                return;
            }
            
            // Immediately drop the loading spinner so your UI interactive elements unlock!
            setIsLocationLoading(false);

            // 🌟 STEP 2: Quietly spin up the streaming watch listener for active movement updates
            if (locationSubscription.current) {
                locationSubscription.current.remove();
            }

            console.log('Starting background streaming watch listener...');
            locationSubscription.current = await Location.watchPositionAsync(
                {
                    accuracy: Location.Accuracy.Balanced,
                    distanceInterval: 10,
                },
                async (newPosition) => {
                    const currentCoords = newPosition.coords;
                    console.log('Stream updated coordinates:', { latitude: currentCoords.latitude, longitude: currentCoords.longitude });
                    
                    try {
                        const geoResponse = await Location.reverseGeocodeAsync({ 
                            latitude: currentCoords.latitude, 
                            longitude: currentCoords.longitude 
                        });

                        if (geoResponse && geoResponse.length > 0) {
                            const address = geoResponse[0];
                            setLocation({
                                street: address.street || address.name || '',
                                barangay: 0,
                                city: (address.city as LocationModel['city']) || 'Unknown',
                                region: (address.region as LocationModel['region']) || 'Unknown',
                                latitude: currentCoords.latitude,
                                longitude: currentCoords.longitude,
                            });
                            console.log({
                                street: address.street || address.name || '',
                                barangay: 0,
                                city: (address.city as LocationModel['city']) || 'Unknown',
                                region: (address.region as LocationModel['region']) || 'Unknown',
                                latitude: currentCoords.latitude,
                                longitude: currentCoords.longitude,
                            });

                        }
                    } catch (streamGeoErr) {
                        console.log('Stream reverse geocode failed silently:', streamGeoErr);
                        setDomainError('Failed to update location during streaming. Using last known location.'); // Non-blocking error for streaming updates
                    }
                }
            );

        } catch (error) {
            console.log('Error during location execution:', (error as Error).message);
            setDomainError((error as Error).message || 'Failed to securely capture local GPS bounds.');
            setIsLocationLoading(false); // Make sure the spinner drops if a validation or permission crashes
        }
    };

    useEffect(() => {
        startLocationTracking();
        return () => {
            if(locationSubscription.current) {
                locationSubscription.current.remove(); 
            }
        };
    },[]);

    return { 
        domainError, 
        isLocationLoading,
        location,
        setLocation,
        startLocationTracking,
    };
}