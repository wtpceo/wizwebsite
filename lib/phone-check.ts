// 연락처 형식 검사. 서버(lib/spam-guard.ts)와 화면 폼이 같은 기준을 쓰도록 한 곳에 둔다.
// 12-05: 화면 폼이 '숫자 9자리 미만'을 막아 1670-0704 같은 8자리 대표번호가 제출되지 않던 것을 맞춘다.
// node 모듈을 쓰지 않으니 클라이언트 컴포넌트에서도 가져다 쓸 수 있다.
/**
 * 전화번호. 한국 번호(010·02·0XX·15XX/16XX/18XX·050 안심번호) 또는 +국제 형식.
 * relaxed 면 숫자 7~15자리면 받는다(외국인 폼). 봇의 미국식 10자리는 한국 폼에서 걸린다.
 */
export function isPhoneOk(phone: string, relaxed: boolean): boolean {
  const compact = phone.replace(/[\s\-.()]/g, "")
  if (!compact) return true // 비어 있으면 필수값 검사가 따로 잡는다
  if (/^\+\d{8,15}$/.test(compact)) return true
  if (!/^\d+$/.test(compact)) return false
  if (relaxed) return compact.length >= 7 && compact.length <= 15
  if (/^0\d{8,11}$/.test(compact)) return true // 02·0XX·010·050X
  if (/^1[5-9]\d{6}$/.test(compact)) return true // 1588-xxxx 같은 대표번호
  return false
}
