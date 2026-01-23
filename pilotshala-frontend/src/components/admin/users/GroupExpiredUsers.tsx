import React, { useState, useEffect, useCallback } from 'react';
import { format } from 'date-fns';
import { getExpiryGroupsApi } from '@/apis/user';

interface User {
  _id: string;
  name: string;
  email: string;
  expiryDate: string;
  plan: {
    title: string;
    price: number;
    interval: string;
  };
  status: string;
  daysUntilExpiry: number;
}

interface ExpiryGroup {
  expiryDate: string;
  userCount: number;
  users: User[];
}

const ExpiryGroupsPage: React.FC = () => {
  const [expiryGroups, setExpiryGroups] = useState<ExpiryGroup[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    daysFromNow: '',
    includeExpired: false
  });

  const fetchExpiryGroups = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params: { daysFromNow?: string; includeExpired?: boolean } = {};
      if (filters.daysFromNow) {
        params.daysFromNow = filters.daysFromNow;
      }
      if (filters.includeExpired) {
        params.includeExpired = filters.includeExpired;
      }
      const response = await getExpiryGroupsApi(params);
      setExpiryGroups(response.data);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch expiry groups';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchExpiryGroups();
  }, [fetchExpiryGroups]);

  const handleFilterChange = (key: string, value: string | boolean) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const getStatusColor = (status: string, daysUntilExpiry: number) => {
    if (status === 'expired') return 'text-red-600';
    if (daysUntilExpiry <= 3) return 'text-red-500';
    if (daysUntilExpiry <= 7) return 'text-orange-500';
    if (daysUntilExpiry <= 14) return 'text-yellow-600';
    return 'text-green-600';
  };

  const getStatusText = (status: string, daysUntilExpiry: number, expiryDate: string) => {
    // Calculate days until expiry on frontend to avoid backend timezone issues
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Set to start of day
    
    const expiry = new Date(expiryDate);
    expiry.setHours(0, 0, 0, 0); // Set to start of day
    
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (status === 'expired') return 'Expired';
    if (diffDays < 0) return 'Expired';
    if (diffDays === 0) return 'Expires Today';
    if (diffDays === 1) return 'Expires Tomorrow';
    return `Expires in ${diffDays} days`;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        <strong>Error:</strong> {error}
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Users by Expiry Date
        </h2>
        
        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow-sm border mb-6">
          <h2 className="text-lg font-semibold mb-4">Filters</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Days from now
              </label>
              <input
                type="number"
                value={filters.daysFromNow}
                onChange={(e) => handleFilterChange('daysFromNow', e.target.value)}
                placeholder="e.g., 7 for next 7 days"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="includeExpired"
                checked={filters.includeExpired}
                onChange={(e) => handleFilterChange('includeExpired', e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="includeExpired" className="ml-2 text-sm text-gray-700">
                Include expired subscriptions
              </label>
            </div>
          </div>
        </div>

        {/* Expiry Groups */}
        <div className="space-y-6">
          {expiryGroups.map((group) => (
            <div key={group.expiryDate} className="bg-white rounded-lg shadow-sm border">
              <div className="px-6 py-4 border-b border-gray-200">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {format(new Date(group.expiryDate), 'EEEE, MMMM d, yyyy')}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {group.userCount} user(s) expiring on this date
                  </p>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        User
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Plan
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {group.users.map((user) => (
                      <tr key={user._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {user.name}
                            </div>
                            <div className="text-sm text-gray-500">
                              {user.email}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">
                            {user.plan?.title || 'No Plan'}
                          </div>
                          <div className="text-sm text-gray-500">
                            {user.plan?.price ? `${user.plan.price}/${user.plan.interval}` : ''}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`text-sm font-medium ${getStatusColor(user.status, user.daysUntilExpiry)}`}>
                            {getStatusText(user.status, user.daysUntilExpiry, user.expiryDate)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>

        {expiryGroups.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No users found with the current filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpiryGroupsPage;