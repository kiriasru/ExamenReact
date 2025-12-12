import type { EmpleadoFormProps } from "../types/EmpleadoFormProps.ts";

const EmpleadoForm = ({ formData, setFormData, handleInputChange, handleSubmit, loading }: EmpleadoFormProps) => {
  return (

    <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm mb-10">
      <h2 className="text-2xl font-bold text-slate-900 mb-5">
        Nuevo empleado
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-gray-700 font-medium mb-2">Nombre</label>
          <input type="text" name="nombre" value={formData.nombre} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" required />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">DNI</label>
          <input type="text" name="dni" value={formData.dni} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" required />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">Dirección</label>
          <input type="text" name="direccion" value={formData.direccion} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" required />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">Correo Electrónico</label>
          <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" required />
        </div>

        <div className="flex justify-center">
          <button type="submit" className="w-full md:w-auto px-5 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg shadow hover:bg-indigo-700 transition-colors disabled:opacity-50" disabled={loading}>{ loading ? 'Cargando...' : 'Guardar' }</button>
          <button type="button" onClick={() => setFormData({ nombre: "", dni: "", direccion: "", email: "", id: "" })} className="w-full md:w-auto ml-3 px-5 py-2.5 bg-slate-200 text-slate-900 font-semibold rounded-lg shadow hover:bg-slate-300 transition-colors">Limpiar</button>
        </div>
        
      </form>
    </div>

  );
};

export default EmpleadoForm;