import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Alert,
  Link,
  InputAdornment,
  IconButton
} from '@mui/material';

import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import RestaurantIcon from '@mui/icons-material/Restaurant';

import { useAuth } from '../context/AuthContext';
import { extractErrorMessage } from '../api/apiError';

export default function LoginPage() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [verPassword, setVerPassword] = useState(false);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setCargando(true);

    try {

      await login({
        email,
        password
      });

      navigate('/productos');

    } catch (err) {

      setError(
        extractErrorMessage(
          err,
          'Correo o contraseña incorrectos.'
        )
      );

    } finally {

      setCargando(false);

    }
  };

  return (

    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#f4f4f4',
        p: 2
      }}
    >

      <Paper
        elevation={8}
        sx={{
          width: 420,
          maxWidth: '100%',
          borderRadius: 4,
          p: 5
        }}
      >

        <Box
          sx={{
            textAlign: 'center',
            mb: 4
          }}
        >

          <RestaurantIcon
            sx={{
              fontSize: 60,
              color: '#D62828'
            }}
          />

          <Typography
            variant="h4"
            fontWeight="700"
            color="primary"
          >
            Mini Food Bite
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
          >
            Sistema de Gestión
          </Typography>

        </Box>

        {error && (

          <Alert
            severity="error"
            sx={{
              mb: 2
            }}
          >
            {error}
          </Alert>

        )}

        <Box
          component="form"
          onSubmit={handleSubmit}
        >

          <TextField
            fullWidth
            required
            margin="normal"
            label="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <TextField
            fullWidth
            required
            margin="normal"
            label="Contraseña"
            type={verPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">

                  <IconButton
                    onClick={() => setVerPassword(!verPassword)}
                  >
                    {verPassword
                      ? <VisibilityOff />
                      : <Visibility />}
                  </IconButton>

                </InputAdornment>
              )
            }}
          />

          <Button
            fullWidth
            variant="contained"
            size="large"
            type="submit"
            disabled={cargando}
            sx={{
              mt: 3,
              py: 1.4,
              borderRadius: 2,
              fontWeight: 600
            }}
          >
            {cargando
              ? 'Ingresando...'
              : 'Ingresar'}
          </Button>

          <Typography
            align="center"
            sx={{
              mt: 3
            }}
          >
            ¿No tienes una cuenta?

            <Link
              component={RouterLink}
              to="/register"
              sx={{
                ml: 1,
                fontWeight: 600,
                textDecoration: 'none'
              }}
            >
              Regístrate
            </Link>

          </Typography>

        </Box>

      </Paper>

    </Box>

  );

}