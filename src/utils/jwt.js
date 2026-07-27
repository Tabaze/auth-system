/**
 * Extremely lightweight client-side JWT simulation utility.
 * Simulates encoding, decoding, signing, and expiration validation for standard JWT.
 */

function base64urlEncode(obj) {
  const jsonStr = JSON.stringify(obj);
  // Support UTF-8 encoding safely in environments supporting btoa
  const utf8Bytes = new TextEncoder().encode(jsonStr);
  let binaryStr = "";
  for (let i = 0; i < utf8Bytes.length; i++) {
    binaryStr += String.fromCharCode(utf8Bytes[i]);
  }
  return btoa(binaryStr)
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function base64urlDecode(str) {
  let base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4) {
    base64 += "=";
  }
  const binaryStr = atob(base64);
  const bytes = new Uint8Array(binaryStr.length);
  for (let i = 0; i < binaryStr.length; i++) {
    bytes[i] = binaryStr.charCodeAt(i);
  }
  const jsonStr = new TextDecoder().decode(bytes);
  return JSON.parse(jsonStr);
}

export const sign = (payload, rememberMe = false) => {
  const header = { alg: "HS256", typ: "JWT" };
  const now = Math.floor(Date.now() / 1000);
  const exp = now + (rememberMe ? 7 * 24 * 60 * 60 : 24 * 60 * 60); // 7 days or 24 hours

  const jwtPayload = {
    ...payload,
    iat: now,
    exp,
  };

  const encodedHeader = base64urlEncode(header);
  const encodedPayload = base64urlEncode(jwtPayload);
  // Simulated signature
  const signature = "simulated_signature_value";
  const encodedSignature = btoa(signature)
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  return `${encodedHeader}.${encodedPayload}.${encodedSignature}`;
};

export const decode = (token) => {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;

  try {
    return base64urlDecode(parts[1]);
  } catch (e) {
    console.error("JWT Decode failed", e);
    return null;
  }
};

export const verify = (token) => {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;

  const payload = decode(token);
  if (!payload) return false;

  const now = Math.floor(Date.now() / 1000);
  if (payload.exp && payload.exp < now) {
    return false; // Expired
  }

  return true;
};
