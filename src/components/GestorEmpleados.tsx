import EmpleadoForm from "./EmpleadoForm.tsx";
import EmpleadoList from "./EmpleadoList.tsx";
import useEmpleado from "../hooks/useEmpleado.ts";

const GestorEmpleados = () => {
  const {
    empleados,
    loading,
    formData,
    setFormData,
    handleInputChange,
    handleSubmit,
  } = useEmpleado();

  return (
    <div className="container mx-auto max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
          Panel de Empleados
        </h1>
      </div>

      <EmpleadoForm
        formData={formData}
        setFormData={setFormData}
        handleInputChange={handleInputChange}
        handleSubmit={handleSubmit}
        loading={loading}
      />

      <EmpleadoList empleados={empleados} loading={loading} />
    </div>
  );
}

export default GestorEmpleados;