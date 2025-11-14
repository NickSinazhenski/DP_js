export class CustomException extends Error {
  public readonly causeMessage: string | undefined;

  constructor(message: string, causeMessage?: string) {
    super(message);
    this.name = 'CustomException';
    this.causeMessage = causeMessage;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
