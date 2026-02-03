const AdminAnnouncements = () => {
  return (
    <div>
      <h3 className="mb-4 fw-bold">Admin Announcements</h3>

      {/* Create Announcement */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-3">Create Announcement</h5>

          <div className="mb-3">
            <label className="form-label">Title</label>
            <input
              type="text"
              className="form-control"
              placeholder="Announcement title"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Message</label>
            <textarea
              className="form-control"
              rows="4"
              placeholder="Announcement message"
            ></textarea>
          </div>

          <button className="btn btn-primary">
            Publish Announcement
          </button>
        </div>
      </div>

      {/* Announcement List */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="mb-3">Published Announcements</h5>

          <div className="border rounded p-3 mb-3">
            <div className="d-flex justify-content-between align-items-center">
              <h6 className="fw-bold mb-1">Office Holiday</h6>
              <button className="btn btn-sm btn-outline-danger">
                Delete
              </button>
            </div>
            <p className="mb-1">
              Office will remain closed on Friday due to maintenance.
            </p>
            <small className="text-muted">Posted on 05 Feb 2026</small>
          </div>

          <div className="border rounded p-3 mb-3">
            <div className="d-flex justify-content-between align-items-center">
              <h6 className="fw-bold mb-1">New HR Policy</h6>
              <button className="btn btn-sm btn-outline-danger">
                Delete
              </button>
            </div>
            <p className="mb-1">
              New leave policy will be effective from next month.
            </p>
            <small className="text-muted">Posted on 02 Feb 2026</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAnnouncements;
