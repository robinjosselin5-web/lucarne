// Une erreur qui connaît son code HTTP et un code d'erreur lisible par le client.
export class HttpError extends Error {
  status: number;

  constructor(status: number, code: string) {
    super(code);
    this.name = "HttpError";
    this.status = status;
  }
}
