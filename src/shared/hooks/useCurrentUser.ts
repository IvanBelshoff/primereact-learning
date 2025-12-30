import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../services/api/client';
import type { User } from '../interfaces';

export const useCurrentUser = (userId: string | null) => {
  return useQuery({
    queryKey: ['currentUser', userId],
    queryFn: async () => {
      if (!userId) {
        throw new Error('User ID not available');
      }
      
      const response = await apiClient.get<User>(`/usuarios/${userId}`);
      return response.data;
    },
    enabled: !!userId,
    staleTime: 5 * 60 * 1000, // 5 minutos
    retry: 1,
  });
};
