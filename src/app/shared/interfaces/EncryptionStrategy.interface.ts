export interface EncryptionStrategy {
  encrypt(data: string): Promise<string>;
  decrypt?(data: string): Promise<string>;
}
