import type { NoteCard } from './types';

/**
 * 스토리라인 밖에서 챙길 스토리 — 본편 외부에서 챙겨야 할 인연 스토리·서브퀘스트·돌발 스토리 등
 */
export const externalNotes: NoteCard[] = [
  {
    tag: '세계관 기초 설명',
    title: '라피 · 아니스 (SR) 인연 스토리',
    body: '세계관 설명이 들어있어 가능하면 메인 초반에 같이 감상.',
  },
  {
    tag: '서브퀘스트',
    title: '블라블라 → 랩칠리언',
    body: '<strong>26지 이전까지 필수.</strong> 메인 25 ~ 26 진입 전에 반드시 클리어. 인게임 서브퀘스트 메뉴에서 확인.',
  },
  {
    tag: '돌발 스토리',
    title: '엘리베이터 → 엘리베이터 괴담',
    body: '메인 스토리에 자주 등장하는 사건에 대한 설명. 까먹기 쉬우므로 기억해놓으면 좋음.',
  },
  {
    tag: '서브퀘스트',
    title: '블라블라 → 세르반',
    body: '<strong>43지역 전까지</strong> 봐두는 것을 추천. 아카이브 없으니 주의. <a href="https://youtu.be/vc0buRpMSKc" data-korean-video target="_blank" rel="noopener noreferrer">서브퀘스트 영상 보기</a>',
  },
];
