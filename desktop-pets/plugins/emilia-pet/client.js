window.__ModuleLoader__.load({
  id: '@local/emilia-pet',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const POS_KEY = 'dsh.emilia-pet.position';

    const LINES = [
      '今天也要一起加油哦',
      '要记得好好吃饭',
      '那个……我做得对吗？',
      '说谎是不好的哦',
      '累了的话，就休息一下吧',
      '精灵会好好看着你的',
      '冷不冷呀？要不要加件衣服',
      '帕克说过，别太勉强自己',
    ];

    const ART = `
<svg class="efp-svg" viewBox="0 0 200 232" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="efp-hair" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fbfdff"/><stop offset="1" stop-color="#c2d2e8"/>
    </linearGradient>
    <linearGradient id="efp-hair2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eef5fd"/><stop offset="1" stop-color="#b3c6e0"/>
    </linearGradient>
    <linearGradient id="efp-skin" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffeade"/><stop offset="1" stop-color="#ffd9c7"/>
    </linearGradient>
    <radialGradient id="efp-iris" cx="0.5" cy="0.35" r="0.7">
      <stop offset="0" stop-color="#d5c8ff"/><stop offset="1" stop-color="#6b4fd0"/>
    </radialGradient>
  </defs>

  <ellipse class="efp-shadow" cx="100" cy="222" rx="44" ry="8" fill="#4a5f8a" opacity="0.15"/>

  <g class="efp-bob">
    <g class="efp-hop">
      <g class="efp-sway">
        <path d="M100 36c-40 0-54 32-52 68 2 34 8 62 14 80 14 6 62 6 76 0 6-18 12-46 14-80 2-36-12-68-52-68z" fill="url(#efp-hair)"/>
      </g>

      <path d="M64 144c-8 26-10 48-8 62 16 10 72 10 88 0 2-14 0-36-8-62-20 10-52 10-72 0z" fill="#f8fbff" stroke="#e2ecf9" stroke-width="2"/>

      <path d="M78 148c-4 24-8 42-10 52 16 8 48 8 64 0-2-10-6-28-10-52z" fill="#fdfeff"/>
      <path d="M68 198c18 8 46 8 64 0" stroke="#8b74d0" stroke-width="3.5" fill="none" stroke-linecap="round"/>

      <path d="M80 128c-2 6-3 12-3 18 14 6 32 6 46 0 0-6-1-12-3-18z" fill="#ffffff"/>
      <path d="M84 124c8 10 24 10 32 0-4 10-28 10-32 0z" fill="#ffffff"/>

      <rect x="76" y="145" width="48" height="9" rx="4" fill="#8b74d0"/>
      <circle cx="100" cy="149.5" r="3" fill="#6f57b8"/>

      <g class="efp-bow">
        <path d="M100 134c-6-6-14-4-14 2s8 8 14 2z" fill="#8b74d0"/>
        <path d="M100 134c6-6 14-4 14 2s-8 8-14-2z" fill="#8b74d0"/>
        <circle cx="100" cy="135" r="3" fill="#6f57b8"/>
      </g>

      <circle cx="76" cy="140" r="10" fill="#ffffff" stroke="#eef4fc" stroke-width="1.5"/>
      <circle cx="124" cy="140" r="10" fill="#ffffff" stroke="#eef4fc" stroke-width="1.5"/>
      <circle cx="73" cy="150" r="4" fill="#b9a6e6"/>
      <circle cx="127" cy="150" r="4" fill="#b9a6e6"/>

      <path d="M78 148c-5 7-4 15 3 18" stroke="url(#efp-skin)" stroke-width="8" stroke-linecap="round" fill="none"/>
      <path d="M122 148c5 7 4 15-3 18" stroke="url(#efp-skin)" stroke-width="8" stroke-linecap="round" fill="none"/>
      <ellipse cx="96" cy="172" rx="5.5" ry="4.5" fill="url(#efp-skin)"/>
      <ellipse cx="104" cy="172" rx="5.5" ry="4.5" fill="url(#efp-skin)"/>

      <circle cx="100" cy="88" r="46" fill="url(#efp-skin)"/>
      <path d="M58 92 43 78 60 82Z" fill="#ffdccb"/>
      <path d="M142 92 157 78 140 82Z" fill="#ffdccb"/>
      <path d="M57 88 48 80" stroke="#f0bfa8" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M143 88 152 80" stroke="#f0bfa8" stroke-width="1.6" stroke-linecap="round"/>

      <path d="M54 86c-1-34 18-49 46-47 28-2 47 13 46 47-6-16-16-24-30-20-6 3-12 2-16 0-14-4-24 4-46 20z" fill="url(#efp-hair)"/>
      <path d="M54 84c-6 26-6 56-2 78 8 2 10-2 10-8-4-22-4-46-2-70z" fill="url(#efp-hair2)"/>
      <path d="M146 84c6 26 6 56 2 78-8 2-10-2-10-8 4-22 4-46 2-70z" fill="url(#efp-hair2)"/>

      <g class="efp-eye">
        <ellipse cx="82" cy="94" rx="9.5" ry="11.5" fill="#ffffff"/>
        <ellipse cx="82" cy="95" rx="8" ry="10.4" fill="url(#efp-iris)"/>
        <circle cx="82" cy="97" r="4.4" fill="#241a3f"/>
        <circle cx="79" cy="90" r="3.2" fill="#ffffff"/>
        <circle cx="86" cy="100" r="1.7" fill="#ffffff" opacity="0.75"/>
        <path d="M72 86c4-6 16-6 20 0" stroke="#2b2440" stroke-width="3" fill="none" stroke-linecap="round"/>
      </g>
      <g class="efp-eye">
        <ellipse cx="118" cy="94" rx="9.5" ry="11.5" fill="#ffffff"/>
        <ellipse cx="118" cy="95" rx="8" ry="10.4" fill="url(#efp-iris)"/>
        <circle cx="118" cy="97" r="4.4" fill="#241a3f"/>
        <circle cx="115" cy="90" r="3.2" fill="#ffffff"/>
        <circle cx="122" cy="100" r="1.7" fill="#ffffff" opacity="0.75"/>
        <path d="M108 86c4-6 16-6 20 0" stroke="#2b2440" stroke-width="3" fill="none" stroke-linecap="round"/>
      </g>

      <ellipse cx="68" cy="108" rx="9" ry="5" fill="#ff9db0" opacity="0.42"/>
      <ellipse cx="132" cy="108" rx="9" ry="5" fill="#ff9db0" opacity="0.42"/>
      <path d="M96 112c2.5 4 5.5 4 8 0" stroke="#c2666f" stroke-width="2.4" fill="none" stroke-linecap="round"/>

      <g class="efp-flower">
        <circle cx="138" cy="50" r="4.2" fill="#ffffff" stroke="#ecd9ef" stroke-width="0.8"/>
        <circle cx="144" cy="54" r="4.2" fill="#ffffff" stroke="#ecd9ef" stroke-width="0.8"/>
        <circle cx="142" cy="61" r="4.2" fill="#ffffff" stroke="#ecd9ef" stroke-width="0.8"/>
        <circle cx="134" cy="61" r="4.2" fill="#ffffff" stroke="#ecd9ef" stroke-width="0.8"/>
        <circle cx="132" cy="54" r="4.2" fill="#ffffff" stroke="#ecd9ef" stroke-width="0.8"/>
        <circle cx="138" cy="56" r="3.1" fill="#f3a8c8"/>
        <path d="M144 64c4-2 7 0 8 3-3 2-6 1-8-3z" fill="#9fd8a8"/>
      </g>

      <g class="efp-sparks">
        <path class="efp-spark s1" d="M0-5 1.4-1.4 5 0 1.4 1.4 0 5 -1.4 1.4 -5 0 -1.4-1.4Z" transform="translate(170 142)" fill="#d9cdff"/>
        <path class="efp-spark s2" d="M0-5 1.4-1.4 5 0 1.4 1.4 0 5 -1.4 1.4 -5 0 -1.4-1.4Z" transform="translate(178 126) scale(0.72)" fill="#c9b8ff"/>
        <path class="efp-spark s3" d="M0-5 1.4-1.4 5 0 1.4 1.4 0 5 -1.4 1.4 -5 0 -1.4-1.4Z" transform="translate(162 118) scale(0.55)" fill="#e6dcff"/>
      </g>
    </g>
  </g>
</svg>`;

    const STYLE = `
.efp-root{position:fixed;z-index:70;width:168px;pointer-events:auto;cursor:grab;
  -webkit-user-select:none;user-select:none;touch-action:none;filter:drop-shadow(0 6px 10px rgba(40,50,90,.14));}
.efp-root.efp-dragging{cursor:grabbing;}
.efp-svg{display:block;width:168px;height:195px;overflow:visible;}
.efp-bob{animation:efp-bob 4s ease-in-out infinite;transform-box:fill-box;transform-origin:center bottom;}
.efp-hop.efp-do-hop{animation:efp-hop .46s ease-out;}
.efp-shadow{animation:efp-shadow 4s ease-in-out infinite;transform-box:fill-box;transform-origin:center;}
.efp-sway{animation:efp-sway 3.6s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 8%;}
.efp-bow{animation:efp-bow 3.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center top;}
.efp-eye{animation:efp-blink 5.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center;}
.efp-flower{animation:efp-flower 5.6s ease-in-out infinite;transform-box:fill-box;transform-origin:40% 80%;}
.efp-spark{animation:efp-spark 3.8s ease-in-out infinite;transform-box:fill-box;transform-origin:center;opacity:0;}
.efp-spark.s2{animation-delay:1.1s;}
.efp-spark.s3{animation-delay:2.3s;}
.efp-bubble{position:absolute;left:50%;bottom:calc(100% - 6px);transform:translateX(-50%);
  max-width:156px;min-width:64px;padding:7px 10px;border-radius:13px;background:#ffffff;color:#232a44;
  font:12px/1.45 "Microsoft YaHei UI","PingFang SC",system-ui,sans-serif;text-align:center;
  border:1px solid rgba(107,79,208,.18);box-shadow:0 4px 14px rgba(40,50,90,.16);
  opacity:0;transition:opacity .22s ease,transform .22s ease;pointer-events:none;white-space:pre-wrap;}
.efp-bubble.efp-on{opacity:1;transform:translateX(-50%) translateY(-2px);}
.efp-bubble::after{content:"";position:absolute;left:50%;top:100%;width:9px;height:9px;
  background:#ffffff;border-right:1px solid rgba(107,79,208,.18);border-bottom:1px solid rgba(107,79,208,.18);
  transform:translate(-50%,-5px) rotate(45deg);}
@media (prefers-reduced-motion: reduce){
  .efp-bob,.efp-shadow,.efp-sway,.efp-bow,.efp-eye,.efp-flower,.efp-spark,.efp-hop.efp-do-hop{animation:none;}
  .efp-spark{opacity:.75;}
}
@keyframes efp-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes efp-shadow{0%,100%{transform:scaleX(1);opacity:.15}50%{transform:scaleX(.93);opacity:.10}}
@keyframes efp-sway{0%,100%{transform:rotate(-1.4deg)}50%{transform:rotate(1.4deg)}}
@keyframes efp-bow{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
@keyframes efp-flower{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes efp-blink{0%,94%,100%{transform:scaleY(1)}96.5%{transform:scaleY(.08)}}
@keyframes efp-spark{0%{opacity:0;transform:translateY(6px) scale(.5)}35%{opacity:.9}100%{opacity:0;transform:translateY(-16px) scale(1)}}
@keyframes efp-hop{0%{transform:translateY(0) scaleY(1)}30%{transform:translateY(-11px) scaleY(1.03)}65%{transform:translateY(0) scaleY(.985)}100%{transform:translateY(0) scaleY(1)}}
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
        later(() => { if (!line) say('我在这里哦～'); }, 900);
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
        : { left: '24px', bottom: '16px' };

      return h('div', {
        ref: rootRef,
        className: 'efp-root',
        style,
        role: 'button',
        tabIndex: 0,
        title: '艾米利亚：点我说话，按住可以拖走',
        'aria-label': '艾米利亚桌宠：点我说话，按住可以拖走',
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
        className: 'efp-bubble' + (line ? ' efp-on' : ''),
        'aria-live': 'polite',
      }, line),
      h('div', { className: hop ? 'efp-hop efp-do-hop' : 'efp-hop', dangerouslySetInnerHTML: { __html: ART } }),
      );
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'emilia-pet',
          order: 31,
        }, Pet));
      },
    };
  },
});
