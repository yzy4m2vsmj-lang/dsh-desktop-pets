window.__ModuleLoader__.load({
  id: '@local/big-fat-fish-pet',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const POS_KEY = 'dsh.big-fat-fish-pet.position';

    const LINES = [
      '唔……（嚼白饭）',
      '主人，token 好像不太够了',
      '别戳啦，会漏气的',
      '我在这边待着就好',
      '尾巴很贵的，轻一点',
      '摸鱼？我本来就在摸',
      '今天也一起加油吧',
      '（探头）你在忙什么呀',
    ];

    const ART = `
<svg class="bfp-svg" viewBox="0 0 200 232" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="bfp-hair" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8fdcff"/><stop offset="1" stop-color="#2f7fd4"/>
    </linearGradient>
    <linearGradient id="bfp-dress" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#33587f"/><stop offset="1" stop-color="#1d3557"/>
    </linearGradient>
    <linearGradient id="bfp-skin" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffeade"/><stop offset="1" stop-color="#ffd9c7"/>
    </linearGradient>
    <radialGradient id="bfp-iris" cx="0.5" cy="0.35" r="0.7">
      <stop offset="0" stop-color="#a8ecff"/><stop offset="1" stop-color="#2f7fd8"/>
    </radialGradient>
  </defs>

  <ellipse class="bfp-shadow" cx="100" cy="222" rx="44" ry="8" fill="#3d7fa8" opacity="0.16"/>

  <g class="bfp-bob">
    <g class="bfp-hop">
      <g class="bfp-tail">
        <path d="M126 192c24 4 42-10 48-32" stroke="url(#bfp-hair)" stroke-width="13" stroke-linecap="round" fill="none"/>
        <path d="M174 160c8-14 22-16 24-8-2 10-14 16-24 8z" fill="#4fb4e8"/>
        <path d="M174 160c8 8 12 22 4 26-8-4-10-18-4-26z" fill="#3f9fd6"/>
      </g>

      <path d="M100 36c-42 0-56 32-54 68 2 36 10 74 18 94h72c8-20 16-58 18-94 2-36-12-68-54-68z" fill="url(#bfp-hair)"/>
      <path d="M74 132c-6 26-14 54-18 72 18 8 70 8 88 0-4-18-12-46-18-72z" fill="url(#bfp-dress)"/>
      <path d="M88 140c-6 22-10 48-10 62 10 4 34 4 44 0 0-14-4-40-10-62z" fill="#fbfdff" opacity="0.96"/>
      <path d="M100 152c-6-4-12-2-12 3s6 6 12 3c6 3 12 2 12-3s-6-7-12-3z" fill="#ff8fa3"/>
      <circle cx="100" cy="155" r="3" fill="#ffb3c1"/>
      <path d="M82 128c10 10 26 10 36 0" stroke="#fbfdff" stroke-width="6" fill="none" stroke-linecap="round"/>
      <circle cx="76" cy="140" r="10" fill="#fbfdff"/>
      <circle cx="124" cy="140" r="10" fill="#fbfdff"/>
      <path d="M78 148c-6 8-4 18 6 20" stroke="url(#bfp-skin)" stroke-width="9" stroke-linecap="round" fill="none"/>
      <path d="M122 148c6 8 4 18-6 20" stroke="url(#bfp-skin)" stroke-width="9" stroke-linecap="round" fill="none"/>
      <path d="M100 158c9 0 17 9 17 20 0 9-9 12-17 12s-17-3-17-12c0-11 8-20 17-20z" fill="#ffffff"/>
      <rect x="93" y="176" width="14" height="10" rx="2" fill="#33465c"/>

      <circle cx="100" cy="88" r="46" fill="url(#bfp-skin)"/>
      <g class="bfp-ahoge">
        <path d="M98 42c-2-12 4-22 16-24-8 6-10 14-8 22z" fill="none" stroke="url(#bfp-hair)" stroke-width="6" stroke-linecap="round"/>
      </g>
      <path d="M54 86c-2-34 18-48 46-46 28-2 48 12 46 46-6-16-16-24-30-20-6 3-12 2-16 0-14-4-24 4-46 20z" fill="url(#bfp-hair)"/>
      <path d="M54 82c-6 20-6 44-4 62 6-6 8-26 6-46z" fill="url(#bfp-hair)"/>
      <path d="M146 82c6 20 6 44 4 62-6-6-8-26-6-46z" fill="url(#bfp-hair)"/>

      <g class="bfp-eye">
        <ellipse cx="82" cy="94" rx="9.5" ry="11.5" fill="#ffffff"/>
        <ellipse cx="82" cy="95" rx="8" ry="10.4" fill="url(#bfp-iris)"/>
        <circle cx="82" cy="97" r="4.4" fill="#0d1b2e"/>
        <circle cx="79" cy="90" r="3.2" fill="#ffffff"/>
        <circle cx="86" cy="100" r="1.7" fill="#ffffff" opacity="0.75"/>
        <path d="M72 86c4-6 16-6 20 0" stroke="#20344f" stroke-width="3" fill="none" stroke-linecap="round"/>
      </g>
      <g class="bfp-eye">
        <ellipse cx="118" cy="94" rx="9.5" ry="11.5" fill="#ffffff"/>
        <ellipse cx="118" cy="95" rx="8" ry="10.4" fill="url(#bfp-iris)"/>
        <circle cx="118" cy="97" r="4.4" fill="#0d1b2e"/>
        <circle cx="115" cy="90" r="3.2" fill="#ffffff"/>
        <circle cx="122" cy="100" r="1.7" fill="#ffffff" opacity="0.75"/>
        <path d="M108 86c4-6 16-6 20 0" stroke="#20344f" stroke-width="3" fill="none" stroke-linecap="round"/>
      </g>

      <ellipse cx="68" cy="108" rx="9" ry="5" fill="#ff9db0" opacity="0.45"/>
      <ellipse cx="132" cy="108" rx="9" ry="5" fill="#ff9db0" opacity="0.45"/>
      <path d="M95 112c3 5 7 5 10 0" stroke="#c2666f" stroke-width="2.6" fill="none" stroke-linecap="round"/>

      <g class="bfp-pin">
        <path d="M54 62c0-6 8-9 14-6 5 2 4 8-1 9-6 1-13 2-13-3z" fill="#63c9ff"/>
        <path d="M67 59l8-5-1 9z" fill="#63c9ff"/>
        <circle cx="59" cy="60" r="1.5" fill="#12324d"/>
        <path d="M56 56c0-4 2-5 2-2" stroke="#bde9ff" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      </g>

      <g class="bfp-bubbles">
        <circle class="bfp-bub bfp-bub1" cx="172" cy="140" r="3" fill="#bfe9ff"/>
        <circle class="bfp-bub bfp-bub2" cx="180" cy="126" r="2.2" fill="#bfe9ff"/>
        <circle class="bfp-bub bfp-bub3" cx="166" cy="118" r="1.7" fill="#bfe9ff"/>
      </g>
    </g>
  </g>
</svg>`;

    const STYLE = `
.bfp-root{position:fixed;z-index:70;width:168px;pointer-events:auto;cursor:grab;
  -webkit-user-select:none;user-select:none;touch-action:none;filter:drop-shadow(0 6px 10px rgba(20,60,90,.14));}
.bfp-root.bfp-dragging{cursor:grabbing;}
.bfp-svg{display:block;width:168px;height:195px;overflow:visible;}
.bfp-bob{animation:bfp-bob 3.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center bottom;}
.bfp-hop.bfp-do-hop{animation:bfp-hop .46s ease-out;}
.bfp-shadow{animation:bfp-shadow 3.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center;}
.bfp-tail{animation:bfp-tail 2.6s ease-in-out infinite;transform-box:fill-box;transform-origin:8% 92%;}
.bfp-ahoge{animation:bfp-ahoge 2.9s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%;}
.bfp-eye{animation:bfp-blink 4.8s ease-in-out infinite;transform-box:fill-box;transform-origin:center;}
.bfp-bub{animation:bfp-bub 3.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center;}
.bfp-bub2{animation-delay:.9s;}
.bfp-bub3{animation-delay:1.8s;}
.bfp-bubble{position:absolute;left:50%;bottom:calc(100% - 6px);transform:translateX(-50%);
  max-width:150px;min-width:64px;padding:7px 10px;border-radius:13px;background:#ffffff;color:#1c2a3a;
  font:12px/1.45 "Microsoft YaHei UI","PingFang SC",system-ui,sans-serif;text-align:center;
  border:1px solid rgba(38,110,160,.18);box-shadow:0 4px 14px rgba(20,60,90,.16);
  opacity:0;transition:opacity .22s ease,transform .22s ease;pointer-events:none;white-space:pre-wrap;}
.bfp-bubble.bfp-on{opacity:1;transform:translateX(-50%) translateY(-2px);}
.bfp-bubble::after{content:"";position:absolute;left:50%;top:100%;width:9px;height:9px;
  background:#ffffff;border-right:1px solid rgba(38,110,160,.18);border-bottom:1px solid rgba(38,110,160,.18);
  transform:translate(-50%,-5px) rotate(45deg);}
@media (prefers-reduced-motion: reduce){
  .bfp-bob,.bfp-shadow,.bfp-tail,.bfp-ahoge,.bfp-eye,.bfp-bub,.bfp-hop.bfp-do-hop{animation:none;}
}
@keyframes bfp-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes bfp-shadow{0%,100%{transform:scaleX(1);opacity:.16}50%{transform:scaleX(.93);opacity:.11}}
@keyframes bfp-tail{0%,100%{transform:rotate(0)}50%{transform:rotate(4.5deg)}}
@keyframes bfp-ahoge{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(4deg)}}
@keyframes bfp-blink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.08)}}
@keyframes bfp-bub{0%{opacity:0;transform:translate(0,0) scale(.5)}25%{opacity:.9}100%{opacity:0;transform:translate(3px,-22px) scale(1.05)}}
@keyframes bfp-hop{0%{transform:translateY(0) scaleY(1)}30%{transform:translateY(-11px) scaleY(1.03)}65%{transform:translateY(0) scaleY(.985)}100%{transform:translateY(0) scaleY(1)}}
`;

    function readPos() {
      try {
        const raw = window.localStorage.getItem(POS_KEY);
        if (!raw) return null;
        const pos = JSON.parse(raw);
        if (pos && typeof pos.x === 'number' && typeof pos.y === 'number') return pos;
      } catch (err) {
        /* ignore a corrupt or unavailable store */
      }
      return null;
    }

    function clamp(pos) {
      const w = 168;
      const ht = 195;
      const maxX = Math.max(0, window.innerWidth - w);
      const maxY = Math.max(0, window.innerHeight - ht);
      return {
        x: Math.min(Math.max(0, pos.x), maxX),
        y: Math.min(Math.max(0, pos.y), maxY),
      };
    }

    function Pet() {
      const [pos, setPos] = React.useState(() => {
        const saved = readPos();
        return saved ? clamp(saved) : null;
      });
      const [line, setLine] = React.useState('');
      const [hop, setHop] = React.useState(false);
      const rootRef = React.useRef(null);
      const dragRef = React.useRef({ active: false, moved: false, startX: 0, startY: 0, originX: 0, originY: 0 });
      const timers = React.useRef([]);

      const later = React.useCallback((fn, ms) => {
        const id = window.setTimeout(fn, ms);
        timers.current.push(id);
        return id;
      }, []);

      React.useEffect(() => () => { timers.current.forEach((id) => window.clearTimeout(id)); }, []);

      const say = React.useCallback((text) => {
        setLine(text);
        later(() => setLine(''), 3600);
      }, [later]);

      const talk = React.useCallback(() => {
        setHop(false);
        window.requestAnimationFrame(() => setHop(true));
        later(() => setHop(false), 500);
        say(LINES[Math.floor(Math.random() * LINES.length)]);
      }, [later, say]);

      React.useEffect(() => {
        later(() => { if (!line) say('我来了～'); }, 900);
      }, []);

      const onPointerDown = (event) => {
        if (event.button !== undefined && event.button !== 0) return;
        const box = rootRef.current && rootRef.current.getBoundingClientRect();
        if (!box) return;
        rootRef.current.setPointerCapture?.(event.pointerId);
        dragRef.current = {
          active: true,
          moved: false,
          startX: event.clientX,
          startY: event.clientY,
          originX: box.left,
          originY: box.top,
        };
      };

      const onPointerMove = (event) => {
        const drag = dragRef.current;
        if (!drag.active) return;
        const dx = event.clientX - drag.startX;
        const dy = event.clientY - drag.startY;
        if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 4) return;
        drag.moved = true;
        setPos(clamp({ x: drag.originX + dx, y: drag.originY + dy }));
      };

      const onPointerUp = (event) => {
        const drag = dragRef.current;
        if (!drag.active) return;
        drag.active = false;
        rootRef.current?.releasePointerCapture?.(event.pointerId);
        if (drag.moved) {
          const box = rootRef.current && rootRef.current.getBoundingClientRect();
          if (box) {
            const next = clamp({ x: box.left, y: box.top });
            setPos(next);
            try { window.localStorage.setItem(POS_KEY, JSON.stringify(next)); } catch (err) { /* ignore */ }
          }
          return;
        }
        talk();
      };

      const style = pos
        ? { left: pos.x + 'px', top: pos.y + 'px' }
        : { right: '22px', bottom: '16px' };

      return h('div', {
        ref: rootRef,
        className: 'bfp-root' + (pos ? ' bfp-placed' : ''),
        style,
        role: 'button',
        tabIndex: 0,
        title: '大肥鱼：点我说话，按住可以拖走',
        'aria-label': '大肥鱼桌宠：点我说话，按住可以拖走',
        onPointerDown,
        onPointerMove,
        onPointerUp,
        onPointerCancel: onPointerUp,
        onKeyDown: (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            talk();
          }
        },
      },
      h('style', null, STYLE),
      h('div', {
        className: 'bfp-bubble' + (line ? ' bfp-on' : ''),
        'aria-live': 'polite',
      }, line),
      h('div', { className: hop ? 'bfp-hop bfp-do-hop' : 'bfp-hop', dangerouslySetInnerHTML: { __html: ART } }),
      );
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'big-fat-fish-pet',
          order: 30,
        }, Pet));
      },
    };
  },
});
