import { SignJWT } from "jose";
const ALG = "HS256";
const DEFAULT_TTL_SECONDS = 60 * 15; // 15분
/**
 * 호스트 server-side에서 widget end-user JWT 발급.
 * 발급된 토큰을 widget이 chat 호출 시 Authorization 헤더에 사용.
 *
 * 클레임 spec:
 *   {
 *     project_id: string        // 프로젝트 식별자 (widget 라우팅의 진실 원본)
 *     external_user_id: string  // 호스트 사용자 식별자
 *     name: string              // 표시명 (없으면 빈 문자열)
 *     custom: { ...keyvals }    // 자유 필드 (string | number | boolean)
 *     iat, exp                  // 자동
 *   }
 *
 * 알고리즘: HS256. signingSecret은 프로젝트의 signingSecret 그대로 (UTF-8 그대로 HMAC 키 사용).
 */
export async function signWidgetJwt(input) {
    if (!input.projectId) {
        throw new Error("projectId is required");
    }
    if (!input.signingSecret) {
        throw new Error("signingSecret is required");
    }
    if (!input.externalUserId) {
        throw new Error("externalUserId is required");
    }
    const ttl = input.ttlSeconds ?? DEFAULT_TTL_SECONDS;
    const secret = new TextEncoder().encode(input.signingSecret);
    return new SignJWT({
        project_id: input.projectId,
        external_user_id: input.externalUserId,
        name: input.name ?? "",
        custom: input.custom ?? {},
    })
        .setProtectedHeader({ alg: ALG })
        .setIssuedAt()
        .setExpirationTime(`${ttl}s`)
        .sign(secret);
}
//# sourceMappingURL=index.js.map