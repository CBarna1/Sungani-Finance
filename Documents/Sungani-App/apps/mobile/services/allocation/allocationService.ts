// Get the correct API URL based on environment
// For development: use your machine's IP address (e.g., 192.168.x.x)
const getAPIBaseURL = () => {
  const DEV_API_HOST = process.env.REACT_APP_API_HOST || '172.31.96.1';
  const API_PORT = process.env.REACT_APP_API_PORT || '3000';
  return `http://${DEV_API_HOST}:${API_PORT}`;
};

const API_BASE_URL = getAPIBaseURL();

interface CategoryAllocation {
  name: string;
  percentage: number;
  icon: string;
  color: string;
  amount: number;
  accountNumber?: string;
  accountType?: 'mobile_money' | 'bank_account';
  accountName?: string;
  provider?: string;
}

export const allocationService = {
  // Send allocation data with account numbers to backend for processing
  async processTransfers(userId: string, allocations: CategoryAllocation[]) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/allocations/transfer`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          allocations,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error processing transfers:', error);
      throw error;
    }
  },

  // Save allocation data to backend for persistence
  async saveAllocation(userId: string, allocations: CategoryAllocation[]) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/allocations/save`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          allocations,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error saving allocation:', error);
      throw error;
    }
  },

  // Fetch previous allocations
  async getAllocations(userId: string) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/allocations/${userId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching allocations:', error);
      throw error;
    }
  },
};
