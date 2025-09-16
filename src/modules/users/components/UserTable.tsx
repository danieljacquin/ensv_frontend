import {
  Button,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";


import { User } from "../interfaces/user";


interface Props {
  users?: User[];
  page: number;
  rowsPerPage: number;
  total: number;
  handlePageChange: (event: any, newPage: number) => void;
  handleRowsPerPageChange: (event: any) => void;
  handleDialogOpen: (dialogName: string, info: any) => void;
}


export const UserTable = ({
  users = [],
  page,
  rowsPerPage,
  total,
  handlePageChange,
  handleRowsPerPageChange,
  handleDialogOpen
}: Props) => {

  return (
    <>
      <Paper elevation={3} style={{ margin: 5, border: 1, padding: 15 }}>
        <div style={{ display: "flex", justifyContent: "end" }}>
          <Button
            variant="outlined"
            style={{ marginBottom: 15 }}
            onClick={() => handleDialogOpen("userDialog", null)}
          >
            Create
          </Button>
        </div>
        <TableContainer component={Paper}>
          <Table aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.length === 0 ? (
                <TableRow>
                  <TableCell>There's no data</TableCell>
                </TableRow>
              ) : (
                users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>{user.id}</TableCell>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <IconButton
                        aria-label="edit"
                        onClick={() => handleDialogOpen("userDialog", user)}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        aria-label="delete"
                        onClick={() =>
                          handleDialogOpen("confirmationDialog", user)
                        }
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 20]}
          component="div"
          count={total}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleRowsPerPageChange}
        />
      </Paper>
    </>
  );
};
