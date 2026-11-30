/* 사이트 공통 설정 — 새 페이지를 추가하면 pages 배열에 한 줄 추가 (soon:true → '준비 중' 표시) */
window.SITE = {
 "title": "기업 지배구조 아카이브",
 "pages": [
  {
   "id": "home",
   "title": "홈",
   "href": "index.html",
   "nav": true
  },
  {
   "id": "familytree",
   "title": "대기업 가계도",
   "href": "familytree.html",
   "nav": true,
   "icon": "tree",
   "desc": "삼성·현대·SK·LG 등 주요 그룹 총수 일가 가계도, 혼맥, 연도별 인물 타임라인",
   "stats": [
    [
     "19개",
     "그룹 가계도"
    ],
    [
     "1414명",
     "인물"
    ],
    [
     "353건",
     "주요 사건(승계사례 연동 포함)"
    ]
   ]
  },
  {
   "id": "succession",
   "title": "기업 승계 사례",
   "href": "succession.html",
   "nav": true,
   "icon": "succ",
   "desc": "국내외 기업 승계·상속·분쟁 사례와 연도별 지배구조 변동 이벤트 타임라인",
   "stats": [
    [
     "55건",
     "승계 사례"
    ],
    [
     "21건",
     "갈등·분쟁"
    ],
    [
     "315건",
     "지배구조 이벤트(국내외 55개사)"
    ]
   ]
  },
  {
   "id": "restructuring",
   "title": "지배구조 변동 사례",
   "href": "restructuring.html",
   "nav": true,
   "soon": true,
   "icon": "merge",
   "desc": "합병·분할·분할합병 등 지배구조 개편 거래 사례 정리 (준비 중)"
  }
 ]
};
window.SITE.nav = function(cur){ return '<span class="snav">'+SITE.pages.filter(function(p){return p.nav;}).map(function(p){
  return p.soon?'<a class="soon" title="준비 중" href="'+p.href+'" onclick="return false">'+p.title+'</a>':'<a class="'+(p.id===cur?'cur':'')+'" href="'+p.href+'">'+p.title+'</a>'; }).join('')+'</span>'; };
