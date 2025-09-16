import { Alert, Button, Grid, Paper, Stack, Typography } from "@mui/material";

import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import useLoginMutation from "../hooks/useLoginMutation";
import { useDispatch } from "react-redux";
import { setToken } from "../../../redux/states/auth";
import { useNavigate } from "react-router-dom";
import { PrivateRoutes } from "../../../interfaces";
import CustomInput from "../../../shared/inputs/CustomInput";
import { formValues, schema } from "../schema/schema-login";

const Login = () => {
  const loginMutation = useLoginMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { control, handleSubmit } = useForm<formValues>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  const handleLogin = (values: any) => {
    loginMutation.mutate(values, {
      onSuccess: (data) => {
        dispatch(setToken(data));
        navigate(`/${PrivateRoutes.PRIVATE}`, { replace: true });
      },
    });
  };

  const onSubmit: SubmitHandler<formValues> = (data) => {
    handleLogin(data);
  };

  return (
    <Grid
      container
      direction="column"
      spacing={0}
      alignItems="center"
      justifyContent="center"
      style={{ minHeight: "100vh", backgroundColor: "#f0f2f5" }}
    >
      <Grid item style={{ width: 400, marginBottom: 80 }}>
        <Paper elevation={10} style={{ padding: 20 }}>
          <Typography variant="h5" align="center" gutterBottom>
            Login
          </Typography>
          <form onSubmit={handleSubmit(onSubmit)}>
            <CustomInput name="email" control={control} label="Email" />
            <CustomInput
              name="password"
              type="password"
              control={control}
              label="Password"
            />
            {loginMutation.isError && (
              <Stack sx={{ width: "100%" }} spacing={2}>
                <Alert severity="error">{String(loginMutation.error)}</Alert>
              </Stack>
            )}
            <Button
              type="submit"
              color="primary"
              variant="contained"
              fullWidth
              style={{ marginTop: 16 }}
              disabled={loginMutation.isPending}
            >
              Login
            </Button>
          </form>
        </Paper>
      </Grid>
    </Grid>
  );
};
export default Login;
