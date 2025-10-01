import { supabase } from './supabase';
import { Collection, Group } from '../types';

export const collectionsService = {
  // Get user's collections
  getUserCollections: async (userId: string) => {
    const { data, error } = await supabase
      .from('collections')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  // Create new collection
  createCollection: async (collectionData: Omit<Collection, 'id' | 'created_at'>) => {
    const { data, error } = await supabase
      .from('collections')
      .insert(collectionData)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Update collection
  updateCollection: async (id: string, updates: Partial<Collection>) => {
    const { data, error } = await supabase
      .from('collections')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Delete collection
  deleteCollection: async (id: string) => {
    const { error } = await supabase
      .from('collections')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },

  // Get collections shared with groups
  getGroupCollections: async (userId: string) => {
    // First get user's groups
    const { data: userGroups, error: groupsError } = await supabase
      .from('group_members')
      .select('group_id')
      .eq('user_id', userId);

    if (groupsError) throw groupsError;

    if (!userGroups || userGroups.length === 0) {
      return [];
    }

    const groupIds = userGroups.map(g => g.group_id);

    // Get collections shared with these groups
    const { data, error } = await supabase
      .from('group_collections')
      .select(`
        *,
        collection:collections(*)
      `)
      .in('group_id', groupIds);

    if (error) throw error;
    return data;
  },

  // Share collection with group
  shareCollectionWithGroup: async (collectionId: string, groupId: string) => {
    const { data, error } = await supabase
      .from('group_collections')
      .insert({
        collection_id: collectionId,
        group_id: groupId,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Unshare collection from group
  unshareCollectionFromGroup: async (collectionId: string, groupId: string) => {
    const { error } = await supabase
      .from('group_collections')
      .delete()
      .eq('collection_id', collectionId)
      .eq('group_id', groupId);

    if (error) throw error;
  },
};
