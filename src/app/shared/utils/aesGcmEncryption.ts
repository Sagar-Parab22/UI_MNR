import { EncryptionStrategy } from "../interfaces/EncryptionStrategy.interface";
export class AesGcmEncryption implements EncryptionStrategy {
  constructor(private base64Key: string) {}

  async encrypt(data: string): Promise<string> {
    const keyBytes = Uint8Array.from(atob(this.base64Key), (c) =>
      c.charCodeAt(0)
    );
    const key = await crypto.subtle.importKey(
      "raw",
      keyBytes,
      { name: "AES-GCM" },
      false,
      ["encrypt"]
    );

    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encoded = new TextEncoder().encode(data);
    const encrypted = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv },
      key,
      encoded
    );

    const fullBuffer = new Uint8Array(iv.length + encrypted.byteLength);
    fullBuffer.set(iv, 0);
    fullBuffer.set(new Uint8Array(encrypted), iv.length);

    return btoa(String.fromCharCode(...fullBuffer));
  }
}
