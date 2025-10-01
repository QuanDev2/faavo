import { supabase } from './supabase';
import { Group, GroupMember } from '../types';

export const groupsService = {
  // Get user's groups
  getUserGroups: async (userId: string) => {
    const { data, error } = await supabase
      .from('group_members')
      .select(`
        *,
        group:groups(*)
      `)
      .eq('user_id', userId);

    if (error) throw error;
    return data;
  },

  // Create new group
  createGroup: async (groupData: Omit<Group, 'id' | 'created_at'>) => {
    const { data, error } = await supabase
      .from('groups')
      .insert(groupData)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Add member to group
  addMemberToGroup: async (groupId: string, userId: string, role: 'member' | 'admin' = 'member') => {
    const { data, error } = await supabase
      .from('group_members')
      .insert({
        group_id: groupId,
        user_id: userId,
        role,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Remove member from group
  removeMemberFromGroup: async (groupId: string, userId: string) => {
    const { error } = await supabase
      .from('group_members')
      .delete()
      .eq('group_id', groupId)
      .eq('user_id', userId);

    if (error) throw error;
  },

  // Get group members
  getGroupMembers: async (groupId: string) => {
    const { data, error } = await supabase
      .from('group_members')
      .select(`
        *,
        user:profiles(*)
      `)
      .eq('group_id', groupId);

    if (error) throw error;
    return data;
  },

  // Update member role
  updateMemberRole: async (groupId: string, userId: string, role: 'member' | 'admin') => {
    const { data, error } = await supabase
      .from('group_members')
      .update({ role })
      .eq('group_id', groupId)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Delete group
  deleteGroup: async (groupId: string) => {
    const { error } = await supabase
      .from('groups')
      .delete()
      .eq('id', groupId);

    if (error) throw error;
  },
};
