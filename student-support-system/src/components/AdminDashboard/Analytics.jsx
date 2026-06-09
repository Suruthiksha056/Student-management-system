import AdminPageWrapper from './AdminPageWrapper';
// Note: You would typically import a charting library here, e.g.,
// import { Bar } from 'react-chartjs-2';
// import { Doughnut } from 'react-chartjs-2';

const Analytics = () => {
  // Updated stats based on the provided image
  const stats = {
    totalTickets: 103,
    pending: 28,
    resolved: 35,
    inProgress: 40,
  };

  // Department stats (approximate from the bar chart in the image)
  const departmentStats = {
    'Computer Science': 23,
    'Information Technology': 18,
    'Electrical Engineering': 15,
    'Mechanical Engineering': 10,
    'Civil Engineering': 8,
    'Electronics & Communication': 15,
    'AI & Data Science': 20,
  };

   // Ticket Status percentages (approximate from the donut chart in the image)
  const ticketStatusPercentages = {
    resolved: 34,
    inProgress: 39,
    pending: 27,
  };


  const styles = {
    heading: {
      color: '#1a237e', // Deep blue color
      fontSize: '2em', // Adjusted size for a section title
      fontWeight: 700,
      marginBottom: '20px', // Space below title
    },
    statsContainer: {
      display: 'flex',
      gap: '20px',
      marginBottom: '30px',
      flexWrap: 'wrap', // Allow wrapping on smaller screens
    },
    statCard: {
      backgroundColor: '#edf2f7', // Light grey background from image
      color: '#333', // Default text color
      padding: '20px',
      borderRadius: '8px',
      flex: 1, // Distribute space equally
      minWidth: '150px', // Minimum width before wrapping
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)', // Subtle shadow
    },
    statTitle: {
      fontSize: '1em',
      color: '#546e7a', // Muted grey-blue for title
      marginBottom: '5px',
      fontWeight: 600,
    },
    statNumber: {
      fontSize: '28px', // Larger font size for numbers
      fontWeight: 700,
    },
    statNumberTotal: {
       color: '#333', // Darker color for total
    },
    statNumberPending: {
      color: '#ff9800', // Orange color
    },
    statNumberResolved: {
      color: '#4caf50', // Green color
    },
    statNumberInProgress: {
      color: '#2196f3', // Blue color
    },
     chartsContainer: {
        display: 'flex',
        gap: '30px',
        flexWrap: 'wrap', // Allow wrapping
     },
     chartBox: {
        backgroundColor: '#fff', // White background
        padding: '30px',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)', // Soft shadow
        flex: 1, // Distribute space
        minWidth: '300px', // Minimum width for charts
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
     },
     chartTitle: {
        color: '#1a237e', // Deep blue color
        fontSize: '1.5em',
        fontWeight: 600,
        marginBottom: '20px',
        textAlign: 'center',
     },
     // Styles for chart placeholders (replace with actual chart component)
     chartPlaceholder: {
        width: '100%',
        height: '250px', // Example height for charts
        backgroundColor: '#e0e0e0', // Grey placeholder background
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: '#555',
        marginBottom: '20px',
     },
     legend: {
        display: 'flex',
        justifyContent: 'center',
        marginTop: '10px',
        flexWrap: 'wrap',
     },
     legendItem: {
        display: 'flex',
        alignItems: 'center',
        marginRight: '15px',
        fontSize: '0.9em',
        color: '#546e7a',
     },
     legendColorBox: {
        width: '12px',
        height: '12px',
        borderRadius: '2px',
        marginRight: '5px',
     },
     legendColorResolved: { backgroundColor: '#4caf50' },
     legendColorInProgress: { backgroundColor: '#2196f3' },
     legendColorPending: { backgroundColor: '#ff9800' },
  };

  return (
    <AdminPageWrapper>
      <h2 style={styles.heading}>Analytics Dashboard</h2>

      {/* Statistics Cards */}
      <div style={styles.statsContainer}>
        <div style={styles.statCard}>
          <h3 style={styles.statTitle}>Total Tickets</h3>
          <p style={{ ...styles.statNumber, ...styles.statNumberTotal }}>{stats.totalTickets}</p>
        </div>
        <div style={styles.statCard}>
          <h3 style={styles.statTitle}>Pending</h3>
          <p style={{ ...styles.statNumber, ...styles.statNumberPending }}>{stats.pending}</p>
        </div>
        <div style={styles.statCard}>
          <h3 style={styles.statTitle}>In Progress</h3>
          <p style={{ ...styles.statNumber, ...styles.statNumberInProgress }}>{stats.inProgress}</p>
        </div>
        <div style={styles.statCard}>
          <h3 style={styles.statTitle}>Resolved</h3>
          <p style={{ ...styles.statNumber, ...styles.statNumberResolved }}>{stats.resolved}</p>
        </div>
      </div>

      {/* Charts Section */}
      <div style={styles.chartsContainer}>
        {/* Department-wise Tickets Chart */}
        <div style={styles.chartBox}>
          <h3 style={styles.chartTitle}>Department-wise Tickets</h3>
          {/* Placeholder for Bar Chart */}
          <div style={styles.chartPlaceholder}>
             Bar Chart Placeholder
             {/* Integrate your charting library component here */}
             {/* Example with Chart.js: <Bar data={departmentChartData} options={chartOptions} /> */}
          </div>
           {/* Basic Text Representation (Optional - can remove if using a chart) */}
            <div style={{fontSize: '0.9em', color: '#546e7a'}}>
                {Object.entries(departmentStats).map(([dept, count], index) => (
                   <span key={index} style={{marginRight: '10px'}}>{dept}: {count}</span>
                ))}
            </div>
        </div>

        {/* Ticket Status Chart */}
        <div style={styles.chartBox}>
          <h3 style={styles.chartTitle}>Ticket Status</h3>
           {/* Placeholder for Donut Chart */}
          <div style={{...styles.chartPlaceholder, backgroundColor: '#fff', height: '200px'}}>
             Donut Chart Placeholder
              {/* Integrate your charting library component here */}
              {/* Example with Chart.js: <Doughnut data={statusChartData} options={chartOptions} /> */}
          </div>
          {/* Legend */}
          <div style={styles.legend}>
            <div style={styles.legendItem}>
              <span style={{ ...styles.legendColorBox, ...styles.legendColorResolved }}></span>
              Resolved: {ticketStatusPercentages.resolved}%
            </div>
            <div style={styles.legendItem}>
              <span style={{ ...styles.legendColorBox, ...styles.legendColorInProgress }}></span>
               In Progress: {ticketStatusPercentages.inProgress}%
            </div>
            <div style={styles.legendItem}>
              <span style={{ ...styles.legendColorBox, ...styles.legendColorPending }}></span>
               Pending: {ticketStatusPercentages.pending}%
            </div>
          </div>
        </div>
      </div>

       {/* The original table is removed as charts replace its purpose visually */}
       {/* <h3>Department-wise Tickets</h3>
       <table border="1" cellPadding="10" style={{ width: '100%', background: '#fff' }}>
         <thead>
           <tr>
             <th>Department</th>
             <th>Tickets</th>
           </tr>
         </thead>
         <tbody>
           {Object.entries(departmentStats).map(([dept, count], index) => (
             <tr key={index}>
               <td>{dept}</td>
               <td>{count}</td>
             </tr>
           ))}
         </tbody>
       </table> */}

    </AdminPageWrapper>
  );
};

export default Analytics;