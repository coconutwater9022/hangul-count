export interface CountResult {
  /** 공백 포함 (보이는 글자 단위) */ withSpaces: number;
  /** 공백·줄바꿈 제외 */ withoutSpaces: number;
  words: number;
  lines: number;
  newlines: number;
  /** ASCII 1, 그 밖 2 (EUC-KR 방식) */ bytesLegacy: number;
  bytesUtf8: number;
  /** JavaScript String.length (UTF-16 단위) */ jsLength: number;
}
export interface CountOptions { /** 줄바꿈을 2글자(CRLF)로 센다 */ crlf?: boolean }
export function count(text: string, opts?: CountOptions): CountResult;
export function graphemes(text: string): number;
export function bytesLegacy(text: string): number;
export function bytesUtf8(text: string): number;
/** 자소가 분리된(NFD) 한글 음절 수 */
export function countDecomposed(text: string): number;
export function toNFC(text: string): string;
/** 초성 추출. keepOthers=false면 한글 음절이 아닌 글자는 버린다(공백 유지). 기본 true */
export function chosung(text: string, keepOthers?: boolean): string;
