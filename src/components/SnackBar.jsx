import {
    Box,
    Slide,
    Snackbar,
    Typography,
  } from "@mui/material";
  
  import CheckCircleIcon from "@mui/icons-material/CheckCircle";
  
  export default function SnackBar({
    snackbarstate,
    handleClose,
  }) {
  
    const SlideTransition = (props) => {
      return <Slide {...props} direction="down" />;
    };
  
    return (
      <Snackbar
        open={snackbarstate.open}
        autoHideDuration={5000}
        onClose={handleClose}
        TransitionComponent={SlideTransition}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <Box
          className="
            flex 
            items-center 
            gap-3
            px-5 
            py-3
            rounded-2xl
            shadow-2xl
            backdrop-blur-md
            border
            border-white/20
            bg-green-500
            min-w-[320px]
          "
        >
  
          <CheckCircleIcon
            sx={{
              color: "#fff",
              fontSize: "28px",
            }}
          />
  
          <Typography
            sx={{
              color: "#fff",
              fontWeight: 600,
              fontSize: "15px",
              letterSpacing: "0.3px",
            }}
          >
            {snackbarstate.message}
          </Typography>
  
        </Box>
      </Snackbar>
    );
  }