declare module "shokhijakhon-error-handler" {
  export class ClientError extends Error {
    constructor(message: string, statusCode?: number);
  }

  export function globalError(error: any, res: any): any;
}
