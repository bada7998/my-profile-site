# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

정적 포트폴리오 웹사이트. 빌드 시스템 없이 바닐라 HTML, Tailwind CSS(CDN), JavaScript만 사용.

**특징:** 단일 페이지, 한국어 콘텐츠, 다크 테마(보라/청록 강조색), 반응형

## 개발 서버 실행

```bash
python -m http.server 8000
# 또는
npx serve .
```

빌드 불필요 — 파일 수정 후 브라우저 새로고침으로 즉시 확인.

## 파일 구조

- **index.html** (~399줄): 모든 섹션 + Tailwind 클래스 + `<style>` 블록 (14-119줄)
- **script.js** (~188줄): 타이핑 애니메이션, 스크롤 효과, 모바일 메뉴, 패럴렉스

## 스타일링 방식

- **Tailwind CSS** via CDN — 레이아웃 및 대부분의 스타일
- **커스텀 CSS** (`<style>` 블록, index.html:14-119): Tailwind로 처리 불가한 효과
  - `typing-animation` / `typing-cursor`: 깜빡이는 커서 (0.7s 간격, #a78bfa)
  - `fade-in`: 스크롤 트리거 페이드인 (0.8s, translateY 20px→0)
  - `card-hover`: 호버 시 Y축 -8px 이동 + 보라색 그림자
  - `skill-badge`: 회색 배경 → 호버 시 보라색
  - `mobile-menu`: max-height 0→300px 전환
  - `navbar.scrolled`: 반투명 배경 + blur + 그림자 (50px 스크롤 기준)

## JavaScript 패턴

- **IntersectionObserver** (threshold: 0.1, rootMargin: '0px 0px -100px 0px'): 섹션 진입 시 페이드인
- **타이핑 애니메이션**: typingSpeed 50ms, deletingSpeed 30ms, delayBetweenRoles 2000ms
- **패럴렉스**: `scrollPosition * 0.5px` 배경 이동 (hero 섹션 내에서만)
- 이벤트 처리: scroll, click, DOMContentLoaded, load

## 커스터마이제이션 포인트

| 항목 | 위치 |
|------|------|
| 내브바 로고명 | index.html:128 |
| 히어로 이름 | index.html:171 |
| 위치 | index.html:212 |
| 경력 | index.html:216 |
| About 자기소개 | index.html:195-203 |
| 프로젝트 카드 (3개) | index.html:293-356 |
| 이메일 | index.html:371 |
| GitHub URL | index.html:374 |
| LinkedIn URL | index.html:377 |
| 저작권 연도/이름 | index.html:391 |
| 타이핑 역할 배열 | script.js:5-11 |

## 플레이스홀더 교체 필요 항목

현재 파일에 교체되지 않은 플레이스홀더:
- `[당신의 위치]` (index.html:212), `[X]년` (경력, index.html:216)
- `your.email@example.com` (index.html:371)
- `당신의 이름` (저작권, index.html:391)
- GitHub/LinkedIn 링크 (`https://github.com`, `https://linkedin.com`)
- 프로젝트 카드 3개의 제목·설명·기술 태그·링크

## 네이밍 컨벤션

- HTML: 섹션 ID → `#home`, `#about`, `#skills`, `#projects`, `#contact`
- CSS: Tailwind 유틸리티 + 커스텀 유틸리티 (kebab-case)
- JavaScript: camelCase
