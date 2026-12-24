// 채용 공고 디자인 템플릿 (레드 그리드 / 제어반 / 오피스 투어). 남색 디자인은 HTML 본문에 있다.
// PNG 저장에 쓰는 html2canvas는 object-fit·글자 그라데이션·SVG 안의 웹폰트를 못 그리므로,
// 사진은 photo()로, 글자는 항상 HTML로 그린다.
(function () {
  const CSS = `
.pt{width:840px;overflow:hidden;position:relative}
.pt *{margin:0;padding:0}.pt ul,.pt ol{list-style:none}
.pt .pre{white-space:pre-line}.pt .lead{text-wrap:balance}.pt .ph{overflow:hidden;position:relative}
.pt .tags{display:flex;flex-wrap:wrap;gap:8px}.pt .tags span{font-size:15px;font-weight:700;padding:7px 14px;letter-spacing:.01em}

.pt.r{background:#fff;color:#151515;font-family:Pretendard,sans-serif}
.r .top{position:relative;height:500px;background:#ED1C24;color:#fff}
.r .lg{position:absolute;left:0;top:0;width:210px;height:150px;background:#fff;display:flex;align-items:center;justify-content:center}.r .lg img{width:150px;display:block}
.r .sub{position:absolute;right:48px;top:52px;width:440px;font-size:21px;font-weight:600;line-height:1.5;text-align:right}
.r .yr{position:absolute;left:34px;right:0;bottom:-14px;line-height:1;font-weight:900;letter-spacing:-.07em;white-space:nowrap}
.r .mid{display:flex;height:380px}.r .sq{flex:0 0 210px;background:#FDB913;padding:0 20px 34px 48px;display:flex;align-items:flex-end;font-size:40px;font-weight:800;line-height:1.15;letter-spacing:-.03em}.r .mid .ph{flex:1}
.r .ttl{padding:52px 48px 62px}.r h1{line-height:1.06;font-weight:900;letter-spacing:-.06em}
.r .jh{font-size:28px;font-weight:800;letter-spacing:-.03em;color:#ED1C24;margin-top:22px}.r .tags{margin-top:20px}.r .tags span{background:#f0f0f0}
.r section{margin:0 48px;border-top:4px solid #151515;padding:30px 0 84px;display:grid;grid-template-columns:138px 582px;column-gap:24px}
.r h2{font-size:25px;font-weight:800;letter-spacing:-.03em;line-height:1.3}
.r .lead{font-size:44px;font-weight:800;line-height:1.24;letter-spacing:-.045em;margin-bottom:30px}
.r .txt{font-size:17px;line-height:1.8;color:#444}.r .ab{height:280px;margin-top:30px}
.r .bar{display:flex;align-items:center;gap:12px;height:52px;font-size:19px;font-weight:700}.r .bar span{flex:0 0 52px}.r .bar i{display:block;height:36px;background:#151515}.r .bar.on i{background:#ED1C24}.r .bar b{font-size:21px;font-weight:800;letter-spacing:-.02em;white-space:nowrap}
.r .wel{display:grid;grid-template-columns:1fr 1fr;column-gap:32px}.r .wel li{border-bottom:1px solid #cfcfcf;padding:22px 0}.r .wel li:nth-child(-n+2){padding-top:2px}
.r .wel b{display:block;font-size:24px;font-weight:800;letter-spacing:-.03em;margin-bottom:6px}.r .wel span{display:block;font-size:16px;line-height:1.5;color:#555}
.r .sh{border-top:4px solid #151515;margin:0 48px;padding:30px 0 28px}.r .space{margin:0 0 84px;display:grid;grid-template-columns:repeat(12,1fr);gap:6px}
.r .jobs>div+div{margin-top:44px;padding-top:40px;border-top:1px solid #cfcfcf}
.r .job{display:flex;justify-content:space-between;align-items:baseline;gap:20px;font-size:60px;font-weight:900;letter-spacing:-.05em;line-height:1.08;margin-bottom:14px}.r .job span{font-size:30px;color:#ED1C24;letter-spacing:-.02em;white-space:nowrap}
.r .meta{font-size:18px;font-weight:700;color:#555}.r .jd{display:grid;grid-template-columns:1.25fr 1fr;gap:32px;margin-top:18px}.r h3{font-size:17px;font-weight:800;margin-bottom:10px}.r .jd p{font-size:16.5px;line-height:1.75;color:#444;margin-bottom:22px}
.r .pro{display:grid;gap:6px}.r .pro li{min-height:150px;background:#f0f0f0;padding:18px;display:flex;flex-direction:column;justify-content:space-between;font-size:22px;font-weight:800;letter-spacing:-.03em}.r .pro b{font-size:44px;font-weight:900;line-height:1}.r .pro li.on{background:#FDB913}
.r footer{background:#ED1C24;color:#fff;padding:56px 48px 60px}.r .ah{font-size:40px;font-weight:800;line-height:1.3;letter-spacing:-.04em;margin-bottom:34px}.r footer small{font-size:19px;font-weight:700;display:block;margin-bottom:10px}
.r .d{font-weight:900;letter-spacing:-.055em;line-height:1.05}.r .m{margin-top:38px;padding-top:24px;border-top:4px solid #fff;display:flex;justify-content:space-between;gap:30px;font-size:26px;font-weight:800}.r .m span:last-child{text-align:right}

.pt.p{background:#D5D8D6;color:#16181A;font-family:"IBM Plex Sans KR",Pretendard,sans-serif}
.p .hero{position:relative;height:1100px;background:#FFC60B}
.p .lg{position:absolute;left:40px;top:36px;width:124px;height:82px;background:#fff;border-radius:6px;display:flex;align-items:center;justify-content:center}.p .lg img{width:104px;display:block}
.p .y{position:absolute;left:48px;top:142px;width:430px;font-weight:700;line-height:1.4;letter-spacing:-.03em;white-space:nowrap}
.p .tt{position:absolute;left:40px;top:206px;width:450px;height:770px;display:flex;flex-direction:column;justify-content:center}.p h1{font-family:"Black Han Sans",sans-serif;font-weight:400;line-height:.98;letter-spacing:-.03em}.p h1 div{white-space:nowrap}
.p .scr{position:absolute;right:40px;top:36px;width:308px;height:936px;background:#16181A;border-radius:18px;padding:16px 16px 74px}.p .scr .ph{width:276px;height:846px;border-radius:6px;background:#fff}.p .scr .no{display:flex;align-items:center;justify-content:center}.p .scr .no img{width:210px}
.p .lamps{position:absolute;left:0;width:308px;bottom:24px;display:flex;justify-content:center;gap:12px}.p .lamps i{width:24px;height:24px;border-radius:50%;border:4px solid #0c5228;background:#35C46A}
.p .haz{position:absolute;left:0;bottom:0;width:840px;height:92px}.p .haz svg{display:block}
.p .strip{background:#16181A;color:#fff;padding:26px 48px;letter-spacing:-.02em}.p .strip p{font-size:25px;font-weight:600;line-height:1.45}.p .strip .jh{color:#FFC60B;font-weight:700}.p .tags span{border-radius:5px;background:#dfe2df;color:#16181A}.p .strip .tags{margin:14px 0 4px}
.p section{margin:28px 28px 0;background:#F2F3F1;border-radius:14px;padding:0 36px 44px}
.p h2{display:inline-block;background:#16181A;color:#fff;font-size:21px;font-weight:600;line-height:1.5;letter-spacing:-.02em;padding:12px 22px 13px;border-radius:0 0 8px 8px;margin-bottom:34px}
.p .lead{font-family:"Black Han Sans",sans-serif;font-size:45px;line-height:1.25;letter-spacing:-.02em;margin-bottom:24px}.p .txt{font-size:17px;line-height:1.8;color:#3c4043}.p section .tags{margin-top:24px}.p .ab{height:280px;margin-top:28px;border-radius:8px}
.p .gauge{display:flex;gap:14px;align-items:flex-end}.p .gauge li{flex:1;text-align:center;font-weight:700;font-size:19px}.p .cells{margin:10px 0 12px}.p .cells i{display:block;height:14px;margin-top:5px;border-radius:2px;background:#16181A}.p .gauge .on i{background:#ED1C24}.p .gauge b{font-size:25px;letter-spacing:-.03em}
.p .btns{display:grid;grid-template-columns:repeat(3,1fr);gap:34px 18px}.p .btns li{text-align:center}.p .btns .b{width:104px;height:104px;border-radius:50%;margin:0 auto 16px;background:#b9bdba;padding:9px}.p .btns .b i{display:flex;width:86px;height:86px;border-radius:50%;align-items:center;justify-content:center;border:4px solid rgba(0,0,0,.18)}.p .btns b{display:block;font-size:21px;font-weight:700;letter-spacing:-.03em;margin-bottom:4px}.p .btns span{font-size:15.5px;color:#4a4f52;line-height:1.5;display:block}
.p .cam{display:grid;grid-template-columns:1fr 1fr;gap:14px;background:#16181A;padding:14px;border-radius:12px}.p .cam .ph{height:236px;border-radius:5px}.p .cam .w{grid-column:span 2;height:380px}
.p table{width:100%;border-collapse:collapse;border:3px solid #16181A;font-size:16.5px;line-height:1.75;margin-bottom:22px}.p table:last-child{margin-bottom:0}.p th,.p td{border:2px solid #16181A;padding:16px 20px;text-align:left;vertical-align:top}.p th{width:140px;font-weight:700;background:#dfe2df}.p td.t{vertical-align:middle}.p td.t div{font-family:"Black Han Sans",sans-serif;font-size:46px;line-height:1.15}.p td.n{font-size:28px;font-weight:700;width:140px;text-align:center;vertical-align:middle}
.p .lad{position:relative;display:flex;padding:0 5px 34px}.p .lad .rail{position:absolute;top:0;bottom:0;width:5px;background:#16181A}.p .lad li{flex:1;text-align:center;font-size:23px;font-weight:700;letter-spacing:-.02em;padding-top:34px}.p .lad .rung{display:flex;align-items:center;height:74px;margin-bottom:12px}.p .lad .w{flex:1;height:5px;background:#16181A}.p .lad .c{width:42px;height:66px;border:solid #16181A;border-width:0 5px}.p .lad .o{width:74px;height:74px;border-radius:50%;border:5px solid #16181A;background:#35C46A}
.p footer{margin-top:28px;background:#FFC60B;padding:44px 48px 50px}.p .ah{font-family:"Black Han Sans",sans-serif;font-size:42px;line-height:1.3;margin-bottom:26px}.p .fr{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:22px}.p footer small{display:block;font-size:19px;font-weight:700;margin-bottom:8px}.p .d{font-family:"Black Han Sans",sans-serif;line-height:1.1;letter-spacing:-.02em}.p .m{background:#16181A;color:#fff;border-radius:10px;padding:18px 24px;font-size:22px;font-weight:700}

.pt.o{background:#fff;color:#14342A;font-family:Pretendard,sans-serif}
.o h1,.o h2,.o .lead,.o .d,.o .job,.o .ah{font-family:Hahmlet,Pretendard,serif}
.o .hero{background:#F1F3F7}.o .c{padding:54px 40px 26px;min-height:450px;text-align:center}.o .c.no{padding-bottom:84px}.o .c>img{height:92px;margin:0 auto 18px;display:block}.o .y{font-size:34px;font-weight:700;line-height:1.35;letter-spacing:-.03em;margin-bottom:8px}.o h1{font-weight:800;line-height:1.16;letter-spacing:-.075em}.o .s{font-size:23px;font-weight:600;line-height:1.5;margin-top:18px;letter-spacing:-.02em}
.o .jh{display:inline-block;margin-top:20px;background:#14523B;color:#fff;border-radius:100px;padding:12px 28px;font-size:20px;font-weight:700;letter-spacing:-.02em}.o .tags{justify-content:center;margin-top:18px}.o .tags span{background:#fff;border-radius:100px}
.o .im{position:relative;height:690px}.o .im .ph{height:690px}.o .fade{position:absolute;left:0;top:0;width:840px;height:212px;background:linear-gradient(180deg,rgba(241,243,247,1) 0%,rgba(241,243,247,0) 100%)}
.o .about{background:#14523B;color:#fff;padding:84px 64px 80px}.o h2{font-size:44px;font-weight:700;line-height:1.35;letter-spacing:-.05em}.o .about h2{font-size:28px;color:#FFD43A;margin-bottom:18px}.o .lead{font-size:50px;font-weight:700;line-height:1.34;letter-spacing:-.065em;margin-bottom:36px}.o .txt{font-size:17.5px;line-height:1.85;color:#DCE9E2}.o .about .tags{justify-content:flex-start;margin-top:28px}.o .about .tags span{background:#FFD43A;color:#14342A}.o .ab{height:320px}
.o .gr{background:#FFD43A;padding:64px 64px 52px}.o .cht{position:relative;height:330px;margin-top:8px}.o .cht svg{position:absolute;left:0;top:0;display:block}.o .cht b,.o .cht span{position:absolute;width:150px;text-align:center;white-space:nowrap;line-height:1.2}.o .cht b{font-size:22px;font-weight:800}.o .cht b.on{font-size:34px;color:#B8321C}.o .cht span{font-size:19px;font-weight:800;top:300px}
.o .wh{padding:80px 64px 34px}.o .row{display:flex;min-height:280px}.o .row .ph{flex:0 0 420px;height:280px}.o .t{flex:1;padding:30px 44px;display:flex;flex-direction:column;justify-content:center;gap:22px}.o .row.f .t{flex-direction:row;padding:24px 64px;gap:40px;align-items:center}.o .row.f{min-height:120px}.o .row.f .t div{flex:1}.o .t b{display:block;font-size:27px;font-weight:800;letter-spacing:-.04em;margin-bottom:4px}.o .t span{display:block;font-size:17px;line-height:1.5;color:#3f5a50}
.o .jobs{background:#EEF3F0;padding:80px 64px}.o .jobs h2{font-size:28px;margin-bottom:14px}.o .jobs>div+div{margin-top:40px;padding-top:40px;border-top:2px solid #cddad3}.o .job{font-size:70px;font-weight:800;letter-spacing:-.07em;line-height:1.15}.o .job span{font-size:30px;font-weight:700;letter-spacing:-.03em;color:#C23A22;margin-left:20px;white-space:nowrap}.o .meta{font-size:19px;font-weight:700;margin-top:8px}.o .jd{display:grid;grid-template-columns:1.2fr 1fr;gap:40px;margin-top:28px}.o h3{font-size:19px;font-weight:800;margin-bottom:10px}.o .jd p{font-size:17px;line-height:1.8;color:#38524A;margin-bottom:22px}
.o .pro{padding:80px 64px}.o .pro ol{display:flex;margin-top:32px}.o .pro li{flex:1;text-align:center;font-size:23px;font-weight:800;line-height:1.35;letter-spacing:-.03em;position:relative}.o .pro i{position:absolute;left:50%;top:33px;width:100%;height:4px;background:#14523B}.o .pro b{position:relative;z-index:1;display:flex;width:70px;height:70px;border-radius:50%;margin:0 auto 16px;background:#fff;border:4px solid #14523B;align-items:center;justify-content:center;font-size:27px}.o .pro li.on b{background:#FFD43A}
.o footer{background:#14523B;color:#fff;padding:64px;text-align:center}.o .ah{font-size:40px;font-weight:700;line-height:1.4;letter-spacing:-.05em;margin-bottom:30px}.o footer small{display:block;font-size:20px;font-weight:700;color:#FFD43A}.o .d{font-weight:800;letter-spacing:-.06em;line-height:1.25;margin:6px 0 26px}.o .m{display:inline-block;background:#FFD43A;color:#14342A;border-radius:40px;padding:16px 38px;font-size:24px;font-weight:800;letter-spacing:-.02em}
`;
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  const ICONS = [
    'M5.8 8a3.200 3.200 0 1 0 6.400 0a3.200 3.200 0 1 0-6.400 0M14.600 9.500a2.400 2.400 0 1 0 4.800 0a2.400 2.400 0 1 0-4.800 0M3 19c0-3.600 2.600-6 6-6s6 2.400 6 6M16 14c3 0 5 1.800 5 4.500',
    'M9 4h6l-1.500 3.500h-3zM10.500 7.500C7 9.500 5 12.500 5 15.500 5 19 8 20 12 20s7-1 7-4.500c0-3-2-6-5.500-8',
    'M4 5.500h16v14.500H4zM4 10h16M8.500 3v4M15.500 3v4',
    'M4 12h16c0 4.500-3.500 7.500-8 7.500S4 16.500 4 12zM9 8.500V5M12 8.500V4M15 8.500V5',
    'M12 7c-2-1.600-4.500-2-8-2v13c3.500 0 6 .4 8 2 2-1.600 4.500-2 8-2V5c-3.500 0-6 .4-8 2zM12 7v13',
    'M7 4h10v4.500a5 5 0 0 1-10 0zM7 5.500H4c0 3 1 4.500 3.300 4.700M17 5.500h3c0 3-1 4.500-3.300 4.700M12 13.500V17M8.500 20h7',
  ];
  const LAMPS = [['#35C46A', '#0b2d18'], ['#FFC60B', '#16181A'], ['#2F7FE0', '#fff'], ['#ED1C24', '#fff'], ['#ffffff', '#16181A'], ['#16181A', '#FFC60B']];
  const LOGO = 'assets/ieg-logo.png';

  // 글자 폭을 어림해 maxW 안에 한 줄로 들어가는 크기를 구한다 (여러 줄이면 가장 긴 줄 기준).
  function fit(text, maxW, max, min, ls) {
    const w = Math.max(1, ...String(text || '').split('\n').map(line => [...line].reduce((a, c) =>
      a + (/[\u3131-\uD7A3]/.test(c) ? 0.92 : c === ' ' ? 0.25 : /[.,'!|:]/.test(c) ? 0.3 : 0.65) - ls, 0)));
    return Math.max(min, Math.min(max, Math.floor(maxW / w)));
  }
  // 매출 막대 비율(0~1). 숫자가 아닌 값이 있으면 순서대로 커지게 그린다.
  function ratios(items) {
    const v = items.map(r => parseFloat(String(r.pct == null ? '' : r.pct).replace(/[^\d.-]/g, '')));
    const max = Math.max(...v);
    if (v.some(x => !Number.isFinite(x)) || !(max > 0)) return v.map((_, i) => (i + 1) / v.length);
    return v.map(x => Math.max(0, x) / max);
  }

  window.IEG_DESIGNS = {
    list: [
      { id: 'navy', name: '남색', colors: ['#0B1030', '#3B7CFF', '#DFE9FF'] },
      { id: 'red', name: '레드 그리드', colors: ['#ED1C24', '#FDB913', '#151515'] },
      { id: 'panel', name: '제어반', colors: ['#FFC60B', '#16181A', '#D5D8D6'] },
      { id: 'office', name: '오피스 투어', colors: ['#14523B', '#FFD43A', '#F1F3F7'] },
    ],
    // 기본 제공 사진이 각 틀에서 잘 보이는 위치
    fit: { red: { heroImg: { y: 42 } }, panel: { heroImg: { x: 66 } }, office: { heroImg: { x: 85 } } },

    render(id, d, { h, photo }) {
      const e = (tag, cls, ...ch) => h(tag, typeof cls === 'string' ? { className: cls } : cls, ...ch);
      const list = s => (s || '').split(',').map(x => x.trim()).filter(Boolean);
      const tags = s => list(s).length ? e('div', 'tags', ...list(s).map(t => e('span', null, t))) : null;
      const ph = (k, cls, st) => d[k] ? h('div', { className: 'ph ' + (cls || ''), style: st }, photo(k)) : null;
      const logo = () => h('img', { src: LOGO, alt: 'IEG' });
      const ws = ['workspaceImg1', 'workspaceImg2', 'workspaceImg3', 'workspaceImg4'].filter(k => d[k]);
      const meta = j => { const t = [j.empType, j.career, j.edu, j.location].filter(Boolean).join(' · '); return t ? e('div', 'meta', t) : null; };
      const block = (t, v) => v ? e('div', null, e('h3', null, t), e('p', 'pre', v)) : null;
      const detail = j => e('div', 'jd', e('div', null, block('업무내용', j.duties)), e('div', null, block('자격 요건', j.require), block('우대 사항', j.prefer)));
      const rs = ratios(d.revenue), last = d.revenue.length - 1, n = d.steps.length;
      // 따옴표로 묶은 짧은 표현은 줄 중간에서 끊지 않는다
      const lead = e('p', 'lead', ...(d.aboutHeadline || '').split(/('[^']{1,14}')/).map(t => t[0] === "'" ? h('span', { style: { whiteSpace: 'nowrap' } }, t) : t));
      const ah = d.applyHeadline ? e('div', 'ah pre', d.applyHeadline) : null;

      if (id === 'red') {
        const m = (d.recruitLabel || '').match(/(\d{4})\s*년?\s*(.*)/);
        const big = m ? m[1] : (d.recruitLabel || ''), rest = m ? ((d.recruitLabel.slice(0, m.index) + ' ' + m[2]).trim()) : '';
        const spans = { 1: [12], 2: [7, 5], 3: [12, 6, 6], 4: [7, 5, 5, 7] }[ws.length];
        return e('div', 'pt r',
          e('div', 'top', e('div', 'lg', logo()), e('p', 'sub', d.heroSub), h('div', { className: 'yr', style: { fontSize: fit(big, 780, 336, 60, 0.07) } }, big)),
          d.heroImg ? e('div', 'mid', e('div', 'sq', rest), ph('heroImg')) : rest ? h('div', { className: 'mid', style: { height: 130 } }, h('div', { className: 'sq', style: { flex: 1 } }, rest)) : null,
          e('div', 'ttl', h('h1', { className: 'pre', style: { fontSize: fit(d.mainTitle, 744, 126, 60, 0.06) } }, d.mainTitle), d.jobHeadline ? e('div', 'jh', d.jobHeadline) : null, tags(d.heroTags)),
          e('section', null, e('h2', null, d.aboutTab), e('div', null, lead, e('p', 'txt pre', d.aboutBody), tags(d.bizKeywords), ph('aboutImg', 'ab'))),
          d.revenue.length ? e('section', null, e('h2', null, d.growthHeadline), e('div', null, ...d.revenue.map((r, i) =>
            e('div', 'bar' + (i === last ? ' on' : ''), e('span', null, r.year), h('i', { style: { width: Math.max(3, rs[i] * 410) } }), e('b', null, r.pct))))) : null,
          e('section', null, e('h2', null, d.welfareTab), e('ul', 'wel', ...d.welfare.map(w => e('li', null, e('b', null, w.name), e('span', null, w.desc))))),
          ws.length ? e('h2', 'sh', d.workspaceTab) : null,
          ws.length ? e('div', 'space', ...ws.map((k, i) => ph(k, '', { gridColumn: 'span ' + spans[i], height: spans[i] === 12 ? 440 : spans[i] === 6 ? 300 : i < 2 ? 350 : 250 }))) : null,
          d.jobs.length ? e('section', null, e('h2', null, d.positionsTab), e('div', 'jobs', ...d.jobs.map(j => e('div', null, e('div', 'job', j.title, e('span', null, j.headcount)), meta(j), detail(j))))) : null,
          n ? e('section', null, e('h2', null, d.processHeadline), h('ol', { className: 'pro', style: { gridTemplateColumns: `repeat(${Math.min(n, 4)},1fr)` } }, ...d.steps.map((s, i) => e('li', i === n - 1 ? 'on' : '', e('b', null, i + 1), s.name)))) : null,
          e('footer', null, ah,
            d.applyPeriod ? e('small', null, '지원 기간') : null, d.applyPeriod ? h('div', { className: 'd', style: { fontSize: fit(d.applyPeriod, 744, 86, 40, 0.055) } }, d.applyPeriod) : null,
            d.applyMethod ? e('div', 'm', e('span', null, '지원 방법'), e('span', null, d.applyMethod)) : null));
      }

      if (id === 'panel') {
        // 세로로 쌓는 타이틀: 입력한 줄 그대로와 단어마다 줄바꿈 중 글자가 더 커지는 쪽
        const sizeOf = ls => Math.min(fit(ls.join('\n'), 456, 262, 36, 0.03), Math.floor(760 / Math.max(1, ls.length)));
        const asTyped = (d.mainTitle || '').split('\n').filter(Boolean), byWord = (d.mainTitle || '').split(/\s+/).filter(Boolean);
        const lines = sizeOf(byWord) > sizeOf(asTyped) ? byWord : asTyped, size = sizeOf(lines);
        const stripes = []; for (let x = -92; x < 840; x += 92) stripes.push(`M${x} 92L${x + 92} 0h46L${x + 46} 92z`);
        const row = (t, v) => v ? e('tr', null, e('th', null, t), h('td', { colSpan: 2, className: 'pre' }, v)) : null;
        const sec = (t, ...ch) => e('section', null, e('h2', null, t), ...ch);
        return e('div', 'pt p',
          e('div', 'hero', e('div', 'lg', logo()), h('p', { className: 'y', style: { fontSize: fit(d.recruitLabel, 430, 38, 18, 0.03) } }, d.recruitLabel),
            e('div', 'tt', h('h1', { style: { fontSize: size } }, ...lines.map(l => e('div', null, l)))),
            e('div', 'scr', ph('heroImg') || e('div', 'ph no', logo()), e('div', 'lamps', e('i', null), h('i', { style: { background: '#FFC60B', borderColor: '#7a5c00' } }), h('i', { style: { background: '#ED1C24', borderColor: '#6b0c10' } }))),
            // SVG 자체에 위치를 주면 저장본에서 사라지므로 감싸는 div에 준다
            e('div', 'haz', h('svg', { width: 840, height: 92, viewBox: '0 0 840 92' }, h('rect', { width: 840, height: 92, fill: '#16181A' }), h('path', { d: stripes.join(''), fill: '#FFC60B' })))),
          e('div', 'strip', e('p', null, d.heroSub), d.jobHeadline ? e('p', 'jh', d.jobHeadline) : null, tags(d.heroTags)),
          sec(d.aboutTab, lead, e('p', 'txt pre', d.aboutBody), tags(d.bizKeywords), ph('aboutImg', 'ab')),
          d.revenue.length ? sec(d.growthHeadline, e('ul', 'gauge', ...d.revenue.map((r, i) => e('li', i === last ? 'on' : '', e('b', null, r.pct),
            e('div', 'cells', ...Array.from({ length: Math.max(1, Math.round(rs[i] * 16)) }, () => e('i', null))), r.year)))) : null,
          sec(d.welfareTab, e('ul', 'btns', ...d.welfare.map((w, i) => e('li', null, e('div', 'b', h('i', { style: { background: LAMPS[i % 6][0] } },
            h('svg', { width: 44, height: 44, viewBox: '0 0 24 24', fill: 'none', stroke: LAMPS[i % 6][1], strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }, h('path', { d: ICONS[i % 6] })))),
            e('b', null, w.name), e('span', null, w.desc))))),
          ws.length ? sec(d.workspaceTab, e('div', 'cam', ...ws.map((k, i) => ph(k, ws.length % 2 && !i ? 'w' : '')))) : null,
          d.jobs.length ? sec(d.positionsTab, ...d.jobs.map(j => e('table', null, e('tbody', null,
            e('tr', null, e('th', null, '모집부문'), e('td', 't', e('div', null, j.title), meta(j)), e('td', 'n', j.headcount)),
            row('업무내용', j.duties), row('자격 요건', j.require), row('우대 사항', j.prefer))))) : null,
          // 전형 절차는 PLC 래더 다이어그램: 접점(전형)을 지나 출력 코일(마지막 단계)로
          n ? sec(d.processHeadline, e('ol', 'lad', h('div', { className: 'rail', style: { left: 0 } }), h('div', { className: 'rail', style: { right: 0 } }),
            ...d.steps.map((s, i) => e('li', null, e('div', 'rung', e('div', 'w'), e('div', i === n - 1 ? 'o' : 'c'), e('div', 'w')), s.name)))) : null,
          e('footer', null, ah, e('div', 'fr',
            d.applyPeriod ? e('div', null, e('small', null, '지원 기간'), h('div', { className: 'd', style: { fontSize: fit(d.applyPeriod, 580, 61, 32, 0.02) } }, d.applyPeriod)) : null,
            d.applyMethod ? e('div', 'm', d.applyMethod) : null)));
      }

      // office
      const c = d.revenue.length, X = d.revenue.map((_, i) => c === 1 ? 356 : 60 + i * 592 / (c - 1)), Y = rs.map(r => 290 - r * 220);
      const line = 'M' + X.map((x, i) => `${x.toFixed(1)} ${Y[i].toFixed(1)}`).join('L');
      const rest = ws.slice(1), rows = [];
      for (let i = 0; i < d.welfare.length; i += 2) rows.push(d.welfare.slice(i, i + 2));
      return e('div', 'pt o',
        e('div', 'hero', e('div', 'c' + (d.heroImg ? '' : ' no'), logo(), e('p', 'y', d.recruitLabel),
          h('h1', { className: 'pre', style: { fontSize: fit(d.mainTitle, 725, 124, 56, 0.04) } }, d.mainTitle), e('p', 's', d.heroSub),
          d.jobHeadline ? e('div', 'jh', d.jobHeadline) : null, tags(d.heroTags)),
          d.heroImg ? e('div', 'im', ph('heroImg'), e('div', 'fade')) : null),
        e('div', 'about', e('h2', null, d.aboutTab), lead, e('p', 'txt pre', d.aboutBody), tags(d.bizKeywords)),
        ph('aboutImg', 'ab'),
        c ? e('div', 'gr', e('h2', null, d.growthHeadline), e('div', 'cht',
          h('svg', { width: 712, height: 330, viewBox: '0 0 712 330' },
            h('path', { d: `${line}L${X[c - 1]} 292L${X[0]} 292Z`, fill: '#FFEDA6' }),
            h('path', { d: 'M20 292H692', stroke: '#14523B', strokeWidth: 2, fill: 'none' }),
            h('path', { d: line, stroke: '#14523B', strokeWidth: 6, strokeLinejoin: 'round', strokeLinecap: 'round', fill: 'none' }),
            ...X.map((x, i) => h('circle', { cx: x, cy: Y[i], r: i === last ? 12 : 8, fill: i === last ? '#D9442B' : '#14523B' }))),
          ...d.revenue.map((r, i) => h('b', { className: i === last ? 'on' : '', style: { left: X[i] - 75 - (i && i !== last ? 16 : 0), top: Y[i] - (i === last ? 58 : 44) } }, r.pct)),
          ...d.revenue.map((r, i) => h('span', { style: { left: X[i] - 75 } }, r.year)))) : null,
        e('div', 'wh', e('h2', null, d.welfareTab)),
        ...rows.map((g, i) => {
          const t = e('div', 't', ...g.map(w => e('div', null, e('b', null, w.name), e('span', null, w.desc))));
          const p = rest[i] ? ph(rest[i]) : null;
          return e('div', 'row' + (p ? '' : ' f'), ...(i % 2 ? [t, p] : [p, t]));
        }),
        ws.length ? e('div', 'wh', e('h2', null, d.workspaceTab)) : h('div', { style: { height: 60 } }),
        ws.length ? ph(ws[0], '', { height: 470 }) : null,
        d.jobs.length ? e('div', 'jobs', e('h2', null, d.positionsTab), ...d.jobs.map(j => e('div', null, e('div', 'job', j.title, e('span', null, j.headcount)), meta(j), detail(j)))) : null,
        n ? e('div', 'pro', e('h2', null, d.processHeadline), e('ol', null, ...d.steps.map((s, i) => e('li', i === n - 1 ? 'on' : '', i < n - 1 ? e('i', null) : null, e('b', null, i + 1), s.name)))) : null,
        e('footer', null, ah, d.applyPeriod ? e('small', null, '지원 기간') : null,
          d.applyPeriod ? h('div', { className: 'd', style: { fontSize: fit(d.applyPeriod, 712, 66, 36, 0.05) } }, d.applyPeriod) : null, d.applyMethod ? e('div', 'm', d.applyMethod) : null));
    },
  };
})();
