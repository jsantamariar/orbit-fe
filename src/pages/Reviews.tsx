import AdminLayout from '../components/AdminLayout';

const reviews = [
  { sessionId: '80666833', created: '06/02/2026 19:21', edited: '06/02/2026 19:21', userName: 'Jesus Rafael Rubio Fermin', client: 'catherinecarlislevms', clientColor: '#0891b2', comment: '—', rating: 4 },
  { sessionId: '79918508', created: '30/01/2026 15:36', edited: '30/01/2026 15:36', userName: 'Jesus Rafael Rubio Fermin', client: 'StarShine', clientColor: '#f97316', comment: '—', rating: 5 },
  { sessionId: '79739235', created: '28/01/2026 23:44', edited: '28/01/2026 23:44', userName: 'Jesus Rafael Rubio Fermin', client: 'Jennifer Hernandez', clientColor: '#1d4ed8', comment: 'Totally and unexplainably on ...', rating: 5 },
  { sessionId: '79604777', created: '27/01/2026 17:44', edited: '27/01/2026 17:44', userName: 'Jesus Rafael Rubio Fermin', client: 'aldanaovanda', clientColor: '#7c3aed', comment: '—', rating: 5 },
  { sessionId: '79436245', created: '26/01/2026 02:13', edited: '26/01/2026 02:13', userName: 'Jesus Rafael Rubio Fermin', client: 'Jennifer Hernandez', clientColor: '#1d4ed8', comment: 'Numa is reliable and very mu...', rating: 5 },
  { sessionId: '77946329', created: '13/01/2026 16:59', edited: '13/01/2026 16:59', userName: 'Jesus Rafael Rubio Fermin', client: 'Tosato_karoline', clientColor: '#059669', comment: '—', rating: 5 },
  { sessionId: '76218544', created: '31/12/2025 14:44', edited: '31/12/2025 14:44', userName: 'Jesus Rafael Rubio Fermin', client: 'keara', clientColor: '#db2777', comment: '—', rating: 5 },
];

const FilterIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
  </svg>
);

const SortIcon = () => (
  <span className="sort-icon">
    <span></span>
    <span></span>
  </span>
);

const StarIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

function Reviews() {
  return (
    <AdminLayout title="Reviews">
      <div className="page-toolbar">
        <button className="btn-filter">
          <FilterIcon />
          Filter
        </button>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Session ID</th>
              <th className="sortable">
                <span className="th-inner">Created <SortIcon /></span>
              </th>
              <th>Edited</th>
              <th>User Name</th>
              <th>Client Name</th>
              <th>Comment</th>
              <th>Rating</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map((r) => (
              <tr key={r.sessionId}>
                <td className="td-id">{r.sessionId}</td>
                <td className="td-date">{r.created}</td>
                <td className="td-date">{r.edited}</td>
                <td>{r.userName}</td>
                <td>
                  <div className="client-cell">
                    <div className="client-avatar" style={{ background: r.clientColor }}>
                      {r.client[0].toUpperCase()}
                    </div>
                    {r.client}
                  </div>
                </td>
                <td className="td-desc">{r.comment}</td>
                <td>
                  <span className="badge badge-rating">
                    {r.rating} <StarIcon />
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

export default Reviews;
