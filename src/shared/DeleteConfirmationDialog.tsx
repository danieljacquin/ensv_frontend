import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";

interface Props {
  open: boolean;
  onClose: (dialogName: string) => void;
  deleteUser: () => void;
  isPending: boolean;
}

export const DeleteConfirmationDialog = ({
  open,
  onClose,
  deleteUser,
  isPending,
}: Props) => {
  return (
    <Dialog
      open={open}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <DialogTitle id="alert-dialog-title">{"Delete Record"}</DialogTitle>
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
          Are you sure you want to delete this record? This action cannot be
          undone.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => onClose("confirmationDialog")} color="primary"
        disabled={isPending}
        >
          Cancel
        </Button>
        <Button onClick={deleteUser} color="primary" autoFocus
        disabled={isPending}
        >
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
};
