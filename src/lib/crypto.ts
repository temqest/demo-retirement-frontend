export interface EncryptedRecordView {
  algorithm: "AES-256-GCM";
  keyArn: string;
  ivHex: string;
  ciphertextPreview: string;
  fullCiphertextLength: number;
  encryptedAt: string;
  durationMs: string;
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

/**
 * Performs genuine browser-native AES-256-GCM encryption via Web Crypto API
 * on synthetic employee financial fields to demonstrate at-rest protection.
 */
export async function encryptSyntheticPayload(
  payload: Record<string, unknown>
): Promise<EncryptedRecordView> {
  const start = performance.now();
  const encoder = new TextEncoder();
  const encoded = encoder.encode(JSON.stringify(payload));

  const key = await window.crypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt"]
  );

  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const encryptedBuffer = await window.crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    encoded
  );

  const cipherBytes = new Uint8Array(encryptedBuffer);
  const cipherB64 = bytesToBase64(cipherBytes);
  const elapsed = Math.max(0.1, performance.now() - start);

  return {
    algorithm: "AES-256-GCM",
    keyArn: "arn:aws:kms:ap-southeast-1:000000000000:key/retire-cmk-2027-rot01",
    ivHex: bytesToHex(iv),
    ciphertextPreview: `${cipherB64.slice(0, 72)}...${cipherB64.slice(-20)}`,
    fullCiphertextLength: cipherBytes.byteLength,
    encryptedAt: new Date().toLocaleTimeString("en-PH", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }),
    durationMs: elapsed.toFixed(2),
  };
}
