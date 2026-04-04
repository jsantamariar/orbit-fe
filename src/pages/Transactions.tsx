import AdminLayout from '../components/AdminLayout';

const transactions = [
  { id: '12850689', created: '03/04/2026 16:26', client: 'mamagwompha530', clientColor: '#7c3aed', expertProfile: 'Numa', description: 'Type: online; Time: 2.11 (m.); ...', amount: '$0.00', balance: '$256.87' },
  { id: '12950526', created: '03/04/2026 16:33', client: 'mostuntn38', clientColor: '#0891b2', expertProfile: 'Numa', description: 'Type: online; Time: 3.11 (m.); ...', amount: '$0.00', balance: '$256.87' },
  { id: '12935374', created: '02/04/2026 19:29', client: 'letsseehara1369', clientColor: '#059669', expertProfile: 'Numa', description: 'Type: online; Time: 3.11 (m.); ...', amount: '$0.00', balance: '$256.87' },
  { id: '12935040', created: '02/04/2026 19:11', client: 'Shar.seiber', clientColor: '#d97706', expertProfile: 'Numa', description: 'Type: online; Time: 2.11 (m.); ...', amount: '$0.00', balance: '$256.87' },
  { id: '12934803', created: '02/04/2026 18:58', client: 'Shar.seiber', clientColor: '#d97706', expertProfile: 'Numa', description: 'Type: online; Time: 3.11 (m.); ...', amount: '$0.00', balance: '$256.87' },
  { id: '12918848', created: '01/04/2026 21:58', client: 'Summi', clientColor: '#7c3aed', expertProfile: 'Numa', description: 'Type: online; Time: 3.1 (m.); S...', amount: '$1.05', balance: '$256.87' },
  { id: '12917820', created: '01/04/2026 20:57', client: 'sasharoe40', clientColor: '#b45309', expertProfile: 'Numa', description: 'Type: online; Time: 3.11 (m.); ...', amount: '$0.00', balance: '$255.92' },
  { id: '12916878', created: '01/04/2026 20:01', client: 'Jennifer Hernandez', clientColor: '#1d4ed8', expertProfile: 'Numa', description: 'Type: online; Time: 56.33 (m...', amount: '$19.95', balance: '$255.92' },
  { id: '12915961', created: '01/04/2026 19:02', client: 'Jennifer Hernandez', clientColor: '#1d4ed8', expertProfile: 'Numa', description: 'Type: online; Time: 17.49 (m...', amount: '$6.30', balance: '$235.97' },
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

function Transactions() {
  return (
    <AdminLayout title="Transactions">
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
              <th>
                <span className="th-inner">
                  Created
                  <span className="th-filter-icon">
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="white" stroke="none">
                      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
                    </svg>
                  </span>
                </span>
              </th>
              <th>Client Name</th>
              <th>Expert Profile</th>
              <th>Description</th>
              <th className="sortable">
                <span className="th-inner">Amount <SortIcon /></span>
              </th>
              <th className="sortable">
                <span className="th-inner">Balance <SortIcon /></span>
              </th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id}>
                <td className="td-id">{tx.id}</td>
                <td className="td-date">{tx.created}</td>
                <td>
                  <div className="client-cell">
                    <div className="client-avatar" style={{ background: tx.clientColor }}>
                      {tx.client[0].toUpperCase()}
                    </div>
                    {tx.client}
                  </div>
                </td>
                <td className="expert-tag">{tx.expertProfile}</td>
                <td className="td-desc">{tx.description}</td>
                <td className={`td-amount${parseFloat(tx.amount.replace('$','')) > 0 ? ' positive' : ''}`}>
                  {tx.amount}
                </td>
                <td>{tx.balance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

export default Transactions;
