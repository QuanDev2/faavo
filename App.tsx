import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, TouchableOpacity, Text, Modal } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { useAuth } from './src/hooks/useAuth';
import { useCollections } from './src/hooks/useCollections';
import { CustomMapView } from './src/components/MapView';
import { PlaceSearch } from './src/components/PlaceSearch';
import { CollectionList } from './src/components/CollectionList';
import { Place, SearchResult, MapRegion } from './src/types';

const queryClient = new QueryClient();

export default function App() {
  const { user, loading: authLoading, signIn, signUp, signOut } = useAuth();
  const { collections, loading: collectionsLoading, addPlaceToCollection } = useCollections(user?.id || null);
  
  const [showSearch, setShowSearch] = useState(false);
  const [showCollections, setShowCollections] = useState(false);
  const [enabledCollections, setEnabledCollections] = useState<Set<string>>(new Set());
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  // Get all places from enabled collections
  const visiblePlaces = collections
    .filter(collection => enabledCollections.has(collection.id))
    .flatMap(collection => collection.places || []);

  const handlePlaceSelect = async (searchResult: SearchResult) => {
    const place: Place = {
      id: '', // Will be generated when saved
      name: searchResult.name,
      description: searchResult.formatted_address,
      latitude: searchResult.geometry.location.lat,
      longitude: searchResult.geometry.location.lng,
      address: searchResult.formatted_address,
      rating: searchResult.rating,
      place_type: searchResult.types[0],
      external_id: searchResult.place_id,
      created_at: new Date().toISOString(),
    };

    setSelectedPlace(place);
    setShowSearch(false);
  };

  const handleCollectionToggle = (collectionId: string, enabled: boolean) => {
    setEnabledCollections(prev => {
      const newSet = new Set(prev);
      if (enabled) {
        newSet.add(collectionId);
      } else {
        newSet.delete(collectionId);
      }
      return newSet;
    });
  };

  const handleSaveToCollection = async (collectionId: string, notes?: string) => {
    if (!selectedPlace) return;

    try {
      await addPlaceToCollection(collectionId, selectedPlace, notes);
      setSelectedPlace(null);
    } catch (error) {
      console.error('Failed to save place:', error);
    }
  };

  if (authLoading) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <View style={styles.loadingContainer}>
            <Text>Loading...</Text>
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  if (!user) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <View style={styles.authContainer}>
            <Text style={styles.title}>Welcome to Faavo</Text>
            <Text style={styles.subtitle}>Share your favorite places with friends</Text>
            
            <TouchableOpacity style={styles.authButton} onPress={() => signIn('test@example.com', 'password')}>
              <Text style={styles.authButtonText}>Sign In (Demo)</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.authButton} onPress={() => signUp('test@example.com', 'password')}>
              <Text style={styles.authButtonText}>Sign Up (Demo)</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <StatusBar style="auto" />
          
          <CustomMapView
            places={visiblePlaces}
            onPlaceSelect={setSelectedPlace}
            initialRegion={{
              latitude: 37.78825,
              longitude: -122.4324,
              latitudeDelta: 0.0922,
              longitudeDelta: 0.0421,
            }}
          />

          {/* Floating Action Buttons */}
          <View style={styles.fabContainer}>
            <TouchableOpacity
              style={styles.fab}
              onPress={() => setShowSearch(true)}
            >
              <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.fab, styles.fabSecondary]}
              onPress={() => setShowCollections(true)}
            >
              <Text style={styles.fabText}>📁</Text>
            </TouchableOpacity>
          </View>

          {/* Search Modal */}
          <Modal
            visible={showSearch}
            animationType="slide"
            presentationStyle="pageSheet"
          >
            <PlaceSearch
              onPlaceSelect={handlePlaceSelect}
              onClose={() => setShowSearch(false)}
            />
          </Modal>

          {/* Collections Modal */}
          <Modal
            visible={showCollections}
            animationType="slide"
            presentationStyle="pageSheet"
          >
            <CollectionList
              collections={collections}
              onCollectionToggle={handleCollectionToggle}
              onCollectionPress={() => {}}
              enabledCollections={enabledCollections}
            />
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowCollections(false)}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </Modal>

          {/* Place Selection Modal */}
          {selectedPlace && (
            <Modal
              visible={!!selectedPlace}
              animationType="slide"
              presentationStyle="pageSheet"
            >
              <View style={styles.placeModal}>
                <Text style={styles.placeTitle}>{selectedPlace.name}</Text>
                <Text style={styles.placeAddress}>{selectedPlace.address}</Text>
                
                <Text style={styles.collectionTitle}>Save to Collection:</Text>
                {collections.map(collection => (
                  <TouchableOpacity
                    key={collection.id}
                    style={styles.collectionButton}
                    onPress={() => handleSaveToCollection(collection.id)}
                  >
                    <Text style={styles.collectionButtonText}>{collection.name}</Text>
                  </TouchableOpacity>
                ))}
                
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => setSelectedPlace(null)}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </Modal>
          )}
        </SafeAreaView>
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  authContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
    textAlign: 'center',
  },
  authButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
    marginBottom: 15,
    minWidth: 200,
  },
  authButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  fabContainer: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    alignItems: 'center',
  },
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  fabSecondary: {
    backgroundColor: '#34C759',
  },
  fabText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  closeButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    margin: 20,
    borderRadius: 8,
  },
  closeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  placeModal: {
    flex: 1,
    padding: 20,
    backgroundColor: 'white',
  },
  placeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  placeAddress: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  collectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
  },
  collectionButton: {
    backgroundColor: '#F0F0F0',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  collectionButtonText: {
    fontSize: 16,
    textAlign: 'center',
  },
  cancelButton: {
    backgroundColor: '#FF3B30',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
  },
  cancelButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});
