enum message {
  success = "success",
  failed  = "error",
  warning = "warning",
}

enum information {
  ErrorUnauthorized = "No se encuentra autenticado",
  ErrorProvidedToken = "No se proporciono token",
  ErrorBearerToken = "Token Invalido Bearer",
  ErrorCreateJWT = "Error al crear el JWT",
  ErrorBadRequest = "Error de digitacion",
  ErrorAccessDenied = "Acceso denegado",
  ErrorInvalidToken = "Token Invalido",
  ErrorUnknown = "Error Desconocido",
  
  InfoCreated = "Informacion Creada",
  InfoReceived = "Informacion Obtenida",
  InfoUpdated = "Informacion Actualizada",
  InfoNotFound = "Informacion No Encontrada",
  InfoNotInsert = "Informacion No Insertada",
  
  ServiceNotFound = "No se ha configurado este servicio",
  ServerErrorInternal = "Error interno del servidor, contacte con adminstracion",
}

export { message, information };
