import SidebarAdmin from './SidebarAdmin';

const AdminPageWrapper = ({ children }) => (
  <div style={{ display: 'flex' }}>
    <SidebarAdmin />
    <div style={{ flex: 1, padding: '20px' }}>
      {children}
    </div>
  </div>
);

export default AdminPageWrapper;
