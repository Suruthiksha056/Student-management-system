import Sidebar from './Sidebar';

const StudentPageWrapper = ({ children }) => (
  <div style={{ display: 'flex' }}>
    <Sidebar />
    <div style={{ flex: 1, padding: '20px', backgroundColor: '#f8f8f8', minHeight: '100vh' }}>
      {children}
    </div>
  </div>
);

export default StudentPageWrapper;
