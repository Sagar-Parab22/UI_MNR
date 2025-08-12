import { environment } from "../../../environment/environment";
import { EncryptionStrategy } from "../interfaces/EncryptionStrategy.interface";
import { AesCbcEncryption } from "./aesCbcEncryption";
import { AesGcmEncryption } from "./aesGcmEncryption";

export class CryptoServiceFactory {
  static getStrategy(type: "AES-GCM" | "AES-CBC"): EncryptionStrategy {
    switch (type) {
      case "AES-GCM":
        return new AesGcmEncryption(environment.encryption.aesGcmKey);
      case "AES-CBC":
        return new AesCbcEncryption(
          environment.encryption.aesCbcKey,
          environment.encryption.aesCbcIV
        );
      default:
        throw new Error("Unknown encryption strategy");
    }
  }
}
