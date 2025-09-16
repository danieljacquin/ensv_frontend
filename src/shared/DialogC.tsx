import { Dialog, DialogContent } from "@mui/material";
import { ReactNode } from "react";

interface Props {
  open: boolean;
  children: ReactNode;
}

export const DialogC = ({ open, children }: Props) => {

  return (
    <div>
      <Dialog
        open={open}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogContent>
          {children}
        </DialogContent>
      </Dialog>
    </div>
  );
};
