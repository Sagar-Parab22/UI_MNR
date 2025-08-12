import { EncryptionStrategy } from "../interfaces/EncryptionStrategy.interface";

export class AesCbcEncryption implements EncryptionStrategy {
  constructor(private base64Key: string, private base64IV: string) {}

  async encrypt(data: string): Promise<string> {
    const keyBytes = Uint8Array.from(atob(this.base64Key), (c) =>
      c.charCodeAt(0)
    );
    const ivBytes = Uint8Array.from(atob(this.base64IV), (c) =>
      c.charCodeAt(0)
    );

    const key = await crypto.subtle.importKey(
      "raw",
      keyBytes,
      { name: "AES-CBC" },
      false,
      ["encrypt"]
    );

    const encoded = new TextEncoder().encode(data);
    const encrypted = await crypto.subtle.encrypt(
      { name: "AES-CBC", iv: ivBytes },
      key,
      encoded
    );

    const fullBuffer = new Uint8Array(ivBytes.length + encrypted.byteLength);
    fullBuffer.set(ivBytes, 0);
    fullBuffer.set(new Uint8Array(encrypted), ivBytes.length);

    return btoa(String.fromCharCode(...fullBuffer));
  }
}
