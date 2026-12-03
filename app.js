(() => {
  'use strict';
  const STORAGE_KEY = 'alkears_portal_v1';
  const ELEMENTS = ['불', '물', '바람', '땅', '나무'];
  const ELECTIVES = ['재련술', '연금술', '전술교련학', '마법역사학'];
  const STAT_NAMES = ['마나', '체력', '재련', '연금', '전술', '리더십', '마법역사학', '성품'];
  const defaultData = () => ({
    profile: { name: '', age: '', year: '1', semester: '1', major: '', specialization: '', elective1: '', elective2: '' },
    stats: { 마나: 0, 체력: 0, 재련: 0, 연금: 0, 전술: 0, 리더십: 0, 마법역사학: 0, 성품: 0 },
    battle: { win: 0, draw: 0, loss: 0, exp: 0, history: [] },
    exploration: { collected: [], visitedAreas: [], lastFinds: [] },
    characters: [], aptitude: null, lastSaved: null
  });
  const BATTLE_MONSTERS = [
    { id: 'practice-dummy', name: '훈련용 허수아비', element: '땅', hp: 72, attack: 8, magic: 0, mp: 0, exp: 8, description: '기본 공격 연습용 표적입니다.' },
    { id: 'mana-slime', name: '마력 슬라임', element: '물', hp: 92, attack: 11, magic: 16, mp: 25, exp: 18, description: '마력을 흡수하며 물결처럼 움직이는 몬스터입니다.' },
    { id: 'ember-fox', name: '잿불 여우', element: '불', hp: 105, attack: 13, magic: 19, mp: 30, exp: 22, description: '불꽃을 두른 민첩한 여우형 몬스터입니다.' },
    { id: 'stone-golem', name: '석갑 골렘', element: '땅', hp: 145, attack: 16, magic: 12, mp: 20, exp: 30, description: '단단한 암석 외피를 지닌 골렘입니다.' },
    { id: 'gale-wisp', name: '질풍 위습', element: '바람', hp: 98, attack: 12, magic: 22, mp: 40, exp: 25, description: '바람을 타고 움직이는 작은 정령입니다.' },
    { id: 'thorn-boar', name: '가시 멧돼지', element: '나무', hp: 132, attack: 17, magic: 14, mp: 20, exp: 28, description: '몸에 마력의 가시가 돋아난 야생 몬스터입니다.' }
  ];
  const EXPLORATION_AREAS = [
    { id:'garden', name:'중앙 정원', subtitle:'CENTRAL GARDEN', icon:'❧', description:'오래된 나무와 분수 주변에 자연 마력이 머물러 있습니다.', items:[
      {id:'garden-01',name:'이슬 머금은 잎사귀',lore:'새벽의 마력이 맺힌 작은 잎사귀.',stat:'성품',amount:3},
      {id:'garden-02',name:'새싹의 마력 씨앗',lore:'손바닥 위에서 희미한 초록빛을 내는 씨앗.',stat:'마나',amount:3},
      {id:'garden-03',name:'정원의 작은 깃털',lore:'바람과 나무의 마력이 엉겨 있는 깃털.',stat:'체력',amount:2},
      {id:'garden-04',name:'빛바랜 정원 표식',lore:'정원 관리인의 오래된 표식 조각.',stat:'리더십',amount:2}
    ]},
    { id:'library', name:'도서관 구관', subtitle:'OLD LIBRARY', icon:'▤', description:'오래된 서가 사이에 마법 지식의 흔적이 남아 있습니다.', items:[
      {id:'library-01',name:'낡은 주문 메모',lore:'누군가 남긴 기초 주문의 연구 기록.',stat:'마법역사학',amount:3},
      {id:'library-02',name:'마력 잉크병',lore:'아직 마력이 남아 있는 푸른 잉크.',stat:'마나',amount:3},
      {id:'library-03',name:'책갈피 문양 조각',lore:'잊힌 문양이 새겨진 금속 책갈피.',stat:'전술',amount:2},
      {id:'library-04',name:'금서의 봉인 가루',lore:'봉인 문서에 쓰였던 미세한 마력 가루.',stat:'마법역사학',amount:4}
    ]},
    { id:'training', name:'대련장 주변', subtitle:'TRAINING GROUNDS', icon:'⚔', description:'수련생들이 남긴 전투 마력과 장비의 흔적을 찾을 수 있습니다.', items:[
      {id:'training-01',name:'부러진 연습용 검편',lore:'오랜 수련의 흔적이 남은 검 조각.',stat:'재련',amount:3},
      {id:'training-02',name:'마력 충격의 잔향',lore:'대련의 충격이 결정처럼 굳은 흔적.',stat:'전술',amount:3},
      {id:'training-03',name:'낡은 보호대 버클',lore:'여러 차례의 실전을 버텨낸 장비 부품.',stat:'체력',amount:3},
      {id:'training-04',name:'승부사의 휘장',lore:'대련장에서 발견된 작은 휘장.',stat:'리더십',amount:3}
    ]},
    { id:'greenhouse', name:'연금술 온실', subtitle:'ALCHEMY GREENHOUSE', icon:'⚗', description:'희귀 약초와 시약 재료가 자라는 온실입니다.', items:[
      {id:'greenhouse-01',name:'달빛 약초',lore:'달빛을 머금어 은은하게 빛나는 약초.',stat:'연금',amount:3},
      {id:'greenhouse-02',name:'응축된 수액 방울',lore:'식물의 생명력이 작은 방울로 응축되어 있습니다.',stat:'성품',amount:3},
      {id:'greenhouse-03',name:'푸른 포자 주머니',lore:'연금 시약의 재료가 되는 희귀 포자.',stat:'연금',amount:4},
      {id:'greenhouse-04',name:'온실 관리 일지',lore:'식물 생장법이 간략히 적힌 기록지.',stat:'마법역사학',amount:2}
    ]},
    { id:'corridor', name:'오래된 회랑', subtitle:'ANCIENT CORRIDOR', icon:'⌑', description:'사람들의 발길이 뜸한 회랑에는 정체 모를 마력이 남아 있습니다.', items:[
      {id:'corridor-01',name:'균열빛 수정 조각',lore:'희미한 빛이 안쪽에서 맥동하는 수정.',stat:'마나',amount:4},
      {id:'corridor-02',name:'수호자의 낡은 단추',lore:'오래전 학교를 지키던 이의 옷에서 떨어진 단추.',stat:'리더십',amount:3},
      {id:'corridor-03',name:'회랑의 수수께끼 문장',lore:'벽면에 남겨진 해석되지 않은 문장 조각.',stat:'마법역사학',amount:4},
      {id:'corridor-04',name:'희미한 생명 불씨',lore:'사라지지 않고 남은 작은 생명의 마력.',stat:'성품',amount:4}
    ]}
  ];
  let activeBattle = null;
  let selectedAreaId = 'garden';
  let data = loadData();
  let toastTimer;
  let currentQuestion = 0;
  let answers = [];
  const questions = [
    { q: '예상하지 못한 위기에 처했습니다. 가장 먼저 무엇을 하겠습니까?', a: [
      ['상대가 대응하기 전에 강하게 돌파한다.', '불', '전술교련학'], ['주변의 흐름을 읽고 유연하게 대응한다.', '물', '마법역사학'], ['상황을 안정시키고 방어선을 만든다.', '땅', '재련술'], ['빠르게 움직여 허점을 찾아낸다.', '바람', '전술교련학'], ['동료를 보호하고 모두가 살아남을 방법을 찾는다.', '나무', '연금술']] },
    { q: '가장 흥미롭게 느껴지는 마법의 모습은?', a: [
      ['모든 것을 태울 듯한 압도적인 화염', '불', '전술교련학'], ['형태를 바꾸며 흐르는 물결', '물', '마법역사학'], ['흔들리지 않는 대지와 단단한 암석', '땅', '재련술'], ['하늘을 가르는 바람과 번개', '바람', '전술교련학'], ['생명을 자라게 하는 숲과 식물', '나무', '연금술']] },
    { q: '팀 과제를 맡는다면 어떤 역할이 편한가요?', a: [
      ['목표를 정하고 먼저 행동하는 역할', '불', '전술교련학'], ['여러 의견을 조율하고 해결책을 찾는 역할', '물', '마법역사학'], ['계획을 세우고 빈틈없이 뒷받침하는 역할', '땅', '재련술'], ['빠르게 판단하고 변수에 대응하는 역할', '바람', '전술교련학'], ['팀원들의 상태를 살피고 돕는 역할', '나무', '연금술']] },
    { q: '학교에서 가장 먼저 방문하고 싶은 장소는?', a: [
      ['실전 마법을 연습하는 훈련장', '불', '전술교련학'], ['오래된 기록이 가득한 도서관', '물', '마법역사학'], ['무기와 장비를 다루는 공방', '땅', '재련술'], ['대련과 전술을 연구하는 교련장', '바람', '전술교련학'], ['약초와 희귀 식물을 기르는 온실', '나무', '연금술']] },
    { q: '마법을 익힐 때 가장 중요하다고 생각하는 것은?', a: [
      ['강력한 위력과 결단력', '불', '전술교련학'], ['정교한 제어와 응용력', '물', '마법역사학'], ['기초를 다지는 꾸준함과 안정성', '땅', '재련술'], ['순간적인 판단력과 속도', '바람', '전술교련학'], ['생명에 대한 이해와 세심함', '나무', '연금술']] },
    { q: '새로운 분야를 배울 기회가 생긴다면?', a: [
      ['공격 마법과 전투 기술', '불', '전술교련학'], ['고대 마법과 역사 속 지식', '물', '마법역사학'], ['장비 제작과 무기 관리', '땅', '재련술'], ['전략 수립과 실전 지휘', '바람', '전술교련학'], ['약품과 신비한 식물의 활용', '나무', '연금술']] },
    { q: '동료가 실수해 팀이 위험해졌습니다. 당신의 선택은?', a: [
      ['내가 앞장서서 상황을 뒤집는다.', '불', '전술교련학'], ['상황을 분석해 가장 안전한 길을 찾는다.', '물', '마법역사학'], ['동료를 지키며 피해를 최소화한다.', '땅', '재련술'], ['빠르게 움직여 위험 요소를 제거한다.', '바람', '전술교련학'], ['부상자를 돌보고 팀을 재정비한다.', '나무', '연금술']] },
    { q: '졸업할 때 어떤 마법사로 기억되고 싶나요?', a: [
      ['누구도 맞설 수 없는 강력한 마법사', '불', '전술교련학'], ['어떤 상황에도 답을 찾아내는 현명한 마법사', '물', '마법역사학'], ['믿고 등을 맡길 수 있는 든든한 마법사', '땅', '재련술'], ['자유롭고 누구보다 빠르게 길을 여는 마법사', '바람', '전술교련학'], ['사람과 생명을 지키는 따뜻한 마법사', '나무', '연금술']] }
  ];
  function loadData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return defaultData();
      const parsed = JSON.parse(saved);
      const base = defaultData();
      return {
        ...base, ...parsed,
        profile: { ...base.profile, ...(parsed.profile || {}) },
        stats: { ...base.stats, ...(parsed.stats || {}) },
        battle: { ...base.battle, ...(parsed.battle || {}), history: Array.isArray(parsed.battle?.history) ? parsed.battle.history : [] },
        exploration: { ...base.exploration, ...(parsed.exploration || {}), collected: Array.isArray(parsed.exploration?.collected) ? parsed.exploration.collected : [], visitedAreas: Array.isArray(parsed.exploration?.visitedAreas) ? parsed.exploration.visitedAreas : [], lastFinds: Array.isArray(parsed.exploration?.lastFinds) ? parsed.exploration.lastFinds : [] },
        characters: Array.isArray(parsed.characters) ? parsed.characters : []
      };
    } catch (error) { return defaultData(); }
  }
  function saveData(message = '변경 사항을 저장했습니다.') {
    data.lastSaved = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    renderAll();
    showToast(message);
  }
  function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message; toast.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
  }
  const $ = id => document.getElementById(id);
  function navigate(view) {
    document.querySelectorAll('.view').forEach(el => el.classList.toggle('active', el.id === `view-${view}`));
    document.querySelectorAll('.nav-item').forEach(el => el.classList.toggle('active', el.dataset.view === view));
    const label = ({home:'포털 홈',profile:'학생 정보',aptitude:'속성 적성 검사',curriculum:'학사 안내',characters:'인물 사전',records:'학생 기록실',battle:'전투 시뮬레이터',exploration:'탐험 및 수집'})[view] || '포털 홈';
    $('breadcrumbCurrent').textContent = label;
    $('sidebar').classList.remove('open');
    window.scrollTo({top:0,behavior:'smooth'});
    if (view === 'profile') fillProfileForm();
    if (view === 'records') renderRecords();
    if (view === 'characters') renderCharacters();
    if (view === 'battle') { renderBattleSetup(); renderBattleHistory(); }
    if (view === 'exploration') renderExploration();
  }
  document.querySelectorAll('[data-view]').forEach(el => el.addEventListener('click', () => navigate(el.dataset.view)));
  $('mobileMenu').addEventListener('click', () => $('sidebar').classList.toggle('open'));

  function fillProfileForm() {
    const p = data.profile;
    $('studentName').value = p.name || ''; $('studentAge').value = p.age || '';
    $('studentYear').value = p.year || '1'; $('studentSemester').value = p.semester || '1';
    $('studentMajor').value = p.major || ''; $('studentSpecialization').value = p.specialization || '';
    $('elective1').value = p.elective1 || ''; $('elective2').value = p.elective2 || '';
  }
  $('profileForm').addEventListener('submit', e => {
    e.preventDefault();
    const e1 = $('elective1').value, e2 = $('elective2').value;
    if (e1 && e2 && e1 === e2) { $('electiveError').textContent = '서로 다른 선택과목 2개를 선택해주세요.'; return; }
    $('electiveError').textContent = '';
    data.profile = { name: $('studentName').value.trim(), age: $('studentAge').value, year: $('studentYear').value, semester: $('studentSemester').value, major: $('studentMajor').value, specialization: $('studentSpecialization').value, elective1: e1, elective2: e2 };
    saveData('학생 정보를 저장했습니다.'); navigate('home');
  });
  $('clearProfile').addEventListener('click', () => {
    if (!confirm('학생 기본 정보와 전공 선택을 초기화할까요? 스탯과 전투 기록은 유지됩니다.')) return;
    data.profile = defaultData().profile; data.aptitude = null; saveData('학생 정보를 초기화했습니다.'); fillProfileForm();
  });

  function startQuiz() {
    currentQuestion = 0; answers = Array(questions.length).fill(null);
    $('quizIntro').classList.add('hidden'); $('quizResult').classList.add('hidden'); $('quizArea').classList.remove('hidden'); renderQuestion();
  }
  $('startQuiz').addEventListener('click', startQuiz);
  function renderQuestion() {
    const item = questions[currentQuestion];
    $('quizCount').textContent = `QUESTION ${String(currentQuestion+1).padStart(2,'0')} / ${questions.length}`;
    $('quizPercent').textContent = `${Math.round((currentQuestion / questions.length) * 100)}%`;
    $('quizProgress').style.width = `${(currentQuestion / questions.length) * 100}%`;
    $('quizQuestion').textContent = item.q;
    $('quizOptions').innerHTML = '';
    item.a.forEach((option, index) => {
      const button = document.createElement('button'); button.type = 'button'; button.className = `quiz-option ${answers[currentQuestion] === index ? 'selected' : ''}`;
      const marker = document.createElement('span'); marker.className = 'option-marker'; marker.textContent = String.fromCharCode(65+index);
      const text = document.createElement('span'); text.textContent = option[0];
      button.append(marker,text); button.addEventListener('click', () => { answers[currentQuestion] = index; renderQuestion(); }); $('quizOptions').append(button);
    });
    $('quizPrev').disabled = currentQuestion === 0;
    $('quizNext').disabled = answers[currentQuestion] === null;
    $('quizNext').textContent = currentQuestion === questions.length-1 ? '결과 확인하기 →' : '다음 질문 →';
  }
  $('quizPrev').addEventListener('click', () => { if (currentQuestion > 0) { currentQuestion--; renderQuestion(); } });
  $('quizNext').addEventListener('click', () => {
    if (answers[currentQuestion] === null) return;
    if (currentQuestion < questions.length-1) { currentQuestion++; renderQuestion(); } else showQuizResult();
  });
  function showQuizResult() {
    const elementScore = Object.fromEntries(ELEMENTS.map(x => [x,0]));
    const electiveScore = Object.fromEntries(ELECTIVES.map(x => [x,0]));
    answers.forEach((answer, i) => { const choice = questions[i].a[answer]; elementScore[choice[1]]++; electiveScore[choice[2]]++; });
    const ranking = Object.entries(elementScore).sort((a,b) => b[1]-a[1]);
    const electiveRanking = Object.entries(electiveScore).sort((a,b) => b[1]-a[1]);
    const primary = ranking[0][0];
    const electivePicks = electiveRanking.slice(0,2).map(x => x[0]);
    const color = {'불':'#d87c63','물':'#6d9abb','바람':'#8ea8ab','땅':'#a58a65','나무':'#719675'};
    const percent = score => Math.round(score / questions.length * 100);
    let html = `<article class="card quiz-result-card"><div class="result-top"><div class="result-seal">✧</div><span class="mini-label">APTITUDE RESULT</span><h2>${primary} 속성 친화형</h2><p>답변에서 가장 높은 점수를 받은 전공 속성입니다.</p></div><div class="result-columns"><div class="result-panel"><h3>속성 적성 결과</h3>`;
    ranking.forEach(([name,score]) => { html += `<div class="result-row"><span>${name}</span><strong>${percent(score)}%</strong></div><div class="result-track"><i style="width:${percent(score)}%;background:${color[name]}"></i></div>`; });
    html += `</div><div class="result-panel"><h3>추천 선택과목</h3>`;
    electiveRanking.forEach(([name,score],i) => { html += `<div class="result-row"><span>${i<2?'★ ':''}${name}</span><strong>${score}점</strong></div>`; });
    html += `<p class="field-note">추천 과목: ${electivePicks.join(' · ')}</p></div></div><div class="result-actions"><button class="subtle-button" id="retryQuiz">다시 검사하기</button><button class="primary-button" id="applyResult">추천 결과 적용하기 →</button></div></article>`;
    $('quizArea').classList.add('hidden'); $('quizResult').innerHTML = html; $('quizResult').classList.remove('hidden');
    data.aptitude = { major: primary, electives: electivePicks, elementScore, electiveScore, completedAt: new Date().toISOString() };
    $('retryQuiz').addEventListener('click', startQuiz);
    $('applyResult').addEventListener('click', () => {
      data.profile.major = primary; data.profile.elective1 = electivePicks[0]; data.profile.elective2 = electivePicks[1];
      saveData('적성 검사 결과를 학생 정보에 적용했습니다.'); navigate('profile');
    });
  }

  function renderHome() {
    const p = data.profile; const registered = !!p.name;
    $('homeMonogram').textContent = registered ? p.name.slice(0,1) : '?';
    $('homeName').textContent = registered ? p.name : '이름을 등록해주세요';
    $('homeGrade').textContent = `${p.year || 1}학년 · ${p.semester || 1}학기`;
    $('homeMajor').textContent = p.major || '미선택';
    $('homeElectives').textContent = [p.elective1,p.elective2].filter(Boolean).join(' · ') || '미선택';
    $('profileStatus').textContent = registered ? '등록 완료' : '미등록'; $('profileStatus').classList.toggle('complete',registered);
    $('lastSaved').textContent = data.lastSaved ? `최근 저장 ${new Date(data.lastSaved).toLocaleString('ko-KR')}` : '아직 등록된 학생 정보가 없습니다.';
  }
  function renderRecords() {
    const p=data.profile;
    $('recordName').textContent=p.name || '학생 미등록'; $('recordMeta').textContent=p.name ? `${p.year}학년 · ${p.semester}학기` : '학생 정보를 먼저 등록해주세요.';
    $('recordMajor').textContent=p.major || '미선택'; $('winCount').textContent=data.battle.win; $('drawCount').textContent=data.battle.draw; $('lossCount').textContent=data.battle.loss; $('battleExpRecord').textContent=`누적 전투 경험치: ${Number(data.battle.exp||0)} EXP`; $('recordCollectionSummary').textContent=`수집품 ${(data.exploration.collected||[]).length} / 20 · 탐험 지역 ${(data.exploration.visitedAreas||[]).length} / 5`; $('battleExpRecord').textContent=`누적 전투 경험치: ${Number(data.battle.exp||0)} EXP`; $('recordCollectionSummary').textContent=`수집품 ${data.exploration.collected.length} / 20 · 탐험 지역 ${data.exploration.visitedAreas.length} / 5`;
    $('statFields').innerHTML='';
    STAT_NAMES.forEach(name => {
      const wrap=document.createElement('div'); wrap.className='stat-field';
      const label=document.createElement('label'); label.textContent=name; label.htmlFor=`stat-${name}`;
      const input=document.createElement('input'); input.type='number'; input.min='0'; input.max='100'; input.step='1'; input.id=`stat-${name}`; input.value=Number(data.stats[name]||0);
      const output=document.createElement('output'); output.textContent=`${input.value}/100`;
      input.addEventListener('input',()=>{ const v=Math.max(0,Math.min(100,Number(input.value)||0)); output.textContent=`${v}/100`; });
      wrap.append(label,input,output); $('statFields').append(wrap);
    });
  }
  $('saveStats').addEventListener('click', e => {
    e.preventDefault(); STAT_NAMES.forEach(name => { const val=Number($(`stat-${name}`).value); data.stats[name]=Math.max(0,Math.min(100,Number.isFinite(val)?val:0)); }); saveData('성장 스탯을 저장했습니다.');
  });
  $('editBattle').addEventListener('click', () => {
    const win=prompt('승리 횟수',String(data.battle.win)); if(win===null)return;
    const draw=prompt('무승부 횟수',String(data.battle.draw)); if(draw===null)return;
    const loss=prompt('패배 횟수',String(data.battle.loss)); if(loss===null)return;
    const values=[win,draw,loss].map(v=>Math.max(0,Math.floor(Number(v)||0)));
    data.battle={...data.battle,win:values[0],draw:values[1],loss:values[2]}; saveData('전투 전적을 수정했습니다.');
  });

  function renderCharacters() {
    const search=($('characterSearch').value||'').trim().toLowerCase(); const filter=$('characterFilter').value;
    const filtered=data.characters.filter(c=>(!search || `${c.name} ${c.role} ${c.element} ${c.description}`.toLowerCase().includes(search)) && (filter==='all' || c.element===filter));
    const grid=$('characterGrid'); grid.innerHTML='';
    if(!filtered.length){
      const empty=document.createElement('div'); empty.className='empty-state';
      empty.innerHTML='<div class="empty-icon">♙</div><h3>등록된 인물이 없습니다.</h3><p>알케어스의 인물 정보를 직접 추가해 나만의 도감을 만들어보세요.</p><button class="primary-button" id="emptyAdd">+ 첫 인물 등록하기</button>';
      grid.append(empty); $('emptyAdd').addEventListener('click',openCharacterModal); return;
    }
    filtered.forEach(c=>{
      const card=document.createElement('article'); card.className='card character-card';
      const head=document.createElement('div'); head.className='character-card-head';
      const icon=document.createElement('div'); icon.className='character-placeholder'; icon.textContent='♙';
      const tag=document.createElement('span'); tag.className='element-tag'; tag.textContent=`${c.element} 속성`;
      head.append(icon,tag);
      const name=document.createElement('h3'); name.textContent=c.name;
      const role=document.createElement('div'); role.className='mini-label'; role.textContent=c.role||'소속 미기록';
      const desc=document.createElement('p'); desc.textContent=c.description||'아직 등록된 소개가 없습니다.';
      const actions=document.createElement('div'); actions.className='character-actions';
      const edit=document.createElement('button'); edit.textContent='수정'; edit.addEventListener('click',()=>openCharacterModal(c.id));
      const del=document.createElement('button'); del.textContent='삭제'; del.addEventListener('click',()=>{if(confirm(`${c.name} 정보를 삭제할까요?`)){data.characters=data.characters.filter(x=>x.id!==c.id);saveData('인물 정보를 삭제했습니다.');}});
      actions.append(edit,del); card.append(head,name,role,desc,actions); grid.append(card);
    });
  }
  $('characterSearch').addEventListener('input',renderCharacters); $('characterFilter').addEventListener('change',renderCharacters);
  function openCharacterModal(id) {
    const c=data.characters.find(x=>x.id===id);
    $('characterForm').reset(); $('characterId').value=c?.id||''; $('characterName').value=c?.name||''; $('characterRole').value=c?.role||''; $('characterElement').value=c?.element||'기타'; $('characterDescription').value=c?.description||'';
    $('characterModalTitle').textContent=c?'인물 정보 수정':'인물 등록'; $('characterModal').classList.remove('hidden'); $('characterName').focus();
  }
  $('addCharacter').addEventListener('click',()=>openCharacterModal());
  document.querySelectorAll('[data-close-modal]').forEach(el=>el.addEventListener('click',()=>$('characterModal').classList.add('hidden')));
  $('characterForm').addEventListener('submit',e=>{
    e.preventDefault(); const id=$('characterId').value || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()));
    const entry={id,name:$('characterName').value.trim(),role:$('characterRole').value.trim(),element:$('characterElement').value,description:$('characterDescription').value.trim()};
    const idx=data.characters.findIndex(x=>x.id===id); if(idx>=0)data.characters[idx]=entry; else data.characters.push(entry);
    $('characterModal').classList.add('hidden'); saveData('인물 정보를 저장했습니다.');
  });

  // ------------------------------
  // Battle simulator
  // ------------------------------
  const elementAdvantage = { '불':'나무', '나무':'땅', '땅':'바람', '바람':'물', '물':'불' };
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  function getPlayerCombatProfile() {
    const p = data.profile;
    const stats = data.stats;
    return {
      name: p.name || '알케어스 학생', element: p.major || '무속성',
      maxHp: 100 + Number(stats.체력 || 0) * 2,
      maxMp: 50 + Number(stats.마나 || 0) * 2,
      attack: 12 + Number(stats.재련 || 0) * 0.35 + Number(stats.전술 || 0) * 0.12,
      magic: 22 + Number(stats.마나 || 0) * 0.4 + Number(stats.연금 || 0) * 0.1,
      defense: 2 + Number(stats.체력 || 0) * 0.12 + Number(stats.재련 || 0) * 0.08
    };
  }
  function renderBattleSetup() {
    const select = $('battleOpponent');
    if (!select) return;
    const previous = select.value;
    select.innerHTML = '';
    const monsterGroup = document.createElement('optgroup'); monsterGroup.label = '몬스터';
    BATTLE_MONSTERS.forEach(monster => {
      const option = document.createElement('option'); option.value = `monster:${monster.id}`;
      option.textContent = `${monster.name} · ${monster.element} · 권장 ${monster.hp} HP`; monsterGroup.append(option);
    });
    select.append(monsterGroup);
    if (data.characters.length) {
      const characterGroup = document.createElement('optgroup'); characterGroup.label = '인물 사전의 캐릭터';
      data.characters.forEach(character => {
        const option = document.createElement('option'); option.value = `character:${character.id}`;
        option.textContent = `${character.name} · ${character.element || '기타'}`; characterGroup.append(option);
      });
      select.append(characterGroup);
    }
    if ([...select.options].some(option => option.value === previous)) select.value = previous;
    const player = getPlayerCombatProfile();
    $('battlePlayerPreview').textContent = `${player.name} · ${player.element} 속성 · HP ${player.maxHp} · MP ${player.maxMp} · 공격력 ${Math.round(player.attack)}`;
    $('battleSetupMessage').textContent = data.profile.major ? `전공 속성 ${data.profile.major}을(를) 기준으로 전투 능력치를 계산합니다.` : '전공 속성을 선택하지 않았습니다. 무속성으로 전투를 진행합니다.';
    renderBattleHistory();
    if (activeBattle) renderBattleArena(); else renderBattlePreview();
  }
  function renderBattlePreview() {
    const opponent = resolveOpponent($('battleOpponent').value);
    const player = getPlayerCombatProfile();
    if (!opponent) return;
    $('battleArena').classList.remove('hidden');
    $('battleResult').classList.add('hidden');
    $('battleArenaTitle').textContent = '모의 대련장 · 전투 준비';
    $('battleArenaSubtitle').textContent = '대련 시작하기를 누르면 양측의 체력과 마나가 초기화되고 전투가 시작됩니다.';
    $('battleTurnLabel').textContent = '대련 준비';
    $('battleRound').textContent = '전투 시작 전';
    $('battlePlayerName').textContent = player.name;
    $('battlePlayerElement').textContent = `${player.element} 속성`;
    $('battlePlayerHpText').textContent = `${player.maxHp} / ${player.maxHp}`;
    $('battlePlayerMpText').textContent = `${player.maxMp} / ${player.maxMp}`;
    $('battlePlayerHpBar').style.width = '100%';
    $('battlePlayerMpBar').style.width = '100%';
    $('battlePlayerDetail').textContent = `공격력 ${Math.round(player.attack)} · 마법 위력 ${Math.round(player.magic)} · 방어력 ${Math.round(player.defense)}`;
    $('battleEnemyName').textContent = opponent.name;
    $('battleEnemyElement').textContent = `${opponent.element} 속성`;
    $('battleEnemyHpText').textContent = `${opponent.hp} / ${opponent.hp}`;
    $('battleEnemyHpBar').style.width = '100%';
    $('battleEnemyStatus').textContent = '대련 대기';
    $('battleEnemyDetail').textContent = opponent.description || `공격력 ${opponent.attack} · 마법 위력 ${opponent.magic}`;
    ['battleAttack','battleMagic','battleGuard','battleDraw'].forEach(id => { $(id).disabled = true; });
    $('battleLog').innerHTML = '';
    const line = document.createElement('li');
    line.textContent = '대련 준비가 완료되었습니다. 상대를 확인한 뒤 위의 「대련 시작하기」를 누르세요.';
    $('battleLog').append(line);
    $('battleActionMessage').textContent = '전투가 시작되면 일반 공격·속성 마법·방어를 선택할 수 있습니다.';
  }
  function resolveOpponent(value) {
    const [type, id] = String(value || '').split(':');
    if (type === 'character') {
      const character = data.characters.find(entry => String(entry.id) === id);
      if (!character) return null;
      return { id: `character:${character.id}`, name: character.name, element: ELEMENTS.includes(character.element) ? character.element : '무속성', hp: 108, attack: 12, magic: 18, mp: 30, exp: 20, description: `${character.role || '알케어스 인물'} · ${character.description || '등록된 소개가 없습니다.'}` };
    }
    return BATTLE_MONSTERS.find(monster => monster.id === id) || null;
  }
  function addBattleLog(message) {
    if (!activeBattle) return;
    activeBattle.logs.push(message);
    const list = $('battleLog'); list.innerHTML = '';
    activeBattle.logs.slice(-14).forEach(line => { const item = document.createElement('li'); item.textContent = line; list.append(item); });
    list.scrollTop = list.scrollHeight;
  }
  function elementMultiplier(attacker, defender) {
    if (!ELEMENTS.includes(attacker) || !ELEMENTS.includes(defender)) return 1;
    if (elementAdvantage[attacker] === defender) return 1.25;
    if (elementAdvantage[defender] === attacker) return 0.8;
    return 1;
  }
  function renderBattleArena() {
    if (!activeBattle) return;
    const b = activeBattle, p = b.player, e = b.enemy;
    $('battleArenaTitle').textContent = '알케어스 모의 대련장'; $('battleArenaSubtitle').textContent = '턴마다 행동을 선택하세요. 상대의 체력을 0으로 만들면 승리합니다.';
    $('battlePlayerName').textContent = p.name; $('battlePlayerElement').textContent = `${p.element} 속성`;
    $('battleEnemyName').textContent = e.name; $('battleEnemyElement').textContent = `${e.element} 속성`;
    $('battlePlayerHpText').textContent = `${p.hp} / ${p.maxHp}`; $('battlePlayerMpText').textContent = `${p.mp} / ${p.maxMp}`;
    $('battleEnemyHpText').textContent = `${e.hp} / ${e.maxHp}`;
    $('battlePlayerHpBar').style.width = `${clamp(p.hp / p.maxHp * 100,0,100)}%`;
    $('battlePlayerMpBar').style.width = `${clamp(p.mp / p.maxMp * 100,0,100)}%`;
    $('battleEnemyHpBar').style.width = `${clamp(e.hp / e.maxHp * 100,0,100)}%`;
    $('battlePlayerDetail').textContent = `공격력 ${Math.round(p.attack)} · 마법 위력 ${Math.round(p.magic)} · 방어력 ${Math.round(p.defense)}`;
    $('battleEnemyDetail').textContent = e.description || `공격력 ${e.attack} · 마법 위력 ${e.magic}`;
    $('battleEnemyStatus').textContent = b.finished ? '전투 종료' : '전투 중';
    $('battleTurnLabel').textContent = b.finished ? '전투 종료' : '플레이어 턴';
    $('battleRound').textContent = `ROUND ${b.round}`;
    ['battleAttack','battleMagic','battleGuard','battleDraw'].forEach(id => { $(id).disabled = b.finished; });
    $('battleMagic').disabled = b.finished || p.mp < 15;
  }
  function startBattle() {
    const opponent = resolveOpponent($('battleOpponent').value);
    if (!opponent) { $('battleSetupMessage').textContent = '상대를 불러오지 못했습니다. 인물 사전 또는 상대 선택을 확인해주세요.'; return; }
    const profile = getPlayerCombatProfile();
    activeBattle = {
      player: { ...profile, hp: profile.maxHp, mp: profile.maxMp, guarding: false },
      enemy: { ...opponent, maxHp: opponent.hp, hp: opponent.hp, mp: opponent.mp || 0, guarding: false },
      round: 1, logs: [], finished: false, opponentId: opponent.id, startedAt: new Date().toISOString()
    };
    $('battleArena').classList.remove('hidden'); $('battleResult').classList.add('hidden');
    addBattleLog(`${profile.name}와(과) ${opponent.name}의 대련이 시작되었습니다.`);
    addBattleLog(`${opponent.name}의 속성은 ${opponent.element}입니다.`);
    renderBattleArena(); $('battleActionMessage').textContent = '행동을 선택하세요.';
    $('battleArena').scrollIntoView({behavior:'smooth',block:'start'});
  }
  function dealDamage(attacker, defender, kind) {
    let raw = kind === 'magic' ? attacker.magic : attacker.attack;
    let damage = Math.max(4, Math.round(raw * (0.88 + Math.random() * 0.24)));
    if (kind === 'magic') damage = Math.round(damage * 1.15);
    damage = Math.round(damage * elementMultiplier(attacker.element, defender.element));
    if (defender.guarding) damage = Math.max(1, Math.round(damage * 0.45));
    if (defender.defense) damage = Math.max(2, damage - Math.round(defender.defense * 0.35));
    defender.hp = Math.max(0, defender.hp - damage);
    return damage;
  }
  function finishBattle(result, reason) {
    if (!activeBattle || activeBattle.finished) return;
    const b = activeBattle; b.finished = true;
    const exp = result === 'win' ? Number(b.enemy.exp || 15) : result === 'draw' ? 5 : 2;
    data.battle[result === 'win' ? 'win' : result === 'draw' ? 'draw' : 'loss'] += 1;
    data.battle.exp = Number(data.battle.exp || 0) + exp;
    data.battle.history.unshift({ opponent:b.enemy.name, result, rounds:b.round, exp, date:new Date().toISOString() });
    data.battle.history = data.battle.history.slice(0,30);
    const title = result === 'win' ? '승리' : result === 'draw' ? '무승부' : '패배';
    addBattleLog(`${title}: ${reason}`); addBattleLog(`전투 경험치 ${exp} EXP를 획득했습니다.`);
    $('battleResult').classList.remove('hidden');
    const safeReason = String(reason).replace(/[&<>\"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[character]));
    $('battleResult').innerHTML = `<span class="mini-label">BATTLE RESULT</span><h2>${title}</h2><p>${safeReason}</p><strong>+${exp} EXP</strong><div class="result-actions"><button class="primary-button" id="battleAgain">다시 대련하기 →</button></div>`;
    $('battleAgain').addEventListener('click', () => { $('battleResult').classList.add('hidden'); activeBattle = null; renderBattleSetup(); $('battleArena').scrollIntoView({behavior:'smooth',block:'start'}); });
    $('battleActionMessage').textContent = `대련이 종료되었습니다. ${title} · +${exp} EXP`;
    renderBattleArena(); saveData(`대련 결과: ${title}, 전투 경험치 +${exp} EXP`);
  }
  function enemyTurn() {
    if (!activeBattle || activeBattle.finished) return;
    const b = activeBattle, enemy = b.enemy, player = b.player;
    const useGuard = Math.random() < 0.16 && enemy.hp < enemy.maxHp * 0.65;
    const useMagic = !useGuard && enemy.mp >= 12 && Math.random() < 0.42;
    if (useGuard) { enemy.guarding = true; addBattleLog(`${enemy.name}이(가) 자세를 낮추고 방어합니다.`); }
    else {
      const kind = useMagic ? 'magic' : 'attack';
      if (useMagic) enemy.mp -= 12;
      const damage = dealDamage(enemy, player, kind); player.guarding = false;
      addBattleLog(`${enemy.name}의 ${useMagic ? '마법 공격' : '공격'}! ${damage} 피해를 받았습니다.`);
      if (player.hp <= 0) { renderBattleArena(); finishBattle('loss', '플레이어의 체력이 모두 소진되었습니다.'); return; }
    }
    b.round += 1; renderBattleArena();
  }
  function playerAction(action) {
    if (!activeBattle || activeBattle.finished) return;
    const b = activeBattle, p = b.player, e = b.enemy;
    if (action === 'magic' && p.mp < 15) { $('battleActionMessage').textContent = '마나가 부족합니다. 마나 15가 필요합니다.'; return; }
    if (action === 'draw') { finishBattle('draw','플레이어가 대련을 종료했습니다.'); return; }
    if (action === 'guard') {
      p.guarding = true; addBattleLog(`${p.name}이(가) 방어 자세를 취합니다.`);
    } else {
      if (action === 'magic') p.mp -= 15;
      const damage = dealDamage(p,e,action); e.guarding = false;
      addBattleLog(`${p.name}의 ${action === 'magic' ? '속성 마법' : '일반 공격'}! ${e.name}에게 ${damage} 피해를 주었습니다.`);
      if (e.hp <= 0) { renderBattleArena(); finishBattle('win',`${e.name}을(를) 쓰러뜨렸습니다.`); return; }
    }
    renderBattleArena(); enemyTurn();
  }
  $('startBattle').addEventListener('click',startBattle);
  $('battleOpponent').addEventListener('change',renderBattleSetup);
  $('battleAttack').addEventListener('click',()=>playerAction('attack'));
  $('battleMagic').addEventListener('click',()=>playerAction('magic'));
  $('battleGuard').addEventListener('click',()=>playerAction('guard'));
  $('battleDraw').addEventListener('click',()=>playerAction('draw'));
  function renderBattleHistory() {
    const host = $('battleHistory'); if (!host) return; host.innerHTML = '';
    const history = data.battle.history || [];
    if (!history.length) { const empty=document.createElement('div'); empty.className='empty-state'; empty.innerHTML='<div class="empty-icon">⚔</div><h3>아직 대련 기록이 없습니다.</h3><p>상대를 선택하고 첫 대련을 시작해보세요.</p>'; host.append(empty); return; }
    history.slice(0,8).forEach(match => {
      const row=document.createElement('article'); row.className='card battle-history-item';
      const title=document.createElement('strong'); title.textContent=match.opponent;
      const detail=document.createElement('span'); detail.textContent=`${new Date(match.date).toLocaleString('ko-KR')} · ${match.rounds}라운드 · +${match.exp} EXP`;
      const result=document.createElement('b'); result.className=`battle-result-tag ${match.result}`; result.textContent=match.result==='win'?'승리':match.result==='draw'?'무승부':'패배';
      row.append(title,detail,result); host.append(row);
    });
  }

  // ------------------------------
  // Campus exploration and collectibles
  // ------------------------------
  function renderExploration() {
    const collected = data.exploration.collected || [];
    const visited = data.exploration.visitedAreas || [];
    const total = EXPLORATION_AREAS.reduce((sum,area)=>sum+area.items.length,0);
    $('collectionCount').textContent = `${collected.length} / ${total}`;
    $('collectionProgressBar').style.width = `${collected.length / total * 100}%`;
    $('collectionPercent').textContent = `${Math.round(collected.length / total * 100)}% 발견`;
    $('visitedAreaCount').textContent = `${visited.length} / ${EXPLORATION_AREAS.length} 지역 탐험`;
    const host=$('explorationAreas'); host.innerHTML='';
    EXPLORATION_AREAS.forEach(area=>{
      const found=area.items.filter(item=>collected.includes(item.id)).length;
      const card=document.createElement('article'); card.className=`card exploration-area-card${area.id===selectedAreaId?' selected':''}`;
      const top=document.createElement('div'); top.className='exploration-area-top';
      const icon=document.createElement('span'); icon.className='exploration-area-icon'; icon.textContent=area.icon;
      const badge=document.createElement('span'); badge.className='area-count'; badge.textContent=`${found} / ${area.items.length}`;
      top.append(icon,badge);
      const sub=document.createElement('span'); sub.className='mini-label'; sub.textContent=area.subtitle;
      const title=document.createElement('h3'); title.textContent=area.name;
      const desc=document.createElement('p'); desc.textContent=area.description;
      const track=document.createElement('div'); track.className='area-progress-track'; const fill=document.createElement('i'); fill.style.width=`${found/area.items.length*100}%`; track.append(fill);
      const button=document.createElement('button'); button.className=area.id===selectedAreaId?'subtle-button explore-button':'primary-button explore-button'; button.type='button'; button.textContent=area.id===selectedAreaId?'선택한 탐험 지역':'이 지역 선택하기 →'; button.setAttribute('aria-pressed',String(area.id===selectedAreaId)); button.addEventListener('click',()=>selectExplorationArea(area.id));
      card.append(top,sub,title,desc,track,button); host.append(card);
    });
    renderExplorationPanel();
    renderCollectionGallery();
  }
  function selectExplorationArea(areaId) {
    selectedAreaId=areaId;
    renderExploration();
  }
  function renderExplorationPanel() {
    const area=EXPLORATION_AREAS.find(entry=>entry.id===selectedAreaId) || EXPLORATION_AREAS[0];
    selectedAreaId=area.id;
    const found=area.items.filter(item=>data.exploration.collected.includes(item.id)).length;
    const remaining=area.items.length-found;
    $('selectedAreaName').textContent=area.name;
    $('selectedAreaDescription').textContent=area.description;
    $('selectedAreaIcon').textContent=area.icon;
    $('selectedAreaProgress').textContent=`${found} / ${area.items.length} 발견`;
    $('explorationRemaining').textContent=remaining ? `이 지역에서 ${remaining}개를 더 발견할 수 있습니다.` : '이 지역의 수집품을 모두 발견했습니다.';
    $('exploreSelectedArea').disabled=remaining===0;
    $('exploreSelectedArea').textContent=remaining ? '주변을 수색한다 →' : '수집 완료';
    const last=(data.exploration.lastFinds || []).find(entry=>entry.areaId===area.id || (!entry.areaId && entry.area===area.name));
    const item=last ? area.items.find(entry=>entry.id===last.id) : null;
    const result=$('explorationResult');
    result.innerHTML='';
    const label=document.createElement('span'); label.className='mini-label'; label.textContent='EXPLORATION REPORT'; result.append(label);
    if(item){
      const heading=document.createElement('strong'); heading.textContent=`최근 발견: ${item.name}`;
      const lore=document.createElement('p'); lore.textContent=`${item.lore} · 보상 ${item.stat} +${item.amount}`;
      result.append(heading,lore);
    } else {
      const heading=document.createElement('strong'); heading.textContent='아직 이 지역에서 발견한 수집품이 없습니다.';
      const hint=document.createElement('p'); hint.textContent='「주변을 수색한다」를 누르면 이 지역의 미발견 수집품 중 하나를 찾습니다.';
      result.append(heading,hint);
    }
  }
  function exploreSelectedArea() {
    exploreArea(selectedAreaId);
  }
  function exploreArea(areaId) {
    const area=EXPLORATION_AREAS.find(entry=>entry.id===areaId); if(!area)return;
    const collected=data.exploration.collected;
    const candidates=area.items.filter(item=>!collected.includes(item.id));
    if(!candidates.length){showToast('이 지역의 수집품을 모두 발견했습니다.');return;}
    const item=candidates[Math.floor(Math.random()*candidates.length)];
    collected.push(item.id);
    if(!data.exploration.visitedAreas.includes(areaId)) data.exploration.visitedAreas.push(areaId);
    data.exploration.lastFinds.unshift({id:item.id,area:area.name,areaId,foundAt:new Date().toISOString()});
    data.exploration.lastFinds=data.exploration.lastFinds.slice(0,40);
    const before=Number(data.stats[item.stat]||0); data.stats[item.stat]=clamp(before+item.amount,0,100);
    const actualGain=data.stats[item.stat]-before;
    renderExploration(); saveData(`${item.name} 발견! ${item.stat} +${actualGain}`);
    $('recordCollectionSummary').textContent=`수집품 ${data.exploration.collected.length} / 20 · 탐험 지역 ${data.exploration.visitedAreas.length} / 5`;
    showToast(`${item.name} 발견 · ${item.stat} +${actualGain}`);
  }
  $('exploreSelectedArea').addEventListener('click',exploreSelectedArea);
  function renderCollectionGallery() {
    const host=$('collectionGallery'); host.innerHTML='';
    const allItems = EXPLORATION_AREAS.flatMap(area=>area.items);
    const found = (data.exploration.lastFinds || []).map(entry=>({entry,item:allItems.find(item=>item.id===entry.id)})).filter(row=>row.item);
    const shownIds = new Set(found.map(row=>row.item.id));
    (data.exploration.collected || []).forEach(id=>{
      if (!shownIds.has(id)) {
        const item=allItems.find(candidate=>candidate.id===id);
        const area=EXPLORATION_AREAS.find(candidate=>candidate.items.some(entry=>entry.id===id));
        if(item && area) found.push({entry:{id,area:area.name,foundAt:''},item});
      }
    });
    if(!found.length){ const empty=document.createElement('div'); empty.className='empty-state'; empty.innerHTML='<div class="empty-icon">✧</div><h3>아직 발견한 수집품이 없습니다.</h3><p>탐험 지역에서 수집품을 찾아 도감을 채워보세요.</p>'; host.append(empty); return; }
    found.forEach(({entry,item})=>{
      const card=document.createElement('article'); card.className='card collection-item-card';
      const icon=document.createElement('span'); icon.className='collection-item-icon'; icon.textContent='✧';
      const title=document.createElement('h3'); title.textContent=item.name;
      const area=document.createElement('span'); area.className='mini-label'; area.textContent=entry.area;
      const lore=document.createElement('p'); lore.textContent=item.lore;
      const reward=document.createElement('b'); reward.textContent=`${item.stat} +${item.amount}`;
      card.append(icon,area,title,lore,reward); host.append(card);
    });
  }

  $('exportData').addEventListener('click',()=>{
    const blob=new Blob([JSON.stringify({app:'ALKEARS_PORTAL',version:1,exportedAt:new Date().toISOString(),data},null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=`alkears-student-data-${new Date().toISOString().slice(0,10)}.json`; a.click(); URL.revokeObjectURL(url); $('backupMessage').textContent='백업 파일을 다운로드했습니다.';
  });
  $('importFile').addEventListener('change',async e=>{
    const file=e.target.files?.[0]; if(!file)return;
    try{
      const parsed=JSON.parse(await file.text()); const incoming=parsed.data || parsed;
      if(!incoming || typeof incoming!=='object' || !incoming.profile || !incoming.stats || !Array.isArray(incoming.characters)) throw new Error('형식이 올바르지 않습니다.');
      if(!confirm('현재 포털 데이터를 가져온 백업 내용으로 교체할까요?')) return;
      const base=defaultData(); data={...base,...incoming,profile:{...base.profile,...incoming.profile},stats:{...base.stats,...incoming.stats},battle:{...base.battle,...incoming.battle,history:Array.isArray(incoming.battle?.history)?incoming.battle.history:[]},exploration:{...base.exploration,...(incoming.exploration||{}),collected:Array.isArray(incoming.exploration?.collected)?incoming.exploration.collected:[],visitedAreas:Array.isArray(incoming.exploration?.visitedAreas)?incoming.exploration.visitedAreas:[],lastFinds:Array.isArray(incoming.exploration?.lastFinds)?incoming.exploration.lastFinds:[]},characters:incoming.characters};
      saveData('백업 데이터를 복원했습니다.'); $('backupMessage').textContent='백업 데이터를 성공적으로 복원했습니다.';
    }catch(err){$('backupMessage').textContent='가져오기에 실패했습니다. 알케어스 포털에서 내려받은 JSON 파일인지 확인해주세요.';}
    e.target.value='';
  });
  $('resetAll').addEventListener('click',()=>{
    if(!confirm('정말 모든 포털 데이터를 삭제할까요? 이 작업은 되돌릴 수 없습니다. 먼저 JSON 백업을 권장합니다.'))return;
    data=defaultData(); localStorage.removeItem(STORAGE_KEY); saveData('모든 포털 데이터를 초기화했습니다.'); navigate('home');
  });

  function renderAll(){renderHome(); if($('view-records').classList.contains('active'))renderRecords(); if($('view-characters').classList.contains('active'))renderCharacters(); if($('view-battle').classList.contains('active')){renderBattleSetup();renderBattleHistory();} if($('view-exploration').classList.contains('active'))renderExploration();}
  renderAll();
})();
