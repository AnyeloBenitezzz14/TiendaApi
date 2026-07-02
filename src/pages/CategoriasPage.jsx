import { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Snackbar,
  Alert,
  CircularProgress,
  TextField,
  InputAdornment,
  Tooltip,
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import SearchIcon from '@mui/icons-material/Search';

import categoriaService from '../api/categoriaService';
import CategoriaForm from '../components/Categorias/CategoriaForm';
import ConfirmDialog from '../components/Common/ConfirmDialog';

export default function CategoriasPage() {

  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState('');

  const [formAbierto, setFormAbierto] = useState(false);
  const [categoriaEditar, setCategoriaEditar] = useState(null);
  const [categoriaEliminar, setCategoriaEliminar] = useState(null);

  const [aviso, setAviso] = useState({
    open: false,
    mensaje: '',
    tipo: 'success',
  });

  const cargarDatos = async () => {

    setCargando(true);

    try {

      setCategorias(await categoriaService.getAll());

    } catch {

      setAviso({
        open: true,
        mensaje: 'No se pudieron cargar las categorías.',
        tipo: 'error',
      });

    } finally {

      setCargando(false);

    }

  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleGuardar = async (datos) => {

    try {

      if (categoriaEditar) {

        await categoriaService.update(
          categoriaEditar.idCategoria,
          datos
        );

        setAviso({
          open: true,
          mensaje: 'Categoría actualizada correctamente.',
          tipo: 'success',
        });

      } else {

        await categoriaService.create(datos);

        setAviso({
          open: true,
          mensaje: 'Categoría creada correctamente.',
          tipo: 'success',
        });

      }

      setFormAbierto(false);
      setCategoriaEditar(null);
      cargarDatos();

    } catch {

      setAviso({
        open: true,
        mensaje: 'No se pudo guardar la categoría.',
        tipo: 'error',
      });

    }

  };

  const handleEliminar = async () => {

    try {

      await categoriaService.remove(categoriaEliminar.idCategoria);

      setAviso({
        open: true,
        mensaje: 'Categoría eliminada.',
        tipo: 'success',
      });

      setCategoriaEliminar(null);
      cargarDatos();

    } catch {

      setAviso({
        open: true,
        mensaje: 'No se pudo eliminar la categoría.',
        tipo: 'error',
      });

    }

  };

  const categoriasFiltradas = categorias.filter((c) =>
    c.nombre?.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (

    <Box>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 2,
          mb: 3,
        }}
      >

        <Box>

          <Typography variant="h4" fontWeight={600}>
            Categorías
          </Typography>

          <Typography color="text.secondary">
            Organiza los productos por categoría.
          </Typography>

        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => {
            setCategoriaEditar(null);
            setFormAbierto(true);
          }}
        >
          Nueva categoría
        </Button>

      </Box>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 2,
          mb: 2,
        }}
      >

        <TextField
          size="small"
          placeholder="Buscar categoría..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          sx={{
            width: 340,
            bgcolor: 'background.paper',
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />

        <Typography
          color="text.secondary"
          sx={{
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {categoriasFiltradas.length} categoría(s)
        </Typography>

      </Box>

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          mt: 2,
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 3,
          overflow: 'hidden',
        }}
      >

        <Table>

          <TableHead>

            <TableRow>
              <TableCell>Nombre</TableCell>
              <TableCell align="center">Estado</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>

          </TableHead>

          <TableBody>

            {cargando ? (

              <TableRow>

                <TableCell
                  colSpan={3}
                  align="center"
                  sx={{ py: 5 }}
                >
                  <CircularProgress />
                </TableCell>

              </TableRow>

            ) : categoriasFiltradas.length === 0 ? (

              <TableRow>

                <TableCell
                  colSpan={3}
                  align="center"
                  sx={{ py: 5 }}
                >
                  <Typography color="text.secondary">
                    No hay categorías para mostrar.
                  </Typography>
                </TableCell>

              </TableRow>

            ) : (

              categoriasFiltradas.map((c) => (

                <TableRow
                  key={c.idCategoria}
                  hover
                >

                  <TableCell>
                    {c.nombre}
                  </TableCell>

                  <TableCell align="center">

                    <Chip
                      label={c.estado ? 'Activa' : 'Inactiva'}
                      color={c.estado ? 'success' : 'default'}
                      variant={c.estado ? 'filled' : 'outlined'}
                      size="small"
                    />

                  </TableCell>

                  <TableCell align="right">

                    <Tooltip title="Editar">

                      <IconButton
                        size="small"
                        onClick={() => {
                          setCategoriaEditar(c);
                          setFormAbierto(true);
                        }}
                      >
                        <EditOutlinedIcon fontSize="small" />
                      </IconButton>

                    </Tooltip>

                    <Tooltip title="Eliminar">

                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => setCategoriaEliminar(c)}
                      >
                        <DeleteOutlineIcon fontSize="small" />
                      </IconButton>

                    </Tooltip>

                  </TableCell>

                </TableRow>

              ))

            )}

          </TableBody>

        </Table>

      </TableContainer>

      <CategoriaForm
        open={formAbierto}
        categoria={categoriaEditar}
        onClose={() => {
          setFormAbierto(false);
          setCategoriaEditar(null);
        }}
        onSave={handleGuardar}
      />

      <ConfirmDialog
        open={!!categoriaEliminar}
        title="Eliminar categoría"
        message={`¿Seguro que deseas eliminar "${categoriaEliminar?.nombre}"? Los productos asociados podrían verse afectados.`}
        onCancel={() => setCategoriaEliminar(null)}
        onConfirm={handleEliminar}
      />

      <Snackbar
        open={aviso.open}
        autoHideDuration={3500}
        onClose={() =>
          setAviso({
            ...aviso,
            open: false,
          })
        }
      >

        <Alert
          severity={aviso.tipo}
          variant="filled"
          onClose={() =>
            setAviso({
              ...aviso,
              open: false,
            })
          }
        >
          {aviso.mensaje}
        </Alert>

      </Snackbar>

    </Box>

  );

}

