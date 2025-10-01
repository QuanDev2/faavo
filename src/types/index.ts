export interface User {
  id: string;
  email: string;
  username: string;
  avatar_url?: string;
  created_at: string;
}

export interface Collection {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  is_public: boolean;
  color: string;
  created_at: string;
  places?: Place[];
}

export interface Place {
  id: string;
  name: string;
  description?: string;
  latitude: number;
  longitude: number;
  address?: string;
  place_type?: string;
  rating?: number;
  image_url?: string;
  external_id?: string;
  created_at: string;
}

export interface CollectionPlace {
  id: string;
  collection_id: string;
  place_id: string;
  added_at: string;
  notes?: string;
  place?: Place;
}

export interface Group {
  id: string;
  name: string;
  description?: string;
  created_by: string;
  created_at: string;
  members?: GroupMember[];
}

export interface GroupMember {
  id: string;
  group_id: string;
  user_id: string;
  role: 'member' | 'admin';
  joined_at: string;
  user?: User;
}

export interface GroupCollection {
  id: string;
  group_id: string;
  collection_id: string;
  shared_at: string;
  collection?: Collection;
}

export interface MapRegion {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
}

export interface SearchResult {
  place_id: string;
  name: string;
  formatted_address: string;
  geometry: {
    location: {
      lat: number;
      lng: number;
    };
  };
  rating?: number;
  types: string[];
}
