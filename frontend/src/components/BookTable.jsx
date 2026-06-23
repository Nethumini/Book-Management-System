const BookTable = ({ books, onEdit, onDelete, loading }) => {

    if (loading) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3 text-secondary fw-medium">Syncing library inventory...</p>
            </div>
        );
    }

    if (books.length === 0) {
        return (
            <div className="text-center py-5 border-2 border-dashed rounded-4 bg-light" style={{ borderColor: '#cbd5e1' }}>
                <span className="fs-1 d-block mb-2">📭</span>
                <h5 className="text-dark fw-bold">Your library is currently empty</h5>
                <p className="text-muted small mb-0">Use the creation deck above to add your very first book.</p>
            </div>
        );
    }

    return (
        <div className="card border-0" style={{
            borderRadius: '16px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
            overflow: 'hidden'
        }}>
            <div className="card-header bg-white border-0 py-4 px-4 d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center gap-2">
                    <h5 className="mb-0 fw-bold text-dark" style={{ letterSpacing: '-0.5px' }}>Database Records</h5>
                </div>
                <span className="badge rounded-pill px-3 py-2 fw-bold" style={{ backgroundColor: '#f1f5f9', color: '#475569', fontSize: '0.85rem' }}>
                    {books.length} Active {books.length === 1 ? 'Book' : 'Books'}
                </span>
            </div>

            <div className="table-responsive">
                <table className="table table-hover mb-0 align-middle">
                    <thead style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid #f1f5f9' }}>
                        <tr>
                            <th className="py-3 px-4 text-secondary small fw-bold text-uppercase tracking-wider text-center" style={{ width: '60px' }}>#</th>
                            <th className="py-3 text-secondary small fw-bold text-uppercase tracking-wider">Title / Author</th>
                            <th className="py-3 text-secondary small fw-bold text-uppercase tracking-wider">Genre</th>
                            <th className="py-3 text-secondary small fw-bold text-uppercase tracking-wider text-center">Year</th>
                            <th className="py-3 text-secondary small fw-bold text-uppercase tracking-wider text-end" style={{ paddingRight: '2rem' }}>Price</th>
                            <th className="py-3 text-secondary small fw-bold text-uppercase tracking-wider text-center">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="border-0">
                        {books.map((book, index) => (
                            <tr key={book.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                {/* Row counter index */}
                                <td className="text-center text-muted fw-semibold small px-4">{index + 1}</td>

                                {/* Combined Title & Author stack */}
                                <td className="py-3">
                                    <div className="fw-bold text-dark fs-6 mb-0">{book.title}</div>
                                    <div className="text-muted small">{book.author}</div>
                                </td>

                                {/* Minimal pill badges for dynamic content */}
                                <td className="py-3">
                                    {book.genre ? (
                                        <span className="badge px-2.5 py-1.5 fw-semibold" style={{ backgroundColor: '#e0f2fe', color: '#0369a1', borderRadius: '6px' }}>
                                            {book.genre}
                                        </span>
                                    ) : (
                                        <span className="text-muted opacity-50">—</span>
                                    )}
                                </td>

                                <td className="py-3 text-center text-secondary font-monospace fw-medium">
                                    {book.published_year || <span className="text-muted opacity-50">—</span>}
                                </td>

                                {/* Price format updates */}
                                <td className="py-3 text-end font-monospace fw-bold text-dark" style={{ paddingRight: '2rem' }}>
                                    {book.price ? (
                                        <span style={{ color: '#0f172a' }}>
                                            Rs. {parseFloat(book.price).toFixed(2)}
                                        </span>
                                    ) : (
                                        <span className="text-muted font-sans fw-normal opacity-50">—</span>
                                    )}
                                </td>

                                {/* Unified subtle styling action configuration buttons */}
                                <td className="py-3 text-center">
                                    <div className="d-flex gap-2 justify-content-center">
                                        <button
                                            className="btn btn-sm btn-light border-0 fw-semibold px-3"
                                            onClick={() => onEdit(book)}
                                            style={{ color: '#b45309', backgroundColor: '#fef3c7', borderRadius: '8px' }}
                                            title="Edit record"
                                        >
                                            ✏️ Edit
                                        </button>
                                        <button
                                            className="btn btn-sm btn-light border-0 fw-semibold px-3"
                                            onClick={() => onDelete(book.id)}
                                            style={{ color: '#dc2626', backgroundColor: '#fee2e2', borderRadius: '8px' }}
                                            title="Delete record"
                                        >
                                            🗑️ Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default BookTable;