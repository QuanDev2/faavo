import React from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  Text,
  StyleSheet,
  Switch,
} from 'react-native';
import { Collection } from '../types';

interface CollectionListProps {
  collections: Collection[];
  onCollectionToggle: (collectionId: string, enabled: boolean) => void;
  onCollectionPress: (collection: Collection) => void;
  enabledCollections: Set<string>;
}

export const CollectionList: React.FC<CollectionListProps> = ({
  collections,
  onCollectionToggle,
  onCollectionPress,
  enabledCollections,
}) => {
  const renderCollection = ({ item }: { item: Collection }) => {
    const isEnabled = enabledCollections.has(item.id);

    return (
      <TouchableOpacity
        style={styles.collectionItem}
        onPress={() => onCollectionPress(item)}
      >
        <View style={styles.collectionInfo}>
          <View style={[styles.colorIndicator, { backgroundColor: item.color }]} />
          <View style={styles.collectionDetails}>
            <Text style={styles.collectionName}>{item.name}</Text>
            {item.description && (
              <Text style={styles.collectionDescription}>{item.description}</Text>
            )}
            <Text style={styles.placeCount}>
              {item.places?.length || 0} places
            </Text>
          </View>
        </View>
        <Switch
          value={isEnabled}
          onValueChange={(enabled) => onCollectionToggle(item.id, enabled)}
          trackColor={{ false: '#E0E0E0', true: '#007AFF' }}
          thumbColor={isEnabled ? '#FFFFFF' : '#FFFFFF'}
        />
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Collections</Text>
      <FlatList
        data={collections}
        keyExtractor={(item) => item.id}
        renderItem={renderCollection}
        style={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    padding: 16,
    color: '#333',
  },
  list: {
    flex: 1,
  },
  collectionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  collectionInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  colorIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  collectionDetails: {
    flex: 1,
  },
  collectionName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  collectionDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  placeCount: {
    fontSize: 12,
    color: '#999',
  },
});
