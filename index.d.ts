export interface SignWidgetJwtInput {
    /** 프로젝트 ID — JWT 클레임에 박혀 widget 호출 라우팅에 사용. */
    projectId: string;
    /** 프로젝트의 signing secret. 프로젝트 생성 시 1회 표시된 값. */
    signingSecret: string;
    /** 호스트 사이트의 사용자 식별자. 사용량 통계·드릴다운 키. */
    externalUserId: string;
    /** 표시명 (선택). */
    name?: string;
    /** 프로젝트의 userFieldSchema에 정의된 추가 필드. */
    custom?: Record<string, string | number | boolean>;
    /** 토큰 유효기간 초. default 15분. */
    ttlSeconds?: number;
}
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
export declare function signWidgetJwt(input: SignWidgetJwtInput): Promise<string>;
//# sourceMappingURL=index.d.ts.map