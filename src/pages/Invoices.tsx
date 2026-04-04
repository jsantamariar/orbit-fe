import AdminLayout from '../components/AdminLayout';

const invoices = [
  { id: '30539', created: '26/03/2026 08:17', status: 'Approved', amount: '$624.03', createdBy: 'Revazova A.', comment: 'Payment for March 2026' },
  { id: '29226', created: '24/02/2026 08:11', status: 'Approved', amount: '$647.13', createdBy: 'Revazova A.', comment: 'Payment for February 2026' },
  { id: '27655', created: '25/01/2026 09:07', status: 'Approved', amount: '$473.07', createdBy: 'Revazova A.', comment: 'Payment for January 2025' },
  { id: '25617', created: '26/12/2025 09:04', status: 'Approved', amount: '$228.43', createdBy: 'Revazova A.', comment: 'Payment for December 2025' },
  { id: '24226', created: '26/11/2025 08:15', status: 'Approved', amount: '$228.25', createdBy: 'Revazova A.', comment: 'Payment for November 2025' },
  { id: '23444', created: '30/10/2025 08:30', status: 'Approved', amount: '$199.49', createdBy: 'Revazova A.', comment: 'Payment for October 2025' },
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

function Invoices() {
  return (
    <AdminLayout title="Invoices">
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
              <th>ID</th>
              <th className="sortable">
                <span className="th-inner">Created <SortIcon /></span>
              </th>
              <th>Status</th>
              <th className="sortable">
                <span className="th-inner">Amount <SortIcon /></span>
              </th>
              <th>Created by</th>
              <th>Comment</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id}>
                <td className="td-id">{inv.id}</td>
                <td className="td-date">{inv.created}</td>
                <td>
                  <span className="badge badge-approved">{inv.status}</span>
                </td>
                <td className="td-amount">{inv.amount}</td>
                <td>{inv.createdBy}</td>
                <td className="td-desc" style={{ maxWidth: 250, overflow: 'visible', whiteSpace: 'normal' }}>
                  {inv.comment}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

export default Invoices;
