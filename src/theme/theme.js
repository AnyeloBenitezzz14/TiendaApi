import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",

    primary: {
      main: "#D62828",
      light: "#E85A5A",
      dark: "#A4161A",
      contrastText: "#FFFFFF",
    },

    secondary: {
      main: "#1F1F1F",
      contrastText: "#FFFFFF",
    },

    background: {
      default: "#F8F9FA",
      paper: "#FFFFFF",
    },

    text: {
      primary: "#212529",
      secondary: "#6C757D",
    },

    divider: "#E9ECEF",

    success: {
      main: "#2E7D32",
    },

    warning: {
      main: "#F77F00",
    },

    error: {
      main: "#C1121F",
    },
  },

  shape: {
    borderRadius: 14,
  },

  typography: {
    fontFamily: "'Poppins', sans-serif",

    h1: {
      fontWeight: 700,
    },

    h2: {
      fontWeight: 700,
    },

    h3: {
      fontWeight: 700,
    },

    h4: {
      fontWeight: 600,
    },

    h5: {
      fontWeight: 600,
    },

    h6: {
      fontWeight: 600,
    },

    button: {
      textTransform: "none",
      fontWeight: 600,
      fontSize: "0.95rem",
    },
  },

  components: {

    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: "#F8F9FA",
        },
      },
    },

    MuiAppBar: {
      styleOverrides: {
        root: {
          background: "#D62828",
          boxShadow: "0 4px 12px rgba(0,0,0,.15)",
        },
      },
    },

    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: "#1F1F1F",
          color: "#FFFFFF",
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          borderRadius: 16,
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: "10px 22px",
          boxShadow: "none",
        },

        contained: {
          "&:hover": {
            boxShadow: "0px 6px 18px rgba(214,40,40,.35)",
          },
        },
      },
    },

    MuiTextField: {
      defaultProps: {
        variant: "outlined",
        size: "small",
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: "0px 4px 18px rgba(0,0,0,.08)",
        },
      },
    },

    MuiTableHead: {
      styleOverrides: {
        root: {
          "& .MuiTableCell-root": {
            backgroundColor: "#D62828",
            color: "#FFFFFF",
            fontWeight: 700,
          },
        },
      },
    },

    MuiTableRow: {
      styleOverrides: {
        root: {
          "&:hover": {
            backgroundColor: "#FFF3F3",
          },
        },
      },
    },
  },
});

export default theme;