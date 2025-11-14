import { CustomException } from './CustomException';

export class ParseException extends CustomException {
  constructor(message: string, causeMessage?: string) {
    super(message, causeMessage);
    this.name = 'ParseException';
  }
}
