import React from 'react';

const LoadingSkeleton = () => {
  return (
    <div className="space-y-6">
      {/* Filter Panel Skeleton */}
      <div className="bg-card border border-border rounded-lg shadow-subtle">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center space-x-2">
            <div className="w-5 h-5 bg-muted rounded animate-pulse"></div>
            <div className="w-16 h-4 bg-muted rounded animate-pulse"></div>
          </div>
          <div className="w-6 h-6 bg-muted rounded animate-pulse"></div>
        </div>
        <div className="p-4 space-y-4">
          <div className="w-full h-10 bg-muted rounded animate-pulse"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="w-full h-10 bg-muted rounded animate-pulse"></div>
            <div className="w-full h-10 bg-muted rounded animate-pulse"></div>
          </div>
        </div>
      </div>
      {/* Table Header Skeleton */}
      <div className="bg-card border border-border rounded-lg">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center space-x-4">
            <div className="w-32 h-6 bg-muted rounded animate-pulse"></div>
            <div className="w-20 h-4 bg-muted rounded animate-pulse"></div>
          </div>
          <div className="flex space-x-2">
            <div className="w-8 h-8 bg-muted rounded animate-pulse"></div>
            <div className="w-20 h-8 bg-muted rounded animate-pulse"></div>
          </div>
        </div>

        {/* Desktop Table Skeleton */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                {[1, 2, 3, 4, 5, 6, 7, 8]?.map((col) => (
                  <th key={col} className="text-left p-4">
                    <div className="w-20 h-4 bg-muted rounded animate-pulse"></div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5]?.map((row) => (
                <tr key={row} className="border-b border-border">
                  <td className="p-4">
                    <div className="w-12 h-4 bg-muted rounded animate-pulse"></div>
                  </td>
                  <td className="p-4">
                    <div className="w-20 h-4 bg-muted rounded animate-pulse"></div>
                  </td>
                  <td className="p-4">
                    <div className="w-24 h-4 bg-muted rounded animate-pulse"></div>
                  </td>
                  <td className="p-4">
                    <div className="w-32 h-4 bg-muted rounded animate-pulse"></div>
                  </td>
                  <td className="p-4">
                    <div className="w-12 h-12 bg-muted rounded animate-pulse"></div>
                  </td>
                  <td className="p-4">
                    <div className="w-16 h-6 bg-muted rounded-full animate-pulse"></div>
                  </td>
                  <td className="p-4">
                    <div className="w-24 h-4 bg-muted rounded animate-pulse"></div>
                  </td>
                  <td className="p-4">
                    <div className="flex space-x-2">
                      <div className="w-16 h-6 bg-muted rounded animate-pulse"></div>
                      <div className="w-16 h-6 bg-muted rounded animate-pulse"></div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards Skeleton */}
        <div className="lg:hidden p-4 space-y-4">
          {[1, 2, 3]?.map((card) => (
            <div key={card} className="bg-muted/30 rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-20 h-4 bg-muted rounded animate-pulse"></div>
                <div className="w-16 h-6 bg-muted rounded-full animate-pulse"></div>
              </div>
              <div className="w-24 h-4 bg-muted rounded animate-pulse"></div>
              <div className="w-full h-12 bg-muted rounded animate-pulse"></div>
              <div className="w-20 h-20 bg-muted rounded animate-pulse"></div>
              <div className="space-y-2">
                <div className="w-16 h-4 bg-muted rounded animate-pulse"></div>
                <div className="w-full h-8 bg-muted rounded animate-pulse"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoadingSkeleton;