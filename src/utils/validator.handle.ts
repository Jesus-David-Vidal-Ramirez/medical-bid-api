import { information, message } from "./status.handle";

const resultValidacion = (validator: any) => {
  const errores: any = [];

  validator.error.issues.map((i: any) => {
    errores.push({ campo: i.path[0], error: `${i.path[0]} - ${i.message}` });
  });

  const response = {
    message: message.failed,
    information: information.ErrorBadRequest,
    status: 400,
    data: {
      error: errores,
    },
  };
  return response;
};

export { resultValidacion };
