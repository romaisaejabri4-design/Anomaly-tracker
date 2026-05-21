import React from 'react';

const LoadingNavigationSkeleton = ({ showBreadcrumbs = true }) => {
  return (
    <>
      {/* Header Skeleton */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border h-16">
        <div className="flex items-center justify-between h-full px-6">
          {/* Logo Skeleton */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-muted rounded-lg animate-pulse"></div>
            <div className="flex flex-col space-y-1">
              <div className="w-32 h-4 bg-muted rounded animate-pulse"></div>
              <div className="w-24 h-3 bg-muted rounded animate-pulse"></div>
            </div>
          </div>

          {/* User Profile Skeleton */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-muted rounded-full animate-pulse"></div>
            <div className="hidden md:flex flex-col space-y-1">
              <div className="w-20 h-3 bg-muted rounded animate-pulse"></div>
              <div className="w-16 h-3 bg-muted rounded animate-pulse"></div>
            </div>
            <div className="w-4 h-4 bg-muted rounded animate-pulse"></div>
          </div>
        </div>
      </div>
      {/* Navigation Skeleton */}
      <div className="bg-card border-b border-border mt-16">
        {/* Desktop Navigation Skeleton */}
        <div className="hidden md:block px-6">
          <div className="flex space-x-1">
            {[1, 2, 3]?.map((item) => (
              <div
                key={item}
                className="flex items-center space-x-2 px-4 py-3 min-h-touch"
              >
                <div className="w-4 h-4 bg-muted rounded animate-pulse"></div>
                <div className="w-20 h-4 bg-muted rounded animate-pulse"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Navigation Skeleton */}
        <div className="md:hidden px-4 py-2">
          <div className="flex items-center justify-between w-full px-4 py-3 min-h-touch">
            <div className="flex items-center space-x-2">
              <div className="w-5 h-5 bg-muted rounded animate-pulse"></div>
              <div className="w-20 h-4 bg-muted rounded animate-pulse"></div>
            </div>
            <div className="w-4 h-4 bg-muted rounded animate-pulse"></div>
          </div>
        </div>
      </div>
      {/* Breadcrumb Skeleton */}
      {showBreadcrumbs && (
        <div className="bg-background px-6 py-3 border-b border-border">
          <div className="flex items-center space-x-2">
            <div className="w-24 h-4 bg-muted rounded animate-pulse"></div>
            <div className="w-3 h-3 bg-muted rounded animate-pulse"></div>
            <div className="w-32 h-4 bg-muted rounded animate-pulse"></div>
          </div>
        </div>
      )}
    </>
  );
};

export default LoadingNavigationSkeleton;