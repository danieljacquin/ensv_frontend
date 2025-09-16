import { TextField } from "@mui/material";
import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";

interface Props<T extends FieldValues> {
  label: string;
  name: FieldPath<T>;
  type?: string;
  control: Control<T>;
}

const CustomInput = <T extends FieldValues>({
  label,
  name,
  type,
  control,
}: Props<T>) => {
  return (
    <Controller
              name={name}
              control={control}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  label={label}
                  type={type}
                  fullWidth
                  error={fieldState.invalid} // 👈 importante
                  helperText={fieldState.error?.message || " "} // 👈 mensaje de error
                />
              )}
            />
  );
};
export default CustomInput;
