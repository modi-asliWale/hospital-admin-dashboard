import { AppBar, Toolbar, Typography, IconButton, Box, Badge, Avatar, Tooltip, Breadcrumbs, Link } from '@mui/material';
import {
  Brightness4,
  Brightness7,
  Notifications,
  AccountCircle,
  Menu as MenuIcon,
  NavigateNext,
} from '@mui/icons-material';
import { useTheme } from '../../hooks/useTheme';
import { useLocation, Link as RouterLink } from 'react-router-dom';

const Header = ({ onMenuClick, isMenuOpen = false }) => {
  const { mode, toggleTheme } = useTheme();
  const location = useLocation();

  const pathnames = location.pathname.split('/').filter((x) => x);

  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        zIndex: (theme) => theme.zIndex.drawer + 1,
        bgcolor: 'background.paper',
        color: 'text.primary',
        boxShadow: 1,
      }}
    >
      <Toolbar>
        <IconButton
          edge="start"
          color="inherit"
          onClick={onMenuClick}
          aria-label="Toggle navigation menu"
          aria-controls="primary-navigation"
          aria-expanded={isMenuOpen ? 'true' : 'false'}
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>

        <Typography 
          variant="h6" 
          component="div" 
          sx={{ 
            flexGrow: 0,
            fontWeight: 700,
            color: 'primary.main',
            mr: 4,
          }}
        >
          Hospital Admin
        </Typography>

        <Breadcrumbs 
          separator={<NavigateNext fontSize="small" />} 
          aria-label="breadcrumb"
          sx={{ 
            flexGrow: 1,
            display: { xs: 'none', sm: 'block' },
          }}
        >
          <Link component={RouterLink} to="/" underline="hover" color="inherit">
            Dashboard
          </Link>
          {pathnames.map((value, index) => {
            const last = index === pathnames.length - 1;
            const to = `/${pathnames.slice(0, index + 1).join('/')}`;
            const label = value.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

            return last ? (
              <Typography color="text.primary" key={to}>
                {label}
              </Typography>
            ) : (
              <Link component={RouterLink} underline="hover" color="inherit" to={to} key={to}>
                {label}
              </Link>
            );
          })}
        </Breadcrumbs>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Tooltip title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>
            <IconButton
              onClick={toggleTheme}
              color="inherit"
              aria-label={`Switch to ${mode === 'light' ? 'dark' : 'light'} theme`}
            >
              {mode === 'light' ? <Brightness4 /> : <Brightness7 />}
            </IconButton>
          </Tooltip>

          <Tooltip title="Notifications">
            <IconButton color="inherit" aria-label="View notifications">
              <Badge badgeContent={3} color="error">
                <Notifications />
              </Badge>
            </IconButton>
          </Tooltip>

          <Tooltip title="Profile">
            <IconButton color="inherit" aria-label="Open user profile menu" aria-haspopup="true">
              <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>
                <AccountCircle />
              </Avatar>
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
