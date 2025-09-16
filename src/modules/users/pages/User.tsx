import { Container } from "@mui/material";

import { useUsers, useUsersMutation } from "../hooks";
import { UserForm, UserTable } from "../components";
import { DialogC, Loading, notify, ToastNotification } from "../../../shared";
import { useEffect, useState } from "react";
import { DeleteConfirmationDialog } from "../../../shared/DeleteConfirmationDialog";
import { formValues } from "../schema/schema-user";
import { User as userInterface } from "../interfaces/user";

type DialogState = {
  open: boolean;
  info: any; // Info can be of any type
};

export const User = () => {
  const [dialogState, setDialogState] = useState<{
    userDialog: DialogState;
    confirmationDialog: DialogState;
  }>({
    userDialog: { open: false, info: null }, // for handling user update/create dialogs
    confirmationDialog: { open: false, info: null }, // for confirmation dialog
  });

  const {
    data,
    isLoading,
    total,
    rowsPerPage,
    page,
    handlePageChange,
    handleRowsPerPageChange,
    error,
  } = useUsers();
  const { userCreateMutation, userUpdateMutation, userDeleteMutation } =
    useUsersMutation();

  // Use useEffect to trigger notifications after render
  useEffect(() => {
    if (error) {
      notify(String(error));
    }
  }, [error]); // Run this effect whenever the `error` changes

  // Function to handle opening of any dialog
  const handleDialogOpen = (dialogName: string, info: any) => {
    setDialogState((prev) => ({
      ...prev,
      [dialogName]: { open: true, info },
    }));
  };

  // Function to handle closing of any dialog
  const handleDialogClose = (dialogName: string) => {
    setDialogState((prev) => ({
      ...prev,
      [dialogName]: { open: false, info: null },
    }));
    userCreateMutation.reset();
  };

  const createUser = (values: formValues) => {
    userCreateMutation.mutate(values, {
      onSuccess: () => {
        handleDialogClose("userDialog");
        notify("user created");
      },
    });
  };

  const updateUser = (values: userInterface) => {
    userUpdateMutation.mutate(values, {
      onSuccess: () => {
        handleDialogClose("userDialog");
        notify("user created");
      },
    });
  };

  // Funtion to handle deleting of a user
  const deleteUser = () => {
    userDeleteMutation.mutate(dialogState.confirmationDialog.info.id, {
      onSuccess: () => {
        handleDialogClose("confirmationDialog");
        notify("user deleted");
      },
    });
  };

  return (
    <Container maxWidth="sm">
      <ToastNotification />
      {isLoading ? (
        <Loading />
      ) : (
        <>
          <UserTable
            users={data?.users}
            page={page}
            rowsPerPage={rowsPerPage}
            total={total}
            handlePageChange={handlePageChange}
            handleRowsPerPageChange={handleRowsPerPageChange}
            handleDialogOpen={handleDialogOpen}
          />
          <DialogC open={dialogState.userDialog.open}>
            <UserForm
              handleClose={handleDialogClose}
              user={dialogState.userDialog.info}
              createUser={createUser}
              updateUser={updateUser}
              isError={userCreateMutation.isError || userUpdateMutation.isError}
              error={userCreateMutation.error || userUpdateMutation.error}
              isSubmitting={
                userCreateMutation.isPending || userUpdateMutation.isPending
              }
            />
          </DialogC>
          <DeleteConfirmationDialog
            onClose={handleDialogClose}
            open={dialogState.confirmationDialog.open}
            deleteUser={deleteUser}
            isPending={userDeleteMutation.isPending}
          />
        </>
      )}
    </Container>
  );
};
