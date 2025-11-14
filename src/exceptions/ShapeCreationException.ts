import { CustomException } from './CustomException';

export class ShapeCreationException extends CustomException {
  constructor(message: string, causeMessage?: string) {
    super(message, causeMessage);
    this.name = 'ShapeCreationException';
  }
}
