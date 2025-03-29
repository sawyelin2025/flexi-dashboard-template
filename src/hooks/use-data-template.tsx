
/**
 * This is a template for creating React Query hooks for data fetching.
 * Copy this file and modify it for your specific data model.
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
// Import your service - update the import path and service name as needed
// import { itemsService } from '@/services/api-template';

// Replace 'ItemType' with your actual data type
interface ItemType {
  id: number;
  [key: string]: any;
}

// Example service import (replace with your actual service)
const itemsService = {
  getItems: async () => [] as ItemType[],
  getItem: async (id: number) => ({} as ItemType),
  createItem: async (data: Omit<ItemType, 'id'>) => ({} as ItemType),
  updateItem: async (id: number, data: Partial<ItemType>) => ({} as ItemType),
  deleteItem: async (id: number) => {},
};

// Replace 'items' with your resource name in the query keys
export const useItems = () => {
  return useQuery({
    queryKey: ['items'],
    queryFn: itemsService.getItems
  });
};

export const useItem = (id: number) => {
  return useQuery({
    queryKey: ['items', id],
    queryFn: () => itemsService.getItem(id),
    enabled: !!id // Only run the query if we have an ID
  });
};

export const useItemMutations = () => {
  const queryClient = useQueryClient();
  
  // Create mutation
  const createMutation = useMutation({
    mutationFn: (data: Omit<ItemType, 'id'>) => itemsService.createItem(data),
    onSuccess: () => {
      // Invalidate the items list query to trigger a refetch
      queryClient.invalidateQueries({ queryKey: ['items'] });
    }
  });
  
  // Update mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<ItemType> }) => 
      itemsService.updateItem(id, data),
    onSuccess: (data) => {
      // Update both the list and the individual item queries
      queryClient.invalidateQueries({ queryKey: ['items'] });
      queryClient.invalidateQueries({ queryKey: ['items', data.id] });
    }
  });
  
  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: (id: number) => itemsService.deleteItem(id),
    onSuccess: (_, id) => {
      // Update the list query and remove the individual item query
      queryClient.invalidateQueries({ queryKey: ['items'] });
      queryClient.removeQueries({ queryKey: ['items', id] });
    }
  });
  
  return {
    createItem: createMutation.mutate,
    isCreating: createMutation.isPending,
    updateItem: updateMutation.mutate,
    isUpdating: updateMutation.isPending,
    deleteItem: deleteMutation.mutate,
    isDeleting: deleteMutation.isPending
  };
};
