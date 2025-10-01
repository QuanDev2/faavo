import { useState, useEffect } from 'react';
import { collectionsService } from '../services/collections';
import { placesService } from '../services/places';
import { Collection, Place } from '../types';

export const useCollections = (userId: string | null) => {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setCollections([]);
      setLoading(false);
      return;
    }

    loadCollections();
  }, [userId]);

  const loadCollections = async () => {
    if (!userId) return;

    try {
      setLoading(true);
      setError(null);

      // Load user's collections
      const userCollections = await collectionsService.getUserCollections(userId);
      
      // Load group collections
      const groupCollections = await collectionsService.getGroupCollections(userId);
      
      // Load places for each collection
      const collectionsWithPlaces = await Promise.all(
        userCollections.map(async (collection) => {
          const places = await placesService.getPlacesByCollection(collection.id);
          return {
            ...collection,
            places: places.map(cp => cp.place).filter(Boolean) as Place[],
          };
        })
      );

      setCollections(collectionsWithPlaces);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load collections');
    } finally {
      setLoading(false);
    }
  };

  const createCollection = async (name: string, description: string, color: string) => {
    if (!userId) throw new Error('User not authenticated');

    try {
      const newCollection = await collectionsService.createCollection({
        user_id: userId,
        name,
        description,
        color,
        is_public: false,
      });

      setCollections(prev => [newCollection, ...prev]);
      return newCollection;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create collection');
      throw err;
    }
  };

  const updateCollection = async (id: string, updates: Partial<Collection>) => {
    try {
      const updatedCollection = await collectionsService.updateCollection(id, updates);
      
      setCollections(prev =>
        prev.map(collection =>
          collection.id === id ? { ...collection, ...updatedCollection } : collection
        )
      );
      
      return updatedCollection;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update collection');
      throw err;
    }
  };

  const deleteCollection = async (id: string) => {
    try {
      await collectionsService.deleteCollection(id);
      
      setCollections(prev => prev.filter(collection => collection.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete collection');
      throw err;
    }
  };

  const addPlaceToCollection = async (collectionId: string, place: Place, notes?: string) => {
    try {
      // First save the place if it doesn't exist
      let savedPlace = place;
      if (!place.id) {
        savedPlace = await placesService.savePlace(place);
      }

      // Add to collection
      await placesService.addPlaceToCollection(collectionId, savedPlace.id, notes);

      // Update local state
      setCollections(prev =>
        prev.map(collection =>
          collection.id === collectionId
            ? {
                ...collection,
                places: [...(collection.places || []), savedPlace],
              }
            : collection
        )
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add place to collection');
      throw err;
    }
  };

  const removePlaceFromCollection = async (collectionId: string, placeId: string) => {
    try {
      await placesService.removePlaceFromCollection(collectionId, placeId);

      // Update local state
      setCollections(prev =>
        prev.map(collection =>
          collection.id === collectionId
            ? {
                ...collection,
                places: collection.places?.filter(place => place.id !== placeId) || [],
              }
            : collection
        )
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove place from collection');
      throw err;
    }
  };

  return {
    collections,
    loading,
    error,
    createCollection,
    updateCollection,
    deleteCollection,
    addPlaceToCollection,
    removePlaceFromCollection,
    refreshCollections: loadCollections,
  };
};
