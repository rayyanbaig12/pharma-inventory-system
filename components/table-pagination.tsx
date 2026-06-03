'use client';

type TablePaginationProps = {
  page: number;
  pageCount: number;
  total: number;
  pageSize: number;
  onPageChange: (page: number) => void;
};

export function TablePagination({ page, pageCount, total, pageSize, onPageChange }: TablePaginationProps) {
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = total === 0 ? 0 : Math.min(page * pageSize, total);
  const pages = Array.from({ length: pageCount }, (_, index) => index + 1);

  return (
    <div className="table-footer">
      <span>
        Showing {start} to {end} of {total} entries
      </span>
      <div className="pagination">
        <button aria-label="Previous page" disabled={page <= 1} type="button" onClick={() => onPageChange(page - 1)}>
          {'<'}
        </button>
        {pages.map((pageNumber) => (
          <button
            className={pageNumber === page ? 'active' : undefined}
            key={pageNumber}
            type="button"
            onClick={() => onPageChange(pageNumber)}
          >
            {pageNumber}
          </button>
        ))}
        <button
          aria-label="Next page"
          disabled={page >= pageCount}
          type="button"
          onClick={() => onPageChange(page + 1)}
        >
          {'>'}
        </button>
      </div>
    </div>
  );
}

export function paginateRows<T>(rows: T[], page: number, pageSize: number) {
  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  const safePage = Math.min(Math.max(page, 1), pageCount);
  const start = (safePage - 1) * pageSize;

  return {
    page: safePage,
    pageCount,
    rows: rows.slice(start, start + pageSize),
  };
}
