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

import productoService from '../api/productoService';
import categoriaService from '../api/categoriaService';
import ProductoForm from '../components/Productos/ProductoForm';
import ConfirmDialog from '../components/Common/ConfirmDialog';

export default function ProductosPage() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [formAbierto, setFormAbierto] = useState(false);
  const [productoEditar, setProductoEditar] = useState(null);
  const [productoEliminar, setProductoEliminar] = useState(null);

  const [aviso, setAviso] = useState({
    open: false,
    mensaje: '',
    tipo: 'success',
  });

  const cargarDatos = async () => {
    setCargando(true);

    try {
      const [prods, cats] = await Promise.all([
        productoService.getAll(),
        categoriaService.getAll(),
      ]);

      setProductos(prods);
      setCategorias(cats);
    } catch {
      setAviso({
        open: true,
        mensaje: 'No se pudieron cargar los productos.',
        tipo: 'error',
      });
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const nombreCategoria = (idCategoria) =>
    categorias.find((c) => c.idCategoria === idCategoria)?.nombre || '';

  const handleGuardar = async (datos) => {
    try {
      if (productoEditar) {
        await productoService.update(productoEditar.idProducto, datos);

        setAviso({
          open: true,
          mensaje: 'Producto actualizado correctamente.',
          tipo: 'success',
        });
      } else {
        await productoService.create(datos);

        setAviso({
          open: true,
          mensaje: 'Producto creado correctamente.',
          tipo: 'success',
        });
      }

      setFormAbierto(false);
      setProductoEditar(null);
      cargarDatos();
    } catch {
      setAviso({
        open: true,
        mensaje: 'No se pudo guardar el producto.',
        tipo: 'error',
      });
    }
  };

  const handleEliminar = async () => {
    try {
      await productoService.remove(productoEliminar.idProducto);

      setAviso({
        open: true,
        mensaje: 'Producto eliminado.',
        tipo: 'success',
      });

      setProductoEliminar(null);
      cargarDatos();
    } catch {
      setAviso({
        open: true,
        mensaje: 'No se pudo eliminar el producto.',
        tipo: 'error',
      });
    }
  };

  const productosFiltrados = productos.filter((p) => {
    const texto = busqueda.toLowerCase();

    return (
      p.nombre?.toLowerCase().includes(texto) ||
      nombreCategoria(p.idCategoria).toLowerCase().includes(texto)
    );
  });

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
            Productos
          </Typography>

          <Typography color="text.secondary">
            Gestiona el catálogo de productos.
          </Typography>

        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => {
            setProductoEditar(null);
            setFormAbierto(true);
          }}
        >
          Nuevo producto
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
          placeholder="Buscar por nombre o categoría..."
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
          {productosFiltrados.length} producto(s)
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
              <TableCell>Categoría</TableCell>
              <TableCell align="right">Precio</TableCell>
              <TableCell align="right">Stock</TableCell>
              <TableCell align="center">Estado</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>

          </TableHead>

          <TableBody>

            {cargando ? (

              <TableRow>

                <TableCell colSpan={6} align="center" sx={{ py: 5 }}>
                  <CircularProgress />
                </TableCell>

              </TableRow>

            ) : productosFiltrados.length === 0 ? (

              <TableRow>

                <TableCell colSpan={6} align="center" sx={{ py: 5 }}>
                  <Typography color="text.secondary">
                    No hay productos para mostrar.
                  </Typography>
                </TableCell>

              </TableRow>

            ) : (

              productosFiltrados.map((p) => (

                <TableRow key={p.idProducto} hover>

                  <TableCell>{p.nombre}</TableCell>

                  <TableCell>
                    {nombreCategoria(p.idCategoria)}
                  </TableCell>

                  <TableCell align="right">
                    ${Number(p.precio).toLocaleString('es-CO')}
                  </TableCell>

                  <TableCell align="right">
                    {p.stock}
                  </TableCell>

                  <TableCell align="center">

                    <Chip
                      label={p.estado ? 'Activo' : 'Inactivo'}
                      color={p.estado ? 'success' : 'default'}
                      variant={p.estado ? 'filled' : 'outlined'}
                      size="small"
                    />

                  </TableCell>

                  <TableCell align="right">

                    <Tooltip title="Editar">

                      <IconButton
                        size="small"
                        onClick={() => {
                          setProductoEditar(p);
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
                        onClick={() => setProductoEliminar(p)}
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

      <ProductoForm
        open={formAbierto}
        producto={productoEditar}
        categorias={categorias}
        onClose={() => {
          setFormAbierto(false);
          setProductoEditar(null);
        }}
        onSave={handleGuardar}
      />

      <ConfirmDialog
        open={!!productoEliminar}
        title="Eliminar producto"
        message={`¿Seguro que deseas eliminar "${productoEliminar?.nombre}"?`}
        onCancel={() => setProductoEliminar(null)}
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