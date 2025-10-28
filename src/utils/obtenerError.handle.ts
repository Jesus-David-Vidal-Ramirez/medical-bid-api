const obtenerDatosError = (error) => {
  return error instanceof Error
    ? { name: error.name, message: error.message }
    : {
        name: "ErrorDesconocido",
        message: "Un error desconocido ocurrió",
      };
};

export { obtenerDatosError };
