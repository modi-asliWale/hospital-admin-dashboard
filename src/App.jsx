import { useState } from 'react';
import { Box, Toolbar, useMediaQuery, useTheme } from '@mui/material';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/common/Header';
import Sidebar from './components/common/Sidebar';
import GlobalFilters from './components/common/GlobalFilters';
import Home from './pages/Home';
import PatientFlow from './pages/PatientFlow';
import ERDashboard from './pages/ERDashboard';
import ClinicalQuality from './pages/ClinicalQuality';
import Compliance from './pages/Compliance';
import StaffManagement from './pages/StaffManagement';
import FinancialPerformance from './pages/FinancialPerformance';
import OperationalEfficiency from './pages/OperationalEfficiency';
import Reports from './pages/Reports';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Patients from './pages/Patients';
import Departments from './pages/Departments';
import { ThemeContextProvider } from './context/ThemeContext';
import { FilterProvider } from './context/FilterContext';

function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleDrawerToggle = () => {
    if (isMobile) {
      setMobileOpen(!mobileOpen);
    } else {
      setIsSidebarCollapsed(!isSidebarCollapsed);
    }
  };

  const drawerWidth = isSidebarCollapsed ? 64 : 240;

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Header onMenuClick={handleDrawerToggle} isMenuOpen={mobileOpen} />
      <Sidebar 
        mobileOpen={mobileOpen} 
        onDrawerToggle={() => setMobileOpen(!mobileOpen)} 
        isCollapsed={isSidebarCollapsed}
      />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          transition: theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
          bgcolor: 'background.default',
        }}
      >
        <Toolbar />
        <Box
          sx={{
            px: { xs: 2, sm: 3, md: 4 },
            py: { xs: 2, md: 3 },
          }}
        >
          <GlobalFilters />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/patient-flow" element={<PatientFlow />} />
            <Route path="/er-dashboard" element={<ERDashboard />} />
            <Route path="/clinical-quality" element={<ClinicalQuality />} />
            <Route path="/compliance" element={<Compliance />} />
            <Route path="/staff" element={<StaffManagement />} />
            <Route path="/finance" element={<FinancialPerformance />} />
            <Route path="/operational-efficiency" element={<OperationalEfficiency />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/departments" element={<Departments />} />
          </Routes>
        </Box>
      </Box>
    </Box>
  );
}

function App() {
  return (
    <ThemeContextProvider>
      <FilterProvider>
        <Router>
          <AppLayout />
        </Router>
      </FilterProvider>
    </ThemeContextProvider>
  );
}

export default App;
