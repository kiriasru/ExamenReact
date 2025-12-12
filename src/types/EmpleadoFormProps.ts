import { type ChangeEvent, type FormEvent, type Dispatch, type SetStateAction } from "react";
import type { Empleado } from "./Empleado";

export interface EmpleadoFormProps {
  formData: Empleado;
  setFormData: Dispatch<SetStateAction<Empleado>>;
  handleInputChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: FormEvent<HTMLFormElement>) => void;
  loading: boolean;
}