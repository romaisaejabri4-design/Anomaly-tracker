import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const PaginationControls = ({
  currentPage = 1,
  totalPages = 1,
  totalItems = 0,
  itemsPerPage = 10,
  onPageChange = () => {},
  onItemsPerPageChange = () => {},
  className = ''
}) => {
  const pageSizeOptions = [
    { value: '10', label: '10 par page' },
    { value: '25', label: '25 par page' },
    { value: '50', label: '50 par page' },
    { value: '100', label: '100 par page' }
  ];

  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  const getVisiblePages = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range?.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots?.push(1, '...');
    } else {
      rangeWithDots?.push(1);
    }

    rangeWithDots?.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots?.push('...', totalPages);
    } else if (totalPages > 1) {
      rangeWithDots?.push(totalPages);
    }

    return rangeWithDots;
  };

  const visiblePages = getVisiblePages();

  if (totalItems === 0) {
    return null;
  }

  return (
    <div className={`bg-surface border-t border-enterprise px-4 py-3 ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        {/* Items Info and Page Size Selector */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="text-sm text-text-secondary">
            Affichage de {startItem?.toLocaleString('fr-FR')} à {endItem?.toLocaleString('fr-FR')} sur {totalItems?.toLocaleString('fr-FR')} résultats
          </div>
          
          <div className="w-40">
            <Select
              options={pageSizeOptions}
              value={itemsPerPage?.toString()}
              onChange={(value) => onItemsPerPageChange(parseInt(value))}
            />
          </div>
        </div>

        {/* Pagination Controls */}
        <div className="flex items-center space-x-2">
          {/* Previous Button */}
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
            iconName="ChevronLeft"
            iconPosition="left"
          >
            <span className="hidden sm:inline">Précédent</span>
          </Button>

          {/* Page Numbers */}
          <div className="hidden md:flex items-center space-x-1">
            {visiblePages?.map((page, index) => {
              if (page === '...') {
                return (
                  <span key={`dots-${index}`} className="px-2 py-1 text-text-secondary">
                    ...
                  </span>
                );
              }

              const isCurrentPage = page === currentPage;
              
              return (
                <button
                  key={page}
                  onClick={() => onPageChange(page)}
                  className={`
                    px-3 py-1 text-sm rounded-md transition-enterprise
                    ${isCurrentPage
                      ? 'bg-primary text-white font-medium' :'text-text-primary hover:bg-muted'
                    }
                  `}
                >
                  {page}
                </button>
              );
            })}
          </div>

          {/* Mobile Page Info */}
          <div className="md:hidden px-3 py-1 text-sm text-text-secondary bg-muted rounded-md">
            {currentPage} / {totalPages}
          </div>

          {/* Next Button */}
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            iconName="ChevronRight"
            iconPosition="right"
          >
            <span className="hidden sm:inline">Suivant</span>
          </Button>
        </div>
      </div>
      {/* Mobile Pagination Controls */}
      <div className="md:hidden mt-4 flex justify-center">
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === 1}
            onClick={() => onPageChange(1)}
          >
            <Icon name="ChevronsLeft" size={16} />
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
          >
            <Icon name="ChevronLeft" size={16} />
          </Button>

          <div className="flex items-center space-x-1">
            {Math.max(1, currentPage - 1) !== currentPage && (
              <button
                onClick={() => onPageChange(currentPage - 1)}
                className="px-2 py-1 text-sm text-text-primary hover:bg-muted rounded"
              >
                {currentPage - 1}
              </button>
            )}
            
            <button className="px-2 py-1 text-sm bg-primary text-white rounded font-medium">
              {currentPage}
            </button>
            
            {Math.min(totalPages, currentPage + 1) !== currentPage && (
              <button
                onClick={() => onPageChange(currentPage + 1)}
                className="px-2 py-1 text-sm text-text-primary hover:bg-muted rounded"
              >
                {currentPage + 1}
              </button>
            )}
          </div>

          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
          >
            <Icon name="ChevronRight" size={16} />
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(totalPages)}
          >
            <Icon name="ChevronsRight" size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PaginationControls;