import { CustomException } from './CustomException';

export class ValidationException extends CustomException {
  constructor(message: string, causeMessage?: string) {
    super(message, causeMessage);
    this.name = 'ValidationException';
  }
}
