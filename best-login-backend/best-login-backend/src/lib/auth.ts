import { SignJWT, jwtVerify } from "jose";

const ISSUER = "best-login-backend";
const AUDIENCE = "best-login-client";
const ALG = "HS256";

function secret() {
  const s = process.env.JWT_SECRET;
  if (!s || s.length < 32) {
    throw new Error("JWT_SECRET тохируулаагүй эсвэл 32 тэмдэгтээс богино байна");
  }
  return new TextEncoder().encode(s);
}

export type AuthClaims = {
  sub: string;
  email: string;
  name: string;
  role: string;
};

export async function signAccessToken(user: {
  id: string;
  email: string;
  full_name: string;
  role: string;
}) {
  return new SignJWT({ email: user.email, name: user.full_name, role: user.role })
    .setProtectedHeader({ alg: ALG })
    .setSubject(user.id)
    .setIssuer(ISSUER)
    .setAudience(AUDIENCE)
    .setIssuedAt()
    .setExpirationTime("15m")
    .sign(secret());
}

export async function verifyAccessToken(token: string): Promise<AuthClaims | null> {
  try {
    const { payload } = await jwtVerify(token, secret(), {
      algorithms: [ALG],
      issuer: ISSUER,
      audience: AUDIENCE,
    });
    return {
      sub: String(payload.sub),
      email: String(payload.email),
      name: String(payload.name),
      role: String(payload.role),
    };
  } catch {
    return null; // signature буруу, хугацаа дууссан, iss/aud зөрсөн г.м.
  }
}
