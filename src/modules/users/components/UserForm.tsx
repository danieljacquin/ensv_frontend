import { Alert, Button, Divider, Stack } from "@mui/material";

import { User } from "../interfaces/user";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema, formValues } from "../schema/schema-user";
import CustomInput from "../../../shared/inputs/CustomInput";

interface Props {
  handleClose: (dialogName: string) => void;
  user?: User | null;
  createUser: (values: formValues) => void;
  updateUser: (values: User) => void;
  isError: boolean;
  error: Error | null;
  isSubmitting: boolean;
}

export const UserForm = ({
  handleClose,
  user,
  createUser,
  updateUser,
  isError,
  error,
  isSubmitting,
}: Props) => {
  const { control, handleSubmit } = useForm<formValues>({
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
      password: user?.password || "",
    },
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  const onSubmit: SubmitHandler<formValues> = (data: formValues) => {
    if (user) {
      updateUser({ ...data, id: user.id });
    } else {
      createUser(data);
    }
  };

  return (
    <div>
      <div>{user ? "Update" : "Create"}</div>
      <Divider />
      <form onSubmit={handleSubmit(onSubmit)}>
        <div
          style={{
            margin: 10,
            display: "flex",
            flexDirection: "column",
            rowGap: 9,
          }}
        >
          <CustomInput<formValues> name="name" label="Name" control={control} />
          <CustomInput<formValues>
            name="email"
            label="Email"
            control={control}
          />
          <CustomInput<formValues>
            name="password"
            label="Password"
            control={control}
            type="Password"
          />
        </div>
        {isError && (
          <Stack sx={{ width: "100%" }} spacing={2}>
            <Alert severity="error">{String(error)}</Alert>
          </Stack>
        )}
        <Divider />
        <div>
          <Button
            onClick={() => handleClose("userDialog")}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          {user ? (
            <Button type="submit" disabled={isSubmitting}>
              update
            </Button>
          ) : (
            <Button type="submit" disabled={isSubmitting}>
              Save
            </Button>
          )}
        </div>
      </form>
    </div>
  );
};
