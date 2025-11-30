import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar, Box } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Dashboard,
  People,
  Person,
  AttachMoney,
  Business,
  Assessment,
  Settings,
  Logout,
  LocalHospital,
  MedicalServices,
  HealthAndSafety,
  Speed,
  Gavel,
} from '@mui/icons-material';

const drawerWidth = 240;

const menuItems = [
  { text: 'Dashboard', icon: Dashboard, path: '/' },
  { text: 'ER Dashboard', icon: MedicalServices, path: '/er-dashboard' },
  { text: 'Patient Flow & Capacity', icon: LocalHospital, path: '/patient-flow' },
  { text: 'Clinical Quality & Safety', icon: HealthAndSafety, path: '/clinical-quality' },
  { text: 'Compliance & Regulatory', icon: Gavel, path: '/compliance' },
  { text: 'Operational Efficiency', icon: Speed, path: '/operational-efficiency' },
  { text: 'Patient Management', icon: People, path: '/patients' },
  { text: 'Staff Management', icon: Person, path: '/staff' },
  { text: 'Financial Overview', icon: AttachMoney, path: '/finance' },
  { text: 'Departments', icon: Business, path: '/departments' },
  { text: 'Reports & Analytics', icon: Assessment, path: '/reports' },
  { text: 'Settings', icon: Settings, path: '/settings' },
];

const Sidebar = ({ mobileOpen, onDrawerToggle, isCollapsed }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (path) => {
    navigate(path);
    if (mobileOpen) {
      onDrawerToggle();
    }
  };

  const getDrawerContent = (collapsed) => (
    <Box sx={{ overflowX: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Toolbar />
      <List component="ul" aria-label="Primary navigation links">
        {menuItems.map((item) => (
          <ListItem key={item.text} component="li" disablePadding sx={{ display: 'block' }}>
            <ListItemButton
              onClick={() => handleNavigation(item.path)}
              sx={{
                minHeight: 48,
                justifyContent: collapsed ? 'center' : 'initial',
                px: 2.5,
                '&:hover': {
                  bgcolor: 'action.hover',
                },
                '&.Mui-selected': {
                  bgcolor: 'primary.main',
                  color: 'white',
                  '&:hover': {
                    bgcolor: 'primary.dark',
                  },
                  '& .MuiListItemIcon-root': {
                    color: 'white',
                  },
                },
              }}
              selected={location.pathname === item.path}
              aria-current={location.pathname === item.path ? 'page' : undefined}
            >
              <ListItemIcon sx={{ 
                minWidth: 0,
                mr: collapsed ? 0 : 3,
                justifyContent: 'center',
                color: location.pathname === item.path ? 'white' : 'inherit' 
              }}>
                <item.icon />
              </ListItemIcon>
              <ListItemText primary={item.text} sx={{ opacity: collapsed ? 0 : 1, display: collapsed ? 'none' : 'block' }} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Box sx={{ mt: 'auto', p: 2, display: collapsed ? 'none' : 'block' }}>
        <ListItem component="li" disablePadding>
          <ListItemButton aria-label="Log out">
            <ListItemIcon>
              <Logout />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </ListItem>
      </Box>
       {/* Collapsed logout button version */}
      <Box sx={{ mt: 'auto', p: 0, display: collapsed ? 'flex' : 'none', justifyContent: 'center', mb: 2 }}>
          <ListItemButton aria-label="Log out" sx={{ justifyContent: 'center' }}>
            <ListItemIcon sx={{ minWidth: 0, justifyContent: 'center' }}>
              <Logout />
            </ListItemIcon>
          </ListItemButton>
      </Box>
    </Box>
  );

  const width = isCollapsed ? 64 : drawerWidth;

  return (
    <Box
      component="nav"
      id="primary-navigation"
      aria-label="Primary navigation"
      sx={{ width: { sm: width }, flexShrink: { sm: 0 }, transition: 'width 0.2s' }}
    >
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onDrawerToggle}
        ModalProps={{ keepMounted: true }}
        PaperProps={{ 'aria-label': 'Mobile navigation drawer' }}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: drawerWidth,
            bgcolor: 'background.paper',
          },
        }}
      >
        {getDrawerContent(false)}
      </Drawer>
      <Drawer
        variant="permanent"
        PaperProps={{ 'aria-label': 'Desktop navigation drawer' }}
        sx={{
          display: { xs: 'none', sm: 'block' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: width,
            bgcolor: 'background.paper',
            transition: 'width 0.2s',
            overflowX: 'hidden',
          },
        }}
        open
      >
        {getDrawerContent(isCollapsed)}
      </Drawer>
    </Box>
  );
};

export default Sidebar;
