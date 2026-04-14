import request from '@/utils/request';

// Organization types
export interface Organization {
  id: string;
  name: string;
  description?: string;
  logo?: string;
  website?: string;
  settings?: any;
  created_at: string;
  updated_at: string;
}

export interface OrganizationMember {
  id: string;
  user_id: string;
  user_name: string;
  user_email: string;
  user_avatar?: string;
  role: 'owner' | 'admin' | 'member' | 'guest';
  status: 'active' | 'pending' | 'inactive';
  joined_at: string;
}

export interface CreateOrganizationParams {
  name: string;
  description?: string;
  logo?: string;
  website?: string;
}

export interface UpdateOrganizationParams {
  id: string;
  name?: string;
  description?: string;
  logo?: string;
  website?: string;
  settings?: any;
}

export interface InviteMemberParams {
  email: string;
  role: 'admin' | 'member' | 'guest';
}

export interface UpdateMemberRoleParams {
  userId: string;
  role: 'owner' | 'admin' | 'member' | 'guest';
}

// Organization API endpoints
export const organizationService = {
  // Get current user's organizations
  list: async (): Promise<Organization[]> => {
    return request.get('/api/organizations');
  },

  // Get organization detail
  get: async (id: string): Promise<Organization> => {
    return request.get(`/api/organizations/${id}`);
  },

  // Create organization
  create: async (data: CreateOrganizationParams): Promise<Organization> => {
    return request.post('/api/organizations', data);
  },

  // Update organization
  update: async ({ id, ...data }: UpdateOrganizationParams): Promise<Organization> => {
    return request.put(`/api/organizations/${id}`, data);
  },

  // Delete organization
  delete: async (id: string): Promise<void> => {
    return request.delete(`/api/organizations/${id}`);
  },

  // Get organization members
  getMembers: async (
    organizationId: string,
    params?: { page?: number; page_size?: number; keyword?: string }
  ): Promise<{ data: OrganizationMember[]; total: number }> => {
    return request.get(`/api/organizations/${organizationId}/members`, { params });
  },

  // Invite member to organization
  inviteMember: async (
    organizationId: string,
    data: InviteMemberParams
  ): Promise<void> => {
    return request.post(`/api/organizations/${organizationId}/members/invite`, data);
  },

  // Update member role
  updateMemberRole: async (
    organizationId: string,
    { userId, role }: UpdateMemberRoleParams
  ): Promise<void> => {
    return request.put(`/api/organizations/${organizationId}/members/${userId}`, { role });
  },

  // Remove member from organization
  removeMember: async (organizationId: string, userId: string): Promise<void> => {
    return request.delete(`/api/organizations/${organizationId}/members/${userId}`);
  },

  // Accept organization invitation
  acceptInvitation: async (invitationToken: string): Promise<void> => {
    return request.post('/api/organizations/accept-invitation', { token: invitationToken });
  },

  // Decline organization invitation
  declineInvitation: async (invitationToken: string): Promise<void> => {
    return request.post('/api/organizations/decline-invitation', { token: invitationToken });
  },

  // Leave organization
  leave: async (organizationId: string): Promise<void> => {
    return request.post(`/api/organizations/${organizationId}/leave`);
  },

  // Get organization settings
  getSettings: async (organizationId: string): Promise<any> => {
    return request.get(`/api/organizations/${organizationId}/settings`);
  },

  // Update organization settings
  updateSettings: async (organizationId: string, settings: any): Promise<void> => {
    return request.put(`/api/organizations/${organizationId}/settings`, settings);
  },
};

export default organizationService;