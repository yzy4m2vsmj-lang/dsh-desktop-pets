import { CORE_SOURCE, MODEL } from './generated-assets.js';

/** Diagnostics hook, kept as a no-op so the call sites stay readable. */
function report() {}

export function ensureCore() {
  if (window.Live2DCubismCore) return true;
  try {
    const script = document.createElement('script');
    script.textContent = CORE_SOURCE;
    document.head.appendChild(script);
    script.remove();
  } catch (err) {
    /* fall through to Function */
  }
  if (!window.Live2DCubismCore) {
    try {
      // eslint-disable-next-line no-new-func
      new Function(CORE_SOURCE)();
    } catch (err) {
      return false;
    }
  }
  return Boolean(window.Live2DCubismCore);
}

export function makeSettings() {
  const base = window.location.href;
  const refs = {
    Moc: 'data:application/octet-stream;base64,' + MODEL.moc3,
    Physics: 'data:application/json;base64,' + MODEL.physics3,
    Textures: MODEL.textures.map((b64) => 'data:image/png;base64,' + b64),
    Motions: {},
  };
  for (const [group, files] of Object.entries(MODEL.motions)) {
    refs.Motions[group] = files.map((b64) => ({
      File: 'data:application/json;base64,' + b64,
      FadeInTime: 0.4,
      FadeOutTime: 0.5,
    }));
  }
  return {
    url: base,
    Version: 3,
    FileReferences: refs,
    Groups: [],
    HitAreas: [],
  };
}

export function mountPet(React, options) {
  const PIXI = options.pixi;
  const { Live2DModel } = options.live2d;
  const posKey = 'dsh.emilia-live2d.position';

  function readPos() {
    try {
      const raw = window.localStorage.getItem(posKey);
      if (!raw) return null;
      const pos = JSON.parse(raw);
      if (pos && typeof pos.x === 'number' && typeof pos.y === 'number') return pos;
    } catch (err) {
      /* ignore */
    }
    return null;
  }

  function clamp(pos) {
    const w = 300;
    const ht = 450;
    return {
      x: Math.min(Math.max(0, pos.x), Math.max(0, window.innerWidth - w)),
      y: Math.min(Math.max(0, pos.y), Math.max(0, window.innerHeight - ht)),
    };
  }

  function Pet() {
    const hostRef = React.useRef(null);
    const appRef = React.useRef(null);
    const modelRef = React.useRef(null);
    const [failed, setFailed] = React.useState('');
    const [pos, setPos] = React.useState(() => {
      const saved = readPos();
      return saved ? clamp(saved) : null;
    });
    const dragRef = React.useRef({ active: false, moved: false, startX: 0, startY: 0, originX: 0, originY: 0 });
    const nextMotionRef = React.useRef(null);

    React.useEffect(() => {
      const host = hostRef.current;
      if (!host) return undefined;
      report('mount: host ok');
      if (!ensureCore()) {
        report('mount: core MISSING');
        setFailed('缺少 Live2D 运行时');
        return undefined;
      }
      report('mount: core ok, groups=' + Object.keys(MODEL.motions).length);
      try {
        Live2DModel.registerTicker(PIXI.Ticker);
        report('mount: ticker registered');
      } catch (err) {
        report('mount: registerTicker failed: ' + err.message);
      }

      const app = new PIXI.Application({
        width: 300,
        height: 450,
        backgroundAlpha: 0,
        antialias: true,
        resolution: Math.min(window.devicePixelRatio || 1, 2),
        autoDensity: true,
      });
      appRef.current = app;
      host.appendChild(app.view);
      app.stop();

      let frames = 0;
      let rafFrames = 0;
      let last = 0;
      let rafId = 0;
      const loop = (ts) => {
        rafFrames += 1;
        const dt = last ? Math.min(ts - last, 120) : 16;
        last = ts;
        const model = modelRef.current;
        if (model) {
          frames += 1;
          model.update(dt);
          app.renderer.render(app.stage);
        }
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
      report('app: created, ticker.started=' + app.ticker.started +
        ' visibility=' + document.visibilityState + ' size=' + window.innerWidth + 'x' + window.innerHeight);

      let disposed = false;
      Live2DModel.from(makeSettings(), { autoInteract: false, autoUpdate: false, idleMotionGroup: Object.keys(MODEL.motions)[0] })
        .then((model) => {
          if (disposed) {
            model.destroy();
            return;
          }
          modelRef.current = model;
          model.anchor.set(0.5, 0.5);
          model.position.set(150, 225);
          const box = model.internalModel;
          // 模型画布是 3000x4500（2:3），画布也做成 2:3 才能完整显示，不裁脚。
          const scale = Math.min(300 / (box.width || 300), 450 / (box.height || 450));
          model.scale.set(scale);
          app.stage.addChild(model);

          // 打乱顺序轮流播，保证每个动作都能轮到，不会一直是同一套。
          const order = Object.keys(MODEL.motions).sort(() => Math.random() - 0.5);
          let cursor = 0;
          const nextMotion = () => {
            const group = order[cursor % order.length];
            cursor += 1;
            const current = modelRef.current;
            if (current) current.motion(group);
            return group;
          };
          nextMotionRef.current = nextMotion;
          nextMotion();

          const rotate = window.setInterval(() => {
            if (document.visibilityState !== 'visible') return;
            nextMotionRef.current?.();
          }, 12000);
          appRef.current.__rotate = rotate;

          const im = model.internalModel;
          report('model: added scale=' + scale.toFixed(3) + ' im=' + im.width + 'x' + im.height +
            ' model=' + model.width.toFixed(1) + 'x' + model.height.toFixed(1) +
            ' pos=' + model.x + ',' + model.y);
        })
        .catch((err) => {
          report('model FAIL: ' + (err && err.message ? err.message : String(err)));
          setFailed('模型加载失败：' + (err && err.message ? err.message : String(err)));
        });

      return () => {
        disposed = true;
        window.cancelAnimationFrame(rafId);
        if (appRef.current && appRef.current.__rotate) {
          window.clearInterval(appRef.current.__rotate);
        }
        nextMotionRef.current = null;
        try {
          if (modelRef.current) modelRef.current.destroy();
        } catch (err) {
          /* ignore */
        }
        modelRef.current = null;
        try {
          app.destroy(true, { children: true });
        } catch (err) {
          /* ignore */
        }
        appRef.current = null;
      };
    }, []);

    const onPointerDown = (event) => {
      if (event.button !== undefined && event.button !== 0) return;
      const host = hostRef.current;
      if (!host) return;
      const box = host.getBoundingClientRect();
      host.setPointerCapture?.(event.pointerId);
      dragRef.current = { active: true, moved: false, startX: event.clientX, startY: event.clientY, originX: box.left, originY: box.top };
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
      hostRef.current?.releasePointerCapture?.(event.pointerId);
      if (drag.moved) {
        const box = hostRef.current && hostRef.current.getBoundingClientRect();
        if (box) {
          const next = clamp({ x: box.left, y: box.top });
          setPos(next);
          try {
            window.localStorage.setItem(posKey, JSON.stringify(next));
          } catch (err) {
            /* ignore */
          }
        }
        return;
      }
      const model = modelRef.current;
      if (model) {
        const pick = nextMotionRef.current ? nextMotionRef.current() : '';
        report('click -> motion(' + pick + ')');
      }
    };

    const style = pos ? { left: pos.x + 'px', top: pos.y + 'px' } : { right: '18px', bottom: '10px' };

    return React.createElement('div', {
      className: 'elp-root',
      style,
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: onPointerUp,
      title: '艾米利亚（Live2D）：点我换个动作，按住可以拖走',
    },
    React.createElement('style', null, `
.elp-root{position:fixed;z-index:70;width:300px;height:450px;pointer-events:auto;cursor:grab;
  -webkit-user-select:none;user-select:none;touch-action:none;}
.elp-root canvas{display:block;width:300px;height:450px;}
.elp-note{position:absolute;left:0;right:0;top:8px;text-align:center;font:12px/1.5 "Microsoft YaHei UI",system-ui,sans-serif;
  color:#7a5fb0;background:rgba(255,255,255,.9);border:1px solid rgba(120,90,200,.2);border-radius:10px;padding:6px 8px;}
`),
    failed ? React.createElement('div', { className: 'elp-note' }, failed) : null,
    React.createElement('div', { ref: hostRef, style: { width: 300, height: 450 } })
    );
  }

  return Pet;
}
