import { useState, useEffect, type ChangeEvent, type FormEvent } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import type { Empleado } from "../types/Empleado.ts";

const API_URL = "https://674c84c054e1fca9290cd05f.mockapi.io/api/examen/empleado";

const useEmpleado = () => {
  const [empleados, setEmpleados] = useState<Empleado[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const [formData, setFormData] = useState<Empleado>({
    nombre: "",
    dni: "",
    direccion: "",
    email: "",
    id: "",
  });

  const fetchEmpleados = async () => {

    setLoading(true);
    try {
      const { data } = await axios.get<Empleado[]>(API_URL);
      setEmpleados(data);
    } catch (err) {
      Swal.fire({ title: "No se pudo cargar los empleados.", icon: "error" });
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmpleados();
  }, []);

  const validateForm = (data: Empleado) => {
    if (!data.nombre.trim() || !data.dni.trim() || !data.direccion.trim() || !data.email.trim()) {
      Swal.fire({ title: "Todos los campos son obligatorios.", icon: "warning" });
      return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      Swal.fire({ title: "Formato de email inválido.", icon: "warning" });
      return false;
    }
    return true;
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev: Empleado) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm(formData)) return;
    setLoading(true);
    try {
      const payload = {
        nombre: formData.nombre.trim(),
        dni: formData.dni.trim(),
        direccion: formData.direccion.trim(),
        email: formData.email.trim(),
      };
      await axios.post(API_URL, payload);
      Swal.fire({ title: "Empleado creado correctamente.", icon: "success" });
      setFormData({ nombre: "", dni: "", direccion: "", email: "", id: "" });
      await fetchEmpleados();
    } catch (error) {
      Swal.fire({ title: "Error al guardar el empleado.", icon: "error" });
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Función de limpieza eliminada

  return {
    empleados,
    loading,
    formData,
    setFormData,
    handleInputChange,
    handleSubmit,
  };
};

export default useEmpleado;