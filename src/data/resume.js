// 콘텐츠 + 씬 메타데이터의 단일 원본(SSOT).
// 각 섹션은 이력 한 항목. 대표 항목(highlights)은 모션 그래픽과 함께 보여준다.
// (scene 필드는 예전 R3F 씬 이름으로, 지금 페이지는 쓰지 않는다.)

export const profile = {
  name: '오정록',
  nameEn: 'Jeongrok Oh',
  title: 'Technical Director · MMO Server Architect',
  years: 20,
  email: 'jungrok5@gmail.com',
  github: 'https://github.com/jungrok5',
  linkedin: 'https://www.linkedin.com/in/jungrok5',
  education: '홍익대학교 컴퓨터정보통신소프트웨어전공 (2000 – 2007)',
  // 문서형 이력서(기본 뷰)의 '핵심 역량' 5개와 동일한 내용
  competencies: [
    'MMO 서버를 백지에서 반복 설계·구축: 네트워크·동시성(락프리)·네비게이션·서버 물리·가상 액터 기반 분산 서버',
    'PC MMORPG · 모바일 RPG · 유저 창작 메타버스 · 분산 서버 RPG 등 폭넓은 장르·플랫폼·아키텍처 경험',
    '난제 해결·성능 최적화: 프로파일링으로 CPU·메모리·네트워크·DB 병목 제거, 동접·처리량 수 배',
    '서버 · 클라이언트 · 웹 · DB · 툴 · 개발 인프라 · CI까지 커버하는 풀스택 실무',
    'AI 개발 도구(MCP·에이전트·로컬 LLM) 도입 주도',
    'AI 에이전트로 기획부터 완성까지: 목표와 검사 기준을 정하고 코드 작성·실행·측정은 에이전트에 맡겨 3D 세계와 단편 영상을 완성 (영상 생성 AI가 아니라 코드로 제작)',
  ],
  recognition: [
    'NCDP 2019 최우수상: "1000 vs 1000 대규모 유저를 채널 없이 서비스 하기 위한 고민들"',
    '서버 최적화·기술 자문: 트릭스터M 파견, 안정 동접 2천 → 8천(4배)',
    'NCSOFT 시니어 전문면접관 · Job Title 운영위원 (Programming, 2019 – 2021)',
    'ETRI 공동 기술 개발 (2010): 온라인 게임 서버 부하 테스트',
  ],
}

// accent 키는 theme.css / palette.js 의 색상 변수에 매핑된다.
// 패널 구성 원칙: 이력서(기본 뷰)를 충실히 요약한 핵심 불릿 + 대표 수치 하나.
// 장식성 요소(태그·중복 서브타이틀)는 두지 않는다. 모션 그래픽이 '어떻게'를 보여주고,
// 불릿이 '무엇을 했는지'를 말한다.
export const sections = [
  {
    id: 'hero',
    scene: 'hero',
    align: 'center',
    accent: 'cyan',
    kicker: 'Technical Director · MMO Server Architect',
    name: profile.name,
    sub: '20년간 MMO 서버 프레임워크를 백지에서 반복 설계·구축해왔습니다. 네트워크·동시성·네비게이션·서버 물리를 다루며 서버·클라이언트·데이터베이스 전 영역의 최적화와 난제 해결이 강점입니다.',
  },
  {
    id: 'career',
    scene: 'timeline',
    align: 'left',
    accent: 'cyan',
    num: '01',
    kicker: '2007 – 현재',
    title: '경력',
    points: [
      '직접 설계하고 구현하는 실무 트랙 역할을 지향',
      '2007–2015 국내·일본·중국·태국 다수 타이틀 상용 서비스·라이브 운영',
    ],
    isTimeline: true,
  },

  // ───────── NCSOFT · Panthera (2024 – 현재) ─────────
  {
    id: 'pantera',
    scene: 'actorModel',
    align: 'right',
    accent: 'violet',
    num: '02',
    kicker: 'NCSOFT · Panthera · 2024 – 현재',
    title: '분산 액터 아키텍처',
    metric: { big: '가상 액터', cap: 'Orleans Grain 분산 · gRPC → TCP' },
    points: [
      'Orleans Grain 모델 채택을 주도해 분산 서버 아키텍처 방향 결정·팀 표준 정착',
      'gRPC→TCP 전송 계층 전환, 샤딩 기반 데이터 분산 구조를 팀 표준으로 확립',
      '대형 컨텐츠 서버 설계·구현: 영역전(대규모 진영전)·슬라임대난투(3:3 실시간 팀 PvP)·용던(웨이브 던전)·랭킹/PvP',
      '오픈필드 실시간 멀티플레이어 동기화, 소셜·성장·버프 시스템 구현',
    ],
  },
  {
    id: 'pipeline',
    hook: 'proto 하나로 서버·클라 코드 · CSV · 검증 생성', // 인터랙티브 페이지 첫 화면 목차의 한 줄
    scene: 'dataPipeline',
    align: 'left',
    accent: 'blue',
    num: '03',
    kicker: 'NCSOFT · Panthera · 2024 – 현재',
    title: '데이터 파이프라인 단일 소스 표준화',
    metric: { big: 'proto', cap: '단일 소스 → 서버·클라 코드 · CSV · 검증' },
    points: [
      'proto 단일 소스에서 서버·클라 코드·CSV·유효성 검증을 자동 생성해 배치 1회로 서버·클라 동시 반영',
      '스탯 계산 코드 생성으로 신규 항목 추가 비용을 최소화해 팀 전체 작업 방식으로 채택',
      'C++ protoc 플러그인 자체 구현: 커스텀 필드 옵션·주석까지 서버·클라 코드와 CSV로 생성',
      'StaticData 유효성 검증 도구화: 서버 바이너리 검증 모드의 ExitCode로 CI·퍼포스 트리거 연동',
    ],
  },
  {
    id: 'sharding',
    scene: 'sharding',
    align: 'right',
    accent: 'green',
    num: '04',
    kicker: 'NCSOFT · Panthera · 2024 – 현재',
    title: '부하 테스트 · 서버/DB 최적화',
    metric: { big: '24만 req/s', cap: 'gRPC 실측 · EntityFramework 5만 TPS' },
    points: [
      '부하 테스트 인프라를 구축해 gRPC 초당 24만 요청, EntityFramework 5만 TPS 상한 실측',
      '샤딩 기반 데이터 분산 구조 확립: 단일 DB 병목 없이 처리량 수평 확장',
      '저장프로시저 전면 전환·dacpac 형상 관리: 증분 배포·스키마 비교 CI/CD',
      '대규모 DB 부하 개선: WRITELOG 감소·배치 처리·데드락 구조 개선, Orleans·브로드캐스팅 계층 병목 제거',
    ],
  },

  // ───────── NCSOFT · Miniverse PC / UE5 (2023 – 2024) ─────────
  {
    id: 'densebuild',
    hook: '5,000만 프랍 풀 틱 · 동시 2,000명 건축', // 인터랙티브 페이지 첫 화면 목차의 한 줄
    scene: 'denseBuild',
    align: 'left',
    accent: 'green',
    num: '05',
    kicker: 'NCSOFT · Miniverse UE5 · 2023 – 2024',
    title: '대규모 UGC 처리',
    metric: { big: '5,000만', cap: '프랍 풀 틱 · 동시 2,000명 밀집 건축' },
    points: [
      '단일 공간 5,000만 프랍 풀 틱 실시간 처리 + 동시 2,000명 밀집 건축',
      '공간당 단일 디스패처 액터 모델: 락프리, zero-copy 브로드캐스트(직렬화 1회·할당 1회)로 동기화 락 경합 제거',
      '한 프레임을 Network→Writable→Space→Broadcast 스테이지로 분리해 읽기는 병렬, 쓰기만 단일 스레드 직렬',
    ],
  },
  {
    id: 'spatial',
    hook: '최악 51억 프랍 · 422GB → 활성량만 처리', // 인터랙티브 페이지 첫 화면 목차의 한 줄
    scene: 'spatialTiers',
    align: 'right',
    accent: 'blue',
    num: '06',
    kicker: 'NCSOFT · Miniverse UE5 · 2023 – 2024',
    title: '3단 공간 분할 · 시야 전송',
    metric: { big: '3단', cap: '집터 · 청크 · 셀 · SightIn' },
    points: [
      '최악 51억 프랍/공간당 422GB를 정량 분석해 집터·청크·셀 3단 공간 분할 설계',
      '집터 단위 계층적 저장·배치 처리(더티 플래그 + 1초 배치)로 수천만 프랍 영속화',
      "시야 기반 전송 + SightIn(거쳐간 청크 기록): 재진입 시 재전송 없음",
    ],
  },
  {
    id: 'renderopt',
    hook: '드로우콜 20,967 → 503 · FPS 16.5 → 47.4', // 인터랙티브 페이지 첫 화면 목차의 한 줄
    scene: 'renderOpt',
    align: 'right',
    accent: 'green',
    num: '07',
    kicker: 'NCSOFT · Miniverse UE5 · 2023 – 2024',
    title: '렌더링 · 물리 최적화',
    metric: {
      pairs: [
        { label: '드로우콜', from: '20,967', to: '503' },
        { label: 'FPS', from: '16.5', to: '47.4' },
      ],
    },
    points: [
      'ISM 인스턴싱: 논리/표현 이원화(정적=인스턴스, 상호작용만 액터), 인스턴스 색상은 GPU 커스텀 데이터로 단일 배치',
      '플레이어 주변 물리 청킹: 인접 영역의 충돌 바디만 동적 생성/파괴해 프랍이 1억 개라도 물리 씬 상주 바디는 상수',
      '한 시야 128만 프랍(콜리전 ON) 렌더링 유지 실측',
    ],
  },
  {
    id: 'navmesh',
    scene: 'voxelNav',
    align: 'left',
    accent: 'cyan',
    num: '08',
    kicker: 'NCSOFT · Miniverse UE5 · 2023 – 2024',
    title: '서버사이드 다이나믹 네비메시',
    hook: '유저가 바꾼 지형 → 영향 타일만 재계산 (수~수십 ms)',
    metric: { big: '수~수십 ms', cap: '프랍 변경 시 영향 타일만 재계산 · DotRecast' },
    points: [
      '유저가 실시간으로 바꾸는 지형에 대응하는 동적 길찾기: 복셀(Recast HeightField) 기반, 영향받은 타일만 재계산(수~수십 ms), 네비메시 리빌드 배치 처리',
      'DotRecast(Recast/Detour .NET 포팅): 재빌드는 백그라운드 스레드, 결과 교체는 메인 스레드 Job(쓰기 단일 스레드 원칙)',
      '지형·길찾기·충돌을 실시간 시각화하는 Godot 기반 서버 뷰어를 자체 개발해 개발·디버깅 생산성 향상',
    ],
  },
  {
    id: 'ownership',
    hook: 'NPC 시뮬레이션을 가까운 클라이언트에 위임', // 인터랙티브 페이지 첫 화면 목차의 한 줄
    scene: 'clientNpc',
    align: 'right',
    accent: 'green',
    num: '09',
    kicker: 'NCSOFT · Miniverse UE5 · 2023 – 2024',
    title: '클라이언트 위임 분산 시뮬레이션',
    metric: { big: '오너십 이전', cap: '클라이언트 위임 · 서버 권위 검증' },
    points: [
      '로블록스 분산 물리(네트워크 오너십) 개념을 NPC AI에 자체 구현',
      'NPC 시뮬레이션을 최근접 클라이언트에 위임하고 유저 이동에 따라 오너십 무중단 마이그레이션',
      "서버는 권위 검증·중계만 담당해 부하가 유저 주변 활성 NPC 수에 비례",
    ],
  },

  {
    id: 'circuit',
    scene: 'circuitKit',
    align: 'left',
    accent: 'amber',
    num: '10',
    kicker: 'NCSOFT · Miniverse UE5 · 2023 – 2024',
    title: '전기 회로 로직 키트',
    metric: { big: '14종', cap: '로직 키트 · 순환 없는 신호 전파' },
    points: [
      '마인크래프트 레드스톤류 전기 회로 로직 키트 14종: 스위치·와이어·게이트·램프·도어를 프랍 조합으로 회로 제작',
      '단방향 링크 그래프 + 전원 단일성 불변식으로 순환·무한루프를 구조적으로 차단, 신호 전파는 Space Job 큐로 단계 처리',
      '클라-서버 결정론적 동기화 이동체(무빙 플랫폼), 에셋 없는 프로시저럴 사운드, Grab 복사·Undo/Redo 등 빌드 편의 기능',
    ],
  },

  // ───────── NCSOFT · Miniverse Web / Godot (2021 – 2023) ─────────
  {
    id: 'web',
    scene: 'webCollab',
    align: 'left',
    accent: 'blue',
    num: '11',
    kicker: 'NCSOFT · Miniverse Web (Godot) · 2021 – 2023',
    title: '웹 실시간 협업 에디터',
    metric: { big: '1,000+', cap: '동시 실시간 커서' },
    points: [
      '브라우저 한 공간에서 1,000명 이상 동시 커서 동기화, 충돌·병합 없는 동시 편집 구현',
      '유저 창작 스크립트 런타임 R&D: 무패치 로직 다운로드 실행, 서버 권위 판정(치팅 방지) 구조를 백지에서 설계',
      '서버 구조 전환·성능 리서치: Node.js→C# 데디 전환(수용력 1.5배 실측), WebSocket vs TCP 규명, 루아 런타임 부하를 정량 측정해 다인스턴스 스케일아웃 결정',
      '클라이언트 엔진·플랫폼 선정 리서치: Unity·Godot·웹(Three.js/React)·모바일 네이티브 연동 매트릭스 실증',
    ],
  },
  {
    id: 'propgames',
    scene: 'propGames',
    align: 'right',
    accent: 'amber',
    num: '12',
    kicker: 'NCSOFT · Miniverse Web (Godot) · 2021 – 2023',
    title: '프랍 조합 미니게임',
    metric: { big: '다중 게임', cap: '한 공간 · 프랍 메시지로 구동' },
    points: [
      '서바이벌·페인트맨(팀전)을 유저 스크립트와 프랍 간 메시지 교환만으로 제작',
      '한 공간에서 다중 게임 동시 플레이 실증, 사내 취업 설명회 공개',
      "PICO-8을 벤치마킹한 팬터지 콘솔 'GICO-8'을 Godot로 직접 만들어 작은 게임을 쉽고 빠르게 만드는 방식을 실험",
    ],
  },

  // ───────── NCSOFT · AION2 (2016 – 2021) ─────────
  {
    id: 'combat',
    hook: '1,000 vs 1,000 · 초당 1,300만 패킷 · NCDP 2019 최우수상', // 인터랙티브 페이지 첫 화면 목차의 한 줄
    scene: 'denseCombat',
    align: 'left',
    accent: 'amber',
    num: '13',
    kicker: 'NCSOFT · AION2 · 2016 – 2021',
    title: '채널 없는 대규모 밀집 전투',
    metric: { big: '1,300만', cap: '패킷/초 → 처리량 3배 · 트래픽 -36%' },
    points: [
      'MMO 서버 프레임워크 전체를 백지에서 설계·구축: 네트워크·스레딩·메시지 처리·네비게이션·서버 물리·필드 오브젝트',
      '한 시야 1,000명 전투의 초당 1,300만 패킷 해결: ① 세션/필드 서버 분산(처리량 3배↑) ② 셀 기반 가상 관심영역 브로드캐스팅(밀집도와 무관하게 전송량 고정) ③ Packet Shrink 비트 패킹(트래픽 -36%)',
      '이후 2,000 vs 2,000 전투로 확장 (NCDP 2019 최우수상)',
    ],
  },
  {
    id: 'raycast',
    hook: '2.5D → 3D 복셀 · 10K × 10K 필드 · 레이 샘플링 조향',
    scene: 'raycast3d',
    align: 'right',
    accent: 'cyan',
    num: '14',
    kicker: 'NCSOFT · AION2 · 2016 – 2021',
    title: '3D 공간 비행 네비게이션',
    metric: { big: '10K × 10K', cap: '3D 복셀 필드 · 비행 네비게이션 · 레이 샘플링 조향' },
    points: [
      '지상 평면을 넘어 비행체의 3차원 이동·길찾기를 서버에서 처리하는 네비게이션 구조 설계 (복셀 기반 3D 네비게이션)',
      '장애물 회피 = 레이 샘플링 조향(컨텍스트 스티어링). 진행 방향 원뿔로 레이를 샘플링해 막힌 방향을 배제하고 열린 방향으로 조향',
      '필드를 2.5D 셀 기반에서 3D 복셀 기반으로 전환하고 10K × 10K(10km)로 확장: 복층·비행 네비게이션 가능화, 서버상 OpenGL 3D 맵뷰 구현',
    ],
  },
  {
    id: 'giant',
    align: 'left',
    accent: 'amber',
    kicker: 'NCSOFT · AION2 · 2016 – 2021',
    title: '거대 NPC 전투',
    hook: '부위 판정 · 서버 본 애니메이션 · 궤적 스킬 (리서치)',
    metric: { big: '부위 판정', cap: '방향 · 위치 · 높이 기반' },
    points: [
      '거대 객체 전투 방안 리서치: 방향·위치·높이 기반 부위 판정',
      '리소스 부위 데이터로 서버에서 본 애니메이션을 처리해 판정',
      '애니메이션 HIT 정보를 추출해 충돌 처리·이동 애니메이션 동기화, 이동 궤적으로 큰 객체 스킬 처리',
    ],
  },
  {
    id: 'collision',
    align: 'right',
    accent: 'cyan',
    kicker: 'NCSOFT · AION2 · 2016 – 2021',
    title: '서버 캐릭터 충돌 처리',
    hook: '서버 물리 아키텍처 · PC vs NPC 20,000 이동 충돌 테스트',
    metric: { big: '20,000', cap: 'PC vs NPC 이동 충돌 테스트' },
    points: [
      '서버 충돌 처리 방향성 수립·아키텍처 설계 (PhysicsWorld · PhysicsSystem · CollisionShapes)',
      '클라이언트 스태틱 메시를 서버에서 충돌 가능한 환경 구축, PC·NPC 간 충돌과 시야 Ray·이동 Ray, 지형 충돌(활강, line of sight)',
      '충돌 성능 확보 리서치(grid, kd-tree, 시야 ray 높이 기반 전처리), 대규모 Agent 리서치: 이동 범위 기반 충돌 분산·업데이트 tick 분할',
    ],
  },

  // ───────── NCSOFT · 기술 자문 파견 ─────────
  {
    id: 'trickster',
    hook: '3개월 파견 · 안정 동접 4배', // 인터랙티브 페이지 첫 화면 목차의 한 줄
    scene: 'trickster',
    align: 'left',
    accent: 'green',
    num: '15',
    kicker: 'NCSOFT · 트릭스터M 서버 최적화 파견 · 2020 – 2021',
    title: '동접 2,000 → 8,000',
    metric: {
      pairs: [{ label: '안정 동접', from: '2,000', to: '8,000' }],
    },
    points: [
      '타 프로젝트 요청으로 3개월 파견, 안정 동접 2,000 → 8,000(4배) 개선 후 파견 종료',
      '프로파일링 기반 병목 제거: 메모리릭 원인 객체 생성·소멸 트래킹, 순환 참조·잔존 객체 제거',
      '브로드캐스팅 최적화(시야 통합) · 패킷 송수신 동적 할당 제거·풀링 · DB 처리를 메인 디스패처와 분리 · 로그 비동기화',
    ],
  },

  // ───────── 현재 · 마무리 ─────────
  {
    id: 'ai',
    hook: '자체 MCP 서버 · AI 에이전트 팀 · 로컬 LLM', // 인터랙티브 페이지 첫 화면 목차의 한 줄
    scene: 'aiDev',
    align: 'center',
    accent: 'blue',
    num: '16',
    kicker: 'NCSOFT · Panthera · AI 개발 생산성 향상 주도',
    title: 'AI 개발 생산성 향상',
    metric: { big: 'MCP', cap: '자연어 서버 테스트 · AI 에이전트 · 로컬 LLM' },
    points: [
      'MCP 서버 자체 구현: 자연어 테스트 요청을 gRPC 호출 시퀀스로 변환, 리플렉션 기반 API 자동 탐색',
      'AI 테스트 에이전트 팀(테스터·분석가·DB·서버 매니저 4종): 자연어로 테스트 → 로그 분석 → DB 검증 → 보고서 자동화',
      'AI 멀티에이전트 코드리뷰: 서버·DB 프로젝트 전수 리뷰, 실제 결함 다수 발견·확정',
      '사내 코드 유출 없는 로컬 LLM 코딩 스택(llama.cpp) 구축·배포',
    ],
    contact: true,
    summary: true, // 마지막 패널: 학력·수상·전체 스택도 함께 노출
  },
  {
    // 개인 프로젝트지만 모션 페이지에서는 회사 프로젝트와 같은 형식으로 보여 준다 (기본 이력서에는 개인 프로젝트 목록에만)
    id: 'collab',
    hook: 'AI 이후 병목(리뷰 · 중복 작업 · 계약)을 다루는 팀 개발 구조',
    accent: 'blue',
    kicker: '개인 프로젝트 · 설계 · 공개 · MIT · 2026',
    title: 'AI 네이티브 팀 개발 구조',
    metric: { big: '병목 3곳', cap: '리뷰 · 중복 작업 · 레포 간 계약 → 각각의 대응 장치' },
    points: [
      'AI로 코드 작성이 빨라진 팀에서 병목이 리뷰·중복 작업·레포 간 계약으로 옮겨 가는 문제를 1차 문서(Anthropic·GitHub·DORA 등)와 업계 조사로 대조해 정리하고, 대응 구조를 설계·구현해 공개한 참조 구현',
      '큰 일은 1쪽 설계 먼저(T0·T1·T2 단계), 등록한 레포의 설계와 열린 PR을 모은 팀 작업 보드로 겹치는 영역을 작업 전에 확인(보드와 판정은 결정적, 토큰 0). 계약 PR을 먼저 머지하고, OpenAPI·protobuf의 깨지는 변경은 breaking-change 라벨이 없으면 contract-check가 실패',
      '1인당 리뷰 대기 PR 상한 알림과 Reviewer guide, 같은 리뷰 지적이 2개 PR 이상 나오면 린트·규칙 수정을 제안하는 주간 리포트(반영은 사람). 핵심 팀 스킬은 긍정·부정 평가 케이스로 테스트',
      '기반: AI 도구 5종이 AGENTS.md 하나와 같은 검사를 거치고, 에이전트 작업의 사람 판단은 두 곳(ai:ready, CODEOWNER 승인). 허브 레포 하나에서 템플릿·플러그인 마켓플레이스로 여러 레포에 배포',
    ],
  },
]

// 인터랙티브 페이지에서 모션 그래픽으로 보여주는 대표 이력 (보여줄 순서).
// 각 id는 public/motion/<id>/index.html 의 모션 그래픽과 1:1로 대응한다.
// 나머지 섹션은 '그 밖의 주요 작업' 카드로 텍스트만 노출한다.
export const highlights = ['combat', 'giant', 'collision', 'raycast', 'trickster', 'densebuild', 'spatial', 'renderopt', 'navmesh', 'ownership', 'pipeline', 'ai', 'collab']

// 타임라인 + 폴백 문서가 쓰는 경력 요약 (최신 → 과거)
export const timeline = [
  ['2024 – 현재', 'NCSOFT · Panthera', '블소 IP 키우기류 RPG · 분산 서버 백엔드 (Orleans / .NET / UE5)'],
  ['2023 – 2024', 'NCSOFT · Miniverse (UE5)', 'UGC 샌드박스 MMO · 5,000만 프랍 · 2,000명'],
  ['2021 – 2023', 'NCSOFT · Miniverse (Web)', '유저 창작 웹 메타버스 (Godot) · 1,000+ 커서'],
  ['2016 – 2021', 'NCSOFT · AION2 모바일', 'Technical Director · MMO 프레임워크 백지 구축'],
  ['2007 – 2015', '액토즈소프트 · KB온라인 → 자이언트드림(연속 근무) · 위메이드 · 코어크리에이티브', '서버팀장 / 프로그램팀장 / 서버파트리더, 국내·일본·중국·태국 상용 서비스'],
]

// 개인 프로젝트 (GitHub). 각 항목: tag(무엇), points(무엇을 만들었나). note는 상태.
// private: true 인 저장소는 비공개(자물쇠 표시, 링크 없음).
export const projects = [
  {
    name: '게임 렉 백서',
    tag: '온라인 게임 렉 원인 228가지를 내 화면부터 서버 DB까지 13개 층으로 정리한 공개 백과 (12개 언어)',
    href: 'https://jungrok5.github.io/mmo-lag-anatomy/',
    tech: 'HTML · JavaScript · Python',
    note: '공개 · MIT',
    metric: '원인 228가지 · 12개 언어',
    points: [
      '원인마다 증상·그래프 모양·확인 방법·주 담당 팀과 팀별 할 일·공신력 있는 출처(출처 주소 630개, 발행처 83곳)를 달아 장애 기록과 대조할 수 있게 정리',
      '조건을 바꿔 증상을 재현하는 실험 28개, 원인 순위를 매기는 진단 도우미, 공개 장애 사후 분석 12건과 상황별 절차',
    ],
  },
  {
    name: 'mmo-server-explained',
    tag: 'MMO 서버·네트워크 12개 주제를 코드로 그린 설명 영상',
    href: 'https://jungrok5.github.io/mmo-server-explained/',
    tech: 'HTML Canvas · three.js · Playwright · ffmpeg',
    note: '공개',
    metric: '12개 주제 · 설명 방식 7가지',
    points: [
      '영상 파일이 아니라 코드로 그리는 웹 페이지: 모든 프레임이 시간의 순수 함수라 브라우저에서 바로 재생·탐색되고, 같은 페이지를 MP4로 굽는다',
      '설명 방식 7가지를 3D(WebGL)로 실험하고 주제마다 맞는 방식을 골라 적용, 제작 과정은 Claude Code 스킬로 반복 제작. 이 페이지도 같은 방식',
    ],
  },
  {
    name: 'skills',
    tag: 'AI 에이전트와 코드로 만든 영상·3D·인터랙티브 작품을 모은 웹사이트',
    href: 'https://skills.num2323.com/',
    tech: 'Claude Code 스킬 · Python · Blender · three.js(WebGL·WebGPU) · Canvas · ffmpeg',
    note: '라이브 · skills.num2323.com',
    metric: '영상 · 3D · 인터랙티브',
    points: [
      '영상 생성 AI가 아니라 코드로 제작: Claude Code 에이전트가 짠 코드로 장면과 움직임, 물리를 계산해 프레임을 렌더. 한 장면, 한 동작만 골라 고치고 다시 계산할 수 있음',
      '사람은 기준을, 에이전트는 구현을: 무엇을 만들지와 통과 기준을 정하면 에이전트가 코드 작성·렌더·측정을 반복. 결과는 수치 검사와 프레임 단위 검수로 판정',
    ],
  },
  {
    name: 'WARLORD',
    tag: '전투를 앞둔 장군이 병사들에게 말하는 35초 단편',
    href: 'https://skills.num2323.com/works/digital-actor/',
    tech: 'Python · Blender(Cycles) · Varco 3D · ElevenLabs · Claude Code',
    note: 'skills 수록작',
    metric: '접촉을 물리로 계산',
    points: [
      '생성은 재료까지만: 인물 모델과 기본 동작은 Varco 3D, 목소리와 소리는 ElevenLabs로 생성하고, 표정·카메라·조명·물리는 Claude Code로 짠 코드로 계산해 Blender로 렌더. 영상 생성 AI는 쓰지 않음',
      '닿는 순간을 물리로 계산: 칼자루를 쥔 손가락은 접촉을 계산해 맞추고, 망토·모피·머리카락·수염은 키 애니메이션 대신 XPBD 솔버로 시뮬레이션',
    ],
    media: [
      { src: 'warlord/warlord.mp4', poster: 'warlord/warlord.jpg', cap: 'WARLORD 전체 영상. 소리를 켜면 대사가 들림' },
    ],
  },
  {
    name: 'A Light Touch',
    tag: '등불 축제의 밤, 빛나는 홀씨 하나가 손끝에 내려앉는 27초 단편',
    href: 'https://skills.num2323.com/works/soft-touch-film/',
    tech: 'Python · Blender(Cycles) · Varco 3D · ElevenLabs · Claude Code',
    note: 'skills 수록작',
    metric: '머리카락 42,000가닥 계산',
    points: [
      '움직임을 물리로 계산: 손가락·망토·볼살과 머리카락 42,000가닥을 키 애니메이션 대신 전용 솔버로 계산해 Blender로 렌더. 영상 생성 AI는 쓰지 않음',
      '어색함을 수치로 바꿔 해결: 머리카락 떨림, 발 미끄러짐, 화면 깜빡임을 재는 검사 코드를 두고 에이전트가 원인을 찾아 고침. 머리카락이 프레임마다 방향을 뒤집는 비율 40~50% → 3~12%',
    ],
    media: [
      { src: 'light-touch/light-touch.mp4', poster: 'light-touch/light-touch.jpg', cap: 'A Light Touch 전체 영상. 소리를 켜면 음악이 들림' },
    ],
  },
  {
    name: 'machine-wilds',
    tag: '코드로 조립한 거대 보행 기계들 사이를 브라우저에서 걸어 다니는 3D 세계',
    href: 'https://wilds.num2323.com/',
    tech: 'WebGPU · WebGL 2 · GLSL · three.js · Node · Playwright · ffmpeg',
    note: '공개 · PolyForm NC',
    metric: '기계마다 자동 검사 27개',
    points: [
      '엔진부터 AI 에이전트로 제작: 무엇을 만들지와 통과 기준, 결과 수용은 직접 정하고 엔진·기계·영상의 코드 작성과 렌더·측정은 Claude Code 에이전트가 담당. 영상 생성 AI는 쓰지 않고, 제작 과정은 스킬로 정리해 재사용',
      '걸음은 시간의 순수 함수: 정해진 길을 도는 기계의 자세를 세계 시각만으로 계산해 어느 프레임이든 다시 계산 가능. 발은 지형의 실제 높이·경사에 디디고 디딘 발의 미끄러짐은 실측 0.00 mm',
      '렌더 전 자동 검사: 같은 걸음 코드를 브라우저 없이 Node에서 돌려 기계마다 한계값 27개로 판정. 통과하지 못하면 한계값이 아니라 기계를 고침',
    ],
    media: [
      { src: 'machine-wilds/film_highlights.mp4', poster: 'machine-wilds/film_highlights.jpg', cap: 'Machine Wilds 45초 발췌, 무음. 영상 생성 모델이 아니라 엔진이 모든 프레임을 그림. wilds.num2323.com에서 직접 걸어 볼 수 있음' },
    ],
  },
  {
    name: 'AI 협업 개발 템플릿',
    tag: 'AI 에이전트와 함께 일하는 팀을 위한 GitHub 협업 템플릿 (여러 AI 도구 · 여러 레포)',
    href: 'https://github.com/jungrok5/ai-code-collaboration-best-practices',
    tech: 'GitHub Actions · Claude Code 플러그인 · Make',
    note: '공개 · MIT',
    metric: '워크플로 23개',
    points: [
      '어떤 AI 도구로 작업해도 AGENTS.md 하나의 규칙을 읽고 같은 검사를 통과해야 main에 반영되는 구조, 사람 판단은 두 곳(ai:ready 부여, CODEOWNER 승인)',
      'Claude Code 플러그인 가드레일(차단 훅, 스킬 11개, 서브에이전트 5개)과 룰셋·CODEOWNERS·워크플로 23개로 이슈부터 머지까지 자동화',
    ],
  },
  {
    name: 'Hellfarm',
    tag: '디아블로식 파밍 + 뱀서라이크를 합친 한 손 조작 핵앤슬래시 액션 게임 (Windows·Android)',
    href: 'https://github.com/jungrok5/super-vs',
    private: true,
    tech: 'Godot · C#',
    metric: '동시 1억 2,800만 마리',
    points: [
      '노드/GC 없는 데이터지향 엔진: 모든 엔티티를 SoA 플랫 배열로, 시스템당 드로우콜 1개(MultiMesh)·물리엔진 대신 배열 기반 공간해시로 동시 1억 2,800만 마리 시뮬레이션 + 만렙 스킬 전투 실측 (스폰·렌더까지는 1억 9,200만 확인)',
      '호드 뭉침의 O(n²) 폭주를 38배 최적화: 이웃 검사 하드바운드·화면 밖 LOD 시간분할·격프레임 그리드 재구축·무락 병렬화로 프레임당 2,500ms → 38ms. SIMD는 효과 0으로 측정·기각, 병목은 메모리 대역폭임을 규명',
      '셰이더 인스턴싱: 아틀라스 프레임·피격 플래시를 INSTANCE_CUSTOM 인스턴스 데이터로 셰이더에서 처리',
      '이동·분리 병렬화: 마리당 상태는 자기 인덱스에만 쓰는 구조라 Parallel.ForEach가 안전. 사격·자폭 부수효과는 Interlocked 큐에 모아 메인 스레드에서 드레인, 난수는 결정론적 해시로 대체해 코어 수에 비례해 확장',
      '그리드 빌드 융합: 직렬 100만 삽입 루프 대신 병렬 이동 패스 안에서 무락(lock-free) 버킷 푸시로 재구축, 마지막 직렬 O(n) 단계를 제거해 다중코어 암달 병목 방지',
    ],
    media: [
      { src: 'hellfarm/battle_100m.mp4', poster: 'hellfarm/battle_100m.jpg', cap: '1억 마리 안에서 만렙 스킬 6종이 구멍을 뚫으며 5초에 208만 마리 처치. HUD의 obj 99,549,966이 실측값 (i5-9600K 6코어 · 봇 셀프플레이 인게임 녹화)' },
    ],
  },
  {
    name: 'ZeroLlama',
    tag: '소비자용 GPU에서 로컬 모델로 코딩하려고 만든 에이전틱 코딩 클라이언트 (VS Code 확장)',
    href: 'https://github.com/jungrok5/zerollama',
    private: true,
    tech: 'TypeScript · llama.cpp',
    note: 'pre-alpha',
    metric: '27k LOC 서브시스템',
    points: [
      '자동 튜닝: 복잡한 옵션을 몰라도 GPU·VRAM에 맞춰 적합한 모델·양자화를 제안하고 KV 캐시 크기·GPU에 올릴 레이어 수(ngl)·컨텍스트 크기를 최적으로 설정. 근거도 함께 표시. MoE 전문가를 CPU RAM으로 오프로드해 8GB VRAM으로도 35B급(활성 ~3B) 모델을 구동',
      '양자화 모델용 도구 재설계: 작은 모델·작은 컨텍스트에서도 쓸 수 있게 시스템 프롬프트를 통상의 1/8로 줄이고 편집 블록을 9가지 방식으로 대조해 공백·들여쓰기가 어긋나도 적용, <think>는 다음 턴 전 제거, 수정 후 린터로 에러를 되돌림',
      '도구 호출에 의존하지 않는 메모리: 작은 모델이 메모리 도구를 자주 빠뜨리는 문제를 피해 저장·회수를 모델 밖에서 처리, 노이즈를 걸러 불필요한 회수는 줄이면서 필요한 기억은 유지',
      '작은 컨텍스트에 모든 입력을 담는 설계: 로그는 핵심 줄만 요약(수천 줄→수십 줄), 저장소는 중요도로 추려 넣고 창이 차오르면 마무리 유도·대화 압축으로 추론 여유 확보',
      '소비자용 GPU에서 로컬 모델 코딩이 어느 수준까지 되는지 리서치',
    ],
  },
  {
    name: 'ondevice-imagen',
    tag: '날씨·장소·시간 같은 메타정보를 토대로 그림엽서 이미지를 온디바이스에서 생성하는 앱',
    href: 'https://github.com/jungrok5/ondevice-imagen',
    tech: 'Kotlin · ONNX Runtime · Python',
    note: '실기기 검증 · 연구 R&D',
    metric: '온디바이스 생성',
    points: [
      'Stable Diffusion 추론 파이프라인을 안드로이드 네이티브로 구현',
      '모바일 기기에서 로컬 모델을 이용한 이미지 생성이 어느 수준까지 되는지 리서치',
    ],
  },
  {
    name: 'one-scroll-bible',
    tag: '성경 전체의 구속사를 한 화면 스크롤로 풀어낸 다국어 모바일 웹 (200+개 언어)',
    href: 'https://github.com/jungrok5/one-scroll-bible',
    tech: 'Vanilla JS · Node · Vercel',
    note: '라이브 · one-scroll-bible.com',
    metric: '200+개 언어',
    points: [
      '단일 HTML 앱 + 언어별 정적 페이지 프리렌더 빌드 파이프라인, SEO(JSON-LD·hreflang·sitemap)',
      '현세대 LLM 모델의 다국어 언어 자원의 한계를 리서치',
    ],
  },
]

// 문서형 이력서(기본 뷰)의 '기술 스택' 그룹과 동일
export const stack = {
  언어: ['C++ (11–20)', 'C#', 'TypeScript / JS', 'Python', 'Lua', 'GDScript'],
  '서버 · 분산': ['Orleans', 'gRPC / TCP', 'ASP.NET', 'Node.js', 'IOCP', 'WebSocket'],
  데이터: ['MSSQL · 저장프로시저', 'Redis / Garnet', 'MongoDB', 'EntityFramework', '샤딩'],
  '엔진 · 네비 · 물리': ['Unreal 3/4/5', 'Unity3D', 'Godot', 'Gamebryo', 'Recast / Detour', '복셀 네비메시'],
  'AI · 인프라': ['Claude · Agent SDK', 'Claude Code 스킬 제작', 'MCP (자체 구현)', '로컬 LLM (llama.cpp)', 'Perforce', 'Jenkins', '.NET Aspire'],
}
