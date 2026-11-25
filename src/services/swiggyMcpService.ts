import { DEMO_RESTAURANTS } from '../data/mockData';
import type { MenuItem, Restaurant } from '../types';

export interface SwiggyMcpStatus {
  mode: 'demo_mock' | 'mcp_connected';
  endpointConfigured: boolean;
  capabilities: {
    name: string;
    status: 'mock_fallback' | 'requires_official_access';
    description: string;
  }[];
}

/**
 * Service layer separating Swiggy MCP integration from local mock data.
 * When VITE_SWIGGY_MCP_URL is not configured, all calls safely use local
 * sample data and clearly report demo mode.
 */
export const swiggyMcpService = {
  getIntegrationStatus(): SwiggyMcpStatus {
    const mcpUrl = import.meta.env.VITE_SWIGGY_MCP_URL as string | undefined;
    const isConnected = Boolean(mcpUrl && mcpUrl.trim().length > 0);

    return {
      mode: isConnected ? 'mcp_connected' : 'demo_mock',
      endpointConfigured: isConnected,
      capabilities: [
        {
          name: 'Restaurant Discovery',
          status: isConnected ? 'mock_fallback' : 'requires_official_access',
          description: 'Search nearby campus-serving restaurants and live availability.',
        },
        {
          name: 'Menu & Pricing Sync',
          status: isConnected ? 'mock_fallback' : 'requires_official_access',
          description: 'Retrieve structured menu items, variants, and student pricing.',
        },
        {
          name: 'Cart & Group Order Sync',
          status: 'requires_official_access',
          description: 'Submit multi-user group carts and apply verified campus promos.',
        },
        {
          name: 'Fulfilment & Pickup Tracking',
          status: 'requires_official_access',
          description: 'Real-time kitchen prep and campus drop-bay arrival status.',
        },
      ],
    };
  },

  async discoverRestaurants(campusId?: string): Promise<{
    restaurants: Restaurant[];
    source: 'demo_mock' | 'mcp';
  }> {
    const filtered = campusId
      ? DEMO_RESTAURANTS.filter((r) => r.campusIds.includes(campusId))
      : DEMO_RESTAURANTS;

    return {
      restaurants: filtered,
      source: 'demo_mock',
    };
  },

  async getRestaurantMenu(restaurantId: string): Promise<{
    restaurant: Restaurant | undefined;
    items: MenuItem[];
    source: 'demo_mock' | 'mcp';
  }> {
    const restaurant = DEMO_RESTAURANTS.find((r) => r.id === restaurantId);
    return {
      restaurant,
      items: restaurant?.menu ?? [],
      source: 'demo_mock',
    };
  },
};
