import { supabase } from './supabase';
import { Place, Collection, CollectionPlace } from '../types';

export const placesService = {
  // Search places using Google Places API
  searchPlaces: async (query: string, location?: { lat: number; lng: number }) => {
    const apiKey = process.env.EXPO_PUBLIC_GOOGLE_PLACES_API_KEY;
    if (!apiKey) {
      throw new Error('Google Places API key not configured');
    }

    const baseUrl = 'https://maps.googleapis.com/maps/api/place/textsearch/json';
    const params = new URLSearchParams({
      query,
      key: apiKey,
      type: 'establishment',
    });

    if (location) {
      params.append('location', `${location.lat},${location.lng}`);
      params.append('radius', '50000'); // 50km radius
    }

    const response = await fetch(`${baseUrl}?${params}`);
    const data = await response.json();

    if (data.status !== 'OK') {
      throw new Error(`Google Places API error: ${data.status}`);
    }

    return data.results.map((place: any) => ({
      place_id: place.place_id,
      name: place.name,
      formatted_address: place.formatted_address,
      geometry: place.geometry,
      rating: place.rating,
      types: place.types,
      photos: place.photos,
    }));
  },

  // Get place details
  getPlaceDetails: async (placeId: string) => {
    const apiKey = process.env.EXPO_PUBLIC_GOOGLE_PLACES_API_KEY;
    if (!apiKey) {
      throw new Error('Google Places API key not configured');
    }

    const baseUrl = 'https://maps.googleapis.com/maps/api/place/details/json';
    const params = new URLSearchParams({
      place_id: placeId,
      key: apiKey,
      fields: 'name,formatted_address,geometry,rating,types,photos,reviews',
    });

    const response = await fetch(`${baseUrl}?${params}`);
    const data = await response.json();

    if (data.status !== 'OK') {
      throw new Error(`Google Places API error: ${data.status}`);
    }

    return data.result;
  },

  // Save a place to database
  savePlace: async (placeData: Omit<Place, 'id' | 'created_at'>) => {
    const { data, error } = await supabase
      .from('places')
      .insert(placeData)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Get places by collection
  getPlacesByCollection: async (collectionId: string) => {
    const { data, error } = await supabase
      .from('collection_places')
      .select(`
        *,
        place:places(*)
      `)
      .eq('collection_id', collectionId)
      .order('added_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  // Add place to collection
  addPlaceToCollection: async (collectionId: string, placeId: string, notes?: string) => {
    const { data, error } = await supabase
      .from('collection_places')
      .insert({
        collection_id: collectionId,
        place_id: placeId,
        notes,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Remove place from collection
  removePlaceFromCollection: async (collectionId: string, placeId: string) => {
    const { error } = await supabase
      .from('collection_places')
      .delete()
      .eq('collection_id', collectionId)
      .eq('place_id', placeId);

    if (error) throw error;
  },

  // Get all places for user's collections (including group collections)
  getUserPlaces: async (userId: string) => {
    const { data, error } = await supabase
      .from('collection_places')
      .select(`
        *,
        place:places(*),
        collection:collections(*)
      `)
      .or(`collection.user_id.eq.${userId},collection.is_public.eq.true`);

    if (error) throw error;
    return data;
  },
};
