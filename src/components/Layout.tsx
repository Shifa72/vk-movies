import { Outlet, Link, useLocation } from 'react-router-dom';
import { Box, Tabs, Tab } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import MovieIcon from '@mui/icons-material/Movie';

const routes = [
  { path: '/', label: 'Каталог', icon: <MovieIcon /> },
  { path: '/favorites', label: 'Избранное', icon: <FavoriteIcon /> },
  { path: '/compare', label: 'Сравнение', icon: <CompareArrowsIcon /> },
];

export function Layout() {
  const location = useLocation();
  const value = routes.findIndex((r) => r.path === location.pathname);
  const tabValue = value >= 0 ? value : 0;

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Tabs value={tabValue} sx={{ borderBottom: 1, borderColor: 'divider', px: 2 }}>
        {routes.map((route, idx) => (
          <Tab
            key={route.path}
            component={Link}
            to={route.path}
            label={route.label}
            icon={route.icon}
            iconPosition="start"
            value={idx}
          />
        ))}
      </Tabs>
      <Box component="main" sx={{ p: 3, maxWidth: 1200, mx: 'auto' }}>
        <Outlet />
      </Box>
    </Box>
  );
}
