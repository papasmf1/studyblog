# StudyBlog - AI 기반 학습 경험 공유 플랫폼

LLM과의 대화를 통해 학습 경험을 체계적으로 정리하고 다른 학습자들과 지식을 공유할 수 있는 플랫폼입니다.

## 🚀 주요 기능

- 🤖 **AI 채팅 도우미**: LLM과 대화하며 학습 경험을 구조화
- ✍️ **스마트 에디터**: AI 생성 초안을 마크다운으로 편집
- 👥 **학습 커뮤니티**: 다른 학습자들과 경험 공유
- 🔐 **안전한 인증**: Supabase 기반 사용자 관리

## 🛠 기술 스택

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Auth, Realtime)
- **AI**: OpenAI GPT-4 / Anthropic Claude
- **UI**: shadcn/ui components
- **State**: Zustand
- **Deploy**: Vercel

## 📋 프로젝트 구조

```
studyblog/
├── src/
│   ├── app/                 # Next.js App Router
│   ├── components/
│   │   ├── ui/             # 기본 UI 컴포넌트
│   │   ├── chat/           # 채팅 관련 컴포넌트
│   │   └── editor/         # 에디터 컴포넌트
│   ├── lib/
│   │   ├── supabase/       # Supabase 클라이언트
│   │   └── utils.ts        # 유틸리티 함수
│   ├── types/              # TypeScript 타입 정의
│   └── hooks/              # 커스텀 훅
├── PRD.md                  # 제품 요구사항 문서
└── README.md
```

## 🔧 개발 환경 설정

### 1. 저장소 클론 및 의존성 설치

```bash
git clone <repository-url>
cd studyblog
npm install
```

### 2. 환경 변수 설정

`.env.example`을 복사해서 `.env.local` 생성:

```bash
cp .env.example .env.local
```

필요한 환경 변수를 설정:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# AI APIs
OPENAI_API_KEY=your_openai_api_key
ANTHROPIC_API_KEY=your_anthropic_api_key

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

## 📚 데이터베이스 스키마

```sql
-- 사용자
users (
  id UUID PRIMARY KEY,
  email VARCHAR UNIQUE,
  username VARCHAR UNIQUE,
  profile_image_url TEXT,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

-- 채팅 세션
chat_sessions (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  title VARCHAR,
  status VARCHAR, -- 'active', 'completed', 'draft'
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

-- 채팅 메시지
chat_messages (
  id UUID PRIMARY KEY,
  session_id UUID REFERENCES chat_sessions(id),
  role VARCHAR, -- 'user', 'assistant'
  content TEXT,
  created_at TIMESTAMP
)

-- 블로그 글
posts (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  session_id UUID REFERENCES chat_sessions(id),
  title VARCHAR,
  content TEXT,
  summary TEXT,
  tags TEXT[],
  status VARCHAR, -- 'draft', 'published'
  view_count INTEGER DEFAULT 0,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)
```

## 🎯 개발 로드맵

### Phase 1: MVP (8주)
- [x] 프로젝트 초기 설정
- [ ] AI 채팅 인터페이스
- [ ] 글 편집 및 발행
- [ ] 사용자 인증

### Phase 2: 커뮤니티 (4주)
- [ ] 댓글 시스템
- [ ] 사용자 프로필
- [ ] 검색 기능

### Phase 3: 고급 기능 (6주)
- [ ] 실시간 협업
- [ ] 고급 AI 기능
- [ ] 모바일 최적화

## 🤝 기여하기

1. Fork 후 브랜치 생성
2. 기능 개발 및 테스트
3. Pull Request 생성

## 📄 라이선스

MIT License
