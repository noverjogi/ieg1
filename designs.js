// 채용 공고 디자인 템플릿 (스카이 / 시네마 / 웜 베이지). 기본(남색) 디자인은 HTML 본문에 있다.
// PNG 저장에 쓰는 html2canvas는 object-fit·글자 그라데이션·blur를 못 그리므로,
// 사진은 photo()로 넣고 글자는 단색으로만 쓴다.
(function () {
  const CSS = `
.pt{width:840px;overflow:hidden;position:relative;font-family:Pretendard,sans-serif}
.pt *{margin:0;padding:0}.pt ul,.pt ol{list-style:none}.pt img{display:block}
.pt .pre{white-space:pre-line}.pt .nw{white-space:nowrap}.pt .bal{text-wrap:balance}.pt .ph{overflow:hidden;position:relative}
.pt .tags{display:flex;flex-wrap:wrap;gap:8px}.pt .tags span{font-size:16px;font-weight:600;padding:8px 15px;border-radius:6px}
.pt .mos{display:grid}.pt .mos>div{display:flex}
.pt .txt{white-space:pre-line;font-size:18px;line-height:1.85;letter-spacing:-.015em}

.pa{background:#fff;color:#1b1b1d}
.pa .hero{position:relative;height:1240px;background:#EDF0F5}
.pa .im{position:absolute;left:0;top:540px;width:840px;height:700px}.pa .im .ph{height:700px}
.pa .fade{position:absolute;left:0;top:0;width:840px;height:90px;background:linear-gradient(180deg,rgba(237,240,245,1) 0%,rgba(237,240,245,0) 100%)}
.pa .top{position:relative;padding:48px 56px 0;display:flex;justify-content:space-between;align-items:center}.pa .top img{height:66px;margin-left:-6px}
.pa .yr{font-size:26px;font-weight:700;letter-spacing:-.03em;color:#D3121A}
.pa h1{position:relative;padding:52px 52px 0;line-height:1.1;font-weight:800;letter-spacing:-.06em}
.pa .s{position:relative;padding:26px 58px 0;font-size:24px;font-weight:500;color:#55595f;letter-spacing:-.025em}
.pa .hero .tags{position:relative;padding:20px 56px 0}.pa .tags span{background:#fff;color:#1b1b1d;border:1px solid #cfd4db}
.pa .info{background:#1b1b1d;color:#fff;padding:42px 56px 46px;display:flex;justify-content:space-between;gap:24px}.pa .info small{display:block;font-size:17px;color:#a9a9ad;font-weight:500;margin-bottom:10px}.pa .info b{font-weight:700;letter-spacing:-.03em;white-space:nowrap}
.pa section{padding:96px 56px 0}.pa h2{font-size:44px;line-height:1.3;font-weight:800;letter-spacing:-.045em}
.pa .lb{font-size:20px;font-weight:700;color:#D3121A;letter-spacing:-.02em;margin-bottom:16px}
.pa .txt{margin-top:30px;color:#4c4f54}.pa section .tags{margin-top:28px}.pa .ab{height:360px;margin-top:40px}
.pa .bars{display:flex;align-items:flex-end;gap:20px;margin-top:44px;border-bottom:2px solid #1b1b1d}.pa .bars li{flex:1}.pa .bars b{display:block;font-size:26px;font-weight:700;letter-spacing:-.03em;margin-bottom:12px;color:#6b6f75}.pa .bars i{display:block;background:#C9CED6}.pa .bars .on b{color:#D3121A;font-size:40px;font-weight:800;white-space:nowrap}.pa .bars .on i{background:#D3121A}
.pa .yrs{display:flex;gap:20px;margin-top:14px}.pa .yrs span{flex:1;font-size:18px;font-weight:600;color:#6b6f75}
.pa .wel{margin-top:32px;border-top:2px solid #1b1b1d}.pa .wel li{display:flex;align-items:baseline;gap:24px;padding:23px 0 24px;border-bottom:1px solid #dcdfe4}.pa .wel b{flex:0 0 250px;font-size:25px;font-weight:700;letter-spacing:-.035em}.pa .wel span{flex:1;font-size:19px;color:#4c4f54;letter-spacing:-.02em;line-height:1.5}
.pa .mos{margin:36px -56px 0}
.pa .job{margin-top:34px;border-top:2px solid #1b1b1d;padding-top:30px}.pa .jt{display:flex;justify-content:space-between;align-items:baseline;gap:20px;font-size:58px;font-weight:800;letter-spacing:-.055em;line-height:1.1}.pa .jt span{font-size:34px;color:#D3121A;white-space:nowrap;letter-spacing:-.03em}.pa .meta{margin-top:12px;font-size:18px;font-weight:600;color:#6b6f75}
.pa .jd{display:flex;gap:40px;margin-top:32px}.pa .jd>div{flex:1}.pa .jd>div:first-child{flex:1.25}.pa h3{font-size:19px;font-weight:700;margin-bottom:12px;letter-spacing:-.02em}.pa .jd p{font-size:18px;line-height:1.8;color:#4c4f54;letter-spacing:-.02em;margin-bottom:28px}
.pa .pro{display:flex;flex-wrap:wrap;margin-top:44px}.pa .pro li{position:relative;padding-right:10px;font-size:23px;font-weight:700;letter-spacing:-.035em;margin-bottom:24px}.pa .pro .ln{height:2px;background:#C9CED6;margin:10px -10px 26px 0}.pa .pro .dt{position:absolute;left:0;top:0;width:22px;height:22px;border-radius:50%;background:#1b1b1d;border:5px solid #fff}.pa .pro .on{color:#D3121A}.pa .pro .on .dt{background:#D3121A}.pa .pro .on .ln{background:#fff}
.pa footer{margin-top:84px;background:#1b1b1d;color:#fff;padding:72px 56px 80px}.pa .ah{font-size:40px;font-weight:800;line-height:1.3;letter-spacing:-.045em;margin-bottom:44px}.pa footer small{display:block;font-size:19px;color:#a9a9ad;font-weight:500;margin-bottom:12px}.pa .d{font-weight:800;letter-spacing:-.055em;line-height:1.1;white-space:nowrap}.pa .m{margin-top:40px;font-size:30px;font-weight:700;letter-spacing:-.03em}

.pb{background:#fff;color:#161719}
.pb .hero{position:relative;height:1120px;background:#1a1d21;color:#fff}.pb .hero .ph{height:1120px}
.pb .g{position:absolute;left:0;top:0;width:840px;height:1120px;background:linear-gradient(180deg,rgba(16,18,22,.18) 0%,rgba(16,18,22,.14) 28%,rgba(16,18,22,.8) 56%,rgba(16,18,22,.94) 100%)}
.pb .lg{position:absolute;left:56px;top:48px;background:#fff;border-radius:4px;padding:8px 12px}.pb .lg img{height:52px}
.pb .hb{position:absolute;left:56px;right:56px;bottom:56px}.pb .yr{font-size:32px;font-weight:700;letter-spacing:-.03em;color:#FF8A52}.pb h1{margin:14px 0 34px -5px;line-height:1.08;font-weight:800;letter-spacing:-.06em}
.pb .hr{display:flex;justify-content:space-between;align-items:flex-end;gap:30px;border-top:1px solid rgba(255,255,255,.4);padding-top:26px;font-size:22px;font-weight:600;letter-spacing:-.02em;line-height:1.5}.pb .hr p:first-child{max-width:380px}.pb .hr p:last-child{text-align:right}
.pb .hb .tags{margin:-12px 0 28px}.pb .tags span{background:#fff;color:#161719}.pb section .tags span{background:#EFF0F2}
.pb section{padding:88px 56px 0}.pb h2{font-size:38px;font-weight:800;letter-spacing:-.045em;line-height:1.3}
.pb .ls{border-top:3px solid #161719;margin-top:26px}
.pb .lead{font-size:32px;font-weight:700;letter-spacing:-.04em;line-height:1.4;padding-top:28px}.pb .txt{margin-top:22px;color:#4d5056}.pb section .tags{margin-top:26px}.pb .ab{height:360px;margin-top:36px}
.pb .k{display:flex;align-items:flex-end;justify-content:space-between;gap:18px;padding-top:26px}.pb .k b{display:block;font-size:34px;font-weight:700;letter-spacing:-.04em;line-height:1;color:#74777d}.pb .k span{display:block;font-size:18px;font-weight:600;color:#5f6268;margin-bottom:12px}.pb .k .on b{font-weight:800;color:#D94A12;letter-spacing:-.06em}
.pb .wel{display:grid;grid-template-columns:1fr 1fr;column-gap:40px}.pb .wel li{padding:26px 0;border-bottom:1px solid #d9dadc}.pb .wel b{display:block;font-size:25px;font-weight:700;letter-spacing:-.035em;margin-bottom:8px}.pb .wel span{display:block;font-size:18px;color:#5f6268;line-height:1.5;letter-spacing:-.02em}
.pb .mos{margin-top:30px}
.pb dl div{display:flex;padding:22px 0;border-bottom:1px solid #d9dadc;font-size:20px;line-height:1.7;letter-spacing:-.02em}.pb dl+dl{margin-top:44px}.pb dt{flex:0 0 170px;color:#5f6268;font-weight:500}.pb dd{flex:1;font-weight:600}.pb dd.big{font-size:32px;font-weight:800;line-height:1.1;letter-spacing:-.04em}
.pb .pro{display:grid;gap:36px 14px;margin-top:30px}.pb .pro li{border-top:3px solid #161719;padding-top:18px;font-size:24px;font-weight:700;letter-spacing:-.035em}.pb .pro span{display:block;font-size:18px;font-weight:600;color:#5f6268;margin-bottom:34px}.pb .pro .on{border-color:#D94A12;color:#D94A12}.pb .pro .on span{color:#D94A12}
.pb footer{margin-top:96px;background:#161719;color:#fff;padding:72px 56px 80px}.pb .ah{font-size:46px;font-weight:800;line-height:1.28;letter-spacing:-.05em;margin-bottom:44px}.pb footer div.r{display:flex;border-top:1px solid #4a4d52;padding:26px 0;align-items:baseline}.pb footer div.r:last-child{padding-bottom:0}.pb footer small{flex:0 0 170px;font-size:20px;font-weight:500;color:#a6a9ae}.pb footer b{font-size:36px;font-weight:800;letter-spacing:-.045em;line-height:1.2}

.pc{background:#EDE8E0;color:#3b3631;padding-bottom:56px}
.pc .lg{position:absolute;right:50px;top:46px}.pc .lg img{height:76px}
.pc h1{padding:60px 56px 0;line-height:1.17;font-weight:800;letter-spacing:-.055em;color:#6A5E52}.pc h1 em{font-style:normal;color:#D3121A;display:block}
.pc .s{padding:24px 60px 0;font-size:23px;font-weight:600;color:#6A5E52;letter-spacing:-.025em}.pc .hero .tags{padding:20px 58px 0}.pc .tags span{background:#fff;color:#6A5E52}
.pc .im{margin:48px 0 0 56px;height:560px;border-radius:28px 0 0 28px}.pc .im+.card{margin-top:-84px}.pc .no{height:56px}
.pc .card{position:relative;margin:24px 56px 0;background:#fff;border-radius:22px;padding:54px 48px 56px}
.pc h2{font-size:29px;font-weight:800;color:#D3121A;letter-spacing:-.04em;line-height:1.3}
.pc .kv{margin-top:20px;border-radius:14px;background:#D3121A;color:#fff;padding:34px 24px 36px;text-align:center;font-size:33px;line-height:1.4;font-weight:800;letter-spacing:-.04em}.pc .txt{margin-top:28px;color:#5b554e}.pc .card .tags{margin-top:24px}.pc .card .tags span{background:#F6F3EE}.pc .ab{height:320px;margin-top:32px;border-radius:14px}
.pc .gr{margin-top:12px}.pc .gr li{display:flex;align-items:center;margin-top:14px;font-size:19px;font-weight:600;color:#6A5E52}.pc .gr span{flex:0 0 70px}.pc .gr i{display:block;height:40px;border-radius:20px;background:#D9CFC2;margin-right:16px}.pc .gr b{font-size:22px;font-weight:700;letter-spacing:-.03em;white-space:nowrap}.pc .gr .on i{background:#D3121A}.pc .gr .on b{color:#D3121A;font-size:34px;font-weight:800}
.pc .w{margin-top:22px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px}.pc .w li{background:#F6F3EE;border-radius:14px;padding:30px 12px 28px;text-align:center}.pc .w b{display:block;font-size:22px;font-weight:800;letter-spacing:-.045em;margin-bottom:10px}.pc .w span{display:block;font-size:17px;line-height:1.5;color:#5b554e;letter-spacing:-.03em}
.pc .ws{padding:64px 56px 40px}.pc .mos{margin-top:22px}.pc .mos .ph{border-radius:16px}
.pc .job+.job{margin-top:44px;padding-top:40px;border-top:1px solid #E2DBD1}.pc .jt{display:flex;align-items:center;gap:16px;margin-top:20px;font-size:42px;font-weight:800;letter-spacing:-.05em;line-height:1.15}.pc .job+.job .jt{margin-top:0}.pc .jt span{font-size:21px;font-weight:700;background:#D3121A;color:#fff;border-radius:24px;padding:8px 18px;letter-spacing:-.02em;white-space:nowrap;line-height:1.2}.pc .meta{margin-top:10px;font-size:18px;font-weight:600;color:#6A5E52}
.pc .bx{margin-top:22px;background:#F6F3EE;border-radius:14px;padding:26px 28px 28px}.pc .two{display:flex;gap:12px}.pc .two .bx{flex:1;margin-top:12px}.pc h3{font-size:19px;font-weight:800;color:#6A5E52;margin-bottom:10px}.pc .bx p{font-size:18px;line-height:1.75;letter-spacing:-.02em}
.pc .pro{display:grid;gap:12px;margin-top:22px}.pc .pro li{border-radius:14px;background:#F6F3EE;padding:22px 8px 24px;text-align:center;font-size:21px;font-weight:800;letter-spacing:-.04em}.pc .pro span{display:block;font-size:17px;font-weight:700;color:#6A5E52;margin-bottom:8px}.pc .pro .on{background:#6A5E52;color:#fff}.pc .pro .on span{color:#fff}
.pc footer{margin:24px 56px 0;border-radius:22px;background:#D3121A;color:#fff;padding:54px 48px 58px;text-align:center}.pc .ah{font-size:36px;font-weight:800;line-height:1.35;letter-spacing:-.045em;margin-bottom:34px}.pc footer small{display:block;font-size:20px;font-weight:600;margin-bottom:12px}.pc .d{font-weight:800;letter-spacing:-.055em;line-height:1.1;white-space:nowrap}.pc .m{display:inline-block;margin-top:32px;background:#fff;color:#D3121A;border-radius:34px;padding:16px 38px;font-size:26px;font-weight:800;letter-spacing:-.035em;line-height:1.3}
`;
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: CSS }));

  const LOGO = 'assets/ieg-logo.png';
  // 기본 제공 근무 공간 사진의 가로/세로 비율. 직접 올린 사진은 4:3 칸에 넣는다.
  const RATIO = { 'assets/ieg-space1.jpg': 1.78, 'assets/ieg-space2.jpg': 1.33, 'assets/ieg-space3.jpg': 0.75, 'assets/ieg-space4.jpg': 1.35 };

  // 글자 폭을 어림해 maxW 안에 한 줄로 들어가는 크기를 구한다 (여러 줄이면 가장 긴 줄 기준).
  function fit(text, maxW, max, min, ls) {
    const w = Math.max(1, ...String(text || '').split('\n').map(line => [...line].reduce((a, c) =>
      a + (/[\u3131-\uD7A3]/.test(c) ? 0.92 : c === ' ' ? 0.25 : /[.,'!|:]/.test(c) ? 0.3 : 0.65) - ls, 0)));
    return Math.max(min, Math.min(max, Math.floor(maxW / w)));
  }
  // 한 줄로 입력한 타이틀은 글자가 가장 커지는 자리에서 두 줄로 나눈다. 직접 줄을 바꿨으면 그대로 둔다.
  function twoLines(text) {
    const t = (text || '').trim(), words = t.split(/\s+/);
    if (t.includes('\n') || words.length < 2) return t;
    return words.slice(1).map((_, i) => words.slice(0, i + 1).join(' ') + '\n' + words.slice(i + 1).join(' '))
      .reduce((a, b) => fit(b, 1e4, 1e4, 1, 0.06) > fit(a, 1e4, 1e4, 1, 0.06) ? b : a);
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
      { id: 'navy', name: '남색' },
      { id: 'sky', name: '스카이' },
      { id: 'cinema', name: '시네마' },
      { id: 'beige', name: '웜 베이지' },
    ],
    // 기본 사옥 사진이 각 틀에서 잘 보이는 위치
    fit: { sky: { heroImg: { x: 78, y: 100 } }, cinema: { heroImg: { z: 103, x: 84 } }, beige: { heroImg: { x: 60 } } },
    bg: { navy: '#DFE9FF', beige: '#EDE8E0' },

    render(id, d, { h, photo }) {
      const e = (tag, cls, ...ch) => h(tag, typeof cls === 'string' ? { className: cls } : cls, ...ch);
      const list = s => (s || '').split(',').map(x => x.trim()).filter(Boolean);
      const tags = (s, first) => { const t = [first, ...list(s)].filter(Boolean); return t.length ? e('div', 'tags', ...t.map(x => e('span', null, x))) : null; };
      const ph = (k, cls, st) => d[k] ? h('div', { className: 'ph ' + (cls || ''), style: st }, photo(k)) : null;
      const logo = () => h('img', { src: LOGO, alt: 'IEG' });
      const sized = (tag, cls, size, ...ch) => h(tag, { className: cls, style: { fontSize: size } }, ...ch);
      const meta = j => { const t = [j.empType, j.career, j.edu, j.location].filter(Boolean).join(' · '); return t ? e('div', 'meta', t) : null; };
      const block = (t, v, cls) => v ? e('div', cls || null, e('h3', null, t), e('p', 'pre', v)) : null;
      const rs = ratios(d.revenue), last = d.revenue.length - 1, n = d.steps.length, cols = Math.min(n, 4);
      const on = (i, end) => i === end ? 'on' : '';
      // 따옴표로 묶은 짧은 표현은 줄 중간에서 끊지 않는다
      const lead = (d.aboutHeadline || '').split(/('[^']{1,14}')/).map(t => t[0] === "'" ? e('span', 'nw', t) : t);
      const ah = d.applyHeadline ? e('div', 'ah pre', d.applyHeadline) : null;
      const hero = tags(d.heroTags, d.jobHeadline);

      // 사진 비율대로 폭을 나눠 줄마다 높이를 맞춘다 (작은 사진이 과하게 확대되지 않게)
      const ws = ['workspaceImg1', 'workspaceImg2', 'workspaceImg3', 'workspaceImg4'].filter(k => d[k]);
      const mosaic = (W, gap, four, big) => {
        const plan = { 1: [[0]], 2: [[0, 1]], 3: [[0], [1, 2]], 4: four }[ws.length];
        return h('div', { className: 'mos', style: { gap } }, ...plan.map(row => {
          if (row.length === 1) return e('div', null, ph(ws[row[0]], '', { width: W, height: big }));
          const r = row.map(i => RATIO[d[ws[i]]] || 1.33), H = (W - gap * (row.length - 1)) / r.reduce((a, b) => a + b, 0);
          return h('div', { style: { gap } }, ...row.map((i, c) => ph(ws[i], '', { width: r[c] * H, height: H })));
        }));
      };

      if (id === 'sky') {
        const title = twoLines(d.mainTitle), size = Math.min(fit(title, 736, 150, 44, 0.06), Math.floor(330 / (title.split('\n').length * 1.1)));
        const j0 = d.jobs[0], info = [
          j0 && ['모집 분야', [j0.title, d.jobs.length > 1 ? `외 ${d.jobs.length - 1}개 분야` : j0.headcount].filter(Boolean).join(' ')],
          d.applyPeriod && ['지원 기간', d.applyPeriod], d.applyMethod && ['지원 방법', d.applyMethod]].filter(Boolean);
        const infoSize = fit(info.map(x => x[1]).join(''), 660, 27, 15, 0.03);
        const sec = (t, ...ch) => e('section', null, e('h2', 'bal', t), ...ch);
        return e('div', 'pt pa',
          h('div', { className: 'hero', style: d.heroImg ? null : { height: 'auto', paddingBottom: 72 } },
            d.heroImg ? e('div', 'im', ph('heroImg'), e('div', 'fade')) : null,
            e('div', 'top', logo(), e('p', 'yr', d.recruitLabel)),
            sized('h1', 'pre', size, title), e('p', 's', d.heroSub), hero),
          info.length ? e('div', 'info', ...info.map(([t, v]) => e('div', null, e('small', null, t), sized('b', '', infoSize, v)))) : null,
          e('section', null, e('p', 'lb', d.aboutTab), e('h2', 'bal', ...lead), e('p', 'txt', d.aboutBody), tags(d.bizKeywords), ph('aboutImg', 'ab')),
          d.revenue.length ? sec(d.growthHeadline,
            e('ul', 'bars', ...d.revenue.map((r, i) => e('li', on(i, last), e('b', null, r.pct), h('i', { style: { height: Math.max(6, Math.round(rs[i] * 300)) } })))),
            e('div', 'yrs', ...d.revenue.map(r => e('span', null, r.year)))) : null,
          d.welfare.length ? sec(d.welfareTab, e('ul', 'wel', ...d.welfare.map(w => e('li', null, e('b', null, w.name), e('span', null, w.desc))))) : null,
          ws.length ? sec(d.workspaceTab, mosaic(840, 6, [[0], [2, 3, 1]], 472)) : null,
          d.jobs.length ? sec(d.positionsTab, ...d.jobs.map(j => e('div', 'job', e('div', 'jt', j.title, e('span', null, j.headcount)), meta(j),
            e('div', 'jd', j.duties ? block('업무내용', j.duties) : null, j.require || j.prefer ? e('div', null, block('자격 요건', j.require), block('우대 사항', j.prefer)) : null)))) : null,
          n ? sec(d.processHeadline, e('ol', 'pro', ...d.steps.map((s, i) => h('li', { className: on(i, n - 1), style: { width: 728 / cols } }, e('div', 'ln'), e('div', 'dt'), s.name)))) : null,
          e('footer', null, ah, d.applyPeriod ? e('small', null, '지원 기간') : null,
            d.applyPeriod ? sized('div', 'd', fit(d.applyPeriod, 728, 74, 30, 0.055), d.applyPeriod) : null,
            d.applyMethod ? e('div', 'm', e('small', null, '지원 방법'), d.applyMethod) : null));
      }

      if (id === 'cinema') {
        const title = twoLines(d.mainTitle), size = Math.min(fit(title, 736, 150, 44, 0.06), Math.floor(440 / (title.split('\n').length * 1.08)));
        const sec = (t, ...ch) => e('section', null, e('h2', 'bal', t), ...ch);
        const row = (t, v, big) => v ? e('div', null, e('dt', null, t), e('dd', big ? 'big' : 'pre', v)) : null;
        const lastSize = d.revenue.length ? fit(d.revenue[last].pct, 250, 84, 34, 0.06) : 0;
        return e('div', 'pt pb',
          // 사진이 있으면 바탕을 하늘색에 맞춰 저장본 가장자리에 어두운 실선이 비치지 않게 한다
          h('div', { className: 'hero', style: d.heroImg ? { background: '#CDD1D8' } : { height: 760 } }, ph('heroImg'), d.heroImg ? e('div', 'g') : null, e('div', 'lg', logo()),
            e('div', 'hb', e('p', 'yr', d.recruitLabel), sized('h1', 'pre', size, title), hero,
              e('div', 'hr', e('p', 'bal', d.heroSub), e('p', null, d.applyPeriod, h('br'), d.applyMethod)))),
          sec(d.aboutTab, e('div', 'ls', e('p', 'lead bal', ...lead), e('p', 'txt', d.aboutBody), tags(d.bizKeywords), ph('aboutImg', 'ab'))),
          d.revenue.length ? sec(d.growthHeadline, e('div', 'ls k', ...d.revenue.map((r, i) => e('div', on(i, last), e('span', null, r.year), h('b', { style: i === last ? { fontSize: lastSize } : null }, r.pct))))) : null,
          d.welfare.length ? sec(d.welfareTab, e('ul', 'ls wel', ...d.welfare.map(w => e('li', null, e('b', null, w.name), e('span', null, w.desc))))) : null,
          ws.length ? sec(d.workspaceTab) : null, ws.length ? mosaic(840, 6, [[1], [0, 2, 3]], 520) : null,
          d.jobs.length ? sec(d.positionsTab, ...d.jobs.map(j => e('dl', 'ls', row('모집부문', j.title, 1), row('모집인원', j.headcount),
            row('근무 조건', [j.empType, j.career, j.edu, j.location].filter(Boolean).join(' · ')), row('업무내용', j.duties), row('자격 요건', j.require), row('우대 사항', j.prefer)))) : null,
          n ? sec(d.processHeadline, h('ol', { className: 'pro', style: { gridTemplateColumns: `repeat(${cols},1fr)` } }, ...d.steps.map((s, i) => e('li', on(i, n - 1), e('span', null, String(i + 1)), s.name)))) : null,
          e('footer', null, ah, d.applyPeriod ? e('div', 'r', e('small', null, '지원 기간'), e('b', null, d.applyPeriod)) : null,
            d.applyMethod ? e('div', 'r', e('small', null, '지원 방법'), e('b', null, d.applyMethod)) : null));
      }

      // beige
      const m = (d.recruitLabel || '').match(/^(\d{4}\s*년?)\s+(.+)$/), label = m ? [m[1], m[2]] : [d.recruitLabel].filter(Boolean);
      const size = Math.min(fit(d.mainTitle, 728, 94, 40, 0.055), fit(label.join('\n'), 520, 94, 40, 0.055));
      return e('div', 'pt pc',
        e('div', 'hero', e('div', 'lg', logo()), sized('h1', 'pre', size, ...label.map(t => e('em', null, t)), d.mainTitle), e('p', 's', d.heroSub), hero),
        ph('heroImg', 'im') || e('div', 'no'),
        e('div', 'card', e('h2', null, d.aboutTab), e('div', 'kv bal', ...lead), e('p', 'txt', d.aboutBody), tags(d.bizKeywords), ph('aboutImg', 'ab')),
        d.revenue.length ? e('div', 'card', e('h2', null, d.growthHeadline), e('ul', 'gr', ...d.revenue.map((r, i) =>
          e('li', on(i, last), e('span', null, r.year), h('i', { style: { width: Math.max(14, Math.round(rs[i] * 400)) } }), e('b', null, r.pct))))) : null,
        d.welfare.length ? e('div', 'card', e('h2', null, d.welfareTab), e('ul', 'w', ...d.welfare.map(w => e('li', null, e('b', null, w.name), e('span', 'bal', w.desc))))) : null,
        ws.length ? e('div', 'ws', e('h2', null, d.workspaceTab), mosaic(728, 12, [[0, 2], [3, 1]], 420)) : null,
        d.jobs.length ? e('div', 'card', e('h2', null, d.positionsTab), ...d.jobs.map(j => e('div', 'job', e('div', 'jt', j.title, j.headcount ? e('span', null, j.headcount) : null), meta(j),
          block('업무내용', j.duties, 'bx'), j.require || j.prefer ? e('div', 'two', block('자격 요건', j.require, 'bx'), block('우대 사항', j.prefer, 'bx')) : null))) : null,
        n ? e('div', 'card', e('h2', null, d.processHeadline), h('ol', { className: 'pro', style: { gridTemplateColumns: `repeat(${cols},1fr)` } }, ...d.steps.map((s, i) => e('li', on(i, n - 1), e('span', null, String(i + 1)), s.name)))) : null,
        e('footer', null, ah, d.applyPeriod ? e('small', null, '지원 기간') : null,
          d.applyPeriod ? sized('div', 'd', fit(d.applyPeriod, 632, 62, 28, 0.055), d.applyPeriod) : null, d.applyMethod ? e('div', 'm', d.applyMethod) : null));
    },
  };
})();
