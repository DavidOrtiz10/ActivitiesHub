import { Group } from '@mui/icons-material'
import {
  AppBar,
  Box,
  Button,
  Container,
  LinearProgress,
  MenuItem,
  MenuList,
  Toolbar,
  Typography,
} from '@mui/material'
import { NavLink } from 'react-router'
import MenuItemLink from '../shared/components/MenuItemLink'
import { useStore } from '../../lib/hooks/useStore'
import { Observer } from 'mobx-react-lite'

export default function NavBar() {
  const { uiStore } = useStore()

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        sx={{
          background: 'linear-gradient(90deg, #0F172A 0%, #1E293B 100%)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
          position: 'relative',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <MenuList>
              <MenuItem
                component={NavLink}
                to="/"
                sx={{ display: 'flex', gap: 2 }}
              >
                <Group sx={{ color: '#FBBF24' }} fontSize="large" />
                <Typography
                  variant="h4"
                  sx={{ fontWeight: 'bold', color: '#FFFFFF' }}
                >
                  Events
                </Typography>
              </MenuItem>
            </MenuList>

            <MenuList disablePadding sx={{ display: 'flex', color: '#E2E8F0' }}>
              <MenuItemLink to="/activities">Activities</MenuItemLink>
              <MenuItemLink to="/counter">Counter</MenuItemLink>
            </MenuList>

            <Button
              component={NavLink}
              to="/createActivity"
              size="large"
              variant="contained"
              sx={{
                backgroundColor: '#FBBF24',
                color: '#0F172A',
                fontWeight: 'bold',
                '&:hover': {
                  backgroundColor: '#F59E0B',
                },
              }}
            >
              Create Activity
            </Button>
          </Toolbar>
        </Container>
        <Observer>
          {() =>
            uiStore.isLoading ? (
              <LinearProgress
                color="secondary"
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: 5,
                }}
              />
            ) : null
          }
        </Observer>
      </AppBar>
    </Box>
  )
}
