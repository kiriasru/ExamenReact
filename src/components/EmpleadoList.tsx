import type { EmpleadoListProps } from "../types/EmpleadoListProps.ts";

const EmpleadoList = ({ empleados, loading }: EmpleadoListProps) => {
  return (

    <div>
      <h2 className="text-2xl font-bold text-slate-800 mb-6">
        Empleados registrados
      </h2>
      { loading && <div className="text-center text-gray-500 mb-4">Cargando empleados...</div> }
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        { empleados.map((emp) => (
          <div key={emp.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg font-semibold text-slate-900 mb-1">{emp.nombre}</h3>
            <p className="text-sm text-slate-600">DNI: {emp.dni}</p>
            <p className="text-sm text-slate-600">Dirección: {emp.direccion}</p>
            <p className="text-sm text-slate-600">Email: {emp.email}</p>
          </div>
        )) }
      </div>
    </div>
    
  );
};

export default EmpleadoList;