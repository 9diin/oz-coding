import { SetMetadata } from '@nestjs/common';

// 1. 메타데이터 키 정의
// 이 상수는 가드(Guard)에서 해당 컨트롤러나 메서드의 메타데이터를 조회할 때,
// 식별자로 사용됩니다.
export const IS_PUBLIC_KEY = 'isPublic';

// 2. 커스텀 데코레이터 생성
// @Public() 이라는 이름의 데코레이터를 정의합니다.
// SetMetadata는 Nest.js에서 제공하는 데코레이터로,
// 클래스나 메서드에 [키: 값] 형태의 정보를 저장합니다.
// 첫 번째 인자에는 위에서 정의한 상수 'IS_PUBLIC_KEY'를 넣어주는 것이 좋습니다.
// 그래야 가드(Guard)에서 조회할 때 오타 없이 안전하게 접근할 수 있습니다.
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
