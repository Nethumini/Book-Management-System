const BookForm = ({ formData, setFormData, editingId, onSubmit, onCancelEdit }) => {

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const isEditing = !!editingId;

    return (
        <div className="card border-0 mb-5" style={{
            borderRadius: '16px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
            overflow: 'hidden'
        }}>
            <div className="card-header border-0 py-3 d-flex align-items-center" style={{
                background: isEditing 
                    ? 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)' 
                    : 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
                color: isEditing ? '#92400e' : '#1e40af'
            }}>
                <span className="fs-5 me-2">{isEditing ? '✏️' : '✨'}</span>
                <h5 className="card-title mb-0 fw-bold fs-6 tracking-wide uppercase">
                    {isEditing ? 'Modify Existing Book' : 'Catalog a New Masterpiece'}
                </h5>
            </div>

            <div className="card-body p-4 bg-white">
                <div className="row g-4">

                    {/* ── Title ── */}
                    <div className="col-md-6">
                        <label className="form-label text-secondary small fw-bold text-uppercase tracking-wider">
                            Book Title <span className="text-danger">*</span>
                        </label>
                        <input
                            type="text"
                            className="form-control form-control-lg fs-6 shadow-none"
                            style={{ borderRadius: '10px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}
                            name="title"
                            placeholder="e.g., The Great Gatsby"
                            value={formData.title}
                            onChange={handleChange}
                        />
                    </div>

                    {/* ── Author ── */}
                    <div className="col-md-6">
                        <label className="form-label text-secondary small fw-bold text-uppercase tracking-wider">
                            Author <span className="text-danger">*</span>
                        </label>
                        <input
                            type="text"
                            className="form-control form-control-lg fs-6 shadow-none"
                            style={{ borderRadius: '10px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}
                            name="author"
                            placeholder="e.g., F. Scott Fitzgerald"
                            value={formData.author}
                            onChange={handleChange}
                        />
                    </div>

                    {/* ── Genre ── */}
                    <div className="col-md-4">
                        <label className="form-label text-secondary small fw-bold text-uppercase tracking-wider">Genre</label>
                        <input
                            type="text"
                            className="form-control form-control-lg fs-6 shadow-none"
                            style={{ borderRadius: '10px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}
                            name="genre"
                            placeholder="e.g., Fiction, Classic"
                            value={formData.genre}
                            onChange={handleChange}
                        />
                    </div>

                    {/* ── Published Year ── */}
                    <div className="col-md-4">
                        <label className="form-label text-secondary small fw-bold text-uppercase tracking-wider">Published Year</label>
                        <input
                            type="number"
                            className="form-control form-control-lg fs-6 shadow-none"
                            style={{ borderRadius: '10px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}
                            name="published_year"
                            placeholder="e.g., 1925"
                            value={formData.published_year}
                            onChange={handleChange}
                            min="1000"
                            max={new Date().getFullYear()}
                        />
                    </div>

                    {/* ── Price (Rs.) ── */}
                    <div className="col-md-4">
                        <label className="form-label text-secondary small fw-bold text-uppercase tracking-wider">Price</label>
                        <div className="input-group">
                            <span className="input-group-text border-end-0 bg-light text-muted fw-semibold px-3" style={{ borderRadius: '10px 0 0 10px', border: '1px solid #e2e8f0' }}>Rs.</span>
                            <input
                                type="number"
                                className="form-control form-control-lg fs-6 shadow-none border-start-0"
                                style={{ borderRadius: '0 10px 10px 0', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}
                                name="price"
                                placeholder="0.00"
                                value={formData.price}
                                onChange={handleChange}
                                min="0"
                                step="0.01"
                            />
                        </div>
                    </div>

                </div>

                {/* ── Action Buttons ── */}
                <div className="mt-4 pt-2 d-flex gap-2">
                    <button
                        className="btn btn-lg px-4 fs-6 fw-semibold d-flex align-items-center gap-2 transition-all"
                        onClick={onSubmit}
                        style={{
                            borderRadius: '10px',
                            background: isEditing ? 'linear-gradient(135deg, #d97706 0%, #b45309 100%)' : 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                            color: '#ffffff',
                            boxShadow: isEditing ? '0 4px 12px rgba(217, 119, 6, 0.2)' : '0 4px 12px rgba(37, 99, 235, 0.2)',
                            border: 'none'
                        }}
                    >
                        {isEditing ? '💾 Update Changes' : '➕ Save to Collection'}
                    </button>

                    {isEditing && (
                        <button 
                            className="btn btn-lg btn-light text-secondary border px-4 fs-6 fw-medium" 
                            onClick={onCancelEdit}
                            style={{ borderRadius: '10px' }}
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BookForm;