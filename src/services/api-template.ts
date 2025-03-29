
/**
 * This is a template for creating API services.
 * Copy this file and modify it for your specific data model.
 */
import { ApiService } from '@/lib/api';

// Replace 'ItemType' with your actual data type
interface ItemType {
  id: number;
  [key: string]: any;
}

// Replace 'items' with your resource name (e.g., 'products', 'users', 'pages')
export const itemsService = {
  // Get all items
  getItems: async (): Promise<ItemType[]> => {
    // When connecting to a real API, uncomment this:
    // return ApiService.get('/api/items');
    
    // For development, return mock data:
    return mockItems;
  },
  
  // Get a single item by ID
  getItem: async (id: number): Promise<ItemType> => {
    // When connecting to a real API, uncomment this:
    // return ApiService.get(`/api/items/${id}`);
    
    // For development, return mock data:
    const item = mockItems.find(item => item.id === id);
    if (!item) throw new Error('Item not found');
    return item;
  },
  
  // Create a new item
  createItem: async (data: Omit<ItemType, 'id'>): Promise<ItemType> => {
    // When connecting to a real API, uncomment this:
    // return ApiService.post('/api/items', data);
    
    // For development, return mock data with a new ID:
    const newItem = {
      id: Math.max(...mockItems.map(item => item.id)) + 1,
      ...data
    };
    mockItems.push(newItem);
    return newItem;
  },
  
  // Update an existing item
  updateItem: async (id: number, data: Partial<ItemType>): Promise<ItemType> => {
    // When connecting to a real API, uncomment this:
    // return ApiService.put(`/api/items/${id}`, data);
    
    // For development, update mock data:
    const index = mockItems.findIndex(item => item.id === id);
    if (index === -1) throw new Error('Item not found');
    
    mockItems[index] = { ...mockItems[index], ...data };
    return mockItems[index];
  },
  
  // Delete an item
  deleteItem: async (id: number): Promise<void> => {
    // When connecting to a real API, uncomment this:
    // return ApiService.delete(`/api/items/${id}`);
    
    // For development, remove from mock data:
    const index = mockItems.findIndex(item => item.id === id);
    if (index === -1) throw new Error('Item not found');
    
    mockItems.splice(index, 1);
  }
};

// Mock data for development - replace with your own data structure
const mockItems: ItemType[] = [
  { id: 1, name: 'Item 1', description: 'Description for item 1' },
  { id: 2, name: 'Item 2', description: 'Description for item 2' },
  { id: 3, name: 'Item 3', description: 'Description for item 3' },
];
