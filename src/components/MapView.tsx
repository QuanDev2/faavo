import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import MapView from 'react-native-maps';
import { Place, MapRegion } from '../types';

interface MapViewProps {
  places: Place[];
  onPlaceSelect?: (place: Place) => void;
  initialRegion?: MapRegion;
  showUserLocation?: boolean;
}

const { width, height } = Dimensions.get('window');

export const CustomMapView: React.FC<MapViewProps> = ({
  places,
  onPlaceSelect,
  initialRegion,
  showUserLocation = true,
}) => {
  const [region, setRegion] = useState<MapRegion>(
    initialRegion || {
      latitude: 37.78825,
      longitude: -122.4324,
      latitudeDelta: 0.0922,
      longitudeDelta: 0.0421,
    }
  );

  const handleRegionChange = (newRegion: MapRegion) => {
    setRegion(newRegion);
  };

  const handleMarkerPress = (place: Place) => {
    if (onPlaceSelect) {
      onPlaceSelect(place);
    }
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        region={region}
        onRegionChange={handleRegionChange}
        showsUserLocation={showUserLocation}
        showsMyLocationButton={true}
        showsCompass={true}
        showsScale={true}
        mapType="standard"
      >
        {places.map((place) => (
          <MapView.Marker
            key={place.id}
            coordinate={{
              latitude: place.latitude,
              longitude: place.longitude,
            }}
            title={place.name}
            description={place.description || place.address}
            onPress={() => handleMarkerPress(place)}
          />
        ))}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: width,
    height: height,
  },
});
