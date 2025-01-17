import { c as createComponent, a as computed, h, b as hSlot, r as ref, i as isRuntimeSsrPreHydration, o as onMounted, d as onBeforeUnmount, n as noop, e as nextTick, g as getCurrentInstance, l as listenOpts, f as inject, j as emptyRenderFn, k as layoutKey, w as watch, m as hUniqueSlot, p as provide, q as pageContainerKey, s as createDirective, t as client, u as leftClick, v as addEvt, x as preventDraggable, y as prevent, z as stop, A as position, B as cleanEvt, C as stopAndPrevent, D as useDarkProps, E as useDark, F as hDir, G as hMergeSlot, H as scrollTargetProp, I as getScrollTarget, J as getVerticalScrollPosition, K as getHorizontalScrollPosition, L as getScrollbarWidth, M as reactive, N as onUnmounted, T as Transition, O as onBeforeUpdate, P as shouldIgnoreKey, Q as QSpinner, R as QIcon, S as QCheckbox, U as withDirectives, V as vShow, W as injectProp, _ as _export_sfc, X as openBlock, Y as createBlock, Z as useRouter, $ as onBeforeMount, a0 as resolveComponent, a1 as withCtx, a2 as Dialog, a3 as createVNode, a4 as QBtn, a5 as createTextVNode, a6 as createElementBlock, a7 as toDisplayString, a8 as createCommentVNode, a9 as createBaseVNode, aa as QCardSection } from "./index-D0Gb3Wb3.js";
import { s as saveSessionContext, a as saveSessionData, n as navigate, A as APIs, c as clearSessionByContext, m as messageCommon, Q as QBanner } from "./messageCommon-6WP6T-Yr.js";
import { c as clearSelection } from "./selection-C_FP0YaO.js";
const QToolbarTitle = createComponent({
  name: "QToolbarTitle",
  props: {
    shrink: Boolean
  },
  setup(props, { slots }) {
    const classes = computed(
      () => "q-toolbar__title ellipsis" + (props.shrink === true ? " col-shrink" : "")
    );
    return () => h("div", { class: classes.value }, hSlot(slots.default));
  }
});
const QBtnGroup = createComponent({
  name: "QBtnGroup",
  props: {
    unelevated: Boolean,
    outline: Boolean,
    flat: Boolean,
    rounded: Boolean,
    square: Boolean,
    push: Boolean,
    stretch: Boolean,
    glossy: Boolean,
    spread: Boolean
  },
  setup(props, { slots }) {
    const classes = computed(() => {
      const cls = ["unelevated", "outline", "flat", "rounded", "square", "push", "stretch", "glossy"].filter((t) => props[t] === true).map((t) => `q-btn-group--${t}`).join(" ");
      return `q-btn-group row no-wrap${cls.length !== 0 ? " " + cls : ""}` + (props.spread === true ? " q-btn-group--spread" : " inline");
    });
    return () => h("div", { class: classes.value }, hSlot(slots.default));
  }
});
const QToolbar = createComponent({
  name: "QToolbar",
  props: {
    inset: Boolean
  },
  setup(props, { slots }) {
    const classes = computed(
      () => "q-toolbar row no-wrap items-center" + (props.inset === true ? " q-toolbar--inset" : "")
    );
    return () => h("div", { class: classes.value, role: "toolbar" }, hSlot(slots.default));
  }
});
function useHydration() {
  const isHydrated = ref(!isRuntimeSsrPreHydration.value);
  if (isHydrated.value === false) {
    onMounted(() => {
      isHydrated.value = true;
    });
  }
  return { isHydrated };
}
const hasObserver = typeof ResizeObserver !== "undefined";
const resizeProps = hasObserver === true ? {} : {
  style: "display:block;position:absolute;top:0;left:0;right:0;bottom:0;height:100%;width:100%;overflow:hidden;pointer-events:none;z-index:-1;",
  url: "about:blank"
};
const QResizeObserver = createComponent({
  name: "QResizeObserver",
  props: {
    debounce: {
      type: [String, Number],
      default: 100
    }
  },
  emits: ["resize"],
  setup(props, { emit }) {
    let timer = null, targetEl, size = { width: -1, height: -1 };
    function trigger(immediately) {
      if (immediately === true || props.debounce === 0 || props.debounce === "0") {
        emitEvent();
      } else if (timer === null) {
        timer = setTimeout(emitEvent, props.debounce);
      }
    }
    function emitEvent() {
      if (timer !== null) {
        clearTimeout(timer);
        timer = null;
      }
      if (targetEl) {
        const { offsetWidth: width, offsetHeight: height } = targetEl;
        if (width !== size.width || height !== size.height) {
          size = { width, height };
          emit("resize", size);
        }
      }
    }
    const { proxy } = getCurrentInstance();
    proxy.trigger = trigger;
    if (hasObserver === true) {
      let observer;
      const init = (stop2) => {
        targetEl = proxy.$el.parentNode;
        if (targetEl) {
          observer = new ResizeObserver(trigger);
          observer.observe(targetEl);
          emitEvent();
        } else if (stop2 !== true) {
          nextTick(() => {
            init(true);
          });
        }
      };
      onMounted(() => {
        init();
      });
      onBeforeUnmount(() => {
        timer !== null && clearTimeout(timer);
        if (observer !== void 0) {
          if (observer.disconnect !== void 0) {
            observer.disconnect();
          } else if (targetEl) {
            observer.unobserve(targetEl);
          }
        }
      });
      return noop;
    } else {
      let cleanup = function() {
        if (timer !== null) {
          clearTimeout(timer);
          timer = null;
        }
        if (curDocView !== void 0) {
          if (curDocView.removeEventListener !== void 0) {
            curDocView.removeEventListener("resize", trigger, listenOpts.passive);
          }
          curDocView = void 0;
        }
      }, onObjLoad = function() {
        cleanup();
        if (targetEl && targetEl.contentDocument) {
          curDocView = targetEl.contentDocument.defaultView;
          curDocView.addEventListener("resize", trigger, listenOpts.passive);
          emitEvent();
        }
      };
      const { isHydrated } = useHydration();
      let curDocView;
      onMounted(() => {
        nextTick(() => {
          targetEl = proxy.$el;
          targetEl && onObjLoad();
        });
      });
      onBeforeUnmount(cleanup);
      return () => {
        if (isHydrated.value === true) {
          return h("object", {
            class: "q--avoid-card-border",
            style: resizeProps.style,
            tabindex: -1,
            // fix for Firefox
            type: "text/html",
            data: resizeProps.url,
            "aria-hidden": "true",
            onLoad: onObjLoad
          });
        }
      };
    }
  }
});
const QHeader = createComponent({
  name: "QHeader",
  props: {
    modelValue: {
      type: Boolean,
      default: true
    },
    reveal: Boolean,
    revealOffset: {
      type: Number,
      default: 250
    },
    bordered: Boolean,
    elevated: Boolean,
    heightHint: {
      type: [String, Number],
      default: 50
    }
  },
  emits: ["reveal", "focusin"],
  setup(props, { slots, emit }) {
    const { proxy: { $q } } = getCurrentInstance();
    const $layout = inject(layoutKey, emptyRenderFn);
    if ($layout === emptyRenderFn) {
      console.error("QHeader needs to be child of QLayout");
      return emptyRenderFn;
    }
    const size = ref(parseInt(props.heightHint, 10));
    const revealed = ref(true);
    const fixed = computed(
      () => props.reveal === true || $layout.view.value.indexOf("H") !== -1 || $q.platform.is.ios && $layout.isContainer.value === true
    );
    const offset = computed(() => {
      if (props.modelValue !== true) {
        return 0;
      }
      if (fixed.value === true) {
        return revealed.value === true ? size.value : 0;
      }
      const offset2 = size.value - $layout.scroll.value.position;
      return offset2 > 0 ? offset2 : 0;
    });
    const hidden = computed(
      () => props.modelValue !== true || fixed.value === true && revealed.value !== true
    );
    const revealOnFocus = computed(
      () => props.modelValue === true && hidden.value === true && props.reveal === true
    );
    const classes = computed(
      () => "q-header q-layout__section--marginal " + (fixed.value === true ? "fixed" : "absolute") + "-top" + (props.bordered === true ? " q-header--bordered" : "") + (hidden.value === true ? " q-header--hidden" : "") + (props.modelValue !== true ? " q-layout--prevent-focus" : "")
    );
    const style = computed(() => {
      const view = $layout.rows.value.top, css = {};
      if (view[0] === "l" && $layout.left.space === true) {
        css[$q.lang.rtl === true ? "right" : "left"] = `${$layout.left.size}px`;
      }
      if (view[2] === "r" && $layout.right.space === true) {
        css[$q.lang.rtl === true ? "left" : "right"] = `${$layout.right.size}px`;
      }
      return css;
    });
    function updateLayout(prop, val) {
      $layout.update("header", prop, val);
    }
    function updateLocal(prop, val) {
      if (prop.value !== val) {
        prop.value = val;
      }
    }
    function onResize({ height }) {
      updateLocal(size, height);
      updateLayout("size", height);
    }
    function onFocusin(evt) {
      if (revealOnFocus.value === true) {
        updateLocal(revealed, true);
      }
      emit("focusin", evt);
    }
    watch(() => props.modelValue, (val) => {
      updateLayout("space", val);
      updateLocal(revealed, true);
      $layout.animate();
    });
    watch(offset, (val) => {
      updateLayout("offset", val);
    });
    watch(() => props.reveal, (val) => {
      val === false && updateLocal(revealed, props.modelValue);
    });
    watch(revealed, (val) => {
      $layout.animate();
      emit("reveal", val);
    });
    watch($layout.scroll, (scroll) => {
      props.reveal === true && updateLocal(
        revealed,
        scroll.direction === "up" || scroll.position <= props.revealOffset || scroll.position - scroll.inflectionPoint < 100
      );
    });
    const instance = {};
    $layout.instances.header = instance;
    props.modelValue === true && updateLayout("size", size.value);
    updateLayout("space", props.modelValue);
    updateLayout("offset", offset.value);
    onBeforeUnmount(() => {
      if ($layout.instances.header === instance) {
        $layout.instances.header = void 0;
        updateLayout("size", 0);
        updateLayout("offset", 0);
        updateLayout("space", false);
      }
    });
    return () => {
      const child = hUniqueSlot(slots.default, []);
      props.elevated === true && child.push(
        h("div", {
          class: "q-layout__shadow absolute-full overflow-hidden no-pointer-events"
        })
      );
      child.push(
        h(QResizeObserver, {
          debounce: 0,
          onResize
        })
      );
      return h("header", {
        class: classes.value,
        style: style.value,
        onFocusin
      }, child);
    };
  }
});
const QPageContainer = createComponent({
  name: "QPageContainer",
  setup(_, { slots }) {
    const { proxy: { $q } } = getCurrentInstance();
    const $layout = inject(layoutKey, emptyRenderFn);
    if ($layout === emptyRenderFn) {
      console.error("QPageContainer needs to be child of QLayout");
      return emptyRenderFn;
    }
    provide(pageContainerKey, true);
    const style = computed(() => {
      const css = {};
      if ($layout.header.space === true) {
        css.paddingTop = `${$layout.header.size}px`;
      }
      if ($layout.right.space === true) {
        css[`padding${$q.lang.rtl === true ? "Left" : "Right"}`] = `${$layout.right.size}px`;
      }
      if ($layout.footer.space === true) {
        css.paddingBottom = `${$layout.footer.size}px`;
      }
      if ($layout.left.space === true) {
        css[`padding${$q.lang.rtl === true ? "Right" : "Left"}`] = `${$layout.left.size}px`;
      }
      return css;
    });
    return () => h("div", {
      class: "q-page-container",
      style: style.value
    }, hSlot(slots.default));
  }
});
const modifiersAll = {
  left: true,
  right: true,
  up: true,
  down: true,
  horizontal: true,
  vertical: true
};
const directionList = Object.keys(modifiersAll);
modifiersAll.all = true;
function getModifierDirections(mod) {
  const dir = {};
  for (const direction of directionList) {
    if (mod[direction] === true) {
      dir[direction] = true;
    }
  }
  if (Object.keys(dir).length === 0) {
    return modifiersAll;
  }
  if (dir.horizontal === true) {
    dir.left = dir.right = true;
  } else if (dir.left === true && dir.right === true) {
    dir.horizontal = true;
  }
  if (dir.vertical === true) {
    dir.up = dir.down = true;
  } else if (dir.up === true && dir.down === true) {
    dir.vertical = true;
  }
  if (dir.horizontal === true && dir.vertical === true) {
    dir.all = true;
  }
  return dir;
}
const avoidNodeNamesList = ["INPUT", "TEXTAREA"];
function shouldStart(evt, ctx) {
  return ctx.event === void 0 && evt.target !== void 0 && evt.target.draggable !== true && typeof ctx.handler === "function" && avoidNodeNamesList.includes(evt.target.nodeName.toUpperCase()) === false && (evt.qClonedBy === void 0 || evt.qClonedBy.indexOf(ctx.uid) === -1);
}
function getChanges(evt, ctx, isFinal) {
  const pos = position(evt);
  let dir, distX = pos.left - ctx.event.x, distY = pos.top - ctx.event.y, absX = Math.abs(distX), absY = Math.abs(distY);
  const direction = ctx.direction;
  if (direction.horizontal === true && direction.vertical !== true) {
    dir = distX < 0 ? "left" : "right";
  } else if (direction.horizontal !== true && direction.vertical === true) {
    dir = distY < 0 ? "up" : "down";
  } else if (direction.up === true && distY < 0) {
    dir = "up";
    if (absX > absY) {
      if (direction.left === true && distX < 0) {
        dir = "left";
      } else if (direction.right === true && distX > 0) {
        dir = "right";
      }
    }
  } else if (direction.down === true && distY > 0) {
    dir = "down";
    if (absX > absY) {
      if (direction.left === true && distX < 0) {
        dir = "left";
      } else if (direction.right === true && distX > 0) {
        dir = "right";
      }
    }
  } else if (direction.left === true && distX < 0) {
    dir = "left";
    if (absX < absY) {
      if (direction.up === true && distY < 0) {
        dir = "up";
      } else if (direction.down === true && distY > 0) {
        dir = "down";
      }
    }
  } else if (direction.right === true && distX > 0) {
    dir = "right";
    if (absX < absY) {
      if (direction.up === true && distY < 0) {
        dir = "up";
      } else if (direction.down === true && distY > 0) {
        dir = "down";
      }
    }
  }
  let synthetic = false;
  if (dir === void 0 && isFinal === false) {
    if (ctx.event.isFirst === true || ctx.event.lastDir === void 0) {
      return {};
    }
    dir = ctx.event.lastDir;
    synthetic = true;
    if (dir === "left" || dir === "right") {
      pos.left -= distX;
      absX = 0;
      distX = 0;
    } else {
      pos.top -= distY;
      absY = 0;
      distY = 0;
    }
  }
  return {
    synthetic,
    payload: {
      evt,
      touch: ctx.event.mouse !== true,
      mouse: ctx.event.mouse === true,
      position: pos,
      direction: dir,
      isFirst: ctx.event.isFirst,
      isFinal: isFinal === true,
      duration: Date.now() - ctx.event.time,
      distance: {
        x: absX,
        y: absY
      },
      offset: {
        x: distX,
        y: distY
      },
      delta: {
        x: pos.left - ctx.event.lastX,
        y: pos.top - ctx.event.lastY
      }
    }
  };
}
let uid = 0;
const TouchPan = createDirective(
  {
    name: "touch-pan",
    beforeMount(el, { value: value2, modifiers }) {
      if (modifiers.mouse !== true && client.has.touch !== true) return;
      function handleEvent(evt, mouseEvent) {
        if (modifiers.mouse === true && mouseEvent === true) {
          stopAndPrevent(evt);
        } else {
          modifiers.stop === true && stop(evt);
          modifiers.prevent === true && prevent(evt);
        }
      }
      const ctx = {
        uid: "qvtp_" + uid++,
        handler: value2,
        modifiers,
        direction: getModifierDirections(modifiers),
        noop,
        mouseStart(evt) {
          if (shouldStart(evt, ctx) && leftClick(evt)) {
            addEvt(ctx, "temp", [
              [document, "mousemove", "move", "notPassiveCapture"],
              [document, "mouseup", "end", "passiveCapture"]
            ]);
            ctx.start(evt, true);
          }
        },
        touchStart(evt) {
          if (shouldStart(evt, ctx)) {
            const target = evt.target;
            addEvt(ctx, "temp", [
              [target, "touchmove", "move", "notPassiveCapture"],
              [target, "touchcancel", "end", "passiveCapture"],
              [target, "touchend", "end", "passiveCapture"]
            ]);
            ctx.start(evt);
          }
        },
        start(evt, mouseEvent) {
          client.is.firefox === true && preventDraggable(el, true);
          ctx.lastEvt = evt;
          if (mouseEvent === true || modifiers.stop === true) {
            if (ctx.direction.all !== true && (mouseEvent !== true || ctx.modifiers.mouseAllDir !== true && ctx.modifiers.mousealldir !== true)) {
              const clone = evt.type.indexOf("mouse") !== -1 ? new MouseEvent(evt.type, evt) : new TouchEvent(evt.type, evt);
              evt.defaultPrevented === true && prevent(clone);
              evt.cancelBubble === true && stop(clone);
              Object.assign(clone, {
                qKeyEvent: evt.qKeyEvent,
                qClickOutside: evt.qClickOutside,
                qAnchorHandled: evt.qAnchorHandled,
                qClonedBy: evt.qClonedBy === void 0 ? [ctx.uid] : evt.qClonedBy.concat(ctx.uid)
              });
              ctx.initialEvent = {
                target: evt.target,
                event: clone
              };
            }
            stop(evt);
          }
          const { left, top } = position(evt);
          ctx.event = {
            x: left,
            y: top,
            time: Date.now(),
            mouse: mouseEvent === true,
            detected: false,
            isFirst: true,
            isFinal: false,
            lastX: left,
            lastY: top
          };
        },
        move(evt) {
          if (ctx.event === void 0) return;
          const pos = position(evt), distX = pos.left - ctx.event.x, distY = pos.top - ctx.event.y;
          if (distX === 0 && distY === 0) return;
          ctx.lastEvt = evt;
          const isMouseEvt = ctx.event.mouse === true;
          const start = () => {
            handleEvent(evt, isMouseEvt);
            let cursor;
            if (modifiers.preserveCursor !== true && modifiers.preservecursor !== true) {
              cursor = document.documentElement.style.cursor || "";
              document.documentElement.style.cursor = "grabbing";
            }
            isMouseEvt === true && document.body.classList.add("no-pointer-events--children");
            document.body.classList.add("non-selectable");
            clearSelection();
            ctx.styleCleanup = (withDelayedFn) => {
              ctx.styleCleanup = void 0;
              if (cursor !== void 0) {
                document.documentElement.style.cursor = cursor;
              }
              document.body.classList.remove("non-selectable");
              if (isMouseEvt === true) {
                const remove = () => {
                  document.body.classList.remove("no-pointer-events--children");
                };
                if (withDelayedFn !== void 0) {
                  setTimeout(() => {
                    remove();
                    withDelayedFn();
                  }, 50);
                } else {
                  remove();
                }
              } else if (withDelayedFn !== void 0) {
                withDelayedFn();
              }
            };
          };
          if (ctx.event.detected === true) {
            ctx.event.isFirst !== true && handleEvent(evt, ctx.event.mouse);
            const { payload, synthetic } = getChanges(evt, ctx, false);
            if (payload !== void 0) {
              if (ctx.handler(payload) === false) {
                ctx.end(evt);
              } else {
                if (ctx.styleCleanup === void 0 && ctx.event.isFirst === true) {
                  start();
                }
                ctx.event.lastX = payload.position.left;
                ctx.event.lastY = payload.position.top;
                ctx.event.lastDir = synthetic === true ? void 0 : payload.direction;
                ctx.event.isFirst = false;
              }
            }
            return;
          }
          if (ctx.direction.all === true || isMouseEvt === true && (ctx.modifiers.mouseAllDir === true || ctx.modifiers.mousealldir === true)) {
            start();
            ctx.event.detected = true;
            ctx.move(evt);
            return;
          }
          const absX = Math.abs(distX), absY = Math.abs(distY);
          if (absX !== absY) {
            if (ctx.direction.horizontal === true && absX > absY || ctx.direction.vertical === true && absX < absY || ctx.direction.up === true && absX < absY && distY < 0 || ctx.direction.down === true && absX < absY && distY > 0 || ctx.direction.left === true && absX > absY && distX < 0 || ctx.direction.right === true && absX > absY && distX > 0) {
              ctx.event.detected = true;
              ctx.move(evt);
            } else {
              ctx.end(evt, true);
            }
          }
        },
        end(evt, abort) {
          if (ctx.event === void 0) return;
          cleanEvt(ctx, "temp");
          client.is.firefox === true && preventDraggable(el, false);
          if (abort === true) {
            ctx.styleCleanup !== void 0 && ctx.styleCleanup();
            if (ctx.event.detected !== true && ctx.initialEvent !== void 0) {
              ctx.initialEvent.target.dispatchEvent(ctx.initialEvent.event);
            }
          } else if (ctx.event.detected === true) {
            ctx.event.isFirst === true && ctx.handler(getChanges(evt === void 0 ? ctx.lastEvt : evt, ctx).payload);
            const { payload } = getChanges(evt === void 0 ? ctx.lastEvt : evt, ctx, true);
            const fn = () => {
              ctx.handler(payload);
            };
            if (ctx.styleCleanup !== void 0) {
              ctx.styleCleanup(fn);
            } else {
              fn();
            }
          }
          ctx.event = void 0;
          ctx.initialEvent = void 0;
          ctx.lastEvt = void 0;
        }
      };
      el.__qtouchpan = ctx;
      if (modifiers.mouse === true) {
        const capture = modifiers.mouseCapture === true || modifiers.mousecapture === true ? "Capture" : "";
        addEvt(ctx, "main", [
          [el, "mousedown", "mouseStart", `passive${capture}`]
        ]);
      }
      client.has.touch === true && addEvt(ctx, "main", [
        [el, "touchstart", "touchStart", `passive${modifiers.capture === true ? "Capture" : ""}`],
        [el, "touchmove", "noop", "notPassiveCapture"]
        // cannot be passive (ex: iOS scroll)
      ]);
    },
    updated(el, bindings) {
      const ctx = el.__qtouchpan;
      if (ctx !== void 0) {
        if (bindings.oldValue !== bindings.value) {
          typeof value !== "function" && ctx.end();
          ctx.handler = bindings.value;
        }
        ctx.direction = getModifierDirections(bindings.modifiers);
      }
    },
    beforeUnmount(el) {
      const ctx = el.__qtouchpan;
      if (ctx !== void 0) {
        ctx.event !== void 0 && ctx.end();
        cleanEvt(ctx, "main");
        cleanEvt(ctx, "temp");
        client.is.firefox === true && preventDraggable(el, false);
        ctx.styleCleanup !== void 0 && ctx.styleCleanup();
        delete el.__qtouchpan;
      }
    }
  }
);
const QSplitter = createComponent({
  name: "QSplitter",
  props: {
    ...useDarkProps,
    modelValue: {
      type: Number,
      required: true
    },
    reverse: Boolean,
    unit: {
      type: String,
      default: "%",
      validator: (v) => ["%", "px"].includes(v)
    },
    limits: {
      type: Array,
      validator: (v) => {
        if (v.length !== 2) return false;
        if (typeof v[0] !== "number" || typeof v[1] !== "number") return false;
        return v[0] >= 0 && v[0] <= v[1];
      }
    },
    emitImmediately: Boolean,
    horizontal: Boolean,
    disable: Boolean,
    beforeClass: [Array, String, Object],
    afterClass: [Array, String, Object],
    separatorClass: [Array, String, Object],
    separatorStyle: [Array, String, Object]
  },
  emits: ["update:modelValue"],
  setup(props, { slots, emit }) {
    const { proxy: { $q } } = getCurrentInstance();
    const isDark = useDark(props, $q);
    const rootRef = ref(null);
    const sideRefs = {
      before: ref(null),
      after: ref(null)
    };
    const classes = computed(
      () => `q-splitter no-wrap ${props.horizontal === true ? "q-splitter--horizontal column" : "q-splitter--vertical row"} q-splitter--${props.disable === true ? "disabled" : "workable"}` + (isDark.value === true ? " q-splitter--dark" : "")
    );
    const propName = computed(() => props.horizontal === true ? "height" : "width");
    const side = computed(() => props.reverse !== true ? "before" : "after");
    const computedLimits = computed(() => props.limits !== void 0 ? props.limits : props.unit === "%" ? [10, 90] : [50, Infinity]);
    function getCSSValue(value2) {
      return (props.unit === "%" ? value2 : Math.round(value2)) + props.unit;
    }
    const styles = computed(() => ({
      [side.value]: {
        [propName.value]: getCSSValue(props.modelValue)
      }
    }));
    let __dir, __maxValue, __value, __multiplier, __normalized;
    function pan(evt) {
      if (evt.isFirst === true) {
        const size = rootRef.value.getBoundingClientRect()[propName.value];
        __dir = props.horizontal === true ? "up" : "left";
        __maxValue = props.unit === "%" ? 100 : size;
        __value = Math.min(__maxValue, computedLimits.value[1], Math.max(computedLimits.value[0], props.modelValue));
        __multiplier = (props.reverse !== true ? 1 : -1) * (props.horizontal === true ? 1 : $q.lang.rtl === true ? -1 : 1) * (props.unit === "%" ? size === 0 ? 0 : 100 / size : 1);
        rootRef.value.classList.add("q-splitter--active");
        return;
      }
      if (evt.isFinal === true) {
        if (__normalized !== props.modelValue) {
          emit("update:modelValue", __normalized);
        }
        rootRef.value.classList.remove("q-splitter--active");
        return;
      }
      const val = __value + __multiplier * (evt.direction === __dir ? -1 : 1) * evt.distance[props.horizontal === true ? "y" : "x"];
      __normalized = Math.min(__maxValue, computedLimits.value[1], Math.max(computedLimits.value[0], val));
      sideRefs[side.value].value.style[propName.value] = getCSSValue(__normalized);
      if (props.emitImmediately === true && props.modelValue !== __normalized) {
        emit("update:modelValue", __normalized);
      }
    }
    const sepDirective = computed(() => {
      return [[
        TouchPan,
        pan,
        void 0,
        {
          [props.horizontal === true ? "vertical" : "horizontal"]: true,
          prevent: true,
          stop: true,
          mouse: true,
          mouseAllDir: true
        }
      ]];
    });
    function normalize(val, limits) {
      if (val < limits[0]) {
        emit("update:modelValue", limits[0]);
      } else if (val > limits[1]) {
        emit("update:modelValue", limits[1]);
      }
    }
    watch(() => props.modelValue, (v) => {
      normalize(v, computedLimits.value);
    });
    watch(() => props.limits, () => {
      nextTick(() => {
        normalize(props.modelValue, computedLimits.value);
      });
    });
    return () => {
      const child = [
        h("div", {
          ref: sideRefs.before,
          class: [
            "q-splitter__panel q-splitter__before" + (props.reverse === true ? " col" : ""),
            props.beforeClass
          ],
          style: styles.value.before
        }, hSlot(slots.before)),
        h("div", {
          class: [
            "q-splitter__separator",
            props.separatorClass
          ],
          style: props.separatorStyle,
          "aria-disabled": props.disable === true ? "true" : void 0
        }, [
          hDir(
            "div",
            { class: "q-splitter__separator-area absolute-full" },
            hSlot(slots.separator),
            "sep",
            props.disable !== true,
            () => sepDirective.value
          )
        ]),
        h("div", {
          ref: sideRefs.after,
          class: [
            "q-splitter__panel q-splitter__after" + (props.reverse === true ? "" : " col"),
            props.afterClass
          ],
          style: styles.value.after
        }, hSlot(slots.after))
      ];
      return h("div", {
        class: classes.value,
        ref: rootRef
      }, hMergeSlot(slots.default, child));
    };
  }
});
const { passive } = listenOpts;
const axisValues = ["both", "horizontal", "vertical"];
const QScrollObserver = createComponent({
  name: "QScrollObserver",
  props: {
    axis: {
      type: String,
      validator: (v) => axisValues.includes(v),
      default: "vertical"
    },
    debounce: [String, Number],
    scrollTarget: scrollTargetProp
  },
  emits: ["scroll"],
  setup(props, { emit }) {
    const scroll = {
      position: {
        top: 0,
        left: 0
      },
      direction: "down",
      directionChanged: false,
      delta: {
        top: 0,
        left: 0
      },
      inflectionPoint: {
        top: 0,
        left: 0
      }
    };
    let clearTimer = null, localScrollTarget, parentEl;
    watch(() => props.scrollTarget, () => {
      unconfigureScrollTarget();
      configureScrollTarget();
    });
    function emitEvent() {
      clearTimer !== null && clearTimer();
      const top = Math.max(0, getVerticalScrollPosition(localScrollTarget));
      const left = getHorizontalScrollPosition(localScrollTarget);
      const delta = {
        top: top - scroll.position.top,
        left: left - scroll.position.left
      };
      if (props.axis === "vertical" && delta.top === 0 || props.axis === "horizontal" && delta.left === 0) return;
      const curDir = Math.abs(delta.top) >= Math.abs(delta.left) ? delta.top < 0 ? "up" : "down" : delta.left < 0 ? "left" : "right";
      scroll.position = { top, left };
      scroll.directionChanged = scroll.direction !== curDir;
      scroll.delta = delta;
      if (scroll.directionChanged === true) {
        scroll.direction = curDir;
        scroll.inflectionPoint = scroll.position;
      }
      emit("scroll", { ...scroll });
    }
    function configureScrollTarget() {
      localScrollTarget = getScrollTarget(parentEl, props.scrollTarget);
      localScrollTarget.addEventListener("scroll", trigger, passive);
      trigger(true);
    }
    function unconfigureScrollTarget() {
      if (localScrollTarget !== void 0) {
        localScrollTarget.removeEventListener("scroll", trigger, passive);
        localScrollTarget = void 0;
      }
    }
    function trigger(immediately) {
      if (immediately === true || props.debounce === 0 || props.debounce === "0") {
        emitEvent();
      } else if (clearTimer === null) {
        const [timer, fn] = props.debounce ? [setTimeout(emitEvent, props.debounce), clearTimeout] : [requestAnimationFrame(emitEvent), cancelAnimationFrame];
        clearTimer = () => {
          fn(timer);
          clearTimer = null;
        };
      }
    }
    const { proxy } = getCurrentInstance();
    watch(() => proxy.$q.lang.rtl, emitEvent);
    onMounted(() => {
      parentEl = proxy.$el.parentNode;
      configureScrollTarget();
    });
    onBeforeUnmount(() => {
      clearTimer !== null && clearTimer();
      unconfigureScrollTarget();
    });
    Object.assign(proxy, {
      trigger,
      getPosition: () => scroll
    });
    return noop;
  }
});
const QLayout = createComponent({
  name: "QLayout",
  props: {
    container: Boolean,
    view: {
      type: String,
      default: "hhh lpr fff",
      validator: (v) => /^(h|l)h(h|r) lpr (f|l)f(f|r)$/.test(v.toLowerCase())
    },
    onScroll: Function,
    onScrollHeight: Function,
    onResize: Function
  },
  setup(props, { slots, emit }) {
    const { proxy: { $q } } = getCurrentInstance();
    const rootRef = ref(null);
    const height = ref($q.screen.height);
    const width = ref(props.container === true ? 0 : $q.screen.width);
    const scroll = ref({ position: 0, direction: "down", inflectionPoint: 0 });
    const containerHeight = ref(0);
    const scrollbarWidth = ref(isRuntimeSsrPreHydration.value === true ? 0 : getScrollbarWidth());
    const classes = computed(
      () => "q-layout q-layout--" + (props.container === true ? "containerized" : "standard")
    );
    const style = computed(() => props.container === false ? { minHeight: $q.screen.height + "px" } : null);
    const targetStyle = computed(() => scrollbarWidth.value !== 0 ? { [$q.lang.rtl === true ? "left" : "right"]: `${scrollbarWidth.value}px` } : null);
    const targetChildStyle = computed(() => scrollbarWidth.value !== 0 ? {
      [$q.lang.rtl === true ? "right" : "left"]: 0,
      [$q.lang.rtl === true ? "left" : "right"]: `-${scrollbarWidth.value}px`,
      width: `calc(100% + ${scrollbarWidth.value}px)`
    } : null);
    function onPageScroll(data) {
      if (props.container === true || document.qScrollPrevented !== true) {
        const info = {
          position: data.position.top,
          direction: data.direction,
          directionChanged: data.directionChanged,
          inflectionPoint: data.inflectionPoint.top,
          delta: data.delta.top
        };
        scroll.value = info;
        props.onScroll !== void 0 && emit("scroll", info);
      }
    }
    function onPageResize(data) {
      const { height: newHeight, width: newWidth } = data;
      let resized = false;
      if (height.value !== newHeight) {
        resized = true;
        height.value = newHeight;
        props.onScrollHeight !== void 0 && emit("scrollHeight", newHeight);
        updateScrollbarWidth();
      }
      if (width.value !== newWidth) {
        resized = true;
        width.value = newWidth;
      }
      if (resized === true && props.onResize !== void 0) {
        emit("resize", data);
      }
    }
    function onContainerResize({ height: height2 }) {
      if (containerHeight.value !== height2) {
        containerHeight.value = height2;
        updateScrollbarWidth();
      }
    }
    function updateScrollbarWidth() {
      if (props.container === true) {
        const width2 = height.value > containerHeight.value ? getScrollbarWidth() : 0;
        if (scrollbarWidth.value !== width2) {
          scrollbarWidth.value = width2;
        }
      }
    }
    let animateTimer = null;
    const $layout = {
      instances: {},
      view: computed(() => props.view),
      isContainer: computed(() => props.container),
      rootRef,
      height,
      containerHeight,
      scrollbarWidth,
      totalWidth: computed(() => width.value + scrollbarWidth.value),
      rows: computed(() => {
        const rows = props.view.toLowerCase().split(" ");
        return {
          top: rows[0].split(""),
          middle: rows[1].split(""),
          bottom: rows[2].split("")
        };
      }),
      header: reactive({ size: 0, offset: 0, space: false }),
      right: reactive({ size: 300, offset: 0, space: false }),
      footer: reactive({ size: 0, offset: 0, space: false }),
      left: reactive({ size: 300, offset: 0, space: false }),
      scroll,
      animate() {
        if (animateTimer !== null) {
          clearTimeout(animateTimer);
        } else {
          document.body.classList.add("q-body--layout-animate");
        }
        animateTimer = setTimeout(() => {
          animateTimer = null;
          document.body.classList.remove("q-body--layout-animate");
        }, 155);
      },
      update(part, prop, val) {
        $layout[part][prop] = val;
      }
    };
    provide(layoutKey, $layout);
    if (getScrollbarWidth() > 0) {
      let restoreScrollbar = function() {
        timer = null;
        el.classList.remove("hide-scrollbar");
      }, hideScrollbar = function() {
        if (timer === null) {
          if (el.scrollHeight > $q.screen.height) return;
          el.classList.add("hide-scrollbar");
        } else {
          clearTimeout(timer);
        }
        timer = setTimeout(restoreScrollbar, 300);
      }, updateScrollEvent = function(action) {
        if (timer !== null && action === "remove") {
          clearTimeout(timer);
          restoreScrollbar();
        }
        window[`${action}EventListener`]("resize", hideScrollbar);
      };
      let timer = null;
      const el = document.body;
      watch(
        () => props.container !== true ? "add" : "remove",
        updateScrollEvent
      );
      props.container !== true && updateScrollEvent("add");
      onUnmounted(() => {
        updateScrollEvent("remove");
      });
    }
    return () => {
      const content = hMergeSlot(slots.default, [
        h(QScrollObserver, { onScroll: onPageScroll }),
        h(QResizeObserver, { onResize: onPageResize })
      ]);
      const layout = h("div", {
        class: classes.value,
        style: style.value,
        ref: props.container === true ? void 0 : rootRef,
        tabindex: -1
      }, content);
      if (props.container === true) {
        return h("div", {
          class: "q-layout-container overflow-hidden",
          ref: rootRef
        }, [
          h(QResizeObserver, { onResize: onContainerResize }),
          h("div", {
            class: "absolute-full",
            style: targetStyle.value
          }, [
            h("div", {
              class: "scroll",
              style: targetChildStyle.value
            }, [layout])
          ])
        ]);
      }
      return layout;
    };
  }
});
const QSlideTransition = createComponent({
  name: "QSlideTransition",
  props: {
    appear: Boolean,
    duration: {
      type: Number,
      default: 300
    }
  },
  emits: ["show", "hide"],
  setup(props, { slots, emit }) {
    let animating = false, doneFn, element;
    let timer = null, timerFallback = null, animListener, lastEvent;
    function cleanup() {
      doneFn && doneFn();
      doneFn = null;
      animating = false;
      if (timer !== null) {
        clearTimeout(timer);
        timer = null;
      }
      if (timerFallback !== null) {
        clearTimeout(timerFallback);
        timerFallback = null;
      }
      element !== void 0 && element.removeEventListener("transitionend", animListener);
      animListener = null;
    }
    function begin(el, height, done) {
      if (height !== void 0) {
        el.style.height = `${height}px`;
      }
      el.style.transition = `height ${props.duration}ms cubic-bezier(.25, .8, .50, 1)`;
      animating = true;
      doneFn = done;
    }
    function end(el, event) {
      el.style.overflowY = null;
      el.style.height = null;
      el.style.transition = null;
      cleanup();
      event !== lastEvent && emit(event);
    }
    function onEnter(el, done) {
      let pos = 0;
      element = el;
      if (animating === true) {
        cleanup();
        pos = el.offsetHeight === el.scrollHeight ? 0 : void 0;
      } else {
        lastEvent = "hide";
        el.style.overflowY = "hidden";
      }
      begin(el, pos, done);
      timer = setTimeout(() => {
        timer = null;
        el.style.height = `${el.scrollHeight}px`;
        animListener = (evt) => {
          timerFallback = null;
          if (Object(evt) !== evt || evt.target === el) {
            end(el, "show");
          }
        };
        el.addEventListener("transitionend", animListener);
        timerFallback = setTimeout(animListener, props.duration * 1.1);
      }, 100);
    }
    function onLeave(el, done) {
      let pos;
      element = el;
      if (animating === true) {
        cleanup();
      } else {
        lastEvent = "show";
        el.style.overflowY = "hidden";
        pos = el.scrollHeight;
      }
      begin(el, pos, done);
      timer = setTimeout(() => {
        timer = null;
        el.style.height = 0;
        animListener = (evt) => {
          timerFallback = null;
          if (Object(evt) !== evt || evt.target === el) {
            end(el, "hide");
          }
        };
        el.addEventListener("transitionend", animListener);
        timerFallback = setTimeout(animListener, props.duration * 1.1);
      }, 100);
    }
    onBeforeUnmount(() => {
      animating === true && cleanup();
    });
    return () => h(Transition, {
      css: false,
      appear: props.appear,
      onEnter,
      onLeave
    }, slots.default);
  }
});
const tickStrategyOptions = ["none", "strict", "leaf", "leaf-filtered"];
const QTree = createComponent({
  name: "QTree",
  props: {
    ...useDarkProps,
    nodes: {
      type: Array,
      required: true
    },
    nodeKey: {
      type: String,
      required: true
    },
    labelKey: {
      type: String,
      default: "label"
    },
    childrenKey: {
      type: String,
      default: "children"
    },
    dense: Boolean,
    color: String,
    controlColor: String,
    textColor: String,
    selectedColor: String,
    icon: String,
    tickStrategy: {
      type: String,
      default: "none",
      validator: (v) => tickStrategyOptions.includes(v)
    },
    ticked: Array,
    // v-model:ticked
    expanded: Array,
    // v-model:expanded
    selected: {},
    // v-model:selected
    noSelectionUnset: Boolean,
    defaultExpandAll: Boolean,
    accordion: Boolean,
    filter: String,
    filterMethod: Function,
    duration: {},
    noConnectors: Boolean,
    noTransition: Boolean,
    noNodesLabel: String,
    noResultsLabel: String
  },
  emits: [
    "update:expanded",
    "update:ticked",
    "update:selected",
    "lazyLoad",
    "afterShow",
    "afterHide"
  ],
  setup(props, { slots, emit }) {
    const { proxy } = getCurrentInstance();
    const { $q } = proxy;
    const isDark = useDark(props, $q);
    const lazy = ref({});
    const innerTicked = ref(props.ticked || []);
    const innerExpanded = ref(props.expanded || []);
    let blurTargets = {};
    onBeforeUpdate(() => {
      blurTargets = {};
    });
    const classes = computed(
      () => `q-tree q-tree--${props.dense === true ? "dense" : "standard"}` + (props.noConnectors === true ? " q-tree--no-connectors" : "") + (isDark.value === true ? " q-tree--dark" : "") + (props.color !== void 0 ? ` text-${props.color}` : "")
    );
    const hasSelection = computed(() => props.selected !== void 0);
    const computedIcon = computed(() => props.icon || $q.iconSet.tree.icon);
    const computedControlColor = computed(() => props.controlColor || props.color);
    const textColorClass = computed(() => props.textColor !== void 0 ? ` text-${props.textColor}` : "");
    const selectedColorClass = computed(() => {
      const color = props.selectedColor || props.color;
      return color ? ` text-${color}` : "";
    });
    const computedFilterMethod = computed(() => props.filterMethod !== void 0 ? props.filterMethod : (node, filter) => {
      const filt = filter.toLowerCase();
      return node[props.labelKey] && node[props.labelKey].toLowerCase().indexOf(filt) !== -1;
    });
    const meta = computed(() => {
      const meta2 = {};
      const travel = (node, parent) => {
        const tickStrategy = node.tickStrategy || (parent ? parent.tickStrategy : props.tickStrategy);
        const key = node[props.nodeKey], isParent = node[props.childrenKey] && Array.isArray(node[props.childrenKey]) && node[props.childrenKey].length !== 0, selectable = node.disabled !== true && hasSelection.value === true && node.selectable !== false, expandable = node.disabled !== true && node.expandable !== false, hasTicking = tickStrategy !== "none", strictTicking = tickStrategy === "strict", leafFilteredTicking = tickStrategy === "leaf-filtered", leafTicking = tickStrategy === "leaf" || tickStrategy === "leaf-filtered";
        let tickable = node.disabled !== true && node.tickable !== false;
        if (leafTicking === true && tickable === true && parent && parent.tickable !== true) {
          tickable = false;
        }
        let localLazy = node.lazy;
        if (localLazy === true && lazy.value[key] !== void 0 && Array.isArray(node[props.childrenKey]) === true) {
          localLazy = lazy.value[key];
        }
        const m = {
          key,
          parent,
          isParent,
          lazy: localLazy,
          disabled: node.disabled,
          link: node.disabled !== true && (selectable === true || expandable === true && (isParent === true || localLazy === true)),
          children: [],
          matchesFilter: props.filter ? computedFilterMethod.value(node, props.filter) : true,
          selected: key === props.selected && selectable === true,
          selectable,
          expanded: isParent === true ? innerExpanded.value.includes(key) : false,
          expandable,
          noTick: node.noTick === true || strictTicking !== true && localLazy && localLazy !== "loaded",
          tickable,
          tickStrategy,
          hasTicking,
          strictTicking,
          leafFilteredTicking,
          leafTicking,
          ticked: strictTicking === true ? innerTicked.value.includes(key) : isParent === true ? false : innerTicked.value.includes(key)
        };
        meta2[key] = m;
        if (isParent === true) {
          m.children = node[props.childrenKey].map((n) => travel(n, m));
          if (props.filter) {
            if (m.matchesFilter !== true) {
              m.matchesFilter = m.children.some((n) => n.matchesFilter);
            } else if (m.noTick !== true && m.disabled !== true && m.tickable === true && leafFilteredTicking === true && m.children.every((n) => n.matchesFilter !== true || n.noTick === true || n.tickable !== true) === true) {
              m.tickable = false;
            }
          }
          if (m.matchesFilter === true) {
            if (m.noTick !== true && strictTicking !== true && m.children.every((n) => n.noTick) === true) {
              m.noTick = true;
            }
            if (leafTicking) {
              m.ticked = false;
              m.indeterminate = m.children.some((node2) => node2.indeterminate === true);
              m.tickable = m.tickable === true && m.children.some((node2) => node2.tickable);
              if (m.indeterminate !== true) {
                const sel = m.children.reduce((acc, meta3) => meta3.ticked === true ? acc + 1 : acc, 0);
                if (sel === m.children.length) {
                  m.ticked = true;
                } else if (sel > 0) {
                  m.indeterminate = true;
                }
              }
              if (m.indeterminate === true) {
                m.indeterminateNextState = m.children.every((meta3) => meta3.tickable !== true || meta3.ticked !== true);
              }
            }
          }
        }
        return m;
      };
      props.nodes.forEach((node) => travel(node, null));
      return meta2;
    });
    watch(() => props.ticked, (val) => {
      innerTicked.value = val;
    });
    watch(() => props.expanded, (val) => {
      innerExpanded.value = val;
    });
    function getNodeByKey(key) {
      const reduce = [].reduce;
      const find = (result, node) => {
        if (result || !node) {
          return result;
        }
        if (Array.isArray(node) === true) {
          return reduce.call(Object(node), find, result);
        }
        if (node[props.nodeKey] === key) {
          return node;
        }
        if (node[props.childrenKey]) {
          return find(null, node[props.childrenKey]);
        }
      };
      return find(null, props.nodes);
    }
    function getTickedNodes() {
      return innerTicked.value.map((key) => getNodeByKey(key));
    }
    function getExpandedNodes() {
      return innerExpanded.value.map((key) => getNodeByKey(key));
    }
    function isExpanded(key) {
      return key && meta.value[key] ? meta.value[key].expanded : false;
    }
    function collapseAll() {
      if (props.expanded !== void 0) {
        emit("update:expanded", []);
      } else {
        innerExpanded.value = [];
      }
    }
    function expandAll() {
      const expanded = [];
      const travel = (node) => {
        if (node[props.childrenKey] && node[props.childrenKey].length !== 0) {
          if (node.expandable !== false && node.disabled !== true) {
            expanded.push(node[props.nodeKey]);
            node[props.childrenKey].forEach(travel);
          }
        }
      };
      props.nodes.forEach(travel);
      if (props.expanded !== void 0) {
        emit("update:expanded", expanded);
      } else {
        innerExpanded.value = expanded;
      }
    }
    function setExpanded(key, state, node = getNodeByKey(key), m = meta.value[key]) {
      if (m.lazy && m.lazy !== "loaded") {
        if (m.lazy === "loading") return;
        lazy.value[key] = "loading";
        if (Array.isArray(node[props.childrenKey]) !== true) {
          node[props.childrenKey] = [];
        }
        emit("lazyLoad", {
          node,
          key,
          done: (children) => {
            lazy.value[key] = "loaded";
            node[props.childrenKey] = Array.isArray(children) === true ? children : [];
            nextTick(() => {
              const localMeta = meta.value[key];
              if (localMeta && localMeta.isParent === true) {
                localSetExpanded(key, true);
              }
            });
          },
          fail: () => {
            delete lazy.value[key];
            if (node[props.childrenKey].length === 0) {
              delete node[props.childrenKey];
            }
          }
        });
      } else if (m.isParent === true && m.expandable === true) {
        localSetExpanded(key, state);
      }
    }
    function localSetExpanded(key, state) {
      let target = innerExpanded.value;
      const shouldEmit = props.expanded !== void 0;
      if (shouldEmit === true) {
        target = target.slice();
      }
      if (state) {
        if (props.accordion) {
          if (meta.value[key]) {
            const collapse = [];
            if (meta.value[key].parent) {
              meta.value[key].parent.children.forEach((m) => {
                if (m.key !== key && m.expandable === true) {
                  collapse.push(m.key);
                }
              });
            } else {
              props.nodes.forEach((node) => {
                const k = node[props.nodeKey];
                if (k !== key) {
                  collapse.push(k);
                }
              });
            }
            if (collapse.length !== 0) {
              target = target.filter((k) => collapse.includes(k) === false);
            }
          }
        }
        target = target.concat([key]).filter((key2, index, self) => self.indexOf(key2) === index);
      } else {
        target = target.filter((k) => k !== key);
      }
      if (shouldEmit === true) {
        emit("update:expanded", target);
      } else {
        innerExpanded.value = target;
      }
    }
    function isTicked(key) {
      return key && meta.value[key] ? meta.value[key].ticked : false;
    }
    function setTicked(keys, state) {
      let target = innerTicked.value;
      const shouldEmit = props.ticked !== void 0;
      if (shouldEmit === true) {
        target = target.slice();
      }
      if (state) {
        target = target.concat(keys).filter((key, index, self) => self.indexOf(key) === index);
      } else {
        target = target.filter((k) => keys.includes(k) === false);
      }
      if (shouldEmit === true) {
        emit("update:ticked", target);
      }
    }
    function getSlotScope(node, meta2, key) {
      const scope = { tree: proxy, node, key, color: props.color, dark: isDark.value };
      injectProp(
        scope,
        "expanded",
        () => {
          return meta2.expanded;
        },
        (val) => {
          val !== meta2.expanded && setExpanded(key, val);
        }
      );
      injectProp(
        scope,
        "ticked",
        () => {
          return meta2.ticked;
        },
        (val) => {
          val !== meta2.ticked && setTicked([key], val);
        }
      );
      return scope;
    }
    function getChildren(nodes) {
      return (props.filter ? nodes.filter((n) => meta.value[n[props.nodeKey]].matchesFilter) : nodes).map((child) => getNode(child));
    }
    function getNodeMedia(node) {
      if (node.icon !== void 0) {
        return h(QIcon, {
          class: "q-tree__icon q-mr-sm",
          name: node.icon,
          color: node.iconColor
        });
      }
      const src = node.img || node.avatar;
      if (src) {
        return h("img", {
          class: `q-tree__${node.img ? "img" : "avatar"} q-mr-sm`,
          src
        });
      }
    }
    function onShow() {
      emit("afterShow");
    }
    function onHide() {
      emit("afterHide");
    }
    function getNode(node) {
      const key = node[props.nodeKey], m = meta.value[key], header = node.header ? slots[`header-${node.header}`] || slots["default-header"] : slots["default-header"];
      const children = m.isParent === true ? getChildren(node[props.childrenKey]) : [];
      const isParent = children.length !== 0 || m.lazy && m.lazy !== "loaded";
      let body = node.body ? slots[`body-${node.body}`] || slots["default-body"] : slots["default-body"];
      const slotScope = header !== void 0 || body !== void 0 ? getSlotScope(node, m, key) : null;
      if (body !== void 0) {
        body = h("div", { class: "q-tree__node-body relative-position" }, [
          h("div", { class: textColorClass.value }, [
            body(slotScope)
          ])
        ]);
      }
      return h("div", {
        key,
        class: `q-tree__node relative-position q-tree__node--${isParent === true ? "parent" : "child"}`
      }, [
        h("div", {
          class: "q-tree__node-header relative-position row no-wrap items-center" + (m.link === true ? " q-tree__node--link q-hoverable q-focusable" : "") + (m.selected === true ? " q-tree__node--selected" : "") + (m.disabled === true ? " q-tree__node--disabled" : ""),
          tabindex: m.link === true ? 0 : -1,
          ariaExpanded: children.length > 0 ? m.expanded : null,
          role: "treeitem",
          onClick: (e) => {
            onClick(node, m, e);
          },
          onKeypress(e) {
            if (shouldIgnoreKey(e) !== true) {
              if (e.keyCode === 13) {
                onClick(node, m, e, true);
              } else if (e.keyCode === 32) {
                onExpandClick(node, m, e, true);
              }
            }
          }
        }, [
          h("div", {
            class: "q-focus-helper",
            tabindex: -1,
            ref: (el) => {
              blurTargets[m.key] = el;
            }
          }),
          m.lazy === "loading" ? h(QSpinner, {
            class: "q-tree__spinner",
            color: computedControlColor.value
          }) : isParent === true ? h(QIcon, {
            class: "q-tree__arrow" + (m.expanded === true ? " q-tree__arrow--rotate" : ""),
            name: computedIcon.value,
            onClick(e) {
              onExpandClick(node, m, e);
            }
          }) : null,
          m.hasTicking === true && m.noTick !== true ? h(QCheckbox, {
            class: "q-tree__tickbox",
            modelValue: m.indeterminate === true ? null : m.ticked,
            color: computedControlColor.value,
            dark: isDark.value,
            dense: true,
            keepColor: true,
            disable: m.tickable !== true,
            onKeydown: stopAndPrevent,
            "onUpdate:modelValue": (v) => {
              onTickedClick(m, v);
            }
          }) : null,
          h("div", {
            class: "q-tree__node-header-content col row no-wrap items-center" + (m.selected === true ? selectedColorClass.value : textColorClass.value)
          }, [
            header ? header(slotScope) : [
              getNodeMedia(node),
              h("div", node[props.labelKey])
            ]
          ])
        ]),
        isParent === true ? props.noTransition === true ? m.expanded === true ? h("div", {
          class: "q-tree__node-collapsible" + textColorClass.value,
          key: `${key}__q`
        }, [
          body,
          h("div", {
            class: "q-tree__children" + (m.disabled === true ? " q-tree__node--disabled" : ""),
            role: "group"
          }, children)
        ]) : null : h(QSlideTransition, {
          duration: props.duration,
          onShow,
          onHide
        }, () => withDirectives(
          h("div", {
            class: "q-tree__node-collapsible" + textColorClass.value,
            key: `${key}__q`
          }, [
            body,
            h("div", {
              class: "q-tree__children" + (m.disabled === true ? " q-tree__node--disabled" : ""),
              role: "group"
            }, children)
          ]),
          [[vShow, m.expanded]]
        )) : body
      ]);
    }
    function blur(key) {
      const blurTarget = blurTargets[key];
      blurTarget && blurTarget.focus();
    }
    function onClick(node, meta2, e, keyboard) {
      keyboard !== true && meta2.selectable !== false && blur(meta2.key);
      if (hasSelection.value && meta2.selectable) {
        if (props.noSelectionUnset === false) {
          emit("update:selected", meta2.key !== props.selected ? meta2.key : null);
        } else if (meta2.key !== props.selected) {
          emit("update:selected", meta2.key === void 0 ? null : meta2.key);
        }
      } else {
        onExpandClick(node, meta2, e, keyboard);
      }
      if (typeof node.handler === "function") {
        node.handler(node);
      }
    }
    function onExpandClick(node, meta2, e, keyboard) {
      if (e !== void 0) {
        stopAndPrevent(e);
      }
      keyboard !== true && meta2.selectable !== false && blur(meta2.key);
      setExpanded(meta2.key, !meta2.expanded, node, meta2);
    }
    function onTickedClick(meta2, state) {
      if (meta2.indeterminate === true) {
        state = meta2.indeterminateNextState;
      }
      if (meta2.strictTicking) {
        setTicked([meta2.key], state);
      } else if (meta2.leafTicking) {
        const keys = [];
        const travel = (meta3) => {
          if (meta3.isParent) {
            if (state !== true && meta3.noTick !== true && meta3.tickable === true) {
              keys.push(meta3.key);
            }
            if (meta3.leafTicking === true) {
              meta3.children.forEach(travel);
            }
          } else if (meta3.noTick !== true && meta3.tickable === true && (meta3.leafFilteredTicking !== true || meta3.matchesFilter === true)) {
            keys.push(meta3.key);
          }
        };
        travel(meta2);
        setTicked(keys, state);
      }
    }
    props.defaultExpandAll === true && expandAll();
    Object.assign(proxy, {
      getNodeByKey,
      getTickedNodes,
      getExpandedNodes,
      isExpanded,
      collapseAll,
      expandAll,
      setExpanded,
      isTicked,
      setTicked
    });
    return () => {
      const children = getChildren(props.nodes);
      return h(
        "div",
        {
          class: classes.value,
          role: "tree"
        },
        children.length === 0 ? props.filter ? props.noResultsLabel || $q.lang.tree.noResults : props.noNodesLabel || $q.lang.tree.noNodes : children
      );
    };
  }
});
const _sfc_main$1 = {
  __name: "TreeMenuAdmin",
  props: {
    isLoggedIn: {
      type: Boolean,
      required: true
    }
  },
  emits: ["link-action", "menu-action"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const props = __props;
    const emit = __emit;
    const isUnmounted = ref(false);
    const expandedNodes = ref([]);
    onMounted(() => {
      isUnmounted.value = false;
    });
    const menuTree = ref([
      {
        id: "selectionAndAthleteManagement",
        label: "국가대표관리시스템",
        children: [
          { id: "manageVenue", label: "선발공고", disabled: !props.isLoggedIn },
          { id: "manageVenueAgGrid", label: "선발공고 상세", disabled: !props.isLoggedIn },
          {
            id: "selectVenue",
            label: "국가대표 선발 신청자 명단 조회",
            disabled: !props.isLoggedIn
          },
          {
            id: "nationalTeamApplicantsDetails",
            label: "국가대표 선발 신청자 명단 상세",
            disabled: !props.isLoggedIn
          },
          {
            id: "nationalTeamApplicationStatus",
            label: "국가대표 선발 신청 현황",
            disabled: !props.isLoggedIn
          },
          { id: "selectionResults", label: "선발전 결과", disabled: !props.isLoggedIn },
          { id: "selectionResultsDetails", label: "선발전 결과 상세", disabled: !props.isLoggedIn },
          { id: "evaluationOfSelection", label: "선수/지도자 선발 평가", disabled: !props.isLoggedIn },
          {
            id: "evaluationOfSelectionDetails",
            label: "선수/지도자 선발 평가 상세",
            disabled: !props.isLoggedIn
          },
          {
            id: "affiliateSportsCommittee",
            label: "가맹단체 전문체육위원회",
            disabled: !props.isLoggedIn
          },
          {
            id: "finalSelectionStatus",
            label: "최종 선수/지도자선발 현황",
            disabled: !props.isLoggedIn
          },
          {
            id: "nationalTeamPerformanceRanking",
            label: "국가대표 선수성적 및 국제랭킹",
            disabled: !props.isLoggedIn
          },
          {
            id: "nationalTeamPerformanceRankingDetails",
            label: "국가대표 선수성적 및 국제랭킹 상세",
            disabled: !props.isLoggedIn
          },
          { id: "excellentAthleteEvaluation", label: "우수선수 평가", disabled: !props.isLoggedIn },
          {
            id: "excellentAthleteEvaluationDetails",
            label: "우수선수 평가 상세",
            disabled: !props.isLoggedIn
          },
          {
            id: "finalExcellentAthletesStatus",
            label: "최종 우수선수 현황 조회",
            disabled: !props.isLoggedIn
          }
        ]
      },
      {
        id: "traningManagement",
        label: "훈련 관리",
        children: [
          { id: "trainingPlanStatus", label: "훈련계획서 등록현황", disabled: !props.isLoggedIn },
          { id: "trainingPlanDetails", label: "훈련계획서 등록현황 상세", disabled: !props.isLoggedIn },
          { id: "trainingReportStatus", label: "훈련보고서 등록현황", disabled: !props.isLoggedIn },
          {
            id: "trainingReportDetails",
            label: "훈련보고서 등록현황 상세",
            disabled: !props.isLoggedIn
          },
          { id: "trainingResults", label: "트레이닝 결과 현황", disabled: !props.isLoggedIn },
          {
            id: "trainingResultsDetails",
            label: "트레이닝 결과 현황 상세",
            disabled: !props.isLoggedIn
          },
          { id: "externalTrainingStatus", label: "촌외 훈련신청 현황", disabled: !props.isLoggedIn },
          {
            id: "externalTrainingDetails",
            label: "촌외 훈련신청 현황 상세",
            disabled: !props.isLoggedIn
          },
          {
            id: "externalTrainingApproval",
            label: "촌외 훈련신청 승인대상",
            disabled: !props.isLoggedIn
          },
          {
            id: "externalTrainingApprovalDetails",
            label: "촌외 훈련신청 승인대상 상세",
            disabled: !props.isLoggedIn
          },
          { id: "externalTrainingOngoing", label: "촌외 훈련 현황", disabled: !props.isLoggedIn }
        ]
      },
      {
        id: "statisticsManagement",
        label: "통계 관리",
        children: [
          { id: "applicationBySport", label: "종목별 신청 통계", disabled: !props.isLoggedIn },
          { id: "applicationByRegion", label: "지역별 신청 통계", disabled: !props.isLoggedIn },
          {
            id: "applicationByDisabilityType",
            label: "장애유형별 신청 통계",
            disabled: !props.isLoggedIn
          },
          { id: "trainingInVillage", label: "촌내 훈련 통계", disabled: !props.isLoggedIn },
          { id: "trainingOutOfVillage", label: "촌외 훈련 통계", disabled: !props.isLoggedIn },
          { id: "trainingBySport", label: "종목별 훈련 통계", disabled: !props.isLoggedIn }
        ]
      },
      {
        id: "menuNavigation",
        label: "메뉴 이동",
        children: [{ id: "homeMenu", label: "KPC 홈" }]
      }
    ]);
    const updateMenuTree = () => {
      menuTree.value.forEach((node) => {
        if (node.children) {
          node.children.forEach((child) => {
            if (child.id === "homeMenu") {
              child.disabled = false;
            } else {
              child.disabled = !props.isLoggedIn;
            }
          });
        }
      });
    };
    const handleTreeClick = (selectedNode) => {
      const nodeId = Array.isArray(selectedNode) ? selectedNode[0] : selectedNode;
      const findNodeById = (nodes, id) => {
        for (const node of nodes) {
          if (node.id === id) {
            return node;
          }
          if (node.children) {
            const found = findNodeById(node.children, id);
            if (found) return found;
          }
        }
        return null;
      };
      const clickedNode = findNodeById(menuTree.value, nodeId);
      if (clickedNode && clickedNode.children) {
        const isExpanded = expandedNodes.value.includes(nodeId);
        if (isExpanded) {
          expandedNodes.value = expandedNodes.value.filter((id) => id !== nodeId);
        } else {
          expandedNodes.value.push(nodeId);
        }
      } else {
        if (nodeId.endsWith("Menu")) {
          handleGotoProject(nodeId);
        } else {
          handleClickAction(nodeId);
        }
      }
    };
    const handleClickAction = async (action) => {
      if (isUnmounted.value) {
        console.log("컴포넌트가 언마운트되어 액션이 실행되지 않습니다.");
        return;
      }
      emit("link-action", action);
    };
    const handleGotoProject = async (action) => {
      if (isUnmounted.value) {
        return;
      }
      emit("menu-action", action);
    };
    watch(
      () => props.isLoggedIn,
      () => {
        updateMenuTree();
      },
      { immediate: true }
    );
    const __returned__ = { props, emit, isUnmounted, expandedNodes, menuTree, updateMenuTree, handleTreeClick, handleClickAction, handleGotoProject, ref, onMounted, watch };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
};
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createBlock(QTree, {
    nodes: $setup.menuTree,
    "node-key": "id",
    "onUpdate:selected": $setup.handleTreeClick,
    selected: "selectedNode",
    expanded: $setup.expandedNodes,
    "onUpdate:expanded": _cache[0] || (_cache[0] = ($event) => $setup.expandedNodes = $event),
    expandable: true,
    style: { "min-width": "200px", "max-width": "600px" }
  }, null, 8, ["nodes", "expanded"]);
}
const TreeMenuAdmin = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__file", "TreeMenuAdmin.vue"]]);
const sessionContext = "kpc";
const _sfc_main = {
  __name: "AdminMain",
  setup(__props, { expose: __expose }) {
    __expose();
    const splitterPosition = ref(15);
    const router = useRouter();
    let localSessionData = "";
    const message = ref("");
    const isLoggedIn = ref(false);
    const username = ref("");
    const showTreeMenu = ref(true);
    const toggleDrawer = () => {
      showTreeMenu.value = !showTreeMenu.value;
    };
    const handleUpdateStatus = (status) => {
      isLoggedIn.value = status.isLoggedIn;
      username.value = status.username;
    };
    const resetLoginStatus = () => {
      isLoggedIn.value = false;
      username.value = "";
    };
    const setLoggedIn = () => {
      isLoggedIn.value = true;
      username.value = localSessionData.username;
    };
    const handleNavigate = async (action) => {
      if (action === "logout") {
        await handleLogout();
      } else {
        navigate(router, sessionContext, action);
      }
    };
    const handleGotoProject = async (action) => {
      const baseUrl = getBaseUrl(action);
      try {
        const url = `${baseUrl}`;
        window.location.href = url;
      } catch (error) {
        console.error("Error generating URL:", error.message);
      }
    };
    const getBaseUrl = (action) => {
      switch (action) {
        case "homeMenu":
          return "http://localhost:9001/kpchome";
        default:
          throw new Error(`Unknown menu action for baseUrl: ${action}`);
      }
    };
    const handleLogout = async () => {
      try {
        const response = await fetch(APIs.LOGOUT, {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
            // 요청 데이터 형식 지정
          },
          body: new URLSearchParams({
            username: "",
            // Spring Security용 사용자 이름 (로그아웃에서는 null로 전달)
            password: ""
            // Spring Security용 비밀번호 (로그아웃에서는 null로 전달)
          }).toString(),
          // `qs.stringify`와 유사한 작업 수행
          credentials: "include"
          // 쿠키와 함께 요청 전송
        });
        if (!response.ok) {
          clearSessionByContext(sessionContext);
          resetLoginStatus();
          const errorResponse = await response.json();
          console.error("logout error:", errorResponse);
          handleGotoProject("homeMenu");
          return;
        }
      } catch (error) {
        handleError(error);
      }
      clearSessionByContext(sessionContext);
      resetLoginStatus();
      Dialog.create({
        title: "알림",
        message: "로그아웃 되었습니다.",
        ok: {
          label: "확인",
          color: "primary"
        },
        persistent: true
      });
      handleGotoProject("homeMenu");
    };
    const handleError = (error) => {
      if (error.message === "Failed to fetch") {
        message.value = messageCommon.ERR_NETWORK;
      } else {
        message.value = messageCommon.ERR_ETC;
        console.error("An error occurred:", error.message);
      }
    };
    onBeforeMount(() => {
      saveSessionContext(sessionContext);
    });
    onMounted(async () => {
      const queryString = window.location.search;
      const params = new URLSearchParams(queryString);
      const authToken = params.get("authToken");
      const refresh = params.get("refresh");
      console.log("Access Token from query string:", authToken);
      console.log("Refresh from query string::", refresh);
      if (authToken && refresh) {
        saveSessionContext(sessionContext);
        saveSessionData(sessionContext, {
          authToken,
          refresh
        });
        setLoggedIn();
      }
    });
    const __returned__ = { splitterPosition, router, sessionContext, get localSessionData() {
      return localSessionData;
    }, set localSessionData(v) {
      localSessionData = v;
    }, message, isLoggedIn, username, showTreeMenu, toggleDrawer, handleUpdateStatus, resetLoginStatus, setLoggedIn, handleNavigate, handleGotoProject, getBaseUrl, handleLogout, handleError, ref, onMounted, onBeforeMount, get useRouter() {
      return useRouter;
    }, get Dialog() {
      return Dialog;
    }, TreeMenuAdmin, get navigate() {
      return navigate;
    }, get APIs() {
      return APIs;
    }, get clearSessionByContext() {
      return clearSessionByContext;
    }, get saveSessionContext() {
      return saveSessionContext;
    }, get saveSessionData() {
      return saveSessionData;
    }, get messageCommon() {
      return messageCommon;
    } };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
};
const _hoisted_1 = {
  key: 0,
  style: { "font-size": "14px", "display": "inline-block", "margin-left": "8px" }
};
const _hoisted_2 = { class: "full-height-tree" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_router_view = resolveComponent("router-view");
  return openBlock(), createBlock(QLayout, {
    view: "hHh lpR fFf",
    class: "full-height"
  }, {
    default: withCtx(() => [
      createVNode(QHeader, { elevated: "" }, {
        default: withCtx(() => [
          createVNode(QToolbar, null, {
            default: withCtx(() => [
              createVNode(QBtn, {
                flat: "",
                round: "",
                dense: "",
                icon: "menu",
                onClick: $setup.toggleDrawer
              }),
              createVNode(QToolbarTitle, null, {
                default: withCtx(() => [
                  _cache[3] || (_cache[3] = createTextVNode(" 국가대표관리시스템 ")),
                  $setup.username && $setup.username.trim() !== "" ? (openBlock(), createElementBlock("span", _hoisted_1, "- " + toDisplayString($setup.username) + "님", 1)) : createCommentVNode("", true)
                ]),
                _: 1
              }),
              createVNode(QBtnGroup, { spread: "" }, {
                default: withCtx(() => [
                  createVNode(QBtn, {
                    flat: "",
                    round: "",
                    dense: "",
                    icon: "home",
                    onClick: _cache[0] || (_cache[0] = ($event) => $setup.handleNavigate("home"))
                  }),
                  $setup.isLoggedIn ? (openBlock(), createBlock(QBtn, {
                    key: 0,
                    flat: "",
                    round: "",
                    dense: "",
                    label: "로그아웃",
                    icon: "logout",
                    style: { "min-width": "100px", "white-space": "nowrap" },
                    onClick: _cache[1] || (_cache[1] = ($event) => $setup.handleNavigate("logout"))
                  })) : createCommentVNode("", true)
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }),
      createVNode(QBanner),
      createVNode(QSplitter, {
        modelValue: $setup.splitterPosition,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.splitterPosition = $event),
        limits: [15, 50],
        vertical: ""
      }, {
        before: withCtx(() => [
          withDirectives(createBaseVNode("div", _hoisted_2, [
            createVNode($setup["TreeMenuAdmin"], {
              isLoggedIn: $setup.isLoggedIn,
              onLinkAction: $setup.handleNavigate,
              onMenuAction: $setup.handleGotoProject
            }, null, 8, ["isLoggedIn"])
          ], 512), [
            [vShow, $setup.showTreeMenu]
          ])
        ]),
        after: withCtx(() => [
          createVNode(QPageContainer, null, {
            default: withCtx(() => [
              createVNode(_component_router_view, { onUpdateStatus: $setup.handleUpdateStatus }),
              $setup.message ? (openBlock(), createBlock(QCardSection, { key: 0 }, {
                default: withCtx(() => [
                  createVNode(QBanner, { type: "warning" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($setup.message), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })) : createCommentVNode("", true)
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["modelValue"])
    ]),
    _: 1
  });
}
const AdminMain = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__file", "AdminMain.vue"]]);
export {
  AdminMain as default
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiQWRtaW5NYWluLUlXaWpKWldHLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb25lbnRzL3Rvb2xiYXIvUVRvb2xiYXJUaXRsZS5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvYnRuLWdyb3VwL1FCdG5Hcm91cC5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvdG9vbGJhci9RVG9vbGJhci5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvc2FibGVzL3VzZS1oeWRyYXRpb24vdXNlLWh5ZHJhdGlvbi5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvcmVzaXplLW9ic2VydmVyL1FSZXNpemVPYnNlcnZlci5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvaGVhZGVyL1FIZWFkZXIuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb25lbnRzL3BhZ2UvUVBhZ2VDb250YWluZXIuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy91dGlscy9wcml2YXRlLnRvdWNoL3RvdWNoLmpzIiwiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvZGlyZWN0aXZlcy90b3VjaC1wYW4vVG91Y2hQYW4uanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb25lbnRzL3NwbGl0dGVyL1FTcGxpdHRlci5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvc2Nyb2xsLW9ic2VydmVyL1FTY3JvbGxPYnNlcnZlci5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvbGF5b3V0L1FMYXlvdXQuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb25lbnRzL3NsaWRlLXRyYW5zaXRpb24vUVNsaWRlVHJhbnNpdGlvbi5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvdHJlZS9RVHJlZS5qcyIsIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL1RyZWVNZW51QWRtaW4udnVlIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvQWRtaW5NYWluLnZ1ZSJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBoLCBjb21wdXRlZCB9IGZyb20gJ3Z1ZSdcblxuaW1wb3J0IHsgY3JlYXRlQ29tcG9uZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuaW1wb3J0IHsgaFNsb3QgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnJlbmRlci9yZW5kZXIuanMnXG5cbmV4cG9ydCBkZWZhdWx0IGNyZWF0ZUNvbXBvbmVudCh7XG4gIG5hbWU6ICdRVG9vbGJhclRpdGxlJyxcblxuICBwcm9wczoge1xuICAgIHNocmluazogQm9vbGVhblxuICB9LFxuXG4gIHNldHVwIChwcm9wcywgeyBzbG90cyB9KSB7XG4gICAgY29uc3QgY2xhc3NlcyA9IGNvbXB1dGVkKCgpID0+XG4gICAgICAncS10b29sYmFyX190aXRsZSBlbGxpcHNpcydcbiAgICAgICsgKHByb3BzLnNocmluayA9PT0gdHJ1ZSA/ICcgY29sLXNocmluaycgOiAnJylcbiAgICApXG5cbiAgICByZXR1cm4gKCkgPT4gaCgnZGl2JywgeyBjbGFzczogY2xhc3Nlcy52YWx1ZSB9LCBoU2xvdChzbG90cy5kZWZhdWx0KSlcbiAgfVxufSlcbiIsImltcG9ydCB7IGgsIGNvbXB1dGVkIH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgeyBjcmVhdGVDb21wb25lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmNyZWF0ZS9jcmVhdGUuanMnXG5pbXBvcnQgeyBoU2xvdCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUucmVuZGVyL3JlbmRlci5qcydcblxuZXhwb3J0IGRlZmF1bHQgY3JlYXRlQ29tcG9uZW50KHtcbiAgbmFtZTogJ1FCdG5Hcm91cCcsXG5cbiAgcHJvcHM6IHtcbiAgICB1bmVsZXZhdGVkOiBCb29sZWFuLFxuICAgIG91dGxpbmU6IEJvb2xlYW4sXG4gICAgZmxhdDogQm9vbGVhbixcbiAgICByb3VuZGVkOiBCb29sZWFuLFxuICAgIHNxdWFyZTogQm9vbGVhbixcbiAgICBwdXNoOiBCb29sZWFuLFxuICAgIHN0cmV0Y2g6IEJvb2xlYW4sXG4gICAgZ2xvc3N5OiBCb29sZWFuLFxuICAgIHNwcmVhZDogQm9vbGVhblxuICB9LFxuXG4gIHNldHVwIChwcm9wcywgeyBzbG90cyB9KSB7XG4gICAgY29uc3QgY2xhc3NlcyA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGNvbnN0IGNscyA9IFsgJ3VuZWxldmF0ZWQnLCAnb3V0bGluZScsICdmbGF0JywgJ3JvdW5kZWQnLCAnc3F1YXJlJywgJ3B1c2gnLCAnc3RyZXRjaCcsICdnbG9zc3knIF1cbiAgICAgICAgLmZpbHRlcih0ID0+IHByb3BzWyB0IF0gPT09IHRydWUpXG4gICAgICAgIC5tYXAodCA9PiBgcS1idG4tZ3JvdXAtLSR7IHQgfWApLmpvaW4oJyAnKVxuXG4gICAgICByZXR1cm4gYHEtYnRuLWdyb3VwIHJvdyBuby13cmFwJHsgY2xzLmxlbmd0aCAhPT0gMCA/ICcgJyArIGNscyA6ICcnIH1gXG4gICAgICAgICsgKHByb3BzLnNwcmVhZCA9PT0gdHJ1ZSA/ICcgcS1idG4tZ3JvdXAtLXNwcmVhZCcgOiAnIGlubGluZScpXG4gICAgfSlcblxuICAgIHJldHVybiAoKSA9PiBoKCdkaXYnLCB7IGNsYXNzOiBjbGFzc2VzLnZhbHVlIH0sIGhTbG90KHNsb3RzLmRlZmF1bHQpKVxuICB9XG59KVxuIiwiaW1wb3J0IHsgaCwgY29tcHV0ZWQgfSBmcm9tICd2dWUnXG5cbmltcG9ydCB7IGNyZWF0ZUNvbXBvbmVudCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuY3JlYXRlL2NyZWF0ZS5qcydcbmltcG9ydCB7IGhTbG90IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5yZW5kZXIvcmVuZGVyLmpzJ1xuXG5leHBvcnQgZGVmYXVsdCBjcmVhdGVDb21wb25lbnQoe1xuICBuYW1lOiAnUVRvb2xiYXInLFxuXG4gIHByb3BzOiB7XG4gICAgaW5zZXQ6IEJvb2xlYW5cbiAgfSxcblxuICBzZXR1cCAocHJvcHMsIHsgc2xvdHMgfSkge1xuICAgIGNvbnN0IGNsYXNzZXMgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgJ3EtdG9vbGJhciByb3cgbm8td3JhcCBpdGVtcy1jZW50ZXInXG4gICAgICArIChwcm9wcy5pbnNldCA9PT0gdHJ1ZSA/ICcgcS10b29sYmFyLS1pbnNldCcgOiAnJylcbiAgICApXG5cbiAgICByZXR1cm4gKCkgPT4gaCgnZGl2JywgeyBjbGFzczogY2xhc3Nlcy52YWx1ZSwgcm9sZTogJ3Rvb2xiYXInIH0sIGhTbG90KHNsb3RzLmRlZmF1bHQpKVxuICB9XG59KVxuIiwiaW1wb3J0IHsgcmVmLCBvbk1vdW50ZWQgfSBmcm9tICd2dWUnXG5cbi8vIHVzaW5nIGl0IHRvIG1hbmFnZSBTU1IgcmVuZGVyaW5nIHdpdGggYmVzdCBwZXJmb3JtYW5jZVxuaW1wb3J0IHsgaXNSdW50aW1lU3NyUHJlSHlkcmF0aW9uIH0gZnJvbSAnLi4vLi4vcGx1Z2lucy9wbGF0Zm9ybS9QbGF0Zm9ybS5qcydcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gKCkge1xuICBjb25zdCBpc0h5ZHJhdGVkID0gcmVmKCFpc1J1bnRpbWVTc3JQcmVIeWRyYXRpb24udmFsdWUpXG5cbiAgaWYgKGlzSHlkcmF0ZWQudmFsdWUgPT09IGZhbHNlKSB7XG4gICAgb25Nb3VudGVkKCgpID0+IHtcbiAgICAgIGlzSHlkcmF0ZWQudmFsdWUgPSB0cnVlXG4gICAgfSlcbiAgfVxuXG4gIHJldHVybiB7IGlzSHlkcmF0ZWQgfVxufVxuIiwiaW1wb3J0IHsgaCwgb25Nb3VudGVkLCBvbkJlZm9yZVVubW91bnQsIGdldEN1cnJlbnRJbnN0YW5jZSwgbmV4dFRpY2sgfSBmcm9tICd2dWUnXG5cbmltcG9ydCB1c2VIeWRyYXRpb24gZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLWh5ZHJhdGlvbi91c2UtaHlkcmF0aW9uLmpzJ1xuXG5pbXBvcnQgeyBjcmVhdGVDb21wb25lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmNyZWF0ZS9jcmVhdGUuanMnXG5pbXBvcnQgeyBsaXN0ZW5PcHRzLCBub29wIH0gZnJvbSAnLi4vLi4vdXRpbHMvZXZlbnQvZXZlbnQuanMnXG5cbmNvbnN0IGhhc09ic2VydmVyID0gdHlwZW9mIFJlc2l6ZU9ic2VydmVyICE9PSAndW5kZWZpbmVkJ1xuY29uc3QgcmVzaXplUHJvcHMgPSBoYXNPYnNlcnZlciA9PT0gdHJ1ZVxuICA/IHt9XG4gIDoge1xuICAgICAgc3R5bGU6ICdkaXNwbGF5OmJsb2NrO3Bvc2l0aW9uOmFic29sdXRlO3RvcDowO2xlZnQ6MDtyaWdodDowO2JvdHRvbTowO2hlaWdodDoxMDAlO3dpZHRoOjEwMCU7b3ZlcmZsb3c6aGlkZGVuO3BvaW50ZXItZXZlbnRzOm5vbmU7ei1pbmRleDotMTsnLFxuICAgICAgdXJsOiAnYWJvdXQ6YmxhbmsnXG4gICAgfVxuXG5leHBvcnQgZGVmYXVsdCBjcmVhdGVDb21wb25lbnQoe1xuICBuYW1lOiAnUVJlc2l6ZU9ic2VydmVyJyxcblxuICBwcm9wczoge1xuICAgIGRlYm91bmNlOiB7XG4gICAgICB0eXBlOiBbIFN0cmluZywgTnVtYmVyIF0sXG4gICAgICBkZWZhdWx0OiAxMDBcbiAgICB9XG4gIH0sXG5cbiAgZW1pdHM6IFsgJ3Jlc2l6ZScgXSxcblxuICBzZXR1cCAocHJvcHMsIHsgZW1pdCB9KSB7XG4gICAgaWYgKF9fUVVBU0FSX1NTUl9TRVJWRVJfXykgeyByZXR1cm4gbm9vcCB9XG5cbiAgICBsZXQgdGltZXIgPSBudWxsLCB0YXJnZXRFbCwgc2l6ZSA9IHsgd2lkdGg6IC0xLCBoZWlnaHQ6IC0xIH1cblxuICAgIGZ1bmN0aW9uIHRyaWdnZXIgKGltbWVkaWF0ZWx5KSB7XG4gICAgICBpZiAoaW1tZWRpYXRlbHkgPT09IHRydWUgfHwgcHJvcHMuZGVib3VuY2UgPT09IDAgfHwgcHJvcHMuZGVib3VuY2UgPT09ICcwJykge1xuICAgICAgICBlbWl0RXZlbnQoKVxuICAgICAgfVxuICAgICAgZWxzZSBpZiAodGltZXIgPT09IG51bGwpIHtcbiAgICAgICAgdGltZXIgPSBzZXRUaW1lb3V0KGVtaXRFdmVudCwgcHJvcHMuZGVib3VuY2UpXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZW1pdEV2ZW50ICgpIHtcbiAgICAgIGlmICh0aW1lciAhPT0gbnVsbCkge1xuICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpXG4gICAgICAgIHRpbWVyID0gbnVsbFxuICAgICAgfVxuXG4gICAgICBpZiAodGFyZ2V0RWwpIHtcbiAgICAgICAgY29uc3QgeyBvZmZzZXRXaWR0aDogd2lkdGgsIG9mZnNldEhlaWdodDogaGVpZ2h0IH0gPSB0YXJnZXRFbFxuXG4gICAgICAgIGlmICh3aWR0aCAhPT0gc2l6ZS53aWR0aCB8fCBoZWlnaHQgIT09IHNpemUuaGVpZ2h0KSB7XG4gICAgICAgICAgc2l6ZSA9IHsgd2lkdGgsIGhlaWdodCB9XG4gICAgICAgICAgZW1pdCgncmVzaXplJywgc2l6ZSlcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IHsgcHJveHkgfSA9IGdldEN1cnJlbnRJbnN0YW5jZSgpXG5cbiAgICAvLyBleHBvc2UgcHVibGljIG1ldGhvZFxuICAgIHByb3h5LnRyaWdnZXIgPSB0cmlnZ2VyXG5cbiAgICBpZiAoaGFzT2JzZXJ2ZXIgPT09IHRydWUpIHtcbiAgICAgIGxldCBvYnNlcnZlclxuXG4gICAgICAvLyBpbml0aWFsaXplIGFzIHNvb24gYXMgcG9zc2libGVcbiAgICAgIGNvbnN0IGluaXQgPSBzdG9wID0+IHtcbiAgICAgICAgdGFyZ2V0RWwgPSBwcm94eS4kZWwucGFyZW50Tm9kZVxuXG4gICAgICAgIGlmICh0YXJnZXRFbCkge1xuICAgICAgICAgIG9ic2VydmVyID0gbmV3IFJlc2l6ZU9ic2VydmVyKHRyaWdnZXIpXG4gICAgICAgICAgb2JzZXJ2ZXIub2JzZXJ2ZSh0YXJnZXRFbClcbiAgICAgICAgICBlbWl0RXZlbnQoKVxuICAgICAgICB9XG4gICAgICAgIGVsc2UgaWYgKHN0b3AgIT09IHRydWUpIHtcbiAgICAgICAgICBuZXh0VGljaygoKSA9PiB7IGluaXQodHJ1ZSkgfSlcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBvbk1vdW50ZWQoKCkgPT4geyBpbml0KCkgfSlcblxuICAgICAgb25CZWZvcmVVbm1vdW50KCgpID0+IHtcbiAgICAgICAgdGltZXIgIT09IG51bGwgJiYgY2xlYXJUaW1lb3V0KHRpbWVyKVxuXG4gICAgICAgIGlmIChvYnNlcnZlciAhPT0gdm9pZCAwKSB7XG4gICAgICAgICAgaWYgKG9ic2VydmVyLmRpc2Nvbm5lY3QgIT09IHZvaWQgMCkge1xuICAgICAgICAgICAgb2JzZXJ2ZXIuZGlzY29ubmVjdCgpXG4gICAgICAgICAgfVxuICAgICAgICAgIGVsc2UgaWYgKHRhcmdldEVsKSB7IC8vIEZGIGZvciBBbmRyb2lkXG4gICAgICAgICAgICBvYnNlcnZlci51bm9ic2VydmUodGFyZ2V0RWwpXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9KVxuXG4gICAgICByZXR1cm4gbm9vcFxuICAgIH1cbiAgICBlbHNlIHsgLy8gbm8gb2JzZXJ2ZXIsIHNvIGZhbGxiYWNrIHRvIG9sZCBpZnJhbWUgbWV0aG9kXG4gICAgICBjb25zdCB7IGlzSHlkcmF0ZWQgfSA9IHVzZUh5ZHJhdGlvbigpXG5cbiAgICAgIGxldCBjdXJEb2NWaWV3XG5cbiAgICAgIGZ1bmN0aW9uIGNsZWFudXAgKCkge1xuICAgICAgICBpZiAodGltZXIgIT09IG51bGwpIHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpXG4gICAgICAgICAgdGltZXIgPSBudWxsXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoY3VyRG9jVmlldyAhPT0gdm9pZCAwKSB7XG4gICAgICAgICAgLy8gaU9TIGlzIGZ1enp5LCBuZWVkIHRvIGNoZWNrIGl0IGZpcnN0XG4gICAgICAgICAgaWYgKGN1ckRvY1ZpZXcucmVtb3ZlRXZlbnRMaXN0ZW5lciAhPT0gdm9pZCAwKSB7XG4gICAgICAgICAgICBjdXJEb2NWaWV3LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3Jlc2l6ZScsIHRyaWdnZXIsIGxpc3Rlbk9wdHMucGFzc2l2ZSlcbiAgICAgICAgICB9XG4gICAgICAgICAgY3VyRG9jVmlldyA9IHZvaWQgMFxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGZ1bmN0aW9uIG9uT2JqTG9hZCAoKSB7XG4gICAgICAgIGNsZWFudXAoKVxuXG4gICAgICAgIGlmICh0YXJnZXRFbCAmJiB0YXJnZXRFbC5jb250ZW50RG9jdW1lbnQpIHtcbiAgICAgICAgICBjdXJEb2NWaWV3ID0gdGFyZ2V0RWwuY29udGVudERvY3VtZW50LmRlZmF1bHRWaWV3XG4gICAgICAgICAgY3VyRG9jVmlldy5hZGRFdmVudExpc3RlbmVyKCdyZXNpemUnLCB0cmlnZ2VyLCBsaXN0ZW5PcHRzLnBhc3NpdmUpXG4gICAgICAgICAgZW1pdEV2ZW50KClcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBvbk1vdW50ZWQoKCkgPT4ge1xuICAgICAgICBuZXh0VGljaygoKSA9PiB7XG4gICAgICAgICAgdGFyZ2V0RWwgPSBwcm94eS4kZWxcbiAgICAgICAgICB0YXJnZXRFbCAmJiBvbk9iakxvYWQoKVxuICAgICAgICB9KVxuICAgICAgfSlcblxuICAgICAgb25CZWZvcmVVbm1vdW50KGNsZWFudXApXG5cbiAgICAgIHJldHVybiAoKSA9PiB7XG4gICAgICAgIGlmIChpc0h5ZHJhdGVkLnZhbHVlID09PSB0cnVlKSB7XG4gICAgICAgICAgcmV0dXJuIGgoJ29iamVjdCcsIHtcbiAgICAgICAgICAgIGNsYXNzOiAncS0tYXZvaWQtY2FyZC1ib3JkZXInLFxuICAgICAgICAgICAgc3R5bGU6IHJlc2l6ZVByb3BzLnN0eWxlLFxuICAgICAgICAgICAgdGFiaW5kZXg6IC0xLCAvLyBmaXggZm9yIEZpcmVmb3hcbiAgICAgICAgICAgIHR5cGU6ICd0ZXh0L2h0bWwnLFxuICAgICAgICAgICAgZGF0YTogcmVzaXplUHJvcHMudXJsLFxuICAgICAgICAgICAgJ2FyaWEtaGlkZGVuJzogJ3RydWUnLFxuICAgICAgICAgICAgb25Mb2FkOiBvbk9iakxvYWRcbiAgICAgICAgICB9KVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG59KVxuIiwiaW1wb3J0IHsgaCwgcmVmLCBjb21wdXRlZCwgd2F0Y2gsIG9uQmVmb3JlVW5tb3VudCwgaW5qZWN0LCBnZXRDdXJyZW50SW5zdGFuY2UgfSBmcm9tICd2dWUnXG5cbmltcG9ydCBRUmVzaXplT2JzZXJ2ZXIgZnJvbSAnLi4vcmVzaXplLW9ic2VydmVyL1FSZXNpemVPYnNlcnZlci5qcydcblxuaW1wb3J0IHsgY3JlYXRlQ29tcG9uZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuaW1wb3J0IHsgaFVuaXF1ZVNsb3QgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnJlbmRlci9yZW5kZXIuanMnXG5pbXBvcnQgeyBsYXlvdXRLZXksIGVtcHR5UmVuZGVyRm4gfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnN5bWJvbHMvc3ltYm9scy5qcydcblxuZXhwb3J0IGRlZmF1bHQgY3JlYXRlQ29tcG9uZW50KHtcbiAgbmFtZTogJ1FIZWFkZXInLFxuXG4gIHByb3BzOiB7XG4gICAgbW9kZWxWYWx1ZToge1xuICAgICAgdHlwZTogQm9vbGVhbixcbiAgICAgIGRlZmF1bHQ6IHRydWVcbiAgICB9LFxuICAgIHJldmVhbDogQm9vbGVhbixcbiAgICByZXZlYWxPZmZzZXQ6IHtcbiAgICAgIHR5cGU6IE51bWJlcixcbiAgICAgIGRlZmF1bHQ6IDI1MFxuICAgIH0sXG4gICAgYm9yZGVyZWQ6IEJvb2xlYW4sXG4gICAgZWxldmF0ZWQ6IEJvb2xlYW4sXG5cbiAgICBoZWlnaHRIaW50OiB7XG4gICAgICB0eXBlOiBbIFN0cmluZywgTnVtYmVyIF0sXG4gICAgICBkZWZhdWx0OiA1MFxuICAgIH1cbiAgfSxcblxuICBlbWl0czogWyAncmV2ZWFsJywgJ2ZvY3VzaW4nIF0sXG5cbiAgc2V0dXAgKHByb3BzLCB7IHNsb3RzLCBlbWl0IH0pIHtcbiAgICBjb25zdCB7IHByb3h5OiB7ICRxIH0gfSA9IGdldEN1cnJlbnRJbnN0YW5jZSgpXG5cbiAgICBjb25zdCAkbGF5b3V0ID0gaW5qZWN0KGxheW91dEtleSwgZW1wdHlSZW5kZXJGbilcbiAgICBpZiAoJGxheW91dCA9PT0gZW1wdHlSZW5kZXJGbikge1xuICAgICAgY29uc29sZS5lcnJvcignUUhlYWRlciBuZWVkcyB0byBiZSBjaGlsZCBvZiBRTGF5b3V0JylcbiAgICAgIHJldHVybiBlbXB0eVJlbmRlckZuXG4gICAgfVxuXG4gICAgY29uc3Qgc2l6ZSA9IHJlZihwYXJzZUludChwcm9wcy5oZWlnaHRIaW50LCAxMCkpXG4gICAgY29uc3QgcmV2ZWFsZWQgPSByZWYodHJ1ZSlcblxuICAgIGNvbnN0IGZpeGVkID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgIHByb3BzLnJldmVhbCA9PT0gdHJ1ZVxuICAgICAgfHwgJGxheW91dC52aWV3LnZhbHVlLmluZGV4T2YoJ0gnKSAhPT0gLTFcbiAgICAgIHx8ICgkcS5wbGF0Zm9ybS5pcy5pb3MgJiYgJGxheW91dC5pc0NvbnRhaW5lci52YWx1ZSA9PT0gdHJ1ZSlcbiAgICApXG5cbiAgICBjb25zdCBvZmZzZXQgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBpZiAocHJvcHMubW9kZWxWYWx1ZSAhPT0gdHJ1ZSkge1xuICAgICAgICByZXR1cm4gMFxuICAgICAgfVxuICAgICAgaWYgKGZpeGVkLnZhbHVlID09PSB0cnVlKSB7XG4gICAgICAgIHJldHVybiByZXZlYWxlZC52YWx1ZSA9PT0gdHJ1ZSA/IHNpemUudmFsdWUgOiAwXG4gICAgICB9XG4gICAgICBjb25zdCBvZmZzZXQgPSBzaXplLnZhbHVlIC0gJGxheW91dC5zY3JvbGwudmFsdWUucG9zaXRpb25cbiAgICAgIHJldHVybiBvZmZzZXQgPiAwID8gb2Zmc2V0IDogMFxuICAgIH0pXG5cbiAgICBjb25zdCBoaWRkZW4gPSBjb21wdXRlZCgoKSA9PiBwcm9wcy5tb2RlbFZhbHVlICE9PSB0cnVlXG4gICAgICB8fCAoZml4ZWQudmFsdWUgPT09IHRydWUgJiYgcmV2ZWFsZWQudmFsdWUgIT09IHRydWUpXG4gICAgKVxuXG4gICAgY29uc3QgcmV2ZWFsT25Gb2N1cyA9IGNvbXB1dGVkKCgpID0+XG4gICAgICBwcm9wcy5tb2RlbFZhbHVlID09PSB0cnVlICYmIGhpZGRlbi52YWx1ZSA9PT0gdHJ1ZSAmJiBwcm9wcy5yZXZlYWwgPT09IHRydWVcbiAgICApXG5cbiAgICBjb25zdCBjbGFzc2VzID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgICdxLWhlYWRlciBxLWxheW91dF9fc2VjdGlvbi0tbWFyZ2luYWwgJ1xuICAgICAgKyAoZml4ZWQudmFsdWUgPT09IHRydWUgPyAnZml4ZWQnIDogJ2Fic29sdXRlJykgKyAnLXRvcCdcbiAgICAgICsgKHByb3BzLmJvcmRlcmVkID09PSB0cnVlID8gJyBxLWhlYWRlci0tYm9yZGVyZWQnIDogJycpXG4gICAgICArIChoaWRkZW4udmFsdWUgPT09IHRydWUgPyAnIHEtaGVhZGVyLS1oaWRkZW4nIDogJycpXG4gICAgICArIChwcm9wcy5tb2RlbFZhbHVlICE9PSB0cnVlID8gJyBxLWxheW91dC0tcHJldmVudC1mb2N1cycgOiAnJylcbiAgICApXG5cbiAgICBjb25zdCBzdHlsZSA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGNvbnN0XG4gICAgICAgIHZpZXcgPSAkbGF5b3V0LnJvd3MudmFsdWUudG9wLFxuICAgICAgICBjc3MgPSB7fVxuXG4gICAgICBpZiAodmlld1sgMCBdID09PSAnbCcgJiYgJGxheW91dC5sZWZ0LnNwYWNlID09PSB0cnVlKSB7XG4gICAgICAgIGNzc1sgJHEubGFuZy5ydGwgPT09IHRydWUgPyAncmlnaHQnIDogJ2xlZnQnIF0gPSBgJHsgJGxheW91dC5sZWZ0LnNpemUgfXB4YFxuICAgICAgfVxuICAgICAgaWYgKHZpZXdbIDIgXSA9PT0gJ3InICYmICRsYXlvdXQucmlnaHQuc3BhY2UgPT09IHRydWUpIHtcbiAgICAgICAgY3NzWyAkcS5sYW5nLnJ0bCA9PT0gdHJ1ZSA/ICdsZWZ0JyA6ICdyaWdodCcgXSA9IGAkeyAkbGF5b3V0LnJpZ2h0LnNpemUgfXB4YFxuICAgICAgfVxuXG4gICAgICByZXR1cm4gY3NzXG4gICAgfSlcblxuICAgIGZ1bmN0aW9uIHVwZGF0ZUxheW91dCAocHJvcCwgdmFsKSB7XG4gICAgICAkbGF5b3V0LnVwZGF0ZSgnaGVhZGVyJywgcHJvcCwgdmFsKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIHVwZGF0ZUxvY2FsIChwcm9wLCB2YWwpIHtcbiAgICAgIGlmIChwcm9wLnZhbHVlICE9PSB2YWwpIHtcbiAgICAgICAgcHJvcC52YWx1ZSA9IHZhbFxuICAgICAgfVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIG9uUmVzaXplICh7IGhlaWdodCB9KSB7XG4gICAgICB1cGRhdGVMb2NhbChzaXplLCBoZWlnaHQpXG4gICAgICB1cGRhdGVMYXlvdXQoJ3NpemUnLCBoZWlnaHQpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25Gb2N1c2luIChldnQpIHtcbiAgICAgIGlmIChyZXZlYWxPbkZvY3VzLnZhbHVlID09PSB0cnVlKSB7XG4gICAgICAgIHVwZGF0ZUxvY2FsKHJldmVhbGVkLCB0cnVlKVxuICAgICAgfVxuXG4gICAgICBlbWl0KCdmb2N1c2luJywgZXZ0KVxuICAgIH1cblxuICAgIHdhdGNoKCgpID0+IHByb3BzLm1vZGVsVmFsdWUsIHZhbCA9PiB7XG4gICAgICB1cGRhdGVMYXlvdXQoJ3NwYWNlJywgdmFsKVxuICAgICAgdXBkYXRlTG9jYWwocmV2ZWFsZWQsIHRydWUpXG4gICAgICAkbGF5b3V0LmFuaW1hdGUoKVxuICAgIH0pXG5cbiAgICB3YXRjaChvZmZzZXQsIHZhbCA9PiB7XG4gICAgICB1cGRhdGVMYXlvdXQoJ29mZnNldCcsIHZhbClcbiAgICB9KVxuXG4gICAgd2F0Y2goKCkgPT4gcHJvcHMucmV2ZWFsLCB2YWwgPT4ge1xuICAgICAgdmFsID09PSBmYWxzZSAmJiB1cGRhdGVMb2NhbChyZXZlYWxlZCwgcHJvcHMubW9kZWxWYWx1ZSlcbiAgICB9KVxuXG4gICAgd2F0Y2gocmV2ZWFsZWQsIHZhbCA9PiB7XG4gICAgICAkbGF5b3V0LmFuaW1hdGUoKVxuICAgICAgZW1pdCgncmV2ZWFsJywgdmFsKVxuICAgIH0pXG5cbiAgICB3YXRjaCgkbGF5b3V0LnNjcm9sbCwgc2Nyb2xsID0+IHtcbiAgICAgIHByb3BzLnJldmVhbCA9PT0gdHJ1ZSAmJiB1cGRhdGVMb2NhbChyZXZlYWxlZCxcbiAgICAgICAgc2Nyb2xsLmRpcmVjdGlvbiA9PT0gJ3VwJ1xuICAgICAgICB8fCBzY3JvbGwucG9zaXRpb24gPD0gcHJvcHMucmV2ZWFsT2Zmc2V0XG4gICAgICAgIHx8IHNjcm9sbC5wb3NpdGlvbiAtIHNjcm9sbC5pbmZsZWN0aW9uUG9pbnQgPCAxMDBcbiAgICAgIClcbiAgICB9KVxuXG4gICAgY29uc3QgaW5zdGFuY2UgPSB7fVxuXG4gICAgJGxheW91dC5pbnN0YW5jZXMuaGVhZGVyID0gaW5zdGFuY2VcbiAgICBwcm9wcy5tb2RlbFZhbHVlID09PSB0cnVlICYmIHVwZGF0ZUxheW91dCgnc2l6ZScsIHNpemUudmFsdWUpXG4gICAgdXBkYXRlTGF5b3V0KCdzcGFjZScsIHByb3BzLm1vZGVsVmFsdWUpXG4gICAgdXBkYXRlTGF5b3V0KCdvZmZzZXQnLCBvZmZzZXQudmFsdWUpXG5cbiAgICBvbkJlZm9yZVVubW91bnQoKCkgPT4ge1xuICAgICAgaWYgKCRsYXlvdXQuaW5zdGFuY2VzLmhlYWRlciA9PT0gaW5zdGFuY2UpIHtcbiAgICAgICAgJGxheW91dC5pbnN0YW5jZXMuaGVhZGVyID0gdm9pZCAwXG4gICAgICAgIHVwZGF0ZUxheW91dCgnc2l6ZScsIDApXG4gICAgICAgIHVwZGF0ZUxheW91dCgnb2Zmc2V0JywgMClcbiAgICAgICAgdXBkYXRlTGF5b3V0KCdzcGFjZScsIGZhbHNlKVxuICAgICAgfVxuICAgIH0pXG5cbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgY29uc3QgY2hpbGQgPSBoVW5pcXVlU2xvdChzbG90cy5kZWZhdWx0LCBbXSlcblxuICAgICAgcHJvcHMuZWxldmF0ZWQgPT09IHRydWUgJiYgY2hpbGQucHVzaChcbiAgICAgICAgaCgnZGl2Jywge1xuICAgICAgICAgIGNsYXNzOiAncS1sYXlvdXRfX3NoYWRvdyBhYnNvbHV0ZS1mdWxsIG92ZXJmbG93LWhpZGRlbiBuby1wb2ludGVyLWV2ZW50cydcbiAgICAgICAgfSlcbiAgICAgIClcblxuICAgICAgY2hpbGQucHVzaChcbiAgICAgICAgaChRUmVzaXplT2JzZXJ2ZXIsIHtcbiAgICAgICAgICBkZWJvdW5jZTogMCxcbiAgICAgICAgICBvblJlc2l6ZVxuICAgICAgICB9KVxuICAgICAgKVxuXG4gICAgICByZXR1cm4gaCgnaGVhZGVyJywge1xuICAgICAgICBjbGFzczogY2xhc3Nlcy52YWx1ZSxcbiAgICAgICAgc3R5bGU6IHN0eWxlLnZhbHVlLFxuICAgICAgICBvbkZvY3VzaW5cbiAgICAgIH0sIGNoaWxkKVxuICAgIH1cbiAgfVxufSlcbiIsImltcG9ydCB7IGgsIGNvbXB1dGVkLCBwcm92aWRlLCBpbmplY3QsIGdldEN1cnJlbnRJbnN0YW5jZSB9IGZyb20gJ3Z1ZSdcblxuaW1wb3J0IHsgY3JlYXRlQ29tcG9uZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuaW1wb3J0IHsgaFNsb3QgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnJlbmRlci9yZW5kZXIuanMnXG5pbXBvcnQgeyBwYWdlQ29udGFpbmVyS2V5LCBsYXlvdXRLZXksIGVtcHR5UmVuZGVyRm4gfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnN5bWJvbHMvc3ltYm9scy5qcydcblxuZXhwb3J0IGRlZmF1bHQgY3JlYXRlQ29tcG9uZW50KHtcbiAgbmFtZTogJ1FQYWdlQ29udGFpbmVyJyxcblxuICBzZXR1cCAoXywgeyBzbG90cyB9KSB7XG4gICAgY29uc3QgeyBwcm94eTogeyAkcSB9IH0gPSBnZXRDdXJyZW50SW5zdGFuY2UoKVxuXG4gICAgY29uc3QgJGxheW91dCA9IGluamVjdChsYXlvdXRLZXksIGVtcHR5UmVuZGVyRm4pXG4gICAgaWYgKCRsYXlvdXQgPT09IGVtcHR5UmVuZGVyRm4pIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1FQYWdlQ29udGFpbmVyIG5lZWRzIHRvIGJlIGNoaWxkIG9mIFFMYXlvdXQnKVxuICAgICAgcmV0dXJuIGVtcHR5UmVuZGVyRm5cbiAgICB9XG5cbiAgICBwcm92aWRlKHBhZ2VDb250YWluZXJLZXksIHRydWUpXG5cbiAgICBjb25zdCBzdHlsZSA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGNvbnN0IGNzcyA9IHt9XG5cbiAgICAgIGlmICgkbGF5b3V0LmhlYWRlci5zcGFjZSA9PT0gdHJ1ZSkge1xuICAgICAgICBjc3MucGFkZGluZ1RvcCA9IGAkeyAkbGF5b3V0LmhlYWRlci5zaXplIH1weGBcbiAgICAgIH1cbiAgICAgIGlmICgkbGF5b3V0LnJpZ2h0LnNwYWNlID09PSB0cnVlKSB7XG4gICAgICAgIGNzc1sgYHBhZGRpbmckeyAkcS5sYW5nLnJ0bCA9PT0gdHJ1ZSA/ICdMZWZ0JyA6ICdSaWdodCcgfWAgXSA9IGAkeyAkbGF5b3V0LnJpZ2h0LnNpemUgfXB4YFxuICAgICAgfVxuICAgICAgaWYgKCRsYXlvdXQuZm9vdGVyLnNwYWNlID09PSB0cnVlKSB7XG4gICAgICAgIGNzcy5wYWRkaW5nQm90dG9tID0gYCR7ICRsYXlvdXQuZm9vdGVyLnNpemUgfXB4YFxuICAgICAgfVxuICAgICAgaWYgKCRsYXlvdXQubGVmdC5zcGFjZSA9PT0gdHJ1ZSkge1xuICAgICAgICBjc3NbIGBwYWRkaW5nJHsgJHEubGFuZy5ydGwgPT09IHRydWUgPyAnUmlnaHQnIDogJ0xlZnQnIH1gIF0gPSBgJHsgJGxheW91dC5sZWZ0LnNpemUgfXB4YFxuICAgICAgfVxuXG4gICAgICByZXR1cm4gY3NzXG4gICAgfSlcblxuICAgIHJldHVybiAoKSA9PiBoKCdkaXYnLCB7XG4gICAgICBjbGFzczogJ3EtcGFnZS1jb250YWluZXInLFxuICAgICAgc3R5bGU6IHN0eWxlLnZhbHVlXG4gICAgfSwgaFNsb3Qoc2xvdHMuZGVmYXVsdCkpXG4gIH1cbn0pXG4iLCJjb25zdCBtb2RpZmllcnNBbGwgPSB7XG4gIGxlZnQ6IHRydWUsXG4gIHJpZ2h0OiB0cnVlLFxuICB1cDogdHJ1ZSxcbiAgZG93bjogdHJ1ZSxcbiAgaG9yaXpvbnRhbDogdHJ1ZSxcbiAgdmVydGljYWw6IHRydWVcbn1cblxuY29uc3QgZGlyZWN0aW9uTGlzdCA9IE9iamVjdC5rZXlzKG1vZGlmaWVyc0FsbClcblxubW9kaWZpZXJzQWxsLmFsbCA9IHRydWVcblxuZXhwb3J0IGZ1bmN0aW9uIGdldE1vZGlmaWVyRGlyZWN0aW9ucyAobW9kKSB7XG4gIGNvbnN0IGRpciA9IHt9XG5cbiAgZm9yIChjb25zdCBkaXJlY3Rpb24gb2YgZGlyZWN0aW9uTGlzdCkge1xuICAgIGlmIChtb2RbIGRpcmVjdGlvbiBdID09PSB0cnVlKSB7XG4gICAgICBkaXJbIGRpcmVjdGlvbiBdID0gdHJ1ZVxuICAgIH1cbiAgfVxuXG4gIGlmIChPYmplY3Qua2V5cyhkaXIpLmxlbmd0aCA9PT0gMCkge1xuICAgIHJldHVybiBtb2RpZmllcnNBbGxcbiAgfVxuXG4gIGlmIChkaXIuaG9yaXpvbnRhbCA9PT0gdHJ1ZSkge1xuICAgIGRpci5sZWZ0ID0gZGlyLnJpZ2h0ID0gdHJ1ZVxuICB9XG4gIGVsc2UgaWYgKGRpci5sZWZ0ID09PSB0cnVlICYmIGRpci5yaWdodCA9PT0gdHJ1ZSkge1xuICAgIGRpci5ob3Jpem9udGFsID0gdHJ1ZVxuICB9XG5cbiAgaWYgKGRpci52ZXJ0aWNhbCA9PT0gdHJ1ZSkge1xuICAgIGRpci51cCA9IGRpci5kb3duID0gdHJ1ZVxuICB9XG4gIGVsc2UgaWYgKGRpci51cCA9PT0gdHJ1ZSAmJiBkaXIuZG93biA9PT0gdHJ1ZSkge1xuICAgIGRpci52ZXJ0aWNhbCA9IHRydWVcbiAgfVxuXG4gIGlmIChkaXIuaG9yaXpvbnRhbCA9PT0gdHJ1ZSAmJiBkaXIudmVydGljYWwgPT09IHRydWUpIHtcbiAgICBkaXIuYWxsID0gdHJ1ZVxuICB9XG5cbiAgcmV0dXJuIGRpclxufVxuXG4vLyBUaGlzIGlzIGVzcGVjaWFsbHkgaW1wb3J0YW50IChub3QgdGhlIG1haW4gcmVhc29uLCBidXQgaW1wb3J0YW50KVxuLy8gZm9yIFRvdWNoU3dpcGUgZGlyZWN0aXZlIHJ1bm5pbmcgb24gRmlyZWZveFxuLy8gYmVjYXVzZSB0ZXh0IHNlbGVjdGlvbiBvbiBzdWNoIGVsZW1lbnRzIGNhbm5vdCBiZSBkZXRlcm1pbmVkXG4vLyB3aXRob3V0IGFkZGl0aW9uYWwgd29yayAob24gdG9wIG9mIGdldFNlbGVjdGlvbigpIEFQSSlcbi8vIGh0dHBzOi8vYnVnemlsbGEubW96aWxsYS5vcmcvc2hvd19idWcuY2dpP2lkPTg1Njg2XG5jb25zdCBhdm9pZE5vZGVOYW1lc0xpc3QgPSBbICdJTlBVVCcsICdURVhUQVJFQScgXVxuXG5leHBvcnQgZnVuY3Rpb24gc2hvdWxkU3RhcnQgKGV2dCwgY3R4KSB7XG4gIHJldHVybiBjdHguZXZlbnQgPT09IHZvaWQgMFxuICAgICYmIGV2dC50YXJnZXQgIT09IHZvaWQgMFxuICAgICYmIGV2dC50YXJnZXQuZHJhZ2dhYmxlICE9PSB0cnVlXG4gICAgJiYgdHlwZW9mIGN0eC5oYW5kbGVyID09PSAnZnVuY3Rpb24nXG4gICAgJiYgYXZvaWROb2RlTmFtZXNMaXN0LmluY2x1ZGVzKGV2dC50YXJnZXQubm9kZU5hbWUudG9VcHBlckNhc2UoKSkgPT09IGZhbHNlXG4gICAgJiYgKGV2dC5xQ2xvbmVkQnkgPT09IHZvaWQgMCB8fCBldnQucUNsb25lZEJ5LmluZGV4T2YoY3R4LnVpZCkgPT09IC0xKVxufVxuIiwiaW1wb3J0IHsgY2xpZW50IH0gZnJvbSAnLi4vLi4vcGx1Z2lucy9wbGF0Zm9ybS9QbGF0Zm9ybS5qcydcblxuaW1wb3J0IHsgY3JlYXRlRGlyZWN0aXZlIH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuaW1wb3J0IHsgZ2V0TW9kaWZpZXJEaXJlY3Rpb25zLCBzaG91bGRTdGFydCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUudG91Y2gvdG91Y2guanMnXG5pbXBvcnQgeyBhZGRFdnQsIGNsZWFuRXZ0LCBwb3NpdGlvbiwgbGVmdENsaWNrLCBwcmV2ZW50LCBzdG9wLCBzdG9wQW5kUHJldmVudCwgcHJldmVudERyYWdnYWJsZSwgbm9vcCB9IGZyb20gJy4uLy4uL3V0aWxzL2V2ZW50L2V2ZW50LmpzJ1xuaW1wb3J0IHsgY2xlYXJTZWxlY3Rpb24gfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnNlbGVjdGlvbi9zZWxlY3Rpb24uanMnXG5pbXBvcnQgZ2V0U1NSUHJvcHMgZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5ub29wLXNzci1kaXJlY3RpdmUtdHJhbnNmb3JtL25vb3Atc3NyLWRpcmVjdGl2ZS10cmFuc2Zvcm0uanMnXG5cbmZ1bmN0aW9uIGdldENoYW5nZXMgKGV2dCwgY3R4LCBpc0ZpbmFsKSB7XG4gIGNvbnN0IHBvcyA9IHBvc2l0aW9uKGV2dClcbiAgbGV0XG4gICAgZGlyLFxuICAgIGRpc3RYID0gcG9zLmxlZnQgLSBjdHguZXZlbnQueCxcbiAgICBkaXN0WSA9IHBvcy50b3AgLSBjdHguZXZlbnQueSxcbiAgICBhYnNYID0gTWF0aC5hYnMoZGlzdFgpLFxuICAgIGFic1kgPSBNYXRoLmFicyhkaXN0WSlcblxuICBjb25zdCBkaXJlY3Rpb24gPSBjdHguZGlyZWN0aW9uXG5cbiAgaWYgKGRpcmVjdGlvbi5ob3Jpem9udGFsID09PSB0cnVlICYmIGRpcmVjdGlvbi52ZXJ0aWNhbCAhPT0gdHJ1ZSkge1xuICAgIGRpciA9IGRpc3RYIDwgMCA/ICdsZWZ0JyA6ICdyaWdodCdcbiAgfVxuICBlbHNlIGlmIChkaXJlY3Rpb24uaG9yaXpvbnRhbCAhPT0gdHJ1ZSAmJiBkaXJlY3Rpb24udmVydGljYWwgPT09IHRydWUpIHtcbiAgICBkaXIgPSBkaXN0WSA8IDAgPyAndXAnIDogJ2Rvd24nXG4gIH1cbiAgZWxzZSBpZiAoZGlyZWN0aW9uLnVwID09PSB0cnVlICYmIGRpc3RZIDwgMCkge1xuICAgIGRpciA9ICd1cCdcbiAgICBpZiAoYWJzWCA+IGFic1kpIHtcbiAgICAgIGlmIChkaXJlY3Rpb24ubGVmdCA9PT0gdHJ1ZSAmJiBkaXN0WCA8IDApIHtcbiAgICAgICAgZGlyID0gJ2xlZnQnXG4gICAgICB9XG4gICAgICBlbHNlIGlmIChkaXJlY3Rpb24ucmlnaHQgPT09IHRydWUgJiYgZGlzdFggPiAwKSB7XG4gICAgICAgIGRpciA9ICdyaWdodCdcbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgZWxzZSBpZiAoZGlyZWN0aW9uLmRvd24gPT09IHRydWUgJiYgZGlzdFkgPiAwKSB7XG4gICAgZGlyID0gJ2Rvd24nXG4gICAgaWYgKGFic1ggPiBhYnNZKSB7XG4gICAgICBpZiAoZGlyZWN0aW9uLmxlZnQgPT09IHRydWUgJiYgZGlzdFggPCAwKSB7XG4gICAgICAgIGRpciA9ICdsZWZ0J1xuICAgICAgfVxuICAgICAgZWxzZSBpZiAoZGlyZWN0aW9uLnJpZ2h0ID09PSB0cnVlICYmIGRpc3RYID4gMCkge1xuICAgICAgICBkaXIgPSAncmlnaHQnXG4gICAgICB9XG4gICAgfVxuICB9XG4gIGVsc2UgaWYgKGRpcmVjdGlvbi5sZWZ0ID09PSB0cnVlICYmIGRpc3RYIDwgMCkge1xuICAgIGRpciA9ICdsZWZ0J1xuICAgIGlmIChhYnNYIDwgYWJzWSkge1xuICAgICAgaWYgKGRpcmVjdGlvbi51cCA9PT0gdHJ1ZSAmJiBkaXN0WSA8IDApIHtcbiAgICAgICAgZGlyID0gJ3VwJ1xuICAgICAgfVxuICAgICAgZWxzZSBpZiAoZGlyZWN0aW9uLmRvd24gPT09IHRydWUgJiYgZGlzdFkgPiAwKSB7XG4gICAgICAgIGRpciA9ICdkb3duJ1xuICAgICAgfVxuICAgIH1cbiAgfVxuICBlbHNlIGlmIChkaXJlY3Rpb24ucmlnaHQgPT09IHRydWUgJiYgZGlzdFggPiAwKSB7XG4gICAgZGlyID0gJ3JpZ2h0J1xuICAgIGlmIChhYnNYIDwgYWJzWSkge1xuICAgICAgaWYgKGRpcmVjdGlvbi51cCA9PT0gdHJ1ZSAmJiBkaXN0WSA8IDApIHtcbiAgICAgICAgZGlyID0gJ3VwJ1xuICAgICAgfVxuICAgICAgZWxzZSBpZiAoZGlyZWN0aW9uLmRvd24gPT09IHRydWUgJiYgZGlzdFkgPiAwKSB7XG4gICAgICAgIGRpciA9ICdkb3duJ1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGxldCBzeW50aGV0aWMgPSBmYWxzZVxuXG4gIGlmIChkaXIgPT09IHZvaWQgMCAmJiBpc0ZpbmFsID09PSBmYWxzZSkge1xuICAgIGlmIChjdHguZXZlbnQuaXNGaXJzdCA9PT0gdHJ1ZSB8fCBjdHguZXZlbnQubGFzdERpciA9PT0gdm9pZCAwKSB7XG4gICAgICByZXR1cm4ge31cbiAgICB9XG5cbiAgICBkaXIgPSBjdHguZXZlbnQubGFzdERpclxuICAgIHN5bnRoZXRpYyA9IHRydWVcblxuICAgIGlmIChkaXIgPT09ICdsZWZ0JyB8fCBkaXIgPT09ICdyaWdodCcpIHtcbiAgICAgIHBvcy5sZWZ0IC09IGRpc3RYXG4gICAgICBhYnNYID0gMFxuICAgICAgZGlzdFggPSAwXG4gICAgfVxuICAgIGVsc2Uge1xuICAgICAgcG9zLnRvcCAtPSBkaXN0WVxuICAgICAgYWJzWSA9IDBcbiAgICAgIGRpc3RZID0gMFxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB7XG4gICAgc3ludGhldGljLFxuICAgIHBheWxvYWQ6IHtcbiAgICAgIGV2dCxcbiAgICAgIHRvdWNoOiBjdHguZXZlbnQubW91c2UgIT09IHRydWUsXG4gICAgICBtb3VzZTogY3R4LmV2ZW50Lm1vdXNlID09PSB0cnVlLFxuICAgICAgcG9zaXRpb246IHBvcyxcbiAgICAgIGRpcmVjdGlvbjogZGlyLFxuICAgICAgaXNGaXJzdDogY3R4LmV2ZW50LmlzRmlyc3QsXG4gICAgICBpc0ZpbmFsOiBpc0ZpbmFsID09PSB0cnVlLFxuICAgICAgZHVyYXRpb246IERhdGUubm93KCkgLSBjdHguZXZlbnQudGltZSxcbiAgICAgIGRpc3RhbmNlOiB7XG4gICAgICAgIHg6IGFic1gsXG4gICAgICAgIHk6IGFic1lcbiAgICAgIH0sXG4gICAgICBvZmZzZXQ6IHtcbiAgICAgICAgeDogZGlzdFgsXG4gICAgICAgIHk6IGRpc3RZXG4gICAgICB9LFxuICAgICAgZGVsdGE6IHtcbiAgICAgICAgeDogcG9zLmxlZnQgLSBjdHguZXZlbnQubGFzdFgsXG4gICAgICAgIHk6IHBvcy50b3AgLSBjdHguZXZlbnQubGFzdFlcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxubGV0IHVpZCA9IDBcblxuZXhwb3J0IGRlZmF1bHQgY3JlYXRlRGlyZWN0aXZlKF9fUVVBU0FSX1NTUl9TRVJWRVJfX1xuICA/IHsgbmFtZTogJ3RvdWNoLXBhbicsIGdldFNTUlByb3BzIH1cbiAgOiB7XG4gICAgICBuYW1lOiAndG91Y2gtcGFuJyxcblxuICAgICAgYmVmb3JlTW91bnQgKGVsLCB7IHZhbHVlLCBtb2RpZmllcnMgfSkge1xuICAgICAgICAvLyBlYXJseSByZXR1cm4sIHdlIGRvbid0IG5lZWQgdG8gZG8gYW55dGhpbmdcbiAgICAgICAgaWYgKFxuICAgICAgICAgIG1vZGlmaWVycy5tb3VzZSAhPT0gdHJ1ZVxuICAgICAgICAgICYmIGNsaWVudC5oYXMudG91Y2ggIT09IHRydWVcbiAgICAgICAgKSByZXR1cm5cblxuICAgICAgICBmdW5jdGlvbiBoYW5kbGVFdmVudCAoZXZ0LCBtb3VzZUV2ZW50KSB7XG4gICAgICAgICAgaWYgKG1vZGlmaWVycy5tb3VzZSA9PT0gdHJ1ZSAmJiBtb3VzZUV2ZW50ID09PSB0cnVlKSB7XG4gICAgICAgICAgICBzdG9wQW5kUHJldmVudChldnQpXG4gICAgICAgICAgfVxuICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgbW9kaWZpZXJzLnN0b3AgPT09IHRydWUgJiYgc3RvcChldnQpXG4gICAgICAgICAgICBtb2RpZmllcnMucHJldmVudCA9PT0gdHJ1ZSAmJiBwcmV2ZW50KGV2dClcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBjdHggPSB7XG4gICAgICAgICAgdWlkOiAncXZ0cF8nICsgKHVpZCsrKSxcbiAgICAgICAgICBoYW5kbGVyOiB2YWx1ZSxcbiAgICAgICAgICBtb2RpZmllcnMsXG4gICAgICAgICAgZGlyZWN0aW9uOiBnZXRNb2RpZmllckRpcmVjdGlvbnMobW9kaWZpZXJzKSxcblxuICAgICAgICAgIG5vb3AsXG5cbiAgICAgICAgICBtb3VzZVN0YXJ0IChldnQpIHtcbiAgICAgICAgICAgIGlmIChzaG91bGRTdGFydChldnQsIGN0eCkgJiYgbGVmdENsaWNrKGV2dCkpIHtcbiAgICAgICAgICAgICAgYWRkRXZ0KGN0eCwgJ3RlbXAnLCBbXG4gICAgICAgICAgICAgICAgWyBkb2N1bWVudCwgJ21vdXNlbW92ZScsICdtb3ZlJywgJ25vdFBhc3NpdmVDYXB0dXJlJyBdLFxuICAgICAgICAgICAgICAgIFsgZG9jdW1lbnQsICdtb3VzZXVwJywgJ2VuZCcsICdwYXNzaXZlQ2FwdHVyZScgXVxuICAgICAgICAgICAgICBdKVxuXG4gICAgICAgICAgICAgIGN0eC5zdGFydChldnQsIHRydWUpXG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSxcblxuICAgICAgICAgIHRvdWNoU3RhcnQgKGV2dCkge1xuICAgICAgICAgICAgaWYgKHNob3VsZFN0YXJ0KGV2dCwgY3R4KSkge1xuICAgICAgICAgICAgICBjb25zdCB0YXJnZXQgPSBldnQudGFyZ2V0XG5cbiAgICAgICAgICAgICAgYWRkRXZ0KGN0eCwgJ3RlbXAnLCBbXG4gICAgICAgICAgICAgICAgWyB0YXJnZXQsICd0b3VjaG1vdmUnLCAnbW92ZScsICdub3RQYXNzaXZlQ2FwdHVyZScgXSxcbiAgICAgICAgICAgICAgICBbIHRhcmdldCwgJ3RvdWNoY2FuY2VsJywgJ2VuZCcsICdwYXNzaXZlQ2FwdHVyZScgXSxcbiAgICAgICAgICAgICAgICBbIHRhcmdldCwgJ3RvdWNoZW5kJywgJ2VuZCcsICdwYXNzaXZlQ2FwdHVyZScgXVxuICAgICAgICAgICAgICBdKVxuXG4gICAgICAgICAgICAgIGN0eC5zdGFydChldnQpXG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSxcblxuICAgICAgICAgIHN0YXJ0IChldnQsIG1vdXNlRXZlbnQpIHtcbiAgICAgICAgICAgIGNsaWVudC5pcy5maXJlZm94ID09PSB0cnVlICYmIHByZXZlbnREcmFnZ2FibGUoZWwsIHRydWUpXG4gICAgICAgICAgICBjdHgubGFzdEV2dCA9IGV2dFxuXG4gICAgICAgICAgICAvKlxuICAgICAgICAgICAgKiBTdG9wIHByb3BhZ2F0aW9uIHNvIHBvc3NpYmxlIHVwcGVyIHYtdG91Y2gtcGFuIGRvbid0IGNhdGNoIHRoaXMgYXMgd2VsbDtcbiAgICAgICAgICAgICogSWYgd2UncmUgbm90IHRoZSB0YXJnZXQgKGJhc2VkIG9uIG1vZGlmaWVycyksIHdlJ2xsIHJlLWVtaXQgdGhlIGV2ZW50IGxhdGVyXG4gICAgICAgICAgICAqL1xuICAgICAgICAgICAgaWYgKG1vdXNlRXZlbnQgPT09IHRydWUgfHwgbW9kaWZpZXJzLnN0b3AgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgLypcbiAgICAgICAgICAgICAgKiBhcmUgd2UgZGlyZWN0bHkgc3dpdGNoaW5nIHRvIGRldGVjdGVkIHN0YXRlP1xuICAgICAgICAgICAgICAqIGNsb25lIGV2ZW50IG9ubHkgb3RoZXJ3aXNlXG4gICAgICAgICAgICAgICovXG4gICAgICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICAgICBjdHguZGlyZWN0aW9uLmFsbCAhPT0gdHJ1ZVxuICAgICAgICAgICAgICAgIC8vIGFjY291bnQgZm9yIFVNRCB0b28gd2hlcmUgbW9kaWZpZXJzIHdpbGwgYmUgbG93ZXJjYXNlZCB0byB3b3JrXG4gICAgICAgICAgICAgICAgJiYgKG1vdXNlRXZlbnQgIT09IHRydWUgfHwgKGN0eC5tb2RpZmllcnMubW91c2VBbGxEaXIgIT09IHRydWUgJiYgY3R4Lm1vZGlmaWVycy5tb3VzZWFsbGRpciAhPT0gdHJ1ZSkpXG4gICAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGNsb25lID0gZXZ0LnR5cGUuaW5kZXhPZignbW91c2UnKSAhPT0gLTFcbiAgICAgICAgICAgICAgICAgID8gbmV3IE1vdXNlRXZlbnQoZXZ0LnR5cGUsIGV2dClcbiAgICAgICAgICAgICAgICAgIDogbmV3IFRvdWNoRXZlbnQoZXZ0LnR5cGUsIGV2dClcblxuICAgICAgICAgICAgICAgIGV2dC5kZWZhdWx0UHJldmVudGVkID09PSB0cnVlICYmIHByZXZlbnQoY2xvbmUpXG4gICAgICAgICAgICAgICAgZXZ0LmNhbmNlbEJ1YmJsZSA9PT0gdHJ1ZSAmJiBzdG9wKGNsb25lKVxuXG4gICAgICAgICAgICAgICAgT2JqZWN0LmFzc2lnbihjbG9uZSwge1xuICAgICAgICAgICAgICAgICAgcUtleUV2ZW50OiBldnQucUtleUV2ZW50LFxuICAgICAgICAgICAgICAgICAgcUNsaWNrT3V0c2lkZTogZXZ0LnFDbGlja091dHNpZGUsXG4gICAgICAgICAgICAgICAgICBxQW5jaG9ySGFuZGxlZDogZXZ0LnFBbmNob3JIYW5kbGVkLFxuICAgICAgICAgICAgICAgICAgcUNsb25lZEJ5OiBldnQucUNsb25lZEJ5ID09PSB2b2lkIDBcbiAgICAgICAgICAgICAgICAgICAgPyBbIGN0eC51aWQgXVxuICAgICAgICAgICAgICAgICAgICA6IGV2dC5xQ2xvbmVkQnkuY29uY2F0KGN0eC51aWQpXG4gICAgICAgICAgICAgICAgfSlcblxuICAgICAgICAgICAgICAgIGN0eC5pbml0aWFsRXZlbnQgPSB7XG4gICAgICAgICAgICAgICAgICB0YXJnZXQ6IGV2dC50YXJnZXQsXG4gICAgICAgICAgICAgICAgICBldmVudDogY2xvbmVcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICBzdG9wKGV2dClcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgY29uc3QgeyBsZWZ0LCB0b3AgfSA9IHBvc2l0aW9uKGV2dClcblxuICAgICAgICAgICAgY3R4LmV2ZW50ID0ge1xuICAgICAgICAgICAgICB4OiBsZWZ0LFxuICAgICAgICAgICAgICB5OiB0b3AsXG4gICAgICAgICAgICAgIHRpbWU6IERhdGUubm93KCksXG4gICAgICAgICAgICAgIG1vdXNlOiBtb3VzZUV2ZW50ID09PSB0cnVlLFxuICAgICAgICAgICAgICBkZXRlY3RlZDogZmFsc2UsXG4gICAgICAgICAgICAgIGlzRmlyc3Q6IHRydWUsXG4gICAgICAgICAgICAgIGlzRmluYWw6IGZhbHNlLFxuICAgICAgICAgICAgICBsYXN0WDogbGVmdCxcbiAgICAgICAgICAgICAgbGFzdFk6IHRvcFxuICAgICAgICAgICAgfVxuICAgICAgICAgIH0sXG5cbiAgICAgICAgICBtb3ZlIChldnQpIHtcbiAgICAgICAgICAgIGlmIChjdHguZXZlbnQgPT09IHZvaWQgMCkgcmV0dXJuXG5cbiAgICAgICAgICAgIGNvbnN0XG4gICAgICAgICAgICAgIHBvcyA9IHBvc2l0aW9uKGV2dCksXG4gICAgICAgICAgICAgIGRpc3RYID0gcG9zLmxlZnQgLSBjdHguZXZlbnQueCxcbiAgICAgICAgICAgICAgZGlzdFkgPSBwb3MudG9wIC0gY3R4LmV2ZW50LnlcblxuICAgICAgICAgICAgLy8gcHJldmVudCBidWdneSBicm93c2VyIGJlaGF2aW9yIChsaWtlIEJsaW5rLWJhc2VkIGVuZ2luZSBvbmVzIG9uIFdpbmRvd3MpXG4gICAgICAgICAgICAvLyB3aGVyZSB0aGUgbW91c2Vtb3ZlIGV2ZW50IG9jY3VycyBldmVuIGlmIHRoZXJlJ3Mgbm8gbW92ZW1lbnQgYWZ0ZXIgbW91c2Vkb3duXG4gICAgICAgICAgICAvLyBodHRwczovL2J1Z3MuY2hyb21pdW0ub3JnL3AvY2hyb21pdW0vaXNzdWVzL2RldGFpbD9pZD0xNjE0NjRcbiAgICAgICAgICAgIC8vIGh0dHBzOi8vYnVncy5jaHJvbWl1bS5vcmcvcC9jaHJvbWl1bS9pc3N1ZXMvZGV0YWlsP2lkPTcyMTM0MVxuICAgICAgICAgICAgLy8gaHR0cHM6Ly9naXRodWIuY29tL3F1YXNhcmZyYW1ld29yay9xdWFzYXIvaXNzdWVzLzEwNzIxXG4gICAgICAgICAgICBpZiAoZGlzdFggPT09IDAgJiYgZGlzdFkgPT09IDApIHJldHVyblxuXG4gICAgICAgICAgICBjdHgubGFzdEV2dCA9IGV2dFxuXG4gICAgICAgICAgICBjb25zdCBpc01vdXNlRXZ0ID0gY3R4LmV2ZW50Lm1vdXNlID09PSB0cnVlXG4gICAgICAgICAgICBjb25zdCBzdGFydCA9ICgpID0+IHtcbiAgICAgICAgICAgICAgaGFuZGxlRXZlbnQoZXZ0LCBpc01vdXNlRXZ0KVxuXG4gICAgICAgICAgICAgIGxldCBjdXJzb3JcbiAgICAgICAgICAgICAgaWYgKG1vZGlmaWVycy5wcmVzZXJ2ZUN1cnNvciAhPT0gdHJ1ZSAmJiBtb2RpZmllcnMucHJlc2VydmVjdXJzb3IgIT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBjdXJzb3IgPSBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuc3R5bGUuY3Vyc29yIHx8ICcnXG4gICAgICAgICAgICAgICAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnN0eWxlLmN1cnNvciA9ICdncmFiYmluZydcbiAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgIGlzTW91c2VFdnQgPT09IHRydWUgJiYgZG9jdW1lbnQuYm9keS5jbGFzc0xpc3QuYWRkKCduby1wb2ludGVyLWV2ZW50cy0tY2hpbGRyZW4nKVxuICAgICAgICAgICAgICBkb2N1bWVudC5ib2R5LmNsYXNzTGlzdC5hZGQoJ25vbi1zZWxlY3RhYmxlJylcbiAgICAgICAgICAgICAgY2xlYXJTZWxlY3Rpb24oKVxuXG4gICAgICAgICAgICAgIGN0eC5zdHlsZUNsZWFudXAgPSB3aXRoRGVsYXllZEZuID0+IHtcbiAgICAgICAgICAgICAgICBjdHguc3R5bGVDbGVhbnVwID0gdm9pZCAwXG5cbiAgICAgICAgICAgICAgICBpZiAoY3Vyc29yICE9PSB2b2lkIDApIHtcbiAgICAgICAgICAgICAgICAgIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5zdHlsZS5jdXJzb3IgPSBjdXJzb3JcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBkb2N1bWVudC5ib2R5LmNsYXNzTGlzdC5yZW1vdmUoJ25vbi1zZWxlY3RhYmxlJylcblxuICAgICAgICAgICAgICAgIGlmIChpc01vdXNlRXZ0ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgICBjb25zdCByZW1vdmUgPSAoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGRvY3VtZW50LmJvZHkuY2xhc3NMaXN0LnJlbW92ZSgnbm8tcG9pbnRlci1ldmVudHMtLWNoaWxkcmVuJylcbiAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgaWYgKHdpdGhEZWxheWVkRm4gIT09IHZvaWQgMCkge1xuICAgICAgICAgICAgICAgICAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICByZW1vdmUoKVxuICAgICAgICAgICAgICAgICAgICAgIHdpdGhEZWxheWVkRm4oKVxuICAgICAgICAgICAgICAgICAgICB9LCA1MClcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIGVsc2UgeyByZW1vdmUoKSB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGVsc2UgaWYgKHdpdGhEZWxheWVkRm4gIT09IHZvaWQgMCkge1xuICAgICAgICAgICAgICAgICAgd2l0aERlbGF5ZWRGbigpXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChjdHguZXZlbnQuZGV0ZWN0ZWQgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgY3R4LmV2ZW50LmlzRmlyc3QgIT09IHRydWUgJiYgaGFuZGxlRXZlbnQoZXZ0LCBjdHguZXZlbnQubW91c2UpXG5cbiAgICAgICAgICAgICAgY29uc3QgeyBwYXlsb2FkLCBzeW50aGV0aWMgfSA9IGdldENoYW5nZXMoZXZ0LCBjdHgsIGZhbHNlKVxuXG4gICAgICAgICAgICAgIGlmIChwYXlsb2FkICE9PSB2b2lkIDApIHtcbiAgICAgICAgICAgICAgICBpZiAoY3R4LmhhbmRsZXIocGF5bG9hZCkgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgICBjdHguZW5kKGV2dClcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICBpZiAoY3R4LnN0eWxlQ2xlYW51cCA9PT0gdm9pZCAwICYmIGN0eC5ldmVudC5pc0ZpcnN0ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgICAgIHN0YXJ0KClcbiAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgY3R4LmV2ZW50Lmxhc3RYID0gcGF5bG9hZC5wb3NpdGlvbi5sZWZ0XG4gICAgICAgICAgICAgICAgICBjdHguZXZlbnQubGFzdFkgPSBwYXlsb2FkLnBvc2l0aW9uLnRvcFxuICAgICAgICAgICAgICAgICAgY3R4LmV2ZW50Lmxhc3REaXIgPSBzeW50aGV0aWMgPT09IHRydWUgPyB2b2lkIDAgOiBwYXlsb2FkLmRpcmVjdGlvblxuICAgICAgICAgICAgICAgICAgY3R4LmV2ZW50LmlzRmlyc3QgPSBmYWxzZVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgIHJldHVyblxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAoXG4gICAgICAgICAgICAgIGN0eC5kaXJlY3Rpb24uYWxsID09PSB0cnVlXG4gICAgICAgICAgICAgIC8vIGFjY291bnQgZm9yIFVNRCB0b28gd2hlcmUgbW9kaWZpZXJzIHdpbGwgYmUgbG93ZXJjYXNlZCB0byB3b3JrXG4gICAgICAgICAgICAgIHx8IChpc01vdXNlRXZ0ID09PSB0cnVlICYmIChjdHgubW9kaWZpZXJzLm1vdXNlQWxsRGlyID09PSB0cnVlIHx8IGN0eC5tb2RpZmllcnMubW91c2VhbGxkaXIgPT09IHRydWUpKVxuICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgIHN0YXJ0KClcbiAgICAgICAgICAgICAgY3R4LmV2ZW50LmRldGVjdGVkID0gdHJ1ZVxuICAgICAgICAgICAgICBjdHgubW92ZShldnQpXG4gICAgICAgICAgICAgIHJldHVyblxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBjb25zdFxuICAgICAgICAgICAgICBhYnNYID0gTWF0aC5hYnMoZGlzdFgpLFxuICAgICAgICAgICAgICBhYnNZID0gTWF0aC5hYnMoZGlzdFkpXG5cbiAgICAgICAgICAgIGlmIChhYnNYICE9PSBhYnNZKSB7XG4gICAgICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICAgICAoY3R4LmRpcmVjdGlvbi5ob3Jpem9udGFsID09PSB0cnVlICYmIGFic1ggPiBhYnNZKVxuICAgICAgICAgICAgICAgIHx8IChjdHguZGlyZWN0aW9uLnZlcnRpY2FsID09PSB0cnVlICYmIGFic1ggPCBhYnNZKVxuICAgICAgICAgICAgICAgIHx8IChjdHguZGlyZWN0aW9uLnVwID09PSB0cnVlICYmIGFic1ggPCBhYnNZICYmIGRpc3RZIDwgMClcbiAgICAgICAgICAgICAgICB8fCAoY3R4LmRpcmVjdGlvbi5kb3duID09PSB0cnVlICYmIGFic1ggPCBhYnNZICYmIGRpc3RZID4gMClcbiAgICAgICAgICAgICAgICB8fCAoY3R4LmRpcmVjdGlvbi5sZWZ0ID09PSB0cnVlICYmIGFic1ggPiBhYnNZICYmIGRpc3RYIDwgMClcbiAgICAgICAgICAgICAgICB8fCAoY3R4LmRpcmVjdGlvbi5yaWdodCA9PT0gdHJ1ZSAmJiBhYnNYID4gYWJzWSAmJiBkaXN0WCA+IDApXG4gICAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgIGN0eC5ldmVudC5kZXRlY3RlZCA9IHRydWVcbiAgICAgICAgICAgICAgICBjdHgubW92ZShldnQpXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgY3R4LmVuZChldnQsIHRydWUpXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9LFxuXG4gICAgICAgICAgZW5kIChldnQsIGFib3J0KSB7XG4gICAgICAgICAgICBpZiAoY3R4LmV2ZW50ID09PSB2b2lkIDApIHJldHVyblxuXG4gICAgICAgICAgICBjbGVhbkV2dChjdHgsICd0ZW1wJylcbiAgICAgICAgICAgIGNsaWVudC5pcy5maXJlZm94ID09PSB0cnVlICYmIHByZXZlbnREcmFnZ2FibGUoZWwsIGZhbHNlKVxuXG4gICAgICAgICAgICBpZiAoYWJvcnQgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgY3R4LnN0eWxlQ2xlYW51cCAhPT0gdm9pZCAwICYmIGN0eC5zdHlsZUNsZWFudXAoKVxuXG4gICAgICAgICAgICAgIGlmIChjdHguZXZlbnQuZGV0ZWN0ZWQgIT09IHRydWUgJiYgY3R4LmluaXRpYWxFdmVudCAhPT0gdm9pZCAwKSB7XG4gICAgICAgICAgICAgICAgY3R4LmluaXRpYWxFdmVudC50YXJnZXQuZGlzcGF0Y2hFdmVudChjdHguaW5pdGlhbEV2ZW50LmV2ZW50KVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlbHNlIGlmIChjdHguZXZlbnQuZGV0ZWN0ZWQgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgY3R4LmV2ZW50LmlzRmlyc3QgPT09IHRydWUgJiYgY3R4LmhhbmRsZXIoZ2V0Q2hhbmdlcyhldnQgPT09IHZvaWQgMCA/IGN0eC5sYXN0RXZ0IDogZXZ0LCBjdHgpLnBheWxvYWQpXG5cbiAgICAgICAgICAgICAgY29uc3QgeyBwYXlsb2FkIH0gPSBnZXRDaGFuZ2VzKGV2dCA9PT0gdm9pZCAwID8gY3R4Lmxhc3RFdnQgOiBldnQsIGN0eCwgdHJ1ZSlcbiAgICAgICAgICAgICAgY29uc3QgZm4gPSAoKSA9PiB7IGN0eC5oYW5kbGVyKHBheWxvYWQpIH1cblxuICAgICAgICAgICAgICBpZiAoY3R4LnN0eWxlQ2xlYW51cCAhPT0gdm9pZCAwKSB7XG4gICAgICAgICAgICAgICAgY3R4LnN0eWxlQ2xlYW51cChmbilcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICBmbigpXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgY3R4LmV2ZW50ID0gdm9pZCAwXG4gICAgICAgICAgICBjdHguaW5pdGlhbEV2ZW50ID0gdm9pZCAwXG4gICAgICAgICAgICBjdHgubGFzdEV2dCA9IHZvaWQgMFxuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGVsLl9fcXRvdWNocGFuID0gY3R4XG5cbiAgICAgICAgaWYgKG1vZGlmaWVycy5tb3VzZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgIC8vIGFjY291bnQgZm9yIFVNRCB0b28gd2hlcmUgbW9kaWZpZXJzIHdpbGwgYmUgbG93ZXJjYXNlZCB0byB3b3JrXG4gICAgICAgICAgY29uc3QgY2FwdHVyZSA9IG1vZGlmaWVycy5tb3VzZUNhcHR1cmUgPT09IHRydWUgfHwgbW9kaWZpZXJzLm1vdXNlY2FwdHVyZSA9PT0gdHJ1ZVxuICAgICAgICAgICAgPyAnQ2FwdHVyZSdcbiAgICAgICAgICAgIDogJydcblxuICAgICAgICAgIGFkZEV2dChjdHgsICdtYWluJywgW1xuICAgICAgICAgICAgWyBlbCwgJ21vdXNlZG93bicsICdtb3VzZVN0YXJ0JywgYHBhc3NpdmUkeyBjYXB0dXJlIH1gIF1cbiAgICAgICAgICBdKVxuICAgICAgICB9XG5cbiAgICAgICAgY2xpZW50Lmhhcy50b3VjaCA9PT0gdHJ1ZSAmJiBhZGRFdnQoY3R4LCAnbWFpbicsIFtcbiAgICAgICAgICBbIGVsLCAndG91Y2hzdGFydCcsICd0b3VjaFN0YXJ0JywgYHBhc3NpdmUkeyBtb2RpZmllcnMuY2FwdHVyZSA9PT0gdHJ1ZSA/ICdDYXB0dXJlJyA6ICcnIH1gIF0sXG4gICAgICAgICAgWyBlbCwgJ3RvdWNobW92ZScsICdub29wJywgJ25vdFBhc3NpdmVDYXB0dXJlJyBdIC8vIGNhbm5vdCBiZSBwYXNzaXZlIChleDogaU9TIHNjcm9sbClcbiAgICAgICAgXSlcbiAgICAgIH0sXG5cbiAgICAgIHVwZGF0ZWQgKGVsLCBiaW5kaW5ncykge1xuICAgICAgICBjb25zdCBjdHggPSBlbC5fX3F0b3VjaHBhblxuXG4gICAgICAgIGlmIChjdHggIT09IHZvaWQgMCkge1xuICAgICAgICAgIGlmIChiaW5kaW5ncy5vbGRWYWx1ZSAhPT0gYmluZGluZ3MudmFsdWUpIHtcbiAgICAgICAgICAgIHR5cGVvZiB2YWx1ZSAhPT0gJ2Z1bmN0aW9uJyAmJiBjdHguZW5kKClcbiAgICAgICAgICAgIGN0eC5oYW5kbGVyID0gYmluZGluZ3MudmFsdWVcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBjdHguZGlyZWN0aW9uID0gZ2V0TW9kaWZpZXJEaXJlY3Rpb25zKGJpbmRpbmdzLm1vZGlmaWVycylcbiAgICAgICAgfVxuICAgICAgfSxcblxuICAgICAgYmVmb3JlVW5tb3VudCAoZWwpIHtcbiAgICAgICAgY29uc3QgY3R4ID0gZWwuX19xdG91Y2hwYW5cblxuICAgICAgICBpZiAoY3R4ICE9PSB2b2lkIDApIHtcbiAgICAgICAgICAvLyBlbWl0IHRoZSBlbmQgZXZlbnQgd2hlbiB0aGUgZGlyZWN0aXZlIGlzIGRlc3Ryb3llZCB3aGlsZSBhY3RpdmVcbiAgICAgICAgICAvLyB0aGlzIGlzIG9ubHkgbmVlZGVkIGluIFRvdWNoUGFuIGJlY2F1c2UgdGhlIHJlc3Qgb2YgdGhlIHRvdWNoIGRpcmVjdGl2ZXMgZG8gbm90IGVtaXQgYW4gZW5kIGV2ZW50XG4gICAgICAgICAgLy8gdGhlIGNvbmRpdGlvbiBpcyBhbHNvIGNoZWNrZWQgaW4gdGhlIHN0YXJ0IG9mIGZ1bmN0aW9uIGJ1dCB3ZSBhdm9pZCB0aGUgY2FsbFxuICAgICAgICAgIGN0eC5ldmVudCAhPT0gdm9pZCAwICYmIGN0eC5lbmQoKVxuXG4gICAgICAgICAgY2xlYW5FdnQoY3R4LCAnbWFpbicpXG4gICAgICAgICAgY2xlYW5FdnQoY3R4LCAndGVtcCcpXG5cbiAgICAgICAgICBjbGllbnQuaXMuZmlyZWZveCA9PT0gdHJ1ZSAmJiBwcmV2ZW50RHJhZ2dhYmxlKGVsLCBmYWxzZSlcbiAgICAgICAgICBjdHguc3R5bGVDbGVhbnVwICE9PSB2b2lkIDAgJiYgY3R4LnN0eWxlQ2xlYW51cCgpXG5cbiAgICAgICAgICBkZWxldGUgZWwuX19xdG91Y2hwYW5cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbilcbiIsImltcG9ydCB7IGgsIHJlZiwgY29tcHV0ZWQsIHdhdGNoLCBuZXh0VGljaywgZ2V0Q3VycmVudEluc3RhbmNlIH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgVG91Y2hQYW4gZnJvbSAnLi4vLi4vZGlyZWN0aXZlcy90b3VjaC1wYW4vVG91Y2hQYW4uanMnXG5cbmltcG9ydCB1c2VEYXJrLCB7IHVzZURhcmtQcm9wcyB9IGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLWRhcmsvdXNlLWRhcmsuanMnXG5cbmltcG9ydCB7IGNyZWF0ZUNvbXBvbmVudCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuY3JlYXRlL2NyZWF0ZS5qcydcbmltcG9ydCB7IGhTbG90LCBoTWVyZ2VTbG90LCBoRGlyIH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5yZW5kZXIvcmVuZGVyLmpzJ1xuXG5leHBvcnQgZGVmYXVsdCBjcmVhdGVDb21wb25lbnQoe1xuICBuYW1lOiAnUVNwbGl0dGVyJyxcblxuICBwcm9wczoge1xuICAgIC4uLnVzZURhcmtQcm9wcyxcblxuICAgIG1vZGVsVmFsdWU6IHtcbiAgICAgIHR5cGU6IE51bWJlcixcbiAgICAgIHJlcXVpcmVkOiB0cnVlXG4gICAgfSxcbiAgICByZXZlcnNlOiBCb29sZWFuLFxuICAgIHVuaXQ6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIGRlZmF1bHQ6ICclJyxcbiAgICAgIHZhbGlkYXRvcjogdiA9PiBbICclJywgJ3B4JyBdLmluY2x1ZGVzKHYpXG4gICAgfSxcblxuICAgIGxpbWl0czoge1xuICAgICAgdHlwZTogQXJyYXksXG4gICAgICB2YWxpZGF0b3I6IHYgPT4ge1xuICAgICAgICBpZiAodi5sZW5ndGggIT09IDIpIHJldHVybiBmYWxzZVxuICAgICAgICBpZiAodHlwZW9mIHZbIDAgXSAhPT0gJ251bWJlcicgfHwgdHlwZW9mIHZbIDEgXSAhPT0gJ251bWJlcicpIHJldHVybiBmYWxzZVxuICAgICAgICByZXR1cm4gdlsgMCBdID49IDAgJiYgdlsgMCBdIDw9IHZbIDEgXVxuICAgICAgfVxuICAgIH0sXG5cbiAgICBlbWl0SW1tZWRpYXRlbHk6IEJvb2xlYW4sXG5cbiAgICBob3Jpem9udGFsOiBCb29sZWFuLFxuICAgIGRpc2FibGU6IEJvb2xlYW4sXG5cbiAgICBiZWZvcmVDbGFzczogWyBBcnJheSwgU3RyaW5nLCBPYmplY3QgXSxcbiAgICBhZnRlckNsYXNzOiBbIEFycmF5LCBTdHJpbmcsIE9iamVjdCBdLFxuXG4gICAgc2VwYXJhdG9yQ2xhc3M6IFsgQXJyYXksIFN0cmluZywgT2JqZWN0IF0sXG4gICAgc2VwYXJhdG9yU3R5bGU6IFsgQXJyYXksIFN0cmluZywgT2JqZWN0IF1cbiAgfSxcblxuICBlbWl0czogWyAndXBkYXRlOm1vZGVsVmFsdWUnIF0sXG5cbiAgc2V0dXAgKHByb3BzLCB7IHNsb3RzLCBlbWl0IH0pIHtcbiAgICBjb25zdCB7IHByb3h5OiB7ICRxIH0gfSA9IGdldEN1cnJlbnRJbnN0YW5jZSgpXG4gICAgY29uc3QgaXNEYXJrID0gdXNlRGFyayhwcm9wcywgJHEpXG5cbiAgICBjb25zdCByb290UmVmID0gcmVmKG51bGwpXG4gICAgY29uc3Qgc2lkZVJlZnMgPSB7XG4gICAgICBiZWZvcmU6IHJlZihudWxsKSxcbiAgICAgIGFmdGVyOiByZWYobnVsbClcbiAgICB9XG5cbiAgICBjb25zdCBjbGFzc2VzID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgICdxLXNwbGl0dGVyIG5vLXdyYXAgJ1xuICAgICAgKyBgJHsgcHJvcHMuaG9yaXpvbnRhbCA9PT0gdHJ1ZSA/ICdxLXNwbGl0dGVyLS1ob3Jpem9udGFsIGNvbHVtbicgOiAncS1zcGxpdHRlci0tdmVydGljYWwgcm93JyB9YFxuICAgICAgKyBgIHEtc3BsaXR0ZXItLSR7IHByb3BzLmRpc2FibGUgPT09IHRydWUgPyAnZGlzYWJsZWQnIDogJ3dvcmthYmxlJyB9YFxuICAgICAgKyAoaXNEYXJrLnZhbHVlID09PSB0cnVlID8gJyBxLXNwbGl0dGVyLS1kYXJrJyA6ICcnKVxuICAgIClcblxuICAgIGNvbnN0IHByb3BOYW1lID0gY29tcHV0ZWQoKCkgPT4gKHByb3BzLmhvcml6b250YWwgPT09IHRydWUgPyAnaGVpZ2h0JyA6ICd3aWR0aCcpKVxuICAgIGNvbnN0IHNpZGUgPSBjb21wdXRlZCgoKSA9PiAocHJvcHMucmV2ZXJzZSAhPT0gdHJ1ZSA/ICdiZWZvcmUnIDogJ2FmdGVyJykpXG5cbiAgICBjb25zdCBjb21wdXRlZExpbWl0cyA9IGNvbXB1dGVkKCgpID0+IChcbiAgICAgIHByb3BzLmxpbWl0cyAhPT0gdm9pZCAwXG4gICAgICAgID8gcHJvcHMubGltaXRzXG4gICAgICAgIDogKHByb3BzLnVuaXQgPT09ICclJyA/IFsgMTAsIDkwIF0gOiBbIDUwLCBJbmZpbml0eSBdKVxuICAgICkpXG5cbiAgICBmdW5jdGlvbiBnZXRDU1NWYWx1ZSAodmFsdWUpIHtcbiAgICAgIHJldHVybiAocHJvcHMudW5pdCA9PT0gJyUnID8gdmFsdWUgOiBNYXRoLnJvdW5kKHZhbHVlKSkgKyBwcm9wcy51bml0XG4gICAgfVxuXG4gICAgY29uc3Qgc3R5bGVzID0gY29tcHV0ZWQoKCkgPT4gKHtcbiAgICAgIFsgc2lkZS52YWx1ZSBdOiB7XG4gICAgICAgIFsgcHJvcE5hbWUudmFsdWUgXTogZ2V0Q1NTVmFsdWUocHJvcHMubW9kZWxWYWx1ZSlcbiAgICAgIH1cbiAgICB9KSlcblxuICAgIGxldCBfX2RpciwgX19tYXhWYWx1ZSwgX192YWx1ZSwgX19tdWx0aXBsaWVyLCBfX25vcm1hbGl6ZWRcblxuICAgIGZ1bmN0aW9uIHBhbiAoZXZ0KSB7XG4gICAgICBpZiAoZXZ0LmlzRmlyc3QgPT09IHRydWUpIHtcbiAgICAgICAgY29uc3Qgc2l6ZSA9IHJvb3RSZWYudmFsdWUuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KClbIHByb3BOYW1lLnZhbHVlIF1cblxuICAgICAgICBfX2RpciA9IHByb3BzLmhvcml6b250YWwgPT09IHRydWUgPyAndXAnIDogJ2xlZnQnXG4gICAgICAgIF9fbWF4VmFsdWUgPSBwcm9wcy51bml0ID09PSAnJScgPyAxMDAgOiBzaXplXG4gICAgICAgIF9fdmFsdWUgPSBNYXRoLm1pbihfX21heFZhbHVlLCBjb21wdXRlZExpbWl0cy52YWx1ZVsgMSBdLCBNYXRoLm1heChjb21wdXRlZExpbWl0cy52YWx1ZVsgMCBdLCBwcm9wcy5tb2RlbFZhbHVlKSlcbiAgICAgICAgX19tdWx0aXBsaWVyID0gKHByb3BzLnJldmVyc2UgIT09IHRydWUgPyAxIDogLTEpXG4gICAgICAgICAgKiAocHJvcHMuaG9yaXpvbnRhbCA9PT0gdHJ1ZSA/IDEgOiAoJHEubGFuZy5ydGwgPT09IHRydWUgPyAtMSA6IDEpKVxuICAgICAgICAgICogKHByb3BzLnVuaXQgPT09ICclJyA/IChzaXplID09PSAwID8gMCA6IDEwMCAvIHNpemUpIDogMSlcblxuICAgICAgICByb290UmVmLnZhbHVlLmNsYXNzTGlzdC5hZGQoJ3Etc3BsaXR0ZXItLWFjdGl2ZScpXG4gICAgICAgIHJldHVyblxuICAgICAgfVxuXG4gICAgICBpZiAoZXZ0LmlzRmluYWwgPT09IHRydWUpIHtcbiAgICAgICAgaWYgKF9fbm9ybWFsaXplZCAhPT0gcHJvcHMubW9kZWxWYWx1ZSkge1xuICAgICAgICAgIGVtaXQoJ3VwZGF0ZTptb2RlbFZhbHVlJywgX19ub3JtYWxpemVkKVxuICAgICAgICB9XG5cbiAgICAgICAgcm9vdFJlZi52YWx1ZS5jbGFzc0xpc3QucmVtb3ZlKCdxLXNwbGl0dGVyLS1hY3RpdmUnKVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgY29uc3QgdmFsID0gX192YWx1ZVxuICAgICAgICArIF9fbXVsdGlwbGllclxuICAgICAgICAqIChldnQuZGlyZWN0aW9uID09PSBfX2RpciA/IC0xIDogMSlcbiAgICAgICAgKiBldnQuZGlzdGFuY2VbIHByb3BzLmhvcml6b250YWwgPT09IHRydWUgPyAneScgOiAneCcgXVxuXG4gICAgICBfX25vcm1hbGl6ZWQgPSBNYXRoLm1pbihfX21heFZhbHVlLCBjb21wdXRlZExpbWl0cy52YWx1ZVsgMSBdLCBNYXRoLm1heChjb21wdXRlZExpbWl0cy52YWx1ZVsgMCBdLCB2YWwpKVxuXG4gICAgICBzaWRlUmVmc1sgc2lkZS52YWx1ZSBdLnZhbHVlLnN0eWxlWyBwcm9wTmFtZS52YWx1ZSBdID0gZ2V0Q1NTVmFsdWUoX19ub3JtYWxpemVkKVxuXG4gICAgICBpZiAocHJvcHMuZW1pdEltbWVkaWF0ZWx5ID09PSB0cnVlICYmIHByb3BzLm1vZGVsVmFsdWUgIT09IF9fbm9ybWFsaXplZCkge1xuICAgICAgICBlbWl0KCd1cGRhdGU6bW9kZWxWYWx1ZScsIF9fbm9ybWFsaXplZClcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBzZXBEaXJlY3RpdmUgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICAvLyBpZiBwcm9wcy5kaXNhYmxlICE9PSB0cnVlXG4gICAgICByZXR1cm4gWyBbXG4gICAgICAgIFRvdWNoUGFuLFxuICAgICAgICBwYW4sXG4gICAgICAgIHZvaWQgMCxcbiAgICAgICAge1xuICAgICAgICAgIFsgcHJvcHMuaG9yaXpvbnRhbCA9PT0gdHJ1ZSA/ICd2ZXJ0aWNhbCcgOiAnaG9yaXpvbnRhbCcgXTogdHJ1ZSxcbiAgICAgICAgICBwcmV2ZW50OiB0cnVlLFxuICAgICAgICAgIHN0b3A6IHRydWUsXG4gICAgICAgICAgbW91c2U6IHRydWUsXG4gICAgICAgICAgbW91c2VBbGxEaXI6IHRydWVcbiAgICAgICAgfVxuICAgICAgXSBdXG4gICAgfSlcblxuICAgIGZ1bmN0aW9uIG5vcm1hbGl6ZSAodmFsLCBsaW1pdHMpIHtcbiAgICAgIGlmICh2YWwgPCBsaW1pdHNbIDAgXSkge1xuICAgICAgICBlbWl0KCd1cGRhdGU6bW9kZWxWYWx1ZScsIGxpbWl0c1sgMCBdKVxuICAgICAgfVxuICAgICAgZWxzZSBpZiAodmFsID4gbGltaXRzWyAxIF0pIHtcbiAgICAgICAgZW1pdCgndXBkYXRlOm1vZGVsVmFsdWUnLCBsaW1pdHNbIDEgXSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICB3YXRjaCgoKSA9PiBwcm9wcy5tb2RlbFZhbHVlLCB2ID0+IHtcbiAgICAgIG5vcm1hbGl6ZSh2LCBjb21wdXRlZExpbWl0cy52YWx1ZSlcbiAgICB9KVxuXG4gICAgd2F0Y2goKCkgPT4gcHJvcHMubGltaXRzLCAoKSA9PiB7XG4gICAgICBuZXh0VGljaygoKSA9PiB7XG4gICAgICAgIG5vcm1hbGl6ZShwcm9wcy5tb2RlbFZhbHVlLCBjb21wdXRlZExpbWl0cy52YWx1ZSlcbiAgICAgIH0pXG4gICAgfSlcblxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBjb25zdCBjaGlsZCA9IFtcbiAgICAgICAgaCgnZGl2Jywge1xuICAgICAgICAgIHJlZjogc2lkZVJlZnMuYmVmb3JlLFxuICAgICAgICAgIGNsYXNzOiBbXG4gICAgICAgICAgICAncS1zcGxpdHRlcl9fcGFuZWwgcS1zcGxpdHRlcl9fYmVmb3JlJyArIChwcm9wcy5yZXZlcnNlID09PSB0cnVlID8gJyBjb2wnIDogJycpLFxuICAgICAgICAgICAgcHJvcHMuYmVmb3JlQ2xhc3NcbiAgICAgICAgICBdLFxuICAgICAgICAgIHN0eWxlOiBzdHlsZXMudmFsdWUuYmVmb3JlXG4gICAgICAgIH0sIGhTbG90KHNsb3RzLmJlZm9yZSkpLFxuXG4gICAgICAgIGgoJ2RpdicsIHtcbiAgICAgICAgICBjbGFzczogW1xuICAgICAgICAgICAgJ3Etc3BsaXR0ZXJfX3NlcGFyYXRvcicsXG4gICAgICAgICAgICBwcm9wcy5zZXBhcmF0b3JDbGFzc1xuICAgICAgICAgIF0sXG4gICAgICAgICAgc3R5bGU6IHByb3BzLnNlcGFyYXRvclN0eWxlLFxuICAgICAgICAgICdhcmlhLWRpc2FibGVkJzogcHJvcHMuZGlzYWJsZSA9PT0gdHJ1ZSA/ICd0cnVlJyA6IHZvaWQgMFxuICAgICAgICB9LCBbXG4gICAgICAgICAgaERpcihcbiAgICAgICAgICAgICdkaXYnLFxuICAgICAgICAgICAgeyBjbGFzczogJ3Etc3BsaXR0ZXJfX3NlcGFyYXRvci1hcmVhIGFic29sdXRlLWZ1bGwnIH0sXG4gICAgICAgICAgICBoU2xvdChzbG90cy5zZXBhcmF0b3IpLFxuICAgICAgICAgICAgJ3NlcCcsXG4gICAgICAgICAgICBwcm9wcy5kaXNhYmxlICE9PSB0cnVlLFxuICAgICAgICAgICAgKCkgPT4gc2VwRGlyZWN0aXZlLnZhbHVlXG4gICAgICAgICAgKVxuICAgICAgICBdKSxcblxuICAgICAgICBoKCdkaXYnLCB7XG4gICAgICAgICAgcmVmOiBzaWRlUmVmcy5hZnRlcixcbiAgICAgICAgICBjbGFzczogW1xuICAgICAgICAgICAgJ3Etc3BsaXR0ZXJfX3BhbmVsIHEtc3BsaXR0ZXJfX2FmdGVyJyArIChwcm9wcy5yZXZlcnNlID09PSB0cnVlID8gJycgOiAnIGNvbCcpLFxuICAgICAgICAgICAgcHJvcHMuYWZ0ZXJDbGFzc1xuICAgICAgICAgIF0sXG4gICAgICAgICAgc3R5bGU6IHN0eWxlcy52YWx1ZS5hZnRlclxuICAgICAgICB9LCBoU2xvdChzbG90cy5hZnRlcikpXG4gICAgICBdXG5cbiAgICAgIHJldHVybiBoKCdkaXYnLCB7XG4gICAgICAgIGNsYXNzOiBjbGFzc2VzLnZhbHVlLFxuICAgICAgICByZWY6IHJvb3RSZWZcbiAgICAgIH0sIGhNZXJnZVNsb3Qoc2xvdHMuZGVmYXVsdCwgY2hpbGQpKVxuICAgIH1cbiAgfVxufSlcbiIsImltcG9ydCB7IHdhdGNoLCBvbk1vdW50ZWQsIG9uQmVmb3JlVW5tb3VudCwgZ2V0Q3VycmVudEluc3RhbmNlIH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgeyBjcmVhdGVDb21wb25lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmNyZWF0ZS9jcmVhdGUuanMnXG5pbXBvcnQgeyBnZXRTY3JvbGxUYXJnZXQsIGdldFZlcnRpY2FsU2Nyb2xsUG9zaXRpb24sIGdldEhvcml6b250YWxTY3JvbGxQb3NpdGlvbiwgc2Nyb2xsVGFyZ2V0UHJvcCB9IGZyb20gJy4uLy4uL3V0aWxzL3Njcm9sbC9zY3JvbGwuanMnXG5pbXBvcnQgeyBsaXN0ZW5PcHRzLCBub29wIH0gZnJvbSAnLi4vLi4vdXRpbHMvZXZlbnQvZXZlbnQuanMnXG5cbmNvbnN0IHsgcGFzc2l2ZSB9ID0gbGlzdGVuT3B0c1xuY29uc3QgYXhpc1ZhbHVlcyA9IFsgJ2JvdGgnLCAnaG9yaXpvbnRhbCcsICd2ZXJ0aWNhbCcgXVxuXG5leHBvcnQgZGVmYXVsdCBjcmVhdGVDb21wb25lbnQoe1xuICBuYW1lOiAnUVNjcm9sbE9ic2VydmVyJyxcblxuICBwcm9wczoge1xuICAgIGF4aXM6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIHZhbGlkYXRvcjogdiA9PiBheGlzVmFsdWVzLmluY2x1ZGVzKHYpLFxuICAgICAgZGVmYXVsdDogJ3ZlcnRpY2FsJ1xuICAgIH0sXG5cbiAgICBkZWJvdW5jZTogWyBTdHJpbmcsIE51bWJlciBdLFxuXG4gICAgc2Nyb2xsVGFyZ2V0OiBzY3JvbGxUYXJnZXRQcm9wXG4gIH0sXG5cbiAgZW1pdHM6IFsgJ3Njcm9sbCcgXSxcblxuICBzZXR1cCAocHJvcHMsIHsgZW1pdCB9KSB7XG4gICAgY29uc3Qgc2Nyb2xsID0ge1xuICAgICAgcG9zaXRpb246IHtcbiAgICAgICAgdG9wOiAwLFxuICAgICAgICBsZWZ0OiAwXG4gICAgICB9LFxuXG4gICAgICBkaXJlY3Rpb246ICdkb3duJyxcbiAgICAgIGRpcmVjdGlvbkNoYW5nZWQ6IGZhbHNlLFxuXG4gICAgICBkZWx0YToge1xuICAgICAgICB0b3A6IDAsXG4gICAgICAgIGxlZnQ6IDBcbiAgICAgIH0sXG5cbiAgICAgIGluZmxlY3Rpb25Qb2ludDoge1xuICAgICAgICB0b3A6IDAsXG4gICAgICAgIGxlZnQ6IDBcbiAgICAgIH1cbiAgICB9XG5cbiAgICBsZXQgY2xlYXJUaW1lciA9IG51bGwsIGxvY2FsU2Nyb2xsVGFyZ2V0LCBwYXJlbnRFbFxuXG4gICAgd2F0Y2goKCkgPT4gcHJvcHMuc2Nyb2xsVGFyZ2V0LCAoKSA9PiB7XG4gICAgICB1bmNvbmZpZ3VyZVNjcm9sbFRhcmdldCgpXG4gICAgICBjb25maWd1cmVTY3JvbGxUYXJnZXQoKVxuICAgIH0pXG5cbiAgICBmdW5jdGlvbiBlbWl0RXZlbnQgKCkge1xuICAgICAgY2xlYXJUaW1lciAhPT0gbnVsbCAmJiBjbGVhclRpbWVyKClcblxuICAgICAgY29uc3QgdG9wID0gTWF0aC5tYXgoMCwgZ2V0VmVydGljYWxTY3JvbGxQb3NpdGlvbihsb2NhbFNjcm9sbFRhcmdldCkpXG4gICAgICBjb25zdCBsZWZ0ID0gZ2V0SG9yaXpvbnRhbFNjcm9sbFBvc2l0aW9uKGxvY2FsU2Nyb2xsVGFyZ2V0KVxuXG4gICAgICBjb25zdCBkZWx0YSA9IHtcbiAgICAgICAgdG9wOiB0b3AgLSBzY3JvbGwucG9zaXRpb24udG9wLFxuICAgICAgICBsZWZ0OiBsZWZ0IC0gc2Nyb2xsLnBvc2l0aW9uLmxlZnRcbiAgICAgIH1cblxuICAgICAgaWYgKFxuICAgICAgICAocHJvcHMuYXhpcyA9PT0gJ3ZlcnRpY2FsJyAmJiBkZWx0YS50b3AgPT09IDApXG4gICAgICAgIHx8IChwcm9wcy5heGlzID09PSAnaG9yaXpvbnRhbCcgJiYgZGVsdGEubGVmdCA9PT0gMClcbiAgICAgICkgcmV0dXJuXG5cbiAgICAgIGNvbnN0IGN1ckRpciA9IE1hdGguYWJzKGRlbHRhLnRvcCkgPj0gTWF0aC5hYnMoZGVsdGEubGVmdClcbiAgICAgICAgPyAoZGVsdGEudG9wIDwgMCA/ICd1cCcgOiAnZG93bicpXG4gICAgICAgIDogKGRlbHRhLmxlZnQgPCAwID8gJ2xlZnQnIDogJ3JpZ2h0JylcblxuICAgICAgc2Nyb2xsLnBvc2l0aW9uID0geyB0b3AsIGxlZnQgfVxuICAgICAgc2Nyb2xsLmRpcmVjdGlvbkNoYW5nZWQgPSBzY3JvbGwuZGlyZWN0aW9uICE9PSBjdXJEaXJcbiAgICAgIHNjcm9sbC5kZWx0YSA9IGRlbHRhXG5cbiAgICAgIGlmIChzY3JvbGwuZGlyZWN0aW9uQ2hhbmdlZCA9PT0gdHJ1ZSkge1xuICAgICAgICBzY3JvbGwuZGlyZWN0aW9uID0gY3VyRGlyXG4gICAgICAgIHNjcm9sbC5pbmZsZWN0aW9uUG9pbnQgPSBzY3JvbGwucG9zaXRpb25cbiAgICAgIH1cblxuICAgICAgZW1pdCgnc2Nyb2xsJywgeyAuLi5zY3JvbGwgfSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBjb25maWd1cmVTY3JvbGxUYXJnZXQgKCkge1xuICAgICAgbG9jYWxTY3JvbGxUYXJnZXQgPSBnZXRTY3JvbGxUYXJnZXQocGFyZW50RWwsIHByb3BzLnNjcm9sbFRhcmdldClcbiAgICAgIGxvY2FsU2Nyb2xsVGFyZ2V0LmFkZEV2ZW50TGlzdGVuZXIoJ3Njcm9sbCcsIHRyaWdnZXIsIHBhc3NpdmUpXG4gICAgICB0cmlnZ2VyKHRydWUpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gdW5jb25maWd1cmVTY3JvbGxUYXJnZXQgKCkge1xuICAgICAgaWYgKGxvY2FsU2Nyb2xsVGFyZ2V0ICE9PSB2b2lkIDApIHtcbiAgICAgICAgbG9jYWxTY3JvbGxUYXJnZXQucmVtb3ZlRXZlbnRMaXN0ZW5lcignc2Nyb2xsJywgdHJpZ2dlciwgcGFzc2l2ZSlcbiAgICAgICAgbG9jYWxTY3JvbGxUYXJnZXQgPSB2b2lkIDBcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiB0cmlnZ2VyIChpbW1lZGlhdGVseSkge1xuICAgICAgaWYgKGltbWVkaWF0ZWx5ID09PSB0cnVlIHx8IHByb3BzLmRlYm91bmNlID09PSAwIHx8IHByb3BzLmRlYm91bmNlID09PSAnMCcpIHtcbiAgICAgICAgZW1pdEV2ZW50KClcbiAgICAgIH1cbiAgICAgIGVsc2UgaWYgKGNsZWFyVGltZXIgPT09IG51bGwpIHtcbiAgICAgICAgY29uc3QgWyB0aW1lciwgZm4gXSA9IHByb3BzLmRlYm91bmNlXG4gICAgICAgICAgPyBbIHNldFRpbWVvdXQoZW1pdEV2ZW50LCBwcm9wcy5kZWJvdW5jZSksIGNsZWFyVGltZW91dCBdXG4gICAgICAgICAgOiBbIHJlcXVlc3RBbmltYXRpb25GcmFtZShlbWl0RXZlbnQpLCBjYW5jZWxBbmltYXRpb25GcmFtZSBdXG5cbiAgICAgICAgY2xlYXJUaW1lciA9ICgpID0+IHtcbiAgICAgICAgICBmbih0aW1lcilcbiAgICAgICAgICBjbGVhclRpbWVyID0gbnVsbFxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgeyBwcm94eSB9ID0gZ2V0Q3VycmVudEluc3RhbmNlKClcblxuICAgIHdhdGNoKCgpID0+IHByb3h5LiRxLmxhbmcucnRsLCBlbWl0RXZlbnQpXG5cbiAgICBvbk1vdW50ZWQoKCkgPT4ge1xuICAgICAgcGFyZW50RWwgPSBwcm94eS4kZWwucGFyZW50Tm9kZVxuICAgICAgY29uZmlndXJlU2Nyb2xsVGFyZ2V0KClcbiAgICB9KVxuXG4gICAgb25CZWZvcmVVbm1vdW50KCgpID0+IHtcbiAgICAgIGNsZWFyVGltZXIgIT09IG51bGwgJiYgY2xlYXJUaW1lcigpXG4gICAgICB1bmNvbmZpZ3VyZVNjcm9sbFRhcmdldCgpXG4gICAgfSlcblxuICAgIC8vIGV4cG9zZSBwdWJsaWMgbWV0aG9kc1xuICAgIE9iamVjdC5hc3NpZ24ocHJveHksIHtcbiAgICAgIHRyaWdnZXIsXG4gICAgICBnZXRQb3NpdGlvbjogKCkgPT4gc2Nyb2xsXG4gICAgfSlcblxuICAgIHJldHVybiBub29wXG4gIH1cbn0pXG4iLCJpbXBvcnQgeyBoLCByZWYsIHJlYWN0aXZlLCBjb21wdXRlZCwgd2F0Y2gsIHByb3ZpZGUsIG9uVW5tb3VudGVkLCBnZXRDdXJyZW50SW5zdGFuY2UgfSBmcm9tICd2dWUnXG5cbmltcG9ydCB7IGlzUnVudGltZVNzclByZUh5ZHJhdGlvbiB9IGZyb20gJy4uLy4uL3BsdWdpbnMvcGxhdGZvcm0vUGxhdGZvcm0uanMnXG5cbmltcG9ydCBRU2Nyb2xsT2JzZXJ2ZXIgZnJvbSAnLi4vc2Nyb2xsLW9ic2VydmVyL1FTY3JvbGxPYnNlcnZlci5qcydcbmltcG9ydCBRUmVzaXplT2JzZXJ2ZXIgZnJvbSAnLi4vcmVzaXplLW9ic2VydmVyL1FSZXNpemVPYnNlcnZlci5qcydcblxuaW1wb3J0IHsgY3JlYXRlQ29tcG9uZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuaW1wb3J0IHsgZ2V0U2Nyb2xsYmFyV2lkdGggfSBmcm9tICcuLi8uLi91dGlscy9zY3JvbGwvc2Nyb2xsLmpzJ1xuaW1wb3J0IHsgaE1lcmdlU2xvdCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUucmVuZGVyL3JlbmRlci5qcydcbmltcG9ydCB7IGxheW91dEtleSB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuc3ltYm9scy9zeW1ib2xzLmpzJ1xuXG5leHBvcnQgZGVmYXVsdCBjcmVhdGVDb21wb25lbnQoe1xuICBuYW1lOiAnUUxheW91dCcsXG5cbiAgcHJvcHM6IHtcbiAgICBjb250YWluZXI6IEJvb2xlYW4sXG4gICAgdmlldzoge1xuICAgICAgdHlwZTogU3RyaW5nLFxuICAgICAgZGVmYXVsdDogJ2hoaCBscHIgZmZmJyxcbiAgICAgIHZhbGlkYXRvcjogdiA9PiAvXihofGwpaChofHIpIGxwciAoZnxsKWYoZnxyKSQvLnRlc3Qodi50b0xvd2VyQ2FzZSgpKVxuICAgIH0sXG5cbiAgICBvblNjcm9sbDogRnVuY3Rpb24sXG4gICAgb25TY3JvbGxIZWlnaHQ6IEZ1bmN0aW9uLFxuICAgIG9uUmVzaXplOiBGdW5jdGlvblxuICB9LFxuXG4gIHNldHVwIChwcm9wcywgeyBzbG90cywgZW1pdCB9KSB7XG4gICAgY29uc3QgeyBwcm94eTogeyAkcSB9IH0gPSBnZXRDdXJyZW50SW5zdGFuY2UoKVxuXG4gICAgY29uc3Qgcm9vdFJlZiA9IHJlZihudWxsKVxuXG4gICAgLy8gcGFnZSByZWxhdGVkXG4gICAgY29uc3QgaGVpZ2h0ID0gcmVmKCRxLnNjcmVlbi5oZWlnaHQpXG4gICAgY29uc3Qgd2lkdGggPSByZWYocHJvcHMuY29udGFpbmVyID09PSB0cnVlID8gMCA6ICRxLnNjcmVlbi53aWR0aClcbiAgICBjb25zdCBzY3JvbGwgPSByZWYoeyBwb3NpdGlvbjogMCwgZGlyZWN0aW9uOiAnZG93bicsIGluZmxlY3Rpb25Qb2ludDogMCB9KVxuXG4gICAgLy8gY29udGFpbmVyIG9ubHkgcHJvcFxuICAgIGNvbnN0IGNvbnRhaW5lckhlaWdodCA9IHJlZigwKVxuICAgIGNvbnN0IHNjcm9sbGJhcldpZHRoID0gcmVmKGlzUnVudGltZVNzclByZUh5ZHJhdGlvbi52YWx1ZSA9PT0gdHJ1ZSA/IDAgOiBnZXRTY3JvbGxiYXJXaWR0aCgpKVxuXG4gICAgY29uc3QgY2xhc3NlcyA9IGNvbXB1dGVkKCgpID0+XG4gICAgICAncS1sYXlvdXQgcS1sYXlvdXQtLSdcbiAgICAgICsgKHByb3BzLmNvbnRhaW5lciA9PT0gdHJ1ZSA/ICdjb250YWluZXJpemVkJyA6ICdzdGFuZGFyZCcpXG4gICAgKVxuXG4gICAgY29uc3Qgc3R5bGUgPSBjb21wdXRlZCgoKSA9PiAoXG4gICAgICBwcm9wcy5jb250YWluZXIgPT09IGZhbHNlXG4gICAgICAgID8geyBtaW5IZWlnaHQ6ICRxLnNjcmVlbi5oZWlnaHQgKyAncHgnIH1cbiAgICAgICAgOiBudWxsXG4gICAgKSlcblxuICAgIC8vIHVzZWQgYnkgY29udGFpbmVyIG9ubHlcbiAgICBjb25zdCB0YXJnZXRTdHlsZSA9IGNvbXB1dGVkKCgpID0+IChcbiAgICAgIHNjcm9sbGJhcldpZHRoLnZhbHVlICE9PSAwXG4gICAgICAgID8geyBbICRxLmxhbmcucnRsID09PSB0cnVlID8gJ2xlZnQnIDogJ3JpZ2h0JyBdOiBgJHsgc2Nyb2xsYmFyV2lkdGgudmFsdWUgfXB4YCB9XG4gICAgICAgIDogbnVsbFxuICAgICkpXG5cbiAgICBjb25zdCB0YXJnZXRDaGlsZFN0eWxlID0gY29tcHV0ZWQoKCkgPT4gKFxuICAgICAgc2Nyb2xsYmFyV2lkdGgudmFsdWUgIT09IDBcbiAgICAgICAgPyB7XG4gICAgICAgICAgICBbICRxLmxhbmcucnRsID09PSB0cnVlID8gJ3JpZ2h0JyA6ICdsZWZ0JyBdOiAwLFxuICAgICAgICAgICAgWyAkcS5sYW5nLnJ0bCA9PT0gdHJ1ZSA/ICdsZWZ0JyA6ICdyaWdodCcgXTogYC0keyBzY3JvbGxiYXJXaWR0aC52YWx1ZSB9cHhgLFxuICAgICAgICAgICAgd2lkdGg6IGBjYWxjKDEwMCUgKyAkeyBzY3JvbGxiYXJXaWR0aC52YWx1ZSB9cHgpYFxuICAgICAgICAgIH1cbiAgICAgICAgOiBudWxsXG4gICAgKSlcblxuICAgIGZ1bmN0aW9uIG9uUGFnZVNjcm9sbCAoZGF0YSkge1xuICAgICAgaWYgKHByb3BzLmNvbnRhaW5lciA9PT0gdHJ1ZSB8fCBkb2N1bWVudC5xU2Nyb2xsUHJldmVudGVkICE9PSB0cnVlKSB7XG4gICAgICAgIGNvbnN0IGluZm8gPSB7XG4gICAgICAgICAgcG9zaXRpb246IGRhdGEucG9zaXRpb24udG9wLFxuICAgICAgICAgIGRpcmVjdGlvbjogZGF0YS5kaXJlY3Rpb24sXG4gICAgICAgICAgZGlyZWN0aW9uQ2hhbmdlZDogZGF0YS5kaXJlY3Rpb25DaGFuZ2VkLFxuICAgICAgICAgIGluZmxlY3Rpb25Qb2ludDogZGF0YS5pbmZsZWN0aW9uUG9pbnQudG9wLFxuICAgICAgICAgIGRlbHRhOiBkYXRhLmRlbHRhLnRvcFxuICAgICAgICB9XG5cbiAgICAgICAgc2Nyb2xsLnZhbHVlID0gaW5mb1xuICAgICAgICBwcm9wcy5vblNjcm9sbCAhPT0gdm9pZCAwICYmIGVtaXQoJ3Njcm9sbCcsIGluZm8pXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25QYWdlUmVzaXplIChkYXRhKSB7XG4gICAgICBjb25zdCB7IGhlaWdodDogbmV3SGVpZ2h0LCB3aWR0aDogbmV3V2lkdGggfSA9IGRhdGFcbiAgICAgIGxldCByZXNpemVkID0gZmFsc2VcblxuICAgICAgaWYgKGhlaWdodC52YWx1ZSAhPT0gbmV3SGVpZ2h0KSB7XG4gICAgICAgIHJlc2l6ZWQgPSB0cnVlXG4gICAgICAgIGhlaWdodC52YWx1ZSA9IG5ld0hlaWdodFxuICAgICAgICBwcm9wcy5vblNjcm9sbEhlaWdodCAhPT0gdm9pZCAwICYmIGVtaXQoJ3Njcm9sbEhlaWdodCcsIG5ld0hlaWdodClcbiAgICAgICAgdXBkYXRlU2Nyb2xsYmFyV2lkdGgoKVxuICAgICAgfVxuICAgICAgaWYgKHdpZHRoLnZhbHVlICE9PSBuZXdXaWR0aCkge1xuICAgICAgICByZXNpemVkID0gdHJ1ZVxuICAgICAgICB3aWR0aC52YWx1ZSA9IG5ld1dpZHRoXG4gICAgICB9XG5cbiAgICAgIGlmIChyZXNpemVkID09PSB0cnVlICYmIHByb3BzLm9uUmVzaXplICE9PSB2b2lkIDApIHtcbiAgICAgICAgZW1pdCgncmVzaXplJywgZGF0YSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvbkNvbnRhaW5lclJlc2l6ZSAoeyBoZWlnaHQgfSkge1xuICAgICAgaWYgKGNvbnRhaW5lckhlaWdodC52YWx1ZSAhPT0gaGVpZ2h0KSB7XG4gICAgICAgIGNvbnRhaW5lckhlaWdodC52YWx1ZSA9IGhlaWdodFxuICAgICAgICB1cGRhdGVTY3JvbGxiYXJXaWR0aCgpXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gdXBkYXRlU2Nyb2xsYmFyV2lkdGggKCkge1xuICAgICAgaWYgKHByb3BzLmNvbnRhaW5lciA9PT0gdHJ1ZSkge1xuICAgICAgICBjb25zdCB3aWR0aCA9IGhlaWdodC52YWx1ZSA+IGNvbnRhaW5lckhlaWdodC52YWx1ZVxuICAgICAgICAgID8gZ2V0U2Nyb2xsYmFyV2lkdGgoKVxuICAgICAgICAgIDogMFxuXG4gICAgICAgIGlmIChzY3JvbGxiYXJXaWR0aC52YWx1ZSAhPT0gd2lkdGgpIHtcbiAgICAgICAgICBzY3JvbGxiYXJXaWR0aC52YWx1ZSA9IHdpZHRoXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBsZXQgYW5pbWF0ZVRpbWVyID0gbnVsbFxuXG4gICAgY29uc3QgJGxheW91dCA9IHtcbiAgICAgIGluc3RhbmNlczoge30sXG4gICAgICB2aWV3OiBjb21wdXRlZCgoKSA9PiBwcm9wcy52aWV3KSxcbiAgICAgIGlzQ29udGFpbmVyOiBjb21wdXRlZCgoKSA9PiBwcm9wcy5jb250YWluZXIpLFxuXG4gICAgICByb290UmVmLFxuXG4gICAgICBoZWlnaHQsXG4gICAgICBjb250YWluZXJIZWlnaHQsXG4gICAgICBzY3JvbGxiYXJXaWR0aCxcbiAgICAgIHRvdGFsV2lkdGg6IGNvbXB1dGVkKCgpID0+IHdpZHRoLnZhbHVlICsgc2Nyb2xsYmFyV2lkdGgudmFsdWUpLFxuXG4gICAgICByb3dzOiBjb21wdXRlZCgoKSA9PiB7XG4gICAgICAgIGNvbnN0IHJvd3MgPSBwcm9wcy52aWV3LnRvTG93ZXJDYXNlKCkuc3BsaXQoJyAnKVxuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIHRvcDogcm93c1sgMCBdLnNwbGl0KCcnKSxcbiAgICAgICAgICBtaWRkbGU6IHJvd3NbIDEgXS5zcGxpdCgnJyksXG4gICAgICAgICAgYm90dG9tOiByb3dzWyAyIF0uc3BsaXQoJycpXG4gICAgICAgIH1cbiAgICAgIH0pLFxuXG4gICAgICBoZWFkZXI6IHJlYWN0aXZlKHsgc2l6ZTogMCwgb2Zmc2V0OiAwLCBzcGFjZTogZmFsc2UgfSksXG4gICAgICByaWdodDogcmVhY3RpdmUoeyBzaXplOiAzMDAsIG9mZnNldDogMCwgc3BhY2U6IGZhbHNlIH0pLFxuICAgICAgZm9vdGVyOiByZWFjdGl2ZSh7IHNpemU6IDAsIG9mZnNldDogMCwgc3BhY2U6IGZhbHNlIH0pLFxuICAgICAgbGVmdDogcmVhY3RpdmUoeyBzaXplOiAzMDAsIG9mZnNldDogMCwgc3BhY2U6IGZhbHNlIH0pLFxuXG4gICAgICBzY3JvbGwsXG5cbiAgICAgIGFuaW1hdGUgKCkge1xuICAgICAgICBpZiAoYW5pbWF0ZVRpbWVyICE9PSBudWxsKSB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KGFuaW1hdGVUaW1lcilcbiAgICAgICAgfVxuICAgICAgICBlbHNlIHtcbiAgICAgICAgICBkb2N1bWVudC5ib2R5LmNsYXNzTGlzdC5hZGQoJ3EtYm9keS0tbGF5b3V0LWFuaW1hdGUnKVxuICAgICAgICB9XG5cbiAgICAgICAgYW5pbWF0ZVRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgICAgYW5pbWF0ZVRpbWVyID0gbnVsbFxuICAgICAgICAgIGRvY3VtZW50LmJvZHkuY2xhc3NMaXN0LnJlbW92ZSgncS1ib2R5LS1sYXlvdXQtYW5pbWF0ZScpXG4gICAgICAgIH0sIDE1NSlcbiAgICAgIH0sXG5cbiAgICAgIHVwZGF0ZSAocGFydCwgcHJvcCwgdmFsKSB7XG4gICAgICAgICRsYXlvdXRbIHBhcnQgXVsgcHJvcCBdID0gdmFsXG4gICAgICB9XG4gICAgfVxuXG4gICAgcHJvdmlkZShsYXlvdXRLZXksICRsYXlvdXQpXG5cbiAgICAvLyBwcmV2ZW50IHNjcm9sbGJhciBmbGlja2VyIHdoaWxlIHJlc2l6aW5nIHdpbmRvdyBoZWlnaHRcbiAgICAvLyBpZiBubyBwYWdlIHNjcm9sbGJhciBpcyBhbHJlYWR5IHByZXNlbnRcbiAgICBpZiAoX19RVUFTQVJfU1NSX1NFUlZFUl9fICE9PSB0cnVlICYmIGdldFNjcm9sbGJhcldpZHRoKCkgPiAwKSB7XG4gICAgICBsZXQgdGltZXIgPSBudWxsXG4gICAgICBjb25zdCBlbCA9IGRvY3VtZW50LmJvZHlcblxuICAgICAgZnVuY3Rpb24gcmVzdG9yZVNjcm9sbGJhciAoKSB7XG4gICAgICAgIHRpbWVyID0gbnVsbFxuICAgICAgICBlbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRlLXNjcm9sbGJhcicpXG4gICAgICB9XG5cbiAgICAgIGZ1bmN0aW9uIGhpZGVTY3JvbGxiYXIgKCkge1xuICAgICAgICBpZiAodGltZXIgPT09IG51bGwpIHtcbiAgICAgICAgICAvLyBpZiBpdCBoYXMgbm8gc2Nyb2xsYmFyIHRoZW4gdGhlcmUncyBub3RoaW5nIHRvIGRvXG4gICAgICAgICAgaWYgKGVsLnNjcm9sbEhlaWdodCA+ICRxLnNjcmVlbi5oZWlnaHQpIHJldHVyblxuXG4gICAgICAgICAgZWwuY2xhc3NMaXN0LmFkZCgnaGlkZS1zY3JvbGxiYXInKVxuICAgICAgICB9XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcilcbiAgICAgICAgfVxuXG4gICAgICAgIHRpbWVyID0gc2V0VGltZW91dChyZXN0b3JlU2Nyb2xsYmFyLCAzMDApXG4gICAgICB9XG5cbiAgICAgIGZ1bmN0aW9uIHVwZGF0ZVNjcm9sbEV2ZW50IChhY3Rpb24pIHtcbiAgICAgICAgaWYgKHRpbWVyICE9PSBudWxsICYmIGFjdGlvbiA9PT0gJ3JlbW92ZScpIHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpXG4gICAgICAgICAgcmVzdG9yZVNjcm9sbGJhcigpXG4gICAgICAgIH1cblxuICAgICAgICB3aW5kb3dbIGAkeyBhY3Rpb24gfUV2ZW50TGlzdGVuZXJgIF0oJ3Jlc2l6ZScsIGhpZGVTY3JvbGxiYXIpXG4gICAgICB9XG5cbiAgICAgIHdhdGNoKFxuICAgICAgICAoKSA9PiAocHJvcHMuY29udGFpbmVyICE9PSB0cnVlID8gJ2FkZCcgOiAncmVtb3ZlJyksXG4gICAgICAgIHVwZGF0ZVNjcm9sbEV2ZW50XG4gICAgICApXG5cbiAgICAgIHByb3BzLmNvbnRhaW5lciAhPT0gdHJ1ZSAmJiB1cGRhdGVTY3JvbGxFdmVudCgnYWRkJylcblxuICAgICAgb25Vbm1vdW50ZWQoKCkgPT4ge1xuICAgICAgICB1cGRhdGVTY3JvbGxFdmVudCgncmVtb3ZlJylcbiAgICAgIH0pXG4gICAgfVxuXG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIGNvbnN0IGNvbnRlbnQgPSBoTWVyZ2VTbG90KHNsb3RzLmRlZmF1bHQsIFtcbiAgICAgICAgaChRU2Nyb2xsT2JzZXJ2ZXIsIHsgb25TY3JvbGw6IG9uUGFnZVNjcm9sbCB9KSxcbiAgICAgICAgaChRUmVzaXplT2JzZXJ2ZXIsIHsgb25SZXNpemU6IG9uUGFnZVJlc2l6ZSB9KVxuICAgICAgXSlcblxuICAgICAgY29uc3QgbGF5b3V0ID0gaCgnZGl2Jywge1xuICAgICAgICBjbGFzczogY2xhc3Nlcy52YWx1ZSxcbiAgICAgICAgc3R5bGU6IHN0eWxlLnZhbHVlLFxuICAgICAgICByZWY6IHByb3BzLmNvbnRhaW5lciA9PT0gdHJ1ZSA/IHZvaWQgMCA6IHJvb3RSZWYsXG4gICAgICAgIHRhYmluZGV4OiAtMVxuICAgICAgfSwgY29udGVudClcblxuICAgICAgaWYgKHByb3BzLmNvbnRhaW5lciA9PT0gdHJ1ZSkge1xuICAgICAgICByZXR1cm4gaCgnZGl2Jywge1xuICAgICAgICAgIGNsYXNzOiAncS1sYXlvdXQtY29udGFpbmVyIG92ZXJmbG93LWhpZGRlbicsXG4gICAgICAgICAgcmVmOiByb290UmVmXG4gICAgICAgIH0sIFtcbiAgICAgICAgICBoKFFSZXNpemVPYnNlcnZlciwgeyBvblJlc2l6ZTogb25Db250YWluZXJSZXNpemUgfSksXG4gICAgICAgICAgaCgnZGl2Jywge1xuICAgICAgICAgICAgY2xhc3M6ICdhYnNvbHV0ZS1mdWxsJyxcbiAgICAgICAgICAgIHN0eWxlOiB0YXJnZXRTdHlsZS52YWx1ZVxuICAgICAgICAgIH0sIFtcbiAgICAgICAgICAgIGgoJ2RpdicsIHtcbiAgICAgICAgICAgICAgY2xhc3M6ICdzY3JvbGwnLFxuICAgICAgICAgICAgICBzdHlsZTogdGFyZ2V0Q2hpbGRTdHlsZS52YWx1ZVxuICAgICAgICAgICAgfSwgWyBsYXlvdXQgXSlcbiAgICAgICAgICBdKVxuICAgICAgICBdKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gbGF5b3V0XG4gICAgfVxuICB9XG59KVxuIiwiaW1wb3J0IHsgaCwgb25CZWZvcmVVbm1vdW50LCBUcmFuc2l0aW9uIH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgeyBjcmVhdGVDb21wb25lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmNyZWF0ZS9jcmVhdGUuanMnXG5cbmV4cG9ydCBkZWZhdWx0IGNyZWF0ZUNvbXBvbmVudCh7XG4gIG5hbWU6ICdRU2xpZGVUcmFuc2l0aW9uJyxcblxuICBwcm9wczoge1xuICAgIGFwcGVhcjogQm9vbGVhbixcbiAgICBkdXJhdGlvbjoge1xuICAgICAgdHlwZTogTnVtYmVyLFxuICAgICAgZGVmYXVsdDogMzAwXG4gICAgfVxuICB9LFxuXG4gIGVtaXRzOiBbICdzaG93JywgJ2hpZGUnIF0sXG5cbiAgc2V0dXAgKHByb3BzLCB7IHNsb3RzLCBlbWl0IH0pIHtcbiAgICBsZXQgYW5pbWF0aW5nID0gZmFsc2UsIGRvbmVGbiwgZWxlbWVudFxuICAgIGxldCB0aW1lciA9IG51bGwsIHRpbWVyRmFsbGJhY2sgPSBudWxsLCBhbmltTGlzdGVuZXIsIGxhc3RFdmVudFxuXG4gICAgZnVuY3Rpb24gY2xlYW51cCAoKSB7XG4gICAgICBkb25lRm4gJiYgZG9uZUZuKClcbiAgICAgIGRvbmVGbiA9IG51bGxcbiAgICAgIGFuaW1hdGluZyA9IGZhbHNlXG5cbiAgICAgIGlmICh0aW1lciAhPT0gbnVsbCkge1xuICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpXG4gICAgICAgIHRpbWVyID0gbnVsbFxuICAgICAgfVxuXG4gICAgICBpZiAodGltZXJGYWxsYmFjayAhPT0gbnVsbCkge1xuICAgICAgICBjbGVhclRpbWVvdXQodGltZXJGYWxsYmFjaylcbiAgICAgICAgdGltZXJGYWxsYmFjayA9IG51bGxcbiAgICAgIH1cblxuICAgICAgZWxlbWVudCAhPT0gdm9pZCAwICYmIGVsZW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigndHJhbnNpdGlvbmVuZCcsIGFuaW1MaXN0ZW5lcilcbiAgICAgIGFuaW1MaXN0ZW5lciA9IG51bGxcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBiZWdpbiAoZWwsIGhlaWdodCwgZG9uZSkge1xuICAgICAgLy8gaGVyZSBvdmVyZmxvd1kgaXMgJ2hpZGRlbidcbiAgICAgIGlmIChoZWlnaHQgIT09IHZvaWQgMCkge1xuICAgICAgICBlbC5zdHlsZS5oZWlnaHQgPSBgJHsgaGVpZ2h0IH1weGBcbiAgICAgIH1cbiAgICAgIGVsLnN0eWxlLnRyYW5zaXRpb24gPSBgaGVpZ2h0ICR7IHByb3BzLmR1cmF0aW9uIH1tcyBjdWJpYy1iZXppZXIoLjI1LCAuOCwgLjUwLCAxKWBcblxuICAgICAgYW5pbWF0aW5nID0gdHJ1ZVxuICAgICAgZG9uZUZuID0gZG9uZVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGVuZCAoZWwsIGV2ZW50KSB7XG4gICAgICBlbC5zdHlsZS5vdmVyZmxvd1kgPSBudWxsXG4gICAgICBlbC5zdHlsZS5oZWlnaHQgPSBudWxsXG4gICAgICBlbC5zdHlsZS50cmFuc2l0aW9uID0gbnVsbFxuICAgICAgY2xlYW51cCgpXG4gICAgICBldmVudCAhPT0gbGFzdEV2ZW50ICYmIGVtaXQoZXZlbnQpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25FbnRlciAoZWwsIGRvbmUpIHtcbiAgICAgIGxldCBwb3MgPSAwXG4gICAgICBlbGVtZW50ID0gZWxcblxuICAgICAgLy8gaWYgYW5pbWF0aW9uZyBvdmVyZmxvd1kgaXMgYWxyZWFkeSAnaGlkZGVuJ1xuICAgICAgaWYgKGFuaW1hdGluZyA9PT0gdHJ1ZSkge1xuICAgICAgICBjbGVhbnVwKClcbiAgICAgICAgcG9zID0gZWwub2Zmc2V0SGVpZ2h0ID09PSBlbC5zY3JvbGxIZWlnaHQgPyAwIDogdm9pZCAwXG4gICAgICB9XG4gICAgICBlbHNlIHtcbiAgICAgICAgbGFzdEV2ZW50ID0gJ2hpZGUnXG4gICAgICAgIGVsLnN0eWxlLm92ZXJmbG93WSA9ICdoaWRkZW4nXG4gICAgICB9XG5cbiAgICAgIGJlZ2luKGVsLCBwb3MsIGRvbmUpXG5cbiAgICAgIHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgIHRpbWVyID0gbnVsbFxuICAgICAgICBlbC5zdHlsZS5oZWlnaHQgPSBgJHsgZWwuc2Nyb2xsSGVpZ2h0IH1weGBcbiAgICAgICAgYW5pbUxpc3RlbmVyID0gZXZ0ID0+IHtcbiAgICAgICAgICB0aW1lckZhbGxiYWNrID0gbnVsbFxuXG4gICAgICAgICAgaWYgKE9iamVjdChldnQpICE9PSBldnQgfHwgZXZ0LnRhcmdldCA9PT0gZWwpIHtcbiAgICAgICAgICAgIGVuZChlbCwgJ3Nob3cnKVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCd0cmFuc2l0aW9uZW5kJywgYW5pbUxpc3RlbmVyKVxuICAgICAgICB0aW1lckZhbGxiYWNrID0gc2V0VGltZW91dChhbmltTGlzdGVuZXIsIHByb3BzLmR1cmF0aW9uICogMS4xKVxuICAgICAgfSwgMTAwKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIG9uTGVhdmUgKGVsLCBkb25lKSB7XG4gICAgICBsZXQgcG9zXG4gICAgICBlbGVtZW50ID0gZWxcblxuICAgICAgaWYgKGFuaW1hdGluZyA9PT0gdHJ1ZSkge1xuICAgICAgICBjbGVhbnVwKClcbiAgICAgIH1cbiAgICAgIGVsc2Uge1xuICAgICAgICBsYXN0RXZlbnQgPSAnc2hvdydcbiAgICAgICAgLy8gd2UgbmVlZCB0byBzZXQgb3ZlcmZsb3dZICdoaWRkZW4nIGJlZm9yZSBjYWxjdWxhdGluZyB0aGUgaGVpZ2h0XG4gICAgICAgIC8vIG9yIGVsc2Ugd2UgZ2V0IHNtYWxsIGRpZmZlcmVuY2VzXG4gICAgICAgIGVsLnN0eWxlLm92ZXJmbG93WSA9ICdoaWRkZW4nXG4gICAgICAgIHBvcyA9IGVsLnNjcm9sbEhlaWdodFxuICAgICAgfVxuXG4gICAgICBiZWdpbihlbCwgcG9zLCBkb25lKVxuXG4gICAgICB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICB0aW1lciA9IG51bGxcbiAgICAgICAgZWwuc3R5bGUuaGVpZ2h0ID0gMFxuICAgICAgICBhbmltTGlzdGVuZXIgPSBldnQgPT4ge1xuICAgICAgICAgIHRpbWVyRmFsbGJhY2sgPSBudWxsXG5cbiAgICAgICAgICBpZiAoT2JqZWN0KGV2dCkgIT09IGV2dCB8fCBldnQudGFyZ2V0ID09PSBlbCkge1xuICAgICAgICAgICAgZW5kKGVsLCAnaGlkZScpXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ3RyYW5zaXRpb25lbmQnLCBhbmltTGlzdGVuZXIpXG4gICAgICAgIHRpbWVyRmFsbGJhY2sgPSBzZXRUaW1lb3V0KGFuaW1MaXN0ZW5lciwgcHJvcHMuZHVyYXRpb24gKiAxLjEpXG4gICAgICB9LCAxMDApXG4gICAgfVxuXG4gICAgb25CZWZvcmVVbm1vdW50KCgpID0+IHtcbiAgICAgIGFuaW1hdGluZyA9PT0gdHJ1ZSAmJiBjbGVhbnVwKClcbiAgICB9KVxuXG4gICAgcmV0dXJuICgpID0+IGgoVHJhbnNpdGlvbiwge1xuICAgICAgY3NzOiBmYWxzZSxcbiAgICAgIGFwcGVhcjogcHJvcHMuYXBwZWFyLFxuICAgICAgb25FbnRlcixcbiAgICAgIG9uTGVhdmVcbiAgICB9LCBzbG90cy5kZWZhdWx0KVxuICB9XG59KVxuIiwiaW1wb3J0IHtcbiAgaCwgcmVmLCBjb21wdXRlZCwgd2F0Y2gsXG4gIHdpdGhEaXJlY3RpdmVzLCB2U2hvdywgbmV4dFRpY2ssIGdldEN1cnJlbnRJbnN0YW5jZSwgb25CZWZvcmVVcGRhdGVcbn0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgUUljb24gZnJvbSAnLi4vaWNvbi9RSWNvbi5qcydcbmltcG9ydCBRQ2hlY2tib3ggZnJvbSAnLi4vY2hlY2tib3gvUUNoZWNrYm94LmpzJ1xuaW1wb3J0IFFTbGlkZVRyYW5zaXRpb24gZnJvbSAnLi4vc2xpZGUtdHJhbnNpdGlvbi9RU2xpZGVUcmFuc2l0aW9uLmpzJ1xuaW1wb3J0IFFTcGlubmVyIGZyb20gJy4uL3NwaW5uZXIvUVNwaW5uZXIuanMnXG5cbmltcG9ydCB1c2VEYXJrLCB7IHVzZURhcmtQcm9wcyB9IGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLWRhcmsvdXNlLWRhcmsuanMnXG5cbmltcG9ydCB7IGNyZWF0ZUNvbXBvbmVudCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuY3JlYXRlL2NyZWF0ZS5qcydcbmltcG9ydCB7IHN0b3BBbmRQcmV2ZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvZXZlbnQvZXZlbnQuanMnXG5pbXBvcnQgeyBzaG91bGRJZ25vcmVLZXkgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmtleWJvYXJkL2tleS1jb21wb3NpdGlvbi5qcydcbmltcG9ydCB7IGluamVjdFByb3AgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmluamVjdC1vYmotcHJvcC9pbmplY3Qtb2JqLXByb3AuanMnXG5cbmNvbnN0IHRpY2tTdHJhdGVneU9wdGlvbnMgPSBbICdub25lJywgJ3N0cmljdCcsICdsZWFmJywgJ2xlYWYtZmlsdGVyZWQnIF1cblxuZXhwb3J0IGRlZmF1bHQgY3JlYXRlQ29tcG9uZW50KHtcbiAgbmFtZTogJ1FUcmVlJyxcblxuICBwcm9wczoge1xuICAgIC4uLnVzZURhcmtQcm9wcyxcblxuICAgIG5vZGVzOiB7XG4gICAgICB0eXBlOiBBcnJheSxcbiAgICAgIHJlcXVpcmVkOiB0cnVlXG4gICAgfSxcbiAgICBub2RlS2V5OiB7XG4gICAgICB0eXBlOiBTdHJpbmcsXG4gICAgICByZXF1aXJlZDogdHJ1ZVxuICAgIH0sXG4gICAgbGFiZWxLZXk6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIGRlZmF1bHQ6ICdsYWJlbCdcbiAgICB9LFxuICAgIGNoaWxkcmVuS2V5OiB7XG4gICAgICB0eXBlOiBTdHJpbmcsXG4gICAgICBkZWZhdWx0OiAnY2hpbGRyZW4nXG4gICAgfSxcblxuICAgIGRlbnNlOiBCb29sZWFuLFxuXG4gICAgY29sb3I6IFN0cmluZyxcbiAgICBjb250cm9sQ29sb3I6IFN0cmluZyxcbiAgICB0ZXh0Q29sb3I6IFN0cmluZyxcbiAgICBzZWxlY3RlZENvbG9yOiBTdHJpbmcsXG5cbiAgICBpY29uOiBTdHJpbmcsXG5cbiAgICB0aWNrU3RyYXRlZ3k6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIGRlZmF1bHQ6ICdub25lJyxcbiAgICAgIHZhbGlkYXRvcjogdiA9PiB0aWNrU3RyYXRlZ3lPcHRpb25zLmluY2x1ZGVzKHYpXG4gICAgfSxcbiAgICB0aWNrZWQ6IEFycmF5LCAvLyB2LW1vZGVsOnRpY2tlZFxuICAgIGV4cGFuZGVkOiBBcnJheSwgLy8gdi1tb2RlbDpleHBhbmRlZFxuICAgIHNlbGVjdGVkOiB7fSwgLy8gdi1tb2RlbDpzZWxlY3RlZFxuXG4gICAgbm9TZWxlY3Rpb25VbnNldDogQm9vbGVhbixcblxuICAgIGRlZmF1bHRFeHBhbmRBbGw6IEJvb2xlYW4sXG4gICAgYWNjb3JkaW9uOiBCb29sZWFuLFxuXG4gICAgZmlsdGVyOiBTdHJpbmcsXG4gICAgZmlsdGVyTWV0aG9kOiBGdW5jdGlvbixcblxuICAgIGR1cmF0aW9uOiB7fSxcbiAgICBub0Nvbm5lY3RvcnM6IEJvb2xlYW4sXG4gICAgbm9UcmFuc2l0aW9uOiBCb29sZWFuLFxuXG4gICAgbm9Ob2Rlc0xhYmVsOiBTdHJpbmcsXG4gICAgbm9SZXN1bHRzTGFiZWw6IFN0cmluZ1xuICB9LFxuXG4gIGVtaXRzOiBbXG4gICAgJ3VwZGF0ZTpleHBhbmRlZCcsXG4gICAgJ3VwZGF0ZTp0aWNrZWQnLFxuICAgICd1cGRhdGU6c2VsZWN0ZWQnLFxuICAgICdsYXp5TG9hZCcsXG4gICAgJ2FmdGVyU2hvdycsXG4gICAgJ2FmdGVySGlkZSdcbiAgXSxcblxuICBzZXR1cCAocHJvcHMsIHsgc2xvdHMsIGVtaXQgfSkge1xuICAgIGNvbnN0IHsgcHJveHkgfSA9IGdldEN1cnJlbnRJbnN0YW5jZSgpXG4gICAgY29uc3QgeyAkcSB9ID0gcHJveHlcblxuICAgIGNvbnN0IGlzRGFyayA9IHVzZURhcmsocHJvcHMsICRxKVxuXG4gICAgY29uc3QgbGF6eSA9IHJlZih7fSlcbiAgICBjb25zdCBpbm5lclRpY2tlZCA9IHJlZihwcm9wcy50aWNrZWQgfHwgW10pXG4gICAgY29uc3QgaW5uZXJFeHBhbmRlZCA9IHJlZihwcm9wcy5leHBhbmRlZCB8fCBbXSlcblxuICAgIGxldCBibHVyVGFyZ2V0cyA9IHt9XG5cbiAgICBvbkJlZm9yZVVwZGF0ZSgoKSA9PiB7XG4gICAgICBibHVyVGFyZ2V0cyA9IHt9XG4gICAgfSlcblxuICAgIGNvbnN0IGNsYXNzZXMgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgYHEtdHJlZSBxLXRyZWUtLSR7IHByb3BzLmRlbnNlID09PSB0cnVlID8gJ2RlbnNlJyA6ICdzdGFuZGFyZCcgfWBcbiAgICAgICsgKHByb3BzLm5vQ29ubmVjdG9ycyA9PT0gdHJ1ZSA/ICcgcS10cmVlLS1uby1jb25uZWN0b3JzJyA6ICcnKVxuICAgICAgKyAoaXNEYXJrLnZhbHVlID09PSB0cnVlID8gJyBxLXRyZWUtLWRhcmsnIDogJycpXG4gICAgICArIChwcm9wcy5jb2xvciAhPT0gdm9pZCAwID8gYCB0ZXh0LSR7IHByb3BzLmNvbG9yIH1gIDogJycpXG4gICAgKVxuXG4gICAgY29uc3QgaGFzU2VsZWN0aW9uID0gY29tcHV0ZWQoKCkgPT4gcHJvcHMuc2VsZWN0ZWQgIT09IHZvaWQgMClcblxuICAgIGNvbnN0IGNvbXB1dGVkSWNvbiA9IGNvbXB1dGVkKCgpID0+IHByb3BzLmljb24gfHwgJHEuaWNvblNldC50cmVlLmljb24pXG5cbiAgICBjb25zdCBjb21wdXRlZENvbnRyb2xDb2xvciA9IGNvbXB1dGVkKCgpID0+IHByb3BzLmNvbnRyb2xDb2xvciB8fCBwcm9wcy5jb2xvcilcblxuICAgIGNvbnN0IHRleHRDb2xvckNsYXNzID0gY29tcHV0ZWQoKCkgPT4gKFxuICAgICAgcHJvcHMudGV4dENvbG9yICE9PSB2b2lkIDBcbiAgICAgICAgPyBgIHRleHQtJHsgcHJvcHMudGV4dENvbG9yIH1gXG4gICAgICAgIDogJydcbiAgICApKVxuXG4gICAgY29uc3Qgc2VsZWN0ZWRDb2xvckNsYXNzID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgY29uc3QgY29sb3IgPSBwcm9wcy5zZWxlY3RlZENvbG9yIHx8IHByb3BzLmNvbG9yXG4gICAgICByZXR1cm4gY29sb3IgPyBgIHRleHQtJHsgY29sb3IgfWAgOiAnJ1xuICAgIH0pXG5cbiAgICBjb25zdCBjb21wdXRlZEZpbHRlck1ldGhvZCA9IGNvbXB1dGVkKCgpID0+IChcbiAgICAgIHByb3BzLmZpbHRlck1ldGhvZCAhPT0gdm9pZCAwXG4gICAgICAgID8gcHJvcHMuZmlsdGVyTWV0aG9kXG4gICAgICAgIDogKG5vZGUsIGZpbHRlcikgPT4ge1xuICAgICAgICAgICAgY29uc3QgZmlsdCA9IGZpbHRlci50b0xvd2VyQ2FzZSgpXG4gICAgICAgICAgICByZXR1cm4gbm9kZVsgcHJvcHMubGFiZWxLZXkgXVxuICAgICAgICAgICAgJiYgbm9kZVsgcHJvcHMubGFiZWxLZXkgXS50b0xvd2VyQ2FzZSgpLmluZGV4T2YoZmlsdCkgIT09IC0xXG4gICAgICAgICAgfVxuICAgICkpXG5cbiAgICBjb25zdCBtZXRhID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgY29uc3QgbWV0YSA9IHt9XG5cbiAgICAgIGNvbnN0IHRyYXZlbCA9IChub2RlLCBwYXJlbnQpID0+IHtcbiAgICAgICAgY29uc3QgdGlja1N0cmF0ZWd5ID0gbm9kZS50aWNrU3RyYXRlZ3kgfHwgKHBhcmVudCA/IHBhcmVudC50aWNrU3RyYXRlZ3kgOiBwcm9wcy50aWNrU3RyYXRlZ3kpXG4gICAgICAgIGNvbnN0XG4gICAgICAgICAga2V5ID0gbm9kZVsgcHJvcHMubm9kZUtleSBdLFxuICAgICAgICAgIGlzUGFyZW50ID0gbm9kZVsgcHJvcHMuY2hpbGRyZW5LZXkgXSAmJiBBcnJheS5pc0FycmF5KG5vZGVbIHByb3BzLmNoaWxkcmVuS2V5IF0pICYmIG5vZGVbIHByb3BzLmNoaWxkcmVuS2V5IF0ubGVuZ3RoICE9PSAwLFxuICAgICAgICAgIHNlbGVjdGFibGUgPSBub2RlLmRpc2FibGVkICE9PSB0cnVlICYmIGhhc1NlbGVjdGlvbi52YWx1ZSA9PT0gdHJ1ZSAmJiBub2RlLnNlbGVjdGFibGUgIT09IGZhbHNlLFxuICAgICAgICAgIGV4cGFuZGFibGUgPSBub2RlLmRpc2FibGVkICE9PSB0cnVlICYmIG5vZGUuZXhwYW5kYWJsZSAhPT0gZmFsc2UsXG4gICAgICAgICAgaGFzVGlja2luZyA9IHRpY2tTdHJhdGVneSAhPT0gJ25vbmUnLFxuICAgICAgICAgIHN0cmljdFRpY2tpbmcgPSB0aWNrU3RyYXRlZ3kgPT09ICdzdHJpY3QnLFxuICAgICAgICAgIGxlYWZGaWx0ZXJlZFRpY2tpbmcgPSB0aWNrU3RyYXRlZ3kgPT09ICdsZWFmLWZpbHRlcmVkJyxcbiAgICAgICAgICBsZWFmVGlja2luZyA9IHRpY2tTdHJhdGVneSA9PT0gJ2xlYWYnIHx8IHRpY2tTdHJhdGVneSA9PT0gJ2xlYWYtZmlsdGVyZWQnXG5cbiAgICAgICAgbGV0IHRpY2thYmxlID0gbm9kZS5kaXNhYmxlZCAhPT0gdHJ1ZSAmJiBub2RlLnRpY2thYmxlICE9PSBmYWxzZVxuICAgICAgICBpZiAobGVhZlRpY2tpbmcgPT09IHRydWUgJiYgdGlja2FibGUgPT09IHRydWUgJiYgcGFyZW50ICYmIHBhcmVudC50aWNrYWJsZSAhPT0gdHJ1ZSkge1xuICAgICAgICAgIHRpY2thYmxlID0gZmFsc2VcbiAgICAgICAgfVxuXG4gICAgICAgIGxldCBsb2NhbExhenkgPSBub2RlLmxhenlcbiAgICAgICAgaWYgKFxuICAgICAgICAgIGxvY2FsTGF6eSA9PT0gdHJ1ZVxuICAgICAgICAgICYmIGxhenkudmFsdWVbIGtleSBdICE9PSB2b2lkIDBcbiAgICAgICAgICAmJiBBcnJheS5pc0FycmF5KG5vZGVbIHByb3BzLmNoaWxkcmVuS2V5IF0pID09PSB0cnVlXG4gICAgICAgICkge1xuICAgICAgICAgIGxvY2FsTGF6eSA9IGxhenkudmFsdWVbIGtleSBdXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBtID0ge1xuICAgICAgICAgIGtleSxcbiAgICAgICAgICBwYXJlbnQsXG4gICAgICAgICAgaXNQYXJlbnQsXG4gICAgICAgICAgbGF6eTogbG9jYWxMYXp5LFxuICAgICAgICAgIGRpc2FibGVkOiBub2RlLmRpc2FibGVkLFxuICAgICAgICAgIGxpbms6IG5vZGUuZGlzYWJsZWQgIT09IHRydWUgJiYgKHNlbGVjdGFibGUgPT09IHRydWUgfHwgKGV4cGFuZGFibGUgPT09IHRydWUgJiYgKGlzUGFyZW50ID09PSB0cnVlIHx8IGxvY2FsTGF6eSA9PT0gdHJ1ZSkpKSxcbiAgICAgICAgICBjaGlsZHJlbjogW10sXG4gICAgICAgICAgbWF0Y2hlc0ZpbHRlcjogcHJvcHMuZmlsdGVyID8gY29tcHV0ZWRGaWx0ZXJNZXRob2QudmFsdWUobm9kZSwgcHJvcHMuZmlsdGVyKSA6IHRydWUsXG5cbiAgICAgICAgICBzZWxlY3RlZDoga2V5ID09PSBwcm9wcy5zZWxlY3RlZCAmJiBzZWxlY3RhYmxlID09PSB0cnVlLFxuICAgICAgICAgIHNlbGVjdGFibGUsXG4gICAgICAgICAgZXhwYW5kZWQ6IGlzUGFyZW50ID09PSB0cnVlID8gaW5uZXJFeHBhbmRlZC52YWx1ZS5pbmNsdWRlcyhrZXkpIDogZmFsc2UsXG4gICAgICAgICAgZXhwYW5kYWJsZSxcbiAgICAgICAgICBub1RpY2s6IG5vZGUubm9UaWNrID09PSB0cnVlIHx8IChzdHJpY3RUaWNraW5nICE9PSB0cnVlICYmIGxvY2FsTGF6eSAmJiBsb2NhbExhenkgIT09ICdsb2FkZWQnKSxcbiAgICAgICAgICB0aWNrYWJsZSxcbiAgICAgICAgICB0aWNrU3RyYXRlZ3ksXG4gICAgICAgICAgaGFzVGlja2luZyxcbiAgICAgICAgICBzdHJpY3RUaWNraW5nLFxuICAgICAgICAgIGxlYWZGaWx0ZXJlZFRpY2tpbmcsXG4gICAgICAgICAgbGVhZlRpY2tpbmcsXG4gICAgICAgICAgdGlja2VkOiBzdHJpY3RUaWNraW5nID09PSB0cnVlXG4gICAgICAgICAgICA/IGlubmVyVGlja2VkLnZhbHVlLmluY2x1ZGVzKGtleSlcbiAgICAgICAgICAgIDogKGlzUGFyZW50ID09PSB0cnVlID8gZmFsc2UgOiBpbm5lclRpY2tlZC52YWx1ZS5pbmNsdWRlcyhrZXkpKVxuICAgICAgICB9XG5cbiAgICAgICAgbWV0YVsga2V5IF0gPSBtXG5cbiAgICAgICAgaWYgKGlzUGFyZW50ID09PSB0cnVlKSB7XG4gICAgICAgICAgbS5jaGlsZHJlbiA9IG5vZGVbIHByb3BzLmNoaWxkcmVuS2V5IF0ubWFwKG4gPT4gdHJhdmVsKG4sIG0pKVxuXG4gICAgICAgICAgaWYgKHByb3BzLmZpbHRlcikge1xuICAgICAgICAgICAgaWYgKG0ubWF0Y2hlc0ZpbHRlciAhPT0gdHJ1ZSkge1xuICAgICAgICAgICAgICBtLm1hdGNoZXNGaWx0ZXIgPSBtLmNoaWxkcmVuLnNvbWUobiA9PiBuLm1hdGNoZXNGaWx0ZXIpXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlbHNlIGlmIChcbiAgICAgICAgICAgICAgbS5ub1RpY2sgIT09IHRydWVcbiAgICAgICAgICAgICAgJiYgbS5kaXNhYmxlZCAhPT0gdHJ1ZVxuICAgICAgICAgICAgICAmJiBtLnRpY2thYmxlID09PSB0cnVlXG4gICAgICAgICAgICAgICYmIGxlYWZGaWx0ZXJlZFRpY2tpbmcgPT09IHRydWVcbiAgICAgICAgICAgICAgJiYgbS5jaGlsZHJlbi5ldmVyeShuID0+IG4ubWF0Y2hlc0ZpbHRlciAhPT0gdHJ1ZSB8fCBuLm5vVGljayA9PT0gdHJ1ZSB8fCBuLnRpY2thYmxlICE9PSB0cnVlKSA9PT0gdHJ1ZVxuICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgIG0udGlja2FibGUgPSBmYWxzZVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cblxuICAgICAgICAgIGlmIChtLm1hdGNoZXNGaWx0ZXIgPT09IHRydWUpIHtcbiAgICAgICAgICAgIGlmIChtLm5vVGljayAhPT0gdHJ1ZSAmJiBzdHJpY3RUaWNraW5nICE9PSB0cnVlICYmIG0uY2hpbGRyZW4uZXZlcnkobiA9PiBuLm5vVGljaykgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgbS5ub1RpY2sgPSB0cnVlXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChsZWFmVGlja2luZykge1xuICAgICAgICAgICAgICBtLnRpY2tlZCA9IGZhbHNlXG4gICAgICAgICAgICAgIG0uaW5kZXRlcm1pbmF0ZSA9IG0uY2hpbGRyZW4uc29tZShub2RlID0+IG5vZGUuaW5kZXRlcm1pbmF0ZSA9PT0gdHJ1ZSlcbiAgICAgICAgICAgICAgbS50aWNrYWJsZSA9IG0udGlja2FibGUgPT09IHRydWUgJiYgbS5jaGlsZHJlbi5zb21lKG5vZGUgPT4gbm9kZS50aWNrYWJsZSlcblxuICAgICAgICAgICAgICBpZiAobS5pbmRldGVybWluYXRlICE9PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgY29uc3Qgc2VsID0gbS5jaGlsZHJlblxuICAgICAgICAgICAgICAgICAgLnJlZHVjZSgoYWNjLCBtZXRhKSA9PiAobWV0YS50aWNrZWQgPT09IHRydWUgPyBhY2MgKyAxIDogYWNjKSwgMClcblxuICAgICAgICAgICAgICAgIGlmIChzZWwgPT09IG0uY2hpbGRyZW4ubGVuZ3RoKSB7XG4gICAgICAgICAgICAgICAgICBtLnRpY2tlZCA9IHRydWVcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZWxzZSBpZiAoc2VsID4gMCkge1xuICAgICAgICAgICAgICAgICAgbS5pbmRldGVybWluYXRlID0gdHJ1ZVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgIGlmIChtLmluZGV0ZXJtaW5hdGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBtLmluZGV0ZXJtaW5hdGVOZXh0U3RhdGUgPSBtLmNoaWxkcmVuXG4gICAgICAgICAgICAgICAgICAuZXZlcnkobWV0YSA9PiBtZXRhLnRpY2thYmxlICE9PSB0cnVlIHx8IG1ldGEudGlja2VkICE9PSB0cnVlKVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIG1cbiAgICAgIH1cblxuICAgICAgcHJvcHMubm9kZXMuZm9yRWFjaChub2RlID0+IHRyYXZlbChub2RlLCBudWxsKSlcbiAgICAgIHJldHVybiBtZXRhXG4gICAgfSlcblxuICAgIHdhdGNoKCgpID0+IHByb3BzLnRpY2tlZCwgdmFsID0+IHtcbiAgICAgIGlubmVyVGlja2VkLnZhbHVlID0gdmFsXG4gICAgfSlcblxuICAgIHdhdGNoKCgpID0+IHByb3BzLmV4cGFuZGVkLCB2YWwgPT4ge1xuICAgICAgaW5uZXJFeHBhbmRlZC52YWx1ZSA9IHZhbFxuICAgIH0pXG5cbiAgICBmdW5jdGlvbiBnZXROb2RlQnlLZXkgKGtleSkge1xuICAgICAgY29uc3QgcmVkdWNlID0gW10ucmVkdWNlXG5cbiAgICAgIGNvbnN0IGZpbmQgPSAocmVzdWx0LCBub2RlKSA9PiB7XG4gICAgICAgIGlmIChyZXN1bHQgfHwgIW5vZGUpIHtcbiAgICAgICAgICByZXR1cm4gcmVzdWx0XG4gICAgICAgIH1cbiAgICAgICAgaWYgKEFycmF5LmlzQXJyYXkobm9kZSkgPT09IHRydWUpIHtcbiAgICAgICAgICByZXR1cm4gcmVkdWNlLmNhbGwoT2JqZWN0KG5vZGUpLCBmaW5kLCByZXN1bHQpXG4gICAgICAgIH1cbiAgICAgICAgaWYgKG5vZGVbIHByb3BzLm5vZGVLZXkgXSA9PT0ga2V5KSB7XG4gICAgICAgICAgcmV0dXJuIG5vZGVcbiAgICAgICAgfVxuICAgICAgICBpZiAobm9kZVsgcHJvcHMuY2hpbGRyZW5LZXkgXSkge1xuICAgICAgICAgIHJldHVybiBmaW5kKG51bGwsIG5vZGVbIHByb3BzLmNoaWxkcmVuS2V5IF0pXG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIGZpbmQobnVsbCwgcHJvcHMubm9kZXMpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZ2V0VGlja2VkTm9kZXMgKCkge1xuICAgICAgcmV0dXJuIGlubmVyVGlja2VkLnZhbHVlLm1hcChrZXkgPT4gZ2V0Tm9kZUJ5S2V5KGtleSkpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZ2V0RXhwYW5kZWROb2RlcyAoKSB7XG4gICAgICByZXR1cm4gaW5uZXJFeHBhbmRlZC52YWx1ZS5tYXAoa2V5ID0+IGdldE5vZGVCeUtleShrZXkpKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGlzRXhwYW5kZWQgKGtleSkge1xuICAgICAgcmV0dXJuIGtleSAmJiBtZXRhLnZhbHVlWyBrZXkgXVxuICAgICAgICA/IG1ldGEudmFsdWVbIGtleSBdLmV4cGFuZGVkXG4gICAgICAgIDogZmFsc2VcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBjb2xsYXBzZUFsbCAoKSB7XG4gICAgICBpZiAocHJvcHMuZXhwYW5kZWQgIT09IHZvaWQgMCkge1xuICAgICAgICBlbWl0KCd1cGRhdGU6ZXhwYW5kZWQnLCBbXSlcbiAgICAgIH1cbiAgICAgIGVsc2Uge1xuICAgICAgICBpbm5lckV4cGFuZGVkLnZhbHVlID0gW11cbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBleHBhbmRBbGwgKCkge1xuICAgICAgY29uc3QgZXhwYW5kZWQgPSBbXVxuICAgICAgY29uc3QgdHJhdmVsID0gbm9kZSA9PiB7XG4gICAgICAgIGlmIChub2RlWyBwcm9wcy5jaGlsZHJlbktleSBdICYmIG5vZGVbIHByb3BzLmNoaWxkcmVuS2V5IF0ubGVuZ3RoICE9PSAwKSB7XG4gICAgICAgICAgaWYgKG5vZGUuZXhwYW5kYWJsZSAhPT0gZmFsc2UgJiYgbm9kZS5kaXNhYmxlZCAhPT0gdHJ1ZSkge1xuICAgICAgICAgICAgZXhwYW5kZWQucHVzaChub2RlWyBwcm9wcy5ub2RlS2V5IF0pXG4gICAgICAgICAgICBub2RlWyBwcm9wcy5jaGlsZHJlbktleSBdLmZvckVhY2godHJhdmVsKVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBwcm9wcy5ub2Rlcy5mb3JFYWNoKHRyYXZlbClcblxuICAgICAgaWYgKHByb3BzLmV4cGFuZGVkICE9PSB2b2lkIDApIHtcbiAgICAgICAgZW1pdCgndXBkYXRlOmV4cGFuZGVkJywgZXhwYW5kZWQpXG4gICAgICB9XG4gICAgICBlbHNlIHtcbiAgICAgICAgaW5uZXJFeHBhbmRlZC52YWx1ZSA9IGV4cGFuZGVkXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gc2V0RXhwYW5kZWQgKGtleSwgc3RhdGUsIG5vZGUgPSBnZXROb2RlQnlLZXkoa2V5KSwgbSA9IG1ldGEudmFsdWVbIGtleSBdKSB7XG4gICAgICBpZiAobS5sYXp5ICYmIG0ubGF6eSAhPT0gJ2xvYWRlZCcpIHtcbiAgICAgICAgaWYgKG0ubGF6eSA9PT0gJ2xvYWRpbmcnKSByZXR1cm5cblxuICAgICAgICBsYXp5LnZhbHVlWyBrZXkgXSA9ICdsb2FkaW5nJ1xuICAgICAgICBpZiAoQXJyYXkuaXNBcnJheShub2RlWyBwcm9wcy5jaGlsZHJlbktleSBdKSAhPT0gdHJ1ZSkge1xuICAgICAgICAgIG5vZGVbIHByb3BzLmNoaWxkcmVuS2V5IF0gPSBbXVxuICAgICAgICB9XG4gICAgICAgIGVtaXQoJ2xhenlMb2FkJywge1xuICAgICAgICAgIG5vZGUsXG4gICAgICAgICAga2V5LFxuICAgICAgICAgIGRvbmU6IGNoaWxkcmVuID0+IHtcbiAgICAgICAgICAgIGxhenkudmFsdWVbIGtleSBdID0gJ2xvYWRlZCdcbiAgICAgICAgICAgIG5vZGVbIHByb3BzLmNoaWxkcmVuS2V5IF0gPSBBcnJheS5pc0FycmF5KGNoaWxkcmVuKSA9PT0gdHJ1ZSA/IGNoaWxkcmVuIDogW11cbiAgICAgICAgICAgIG5leHRUaWNrKCgpID0+IHtcbiAgICAgICAgICAgICAgY29uc3QgbG9jYWxNZXRhID0gbWV0YS52YWx1ZVsga2V5IF1cbiAgICAgICAgICAgICAgaWYgKGxvY2FsTWV0YSAmJiBsb2NhbE1ldGEuaXNQYXJlbnQgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBsb2NhbFNldEV4cGFuZGVkKGtleSwgdHJ1ZSlcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSlcbiAgICAgICAgICB9LFxuICAgICAgICAgIGZhaWw6ICgpID0+IHtcbiAgICAgICAgICAgIGRlbGV0ZSBsYXp5LnZhbHVlWyBrZXkgXVxuICAgICAgICAgICAgaWYgKG5vZGVbIHByb3BzLmNoaWxkcmVuS2V5IF0ubGVuZ3RoID09PSAwKSB7XG4gICAgICAgICAgICAgIGRlbGV0ZSBub2RlWyBwcm9wcy5jaGlsZHJlbktleSBdXG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9KVxuICAgICAgfVxuICAgICAgZWxzZSBpZiAobS5pc1BhcmVudCA9PT0gdHJ1ZSAmJiBtLmV4cGFuZGFibGUgPT09IHRydWUpIHtcbiAgICAgICAgbG9jYWxTZXRFeHBhbmRlZChrZXksIHN0YXRlKVxuICAgICAgfVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGxvY2FsU2V0RXhwYW5kZWQgKGtleSwgc3RhdGUpIHtcbiAgICAgIGxldCB0YXJnZXQgPSBpbm5lckV4cGFuZGVkLnZhbHVlXG4gICAgICBjb25zdCBzaG91bGRFbWl0ID0gcHJvcHMuZXhwYW5kZWQgIT09IHZvaWQgMFxuXG4gICAgICBpZiAoc2hvdWxkRW1pdCA9PT0gdHJ1ZSkge1xuICAgICAgICB0YXJnZXQgPSB0YXJnZXQuc2xpY2UoKVxuICAgICAgfVxuXG4gICAgICBpZiAoc3RhdGUpIHtcbiAgICAgICAgaWYgKHByb3BzLmFjY29yZGlvbikge1xuICAgICAgICAgIGlmIChtZXRhLnZhbHVlWyBrZXkgXSkge1xuICAgICAgICAgICAgY29uc3QgY29sbGFwc2UgPSBbXVxuICAgICAgICAgICAgaWYgKG1ldGEudmFsdWVbIGtleSBdLnBhcmVudCkge1xuICAgICAgICAgICAgICBtZXRhLnZhbHVlWyBrZXkgXS5wYXJlbnQuY2hpbGRyZW4uZm9yRWFjaChtID0+IHtcbiAgICAgICAgICAgICAgICBpZiAobS5rZXkgIT09IGtleSAmJiBtLmV4cGFuZGFibGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAgIGNvbGxhcHNlLnB1c2gobS5rZXkpXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgIHByb3BzLm5vZGVzLmZvckVhY2gobm9kZSA9PiB7XG4gICAgICAgICAgICAgICAgY29uc3QgayA9IG5vZGVbIHByb3BzLm5vZGVLZXkgXVxuICAgICAgICAgICAgICAgIGlmIChrICE9PSBrZXkpIHtcbiAgICAgICAgICAgICAgICAgIGNvbGxhcHNlLnB1c2goaylcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY29sbGFwc2UubGVuZ3RoICE9PSAwKSB7XG4gICAgICAgICAgICAgIHRhcmdldCA9IHRhcmdldC5maWx0ZXIoayA9PiBjb2xsYXBzZS5pbmNsdWRlcyhrKSA9PT0gZmFsc2UpXG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgdGFyZ2V0ID0gdGFyZ2V0LmNvbmNhdChbIGtleSBdKVxuICAgICAgICAgIC5maWx0ZXIoKGtleSwgaW5kZXgsIHNlbGYpID0+IHNlbGYuaW5kZXhPZihrZXkpID09PSBpbmRleClcbiAgICAgIH1cbiAgICAgIGVsc2Uge1xuICAgICAgICB0YXJnZXQgPSB0YXJnZXQuZmlsdGVyKGsgPT4gayAhPT0ga2V5KVxuICAgICAgfVxuXG4gICAgICBpZiAoc2hvdWxkRW1pdCA9PT0gdHJ1ZSkge1xuICAgICAgICBlbWl0KCd1cGRhdGU6ZXhwYW5kZWQnLCB0YXJnZXQpXG4gICAgICB9XG4gICAgICBlbHNlIHtcbiAgICAgICAgaW5uZXJFeHBhbmRlZC52YWx1ZSA9IHRhcmdldFxuICAgICAgfVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGlzVGlja2VkIChrZXkpIHtcbiAgICAgIHJldHVybiBrZXkgJiYgbWV0YS52YWx1ZVsga2V5IF1cbiAgICAgICAgPyBtZXRhLnZhbHVlWyBrZXkgXS50aWNrZWRcbiAgICAgICAgOiBmYWxzZVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIHNldFRpY2tlZCAoa2V5cywgc3RhdGUpIHtcbiAgICAgIGxldCB0YXJnZXQgPSBpbm5lclRpY2tlZC52YWx1ZVxuICAgICAgY29uc3Qgc2hvdWxkRW1pdCA9IHByb3BzLnRpY2tlZCAhPT0gdm9pZCAwXG5cbiAgICAgIGlmIChzaG91bGRFbWl0ID09PSB0cnVlKSB7XG4gICAgICAgIHRhcmdldCA9IHRhcmdldC5zbGljZSgpXG4gICAgICB9XG5cbiAgICAgIGlmIChzdGF0ZSkge1xuICAgICAgICB0YXJnZXQgPSB0YXJnZXQuY29uY2F0KGtleXMpXG4gICAgICAgICAgLmZpbHRlcigoa2V5LCBpbmRleCwgc2VsZikgPT4gc2VsZi5pbmRleE9mKGtleSkgPT09IGluZGV4KVxuICAgICAgfVxuICAgICAgZWxzZSB7XG4gICAgICAgIHRhcmdldCA9IHRhcmdldC5maWx0ZXIoayA9PiBrZXlzLmluY2x1ZGVzKGspID09PSBmYWxzZSlcbiAgICAgIH1cblxuICAgICAgaWYgKHNob3VsZEVtaXQgPT09IHRydWUpIHtcbiAgICAgICAgZW1pdCgndXBkYXRlOnRpY2tlZCcsIHRhcmdldClcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBnZXRTbG90U2NvcGUgKG5vZGUsIG1ldGEsIGtleSkge1xuICAgICAgY29uc3Qgc2NvcGUgPSB7IHRyZWU6IHByb3h5LCBub2RlLCBrZXksIGNvbG9yOiBwcm9wcy5jb2xvciwgZGFyazogaXNEYXJrLnZhbHVlIH1cblxuICAgICAgaW5qZWN0UHJvcChcbiAgICAgICAgc2NvcGUsXG4gICAgICAgICdleHBhbmRlZCcsXG4gICAgICAgICgpID0+IHsgcmV0dXJuIG1ldGEuZXhwYW5kZWQgfSxcbiAgICAgICAgdmFsID0+IHsgdmFsICE9PSBtZXRhLmV4cGFuZGVkICYmIHNldEV4cGFuZGVkKGtleSwgdmFsKSB9XG4gICAgICApXG5cbiAgICAgIGluamVjdFByb3AoXG4gICAgICAgIHNjb3BlLFxuICAgICAgICAndGlja2VkJyxcbiAgICAgICAgKCkgPT4geyByZXR1cm4gbWV0YS50aWNrZWQgfSxcbiAgICAgICAgdmFsID0+IHsgdmFsICE9PSBtZXRhLnRpY2tlZCAmJiBzZXRUaWNrZWQoWyBrZXkgXSwgdmFsKSB9XG4gICAgICApXG5cbiAgICAgIHJldHVybiBzY29wZVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGdldENoaWxkcmVuIChub2Rlcykge1xuICAgICAgcmV0dXJuIChcbiAgICAgICAgcHJvcHMuZmlsdGVyXG4gICAgICAgICAgPyBub2Rlcy5maWx0ZXIobiA9PiBtZXRhLnZhbHVlWyBuWyBwcm9wcy5ub2RlS2V5IF0gXS5tYXRjaGVzRmlsdGVyKVxuICAgICAgICAgIDogbm9kZXNcbiAgICAgICkubWFwKGNoaWxkID0+IGdldE5vZGUoY2hpbGQpKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGdldE5vZGVNZWRpYSAobm9kZSkge1xuICAgICAgaWYgKG5vZGUuaWNvbiAhPT0gdm9pZCAwKSB7XG4gICAgICAgIHJldHVybiBoKFFJY29uLCB7XG4gICAgICAgICAgY2xhc3M6ICdxLXRyZWVfX2ljb24gcS1tci1zbScsXG4gICAgICAgICAgbmFtZTogbm9kZS5pY29uLFxuICAgICAgICAgIGNvbG9yOiBub2RlLmljb25Db2xvclxuICAgICAgICB9KVxuICAgICAgfVxuICAgICAgY29uc3Qgc3JjID0gbm9kZS5pbWcgfHwgbm9kZS5hdmF0YXJcbiAgICAgIGlmIChzcmMpIHtcbiAgICAgICAgcmV0dXJuIGgoJ2ltZycsIHtcbiAgICAgICAgICBjbGFzczogYHEtdHJlZV9fJHsgbm9kZS5pbWcgPyAnaW1nJyA6ICdhdmF0YXInIH0gcS1tci1zbWAsXG4gICAgICAgICAgc3JjXG4gICAgICAgIH0pXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25TaG93ICgpIHtcbiAgICAgIGVtaXQoJ2FmdGVyU2hvdycpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25IaWRlICgpIHtcbiAgICAgIGVtaXQoJ2FmdGVySGlkZScpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZ2V0Tm9kZSAobm9kZSkge1xuICAgICAgY29uc3RcbiAgICAgICAga2V5ID0gbm9kZVsgcHJvcHMubm9kZUtleSBdLFxuICAgICAgICBtID0gbWV0YS52YWx1ZVsga2V5IF0sXG4gICAgICAgIGhlYWRlciA9IG5vZGUuaGVhZGVyXG4gICAgICAgICAgPyBzbG90c1sgYGhlYWRlci0keyBub2RlLmhlYWRlciB9YCBdIHx8IHNsb3RzWyAnZGVmYXVsdC1oZWFkZXInIF1cbiAgICAgICAgICA6IHNsb3RzWyAnZGVmYXVsdC1oZWFkZXInIF1cblxuICAgICAgY29uc3QgY2hpbGRyZW4gPSBtLmlzUGFyZW50ID09PSB0cnVlXG4gICAgICAgID8gZ2V0Q2hpbGRyZW4obm9kZVsgcHJvcHMuY2hpbGRyZW5LZXkgXSlcbiAgICAgICAgOiBbXVxuXG4gICAgICBjb25zdCBpc1BhcmVudCA9IGNoaWxkcmVuLmxlbmd0aCAhPT0gMCB8fCAobS5sYXp5ICYmIG0ubGF6eSAhPT0gJ2xvYWRlZCcpXG5cbiAgICAgIGxldCBib2R5ID0gbm9kZS5ib2R5XG4gICAgICAgID8gc2xvdHNbIGBib2R5LSR7IG5vZGUuYm9keSB9YCBdIHx8IHNsb3RzWyAnZGVmYXVsdC1ib2R5JyBdXG4gICAgICAgIDogc2xvdHNbICdkZWZhdWx0LWJvZHknIF1cblxuICAgICAgY29uc3Qgc2xvdFNjb3BlID0gaGVhZGVyICE9PSB2b2lkIDAgfHwgYm9keSAhPT0gdm9pZCAwXG4gICAgICAgID8gZ2V0U2xvdFNjb3BlKG5vZGUsIG0sIGtleSlcbiAgICAgICAgOiBudWxsXG5cbiAgICAgIGlmIChib2R5ICE9PSB2b2lkIDApIHtcbiAgICAgICAgYm9keSA9IGgoJ2RpdicsIHsgY2xhc3M6ICdxLXRyZWVfX25vZGUtYm9keSByZWxhdGl2ZS1wb3NpdGlvbicgfSwgW1xuICAgICAgICAgIGgoJ2RpdicsIHsgY2xhc3M6IHRleHRDb2xvckNsYXNzLnZhbHVlIH0sIFtcbiAgICAgICAgICAgIGJvZHkoc2xvdFNjb3BlKVxuICAgICAgICAgIF0pXG4gICAgICAgIF0pXG4gICAgICB9XG5cbiAgICAgIHJldHVybiBoKCdkaXYnLCB7XG4gICAgICAgIGtleSxcbiAgICAgICAgY2xhc3M6ICdxLXRyZWVfX25vZGUgcmVsYXRpdmUtcG9zaXRpb24nXG4gICAgICAgICAgKyBgIHEtdHJlZV9fbm9kZS0tJHsgaXNQYXJlbnQgPT09IHRydWUgPyAncGFyZW50JyA6ICdjaGlsZCcgfWBcbiAgICAgIH0sIFtcbiAgICAgICAgaCgnZGl2Jywge1xuICAgICAgICAgIGNsYXNzOiAncS10cmVlX19ub2RlLWhlYWRlciByZWxhdGl2ZS1wb3NpdGlvbiByb3cgbm8td3JhcCBpdGVtcy1jZW50ZXInXG4gICAgICAgICAgICArIChtLmxpbmsgPT09IHRydWUgPyAnIHEtdHJlZV9fbm9kZS0tbGluayBxLWhvdmVyYWJsZSBxLWZvY3VzYWJsZScgOiAnJylcbiAgICAgICAgICAgICsgKG0uc2VsZWN0ZWQgPT09IHRydWUgPyAnIHEtdHJlZV9fbm9kZS0tc2VsZWN0ZWQnIDogJycpXG4gICAgICAgICAgICArIChtLmRpc2FibGVkID09PSB0cnVlID8gJyBxLXRyZWVfX25vZGUtLWRpc2FibGVkJyA6ICcnKSxcbiAgICAgICAgICB0YWJpbmRleDogbS5saW5rID09PSB0cnVlID8gMCA6IC0xLFxuICAgICAgICAgIGFyaWFFeHBhbmRlZDogY2hpbGRyZW4ubGVuZ3RoID4gMCA/IG0uZXhwYW5kZWQgOiBudWxsLFxuICAgICAgICAgIHJvbGU6ICd0cmVlaXRlbScsXG4gICAgICAgICAgb25DbGljazogKGUpID0+IHtcbiAgICAgICAgICAgIG9uQ2xpY2sobm9kZSwgbSwgZSlcbiAgICAgICAgICB9LFxuICAgICAgICAgIG9uS2V5cHJlc3MgKGUpIHtcbiAgICAgICAgICAgIGlmIChzaG91bGRJZ25vcmVLZXkoZSkgIT09IHRydWUpIHtcbiAgICAgICAgICAgICAgaWYgKGUua2V5Q29kZSA9PT0gMTMpIHsgb25DbGljayhub2RlLCBtLCBlLCB0cnVlKSB9XG4gICAgICAgICAgICAgIGVsc2UgaWYgKGUua2V5Q29kZSA9PT0gMzIpIHsgb25FeHBhbmRDbGljayhub2RlLCBtLCBlLCB0cnVlKSB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9LCBbXG4gICAgICAgICAgaCgnZGl2Jywge1xuICAgICAgICAgICAgY2xhc3M6ICdxLWZvY3VzLWhlbHBlcicsXG4gICAgICAgICAgICB0YWJpbmRleDogLTEsXG4gICAgICAgICAgICByZWY6IGVsID0+IHsgYmx1clRhcmdldHNbIG0ua2V5IF0gPSBlbCB9XG4gICAgICAgICAgfSksXG5cbiAgICAgICAgICBtLmxhenkgPT09ICdsb2FkaW5nJ1xuICAgICAgICAgICAgPyBoKFFTcGlubmVyLCB7XG4gICAgICAgICAgICAgIGNsYXNzOiAncS10cmVlX19zcGlubmVyJyxcbiAgICAgICAgICAgICAgY29sb3I6IGNvbXB1dGVkQ29udHJvbENvbG9yLnZhbHVlXG4gICAgICAgICAgICB9KVxuICAgICAgICAgICAgOiAoXG4gICAgICAgICAgICAgICAgaXNQYXJlbnQgPT09IHRydWVcbiAgICAgICAgICAgICAgICAgID8gaChRSWNvbiwge1xuICAgICAgICAgICAgICAgICAgICBjbGFzczogJ3EtdHJlZV9fYXJyb3cnXG4gICAgICAgICAgICAgICAgICAgICsgKG0uZXhwYW5kZWQgPT09IHRydWUgPyAnIHEtdHJlZV9fYXJyb3ctLXJvdGF0ZScgOiAnJyksXG4gICAgICAgICAgICAgICAgICAgIG5hbWU6IGNvbXB1dGVkSWNvbi52YWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgb25DbGljayAoZSkgeyBvbkV4cGFuZENsaWNrKG5vZGUsIG0sIGUpIH1cbiAgICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgICA6IG51bGxcbiAgICAgICAgICAgICAgKSxcblxuICAgICAgICAgIG0uaGFzVGlja2luZyA9PT0gdHJ1ZSAmJiBtLm5vVGljayAhPT0gdHJ1ZVxuICAgICAgICAgICAgPyBoKFFDaGVja2JveCwge1xuICAgICAgICAgICAgICBjbGFzczogJ3EtdHJlZV9fdGlja2JveCcsXG4gICAgICAgICAgICAgIG1vZGVsVmFsdWU6IG0uaW5kZXRlcm1pbmF0ZSA9PT0gdHJ1ZSA/IG51bGwgOiBtLnRpY2tlZCxcbiAgICAgICAgICAgICAgY29sb3I6IGNvbXB1dGVkQ29udHJvbENvbG9yLnZhbHVlLFxuICAgICAgICAgICAgICBkYXJrOiBpc0RhcmsudmFsdWUsXG4gICAgICAgICAgICAgIGRlbnNlOiB0cnVlLFxuICAgICAgICAgICAgICBrZWVwQ29sb3I6IHRydWUsXG4gICAgICAgICAgICAgIGRpc2FibGU6IG0udGlja2FibGUgIT09IHRydWUsXG4gICAgICAgICAgICAgIG9uS2V5ZG93bjogc3RvcEFuZFByZXZlbnQsXG4gICAgICAgICAgICAgICdvblVwZGF0ZTptb2RlbFZhbHVlJzogdiA9PiB7XG4gICAgICAgICAgICAgICAgb25UaWNrZWRDbGljayhtLCB2KVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KVxuICAgICAgICAgICAgOiBudWxsLFxuXG4gICAgICAgICAgaCgnZGl2Jywge1xuICAgICAgICAgICAgY2xhc3M6ICdxLXRyZWVfX25vZGUtaGVhZGVyLWNvbnRlbnQgY29sIHJvdyBuby13cmFwIGl0ZW1zLWNlbnRlcidcbiAgICAgICAgICAgICAgKyAobS5zZWxlY3RlZCA9PT0gdHJ1ZSA/IHNlbGVjdGVkQ29sb3JDbGFzcy52YWx1ZSA6IHRleHRDb2xvckNsYXNzLnZhbHVlKVxuICAgICAgICAgIH0sIFtcbiAgICAgICAgICAgIGhlYWRlclxuICAgICAgICAgICAgICA/IGhlYWRlcihzbG90U2NvcGUpXG4gICAgICAgICAgICAgIDogW1xuICAgICAgICAgICAgICAgICAgZ2V0Tm9kZU1lZGlhKG5vZGUpLFxuICAgICAgICAgICAgICAgICAgaCgnZGl2Jywgbm9kZVsgcHJvcHMubGFiZWxLZXkgXSlcbiAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgXSlcbiAgICAgICAgXSksXG5cbiAgICAgICAgaXNQYXJlbnQgPT09IHRydWVcbiAgICAgICAgICA/IChcbiAgICAgICAgICAgICAgcHJvcHMubm9UcmFuc2l0aW9uID09PSB0cnVlXG4gICAgICAgICAgICAgICAgPyAoXG4gICAgICAgICAgICAgICAgICAgIG0uZXhwYW5kZWQgPT09IHRydWVcbiAgICAgICAgICAgICAgICAgICAgICA/IGgoJ2RpdicsIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzOiAncS10cmVlX19ub2RlLWNvbGxhcHNpYmxlJyArIHRleHRDb2xvckNsYXNzLnZhbHVlLFxuICAgICAgICAgICAgICAgICAgICAgICAga2V5OiBgJHsga2V5IH1fX3FgXG4gICAgICAgICAgICAgICAgICAgICAgfSwgW1xuICAgICAgICAgICAgICAgICAgICAgICAgYm9keSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGgoJ2RpdicsIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3M6ICdxLXRyZWVfX2NoaWxkcmVuJ1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICsgKG0uZGlzYWJsZWQgPT09IHRydWUgPyAnIHEtdHJlZV9fbm9kZS0tZGlzYWJsZWQnIDogJycpLFxuICAgICAgICAgICAgICAgICAgICAgICAgICByb2xlOiAnZ3JvdXAnXG4gICAgICAgICAgICAgICAgICAgICAgICB9LCBjaGlsZHJlbilcbiAgICAgICAgICAgICAgICAgICAgICBdKVxuICAgICAgICAgICAgICAgICAgICAgIDogbnVsbFxuICAgICAgICAgICAgICAgICAgKVxuXG4gICAgICAgICAgICAgICAgOiBoKFFTbGlkZVRyYW5zaXRpb24sIHtcbiAgICAgICAgICAgICAgICAgIGR1cmF0aW9uOiBwcm9wcy5kdXJhdGlvbixcbiAgICAgICAgICAgICAgICAgIG9uU2hvdyxcbiAgICAgICAgICAgICAgICAgIG9uSGlkZVxuICAgICAgICAgICAgICAgIH0sICgpID0+IHdpdGhEaXJlY3RpdmVzKFxuICAgICAgICAgICAgICAgICAgaCgnZGl2Jywge1xuICAgICAgICAgICAgICAgICAgICBjbGFzczogJ3EtdHJlZV9fbm9kZS1jb2xsYXBzaWJsZScgKyB0ZXh0Q29sb3JDbGFzcy52YWx1ZSxcbiAgICAgICAgICAgICAgICAgICAga2V5OiBgJHsga2V5IH1fX3FgXG4gICAgICAgICAgICAgICAgICB9LCBbXG4gICAgICAgICAgICAgICAgICAgIGJvZHksXG4gICAgICAgICAgICAgICAgICAgIGgoJ2RpdicsIHtcbiAgICAgICAgICAgICAgICAgICAgICBjbGFzczogJ3EtdHJlZV9fY2hpbGRyZW4nXG4gICAgICAgICAgICAgICAgICAgICAgICArIChtLmRpc2FibGVkID09PSB0cnVlID8gJyBxLXRyZWVfX25vZGUtLWRpc2FibGVkJyA6ICcnKSxcbiAgICAgICAgICAgICAgICAgICAgICByb2xlOiAnZ3JvdXAnXG4gICAgICAgICAgICAgICAgICAgIH0sIGNoaWxkcmVuKVxuICAgICAgICAgICAgICAgICAgXSksXG4gICAgICAgICAgICAgICAgICBbIFsgdlNob3csIG0uZXhwYW5kZWQgXSBdXG4gICAgICAgICAgICAgICAgKSlcbiAgICAgICAgICAgIClcbiAgICAgICAgICA6IGJvZHlcbiAgICAgIF0pXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gYmx1ciAoa2V5KSB7XG4gICAgICBjb25zdCBibHVyVGFyZ2V0ID0gYmx1clRhcmdldHNbIGtleSBdXG4gICAgICBibHVyVGFyZ2V0ICYmIGJsdXJUYXJnZXQuZm9jdXMoKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIG9uQ2xpY2sgKG5vZGUsIG1ldGEsIGUsIGtleWJvYXJkKSB7XG4gICAgICBrZXlib2FyZCAhPT0gdHJ1ZSAmJiBtZXRhLnNlbGVjdGFibGUgIT09IGZhbHNlICYmIGJsdXIobWV0YS5rZXkpXG5cbiAgICAgIGlmIChoYXNTZWxlY3Rpb24udmFsdWUgJiYgbWV0YS5zZWxlY3RhYmxlKSB7XG4gICAgICAgIGlmIChwcm9wcy5ub1NlbGVjdGlvblVuc2V0ID09PSBmYWxzZSkge1xuICAgICAgICAgIGVtaXQoJ3VwZGF0ZTpzZWxlY3RlZCcsIG1ldGEua2V5ICE9PSBwcm9wcy5zZWxlY3RlZCA/IG1ldGEua2V5IDogbnVsbClcbiAgICAgICAgfVxuICAgICAgICBlbHNlIGlmIChtZXRhLmtleSAhPT0gcHJvcHMuc2VsZWN0ZWQpIHtcbiAgICAgICAgICBlbWl0KCd1cGRhdGU6c2VsZWN0ZWQnLCBtZXRhLmtleSA9PT0gdm9pZCAwID8gbnVsbCA6IG1ldGEua2V5KVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBlbHNlIHtcbiAgICAgICAgb25FeHBhbmRDbGljayhub2RlLCBtZXRhLCBlLCBrZXlib2FyZClcbiAgICAgIH1cblxuICAgICAgaWYgKHR5cGVvZiBub2RlLmhhbmRsZXIgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgbm9kZS5oYW5kbGVyKG5vZGUpXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25FeHBhbmRDbGljayAobm9kZSwgbWV0YSwgZSwga2V5Ym9hcmQpIHtcbiAgICAgIGlmIChlICE9PSB2b2lkIDApIHtcbiAgICAgICAgc3RvcEFuZFByZXZlbnQoZSlcbiAgICAgIH1cbiAgICAgIGtleWJvYXJkICE9PSB0cnVlICYmIG1ldGEuc2VsZWN0YWJsZSAhPT0gZmFsc2UgJiYgYmx1cihtZXRhLmtleSlcbiAgICAgIHNldEV4cGFuZGVkKG1ldGEua2V5LCAhbWV0YS5leHBhbmRlZCwgbm9kZSwgbWV0YSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvblRpY2tlZENsaWNrIChtZXRhLCBzdGF0ZSkge1xuICAgICAgaWYgKG1ldGEuaW5kZXRlcm1pbmF0ZSA9PT0gdHJ1ZSkge1xuICAgICAgICBzdGF0ZSA9IG1ldGEuaW5kZXRlcm1pbmF0ZU5leHRTdGF0ZVxuICAgICAgfVxuICAgICAgaWYgKG1ldGEuc3RyaWN0VGlja2luZykge1xuICAgICAgICBzZXRUaWNrZWQoWyBtZXRhLmtleSBdLCBzdGF0ZSlcbiAgICAgIH1cbiAgICAgIGVsc2UgaWYgKG1ldGEubGVhZlRpY2tpbmcpIHtcbiAgICAgICAgY29uc3Qga2V5cyA9IFtdXG4gICAgICAgIGNvbnN0IHRyYXZlbCA9IG1ldGEgPT4ge1xuICAgICAgICAgIGlmIChtZXRhLmlzUGFyZW50KSB7XG4gICAgICAgICAgICBpZiAoc3RhdGUgIT09IHRydWUgJiYgbWV0YS5ub1RpY2sgIT09IHRydWUgJiYgbWV0YS50aWNrYWJsZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICBrZXlzLnB1c2gobWV0YS5rZXkpXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAobWV0YS5sZWFmVGlja2luZyA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICBtZXRhLmNoaWxkcmVuLmZvckVhY2godHJhdmVsKVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgICBlbHNlIGlmIChcbiAgICAgICAgICAgIG1ldGEubm9UaWNrICE9PSB0cnVlXG4gICAgICAgICAgICAmJiBtZXRhLnRpY2thYmxlID09PSB0cnVlXG4gICAgICAgICAgICAmJiAobWV0YS5sZWFmRmlsdGVyZWRUaWNraW5nICE9PSB0cnVlIHx8IG1ldGEubWF0Y2hlc0ZpbHRlciA9PT0gdHJ1ZSlcbiAgICAgICAgICApIHtcbiAgICAgICAgICAgIGtleXMucHVzaChtZXRhLmtleSlcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgdHJhdmVsKG1ldGEpXG4gICAgICAgIHNldFRpY2tlZChrZXlzLCBzdGF0ZSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICBwcm9wcy5kZWZhdWx0RXhwYW5kQWxsID09PSB0cnVlICYmIGV4cGFuZEFsbCgpXG5cbiAgICAvLyBleHBvc2UgcHVibGljIG1ldGhvZHNcbiAgICBPYmplY3QuYXNzaWduKHByb3h5LCB7XG4gICAgICBnZXROb2RlQnlLZXksXG4gICAgICBnZXRUaWNrZWROb2RlcyxcbiAgICAgIGdldEV4cGFuZGVkTm9kZXMsXG4gICAgICBpc0V4cGFuZGVkLFxuICAgICAgY29sbGFwc2VBbGwsXG4gICAgICBleHBhbmRBbGwsXG4gICAgICBzZXRFeHBhbmRlZCxcbiAgICAgIGlzVGlja2VkLFxuICAgICAgc2V0VGlja2VkXG4gICAgfSlcblxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBjb25zdCBjaGlsZHJlbiA9IGdldENoaWxkcmVuKHByb3BzLm5vZGVzKVxuXG4gICAgICByZXR1cm4gaChcbiAgICAgICAgJ2RpdicsIHtcbiAgICAgICAgICBjbGFzczogY2xhc3Nlcy52YWx1ZSxcbiAgICAgICAgICByb2xlOiAndHJlZSdcbiAgICAgICAgfSxcbiAgICAgICAgY2hpbGRyZW4ubGVuZ3RoID09PSAwXG4gICAgICAgICAgPyAoXG4gICAgICAgICAgICAgIHByb3BzLmZpbHRlclxuICAgICAgICAgICAgICAgID8gcHJvcHMubm9SZXN1bHRzTGFiZWwgfHwgJHEubGFuZy50cmVlLm5vUmVzdWx0c1xuICAgICAgICAgICAgICAgIDogcHJvcHMubm9Ob2Rlc0xhYmVsIHx8ICRxLmxhbmcudHJlZS5ub05vZGVzXG4gICAgICAgICAgICApXG4gICAgICAgICAgOiBjaGlsZHJlblxuICAgICAgKVxuICAgIH1cbiAgfVxufSlcbiIsIjx0ZW1wbGF0ZT5cbiAgPCEtLSDtirjrpqwg66mU64m0IC0tPlxuICA8cS10cmVlXG4gICAgOm5vZGVzPVwibWVudVRyZWVcIlxuICAgIG5vZGUta2V5PVwiaWRcIlxuICAgIEB1cGRhdGU6c2VsZWN0ZWQ9XCJoYW5kbGVUcmVlQ2xpY2tcIlxuICAgIHNlbGVjdGVkPVwic2VsZWN0ZWROb2RlXCJcbiAgICB2LW1vZGVsOmV4cGFuZGVkPVwiZXhwYW5kZWROb2Rlc1wiXG4gICAgOmV4cGFuZGFibGU9XCJ0cnVlXCJcbiAgICBzdHlsZT1cIm1pbi13aWR0aDogMjAwcHg7IG1heC13aWR0aDogNjAwcHhcIlxuICA+XG4gIDwvcS10cmVlPlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdCBzZXR1cD5cbmltcG9ydCB7IHJlZiwgb25Nb3VudGVkLCB3YXRjaCB9IGZyb20gJ3Z1ZSdcblxuY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wcyh7XG4gIGlzTG9nZ2VkSW46IHtcbiAgICB0eXBlOiBCb29sZWFuLFxuICAgIHJlcXVpcmVkOiB0cnVlLFxuICB9LFxufSlcblxuY29uc3QgZW1pdCA9IGRlZmluZUVtaXRzKFsnbGluay1hY3Rpb24nLCAnbWVudS1hY3Rpb24nXSlcbmNvbnN0IGlzVW5tb3VudGVkID0gcmVmKGZhbHNlKSAvLyDslrjrp4jsmrTtirgg7IOB7YOc66W8IOy2lOyggVxuY29uc3QgZXhwYW5kZWROb2RlcyA9IHJlZihbXSkgLy8g7ZmV7J6l65CcIOuFuOuTnCDsg4Htg5zrpbwg6rSA66asLCDquLDrs7ggaWNvbuycvOuhnCB0cmVl66W8IGV4cGFuZC9jbG9zZe2VoCDsiJgg7J6I7Jy864KYLCDtlZjsnITrhbjrk5zqsIAg7J6I64qUIOuplOuJtOydtOumhCDsnpDssrTrpbwgY2xpY2vtlbTrj4QgZXhwYW5kL2Nsb3Nl65CY6rKMIOq0gOumrFxuXG4vLyDsu7Ttj6zrhIztirjqsIAgdW5Nb3VudOuQmOyXiOuKlOyngCDtmZXsnbhcbm9uTW91bnRlZCgoKSA9PiB7XG4gIGlzVW5tb3VudGVkLnZhbHVlID0gZmFsc2UgLy8g66eI7Jq07Yq4IOyLnCDstIjquLDtmZRcbn0pXG5cbi8vIOuplOuJtCDtirjrpqwg642w7J207YSwOiDqsIEg64W465Oc64qUIGlkLCBsYWJlbCwg7ZWY7JyEIOuFuOuTnChjaGlsZHJlbinroZwg6rWs7ISxXG4vLyDroZzqt7jsnbgg7IOB7YOc7JeQIOuUsOudvCBkaXNhYmxlZCDsl6zrtoDrpbwg7ISk7KCVXG4vLyBpZOuKlCByb3V0ZXMuanPsnZgg7J2066aE7J2EIOq4sOyIoO2VqC5cbmNvbnN0IG1lbnVUcmVlID0gcmVmKFtcbiAge1xuICAgIGlkOiAnc2VsZWN0aW9uQW5kQXRobGV0ZU1hbmFnZW1lbnQnLFxuICAgIGxhYmVsOiAn6rWt6rCA64yA7ZGc6rSA66as7Iuc7Iqk7YWcJyxcbiAgICBjaGlsZHJlbjogW1xuICAgICAgeyBpZDogJ21hbmFnZVZlbnVlJywgbGFiZWw6ICfshKDrsJzqs7Xqs6AnLCBkaXNhYmxlZDogIXByb3BzLmlzTG9nZ2VkSW4gfSxcbiAgICAgIHsgaWQ6ICdtYW5hZ2VWZW51ZUFnR3JpZCcsIGxhYmVsOiAn7ISg67Cc6rO16rOgIOyDgeyEuCcsIGRpc2FibGVkOiAhcHJvcHMuaXNMb2dnZWRJbiB9LFxuXG4gICAgICB7XG4gICAgICAgIGlkOiAnc2VsZWN0VmVudWUnLFxuICAgICAgICBsYWJlbDogJ+q1reqwgOuMgO2RnCDshKDrsJwg7Iug7LKt7J6QIOuqheuLqCDsobDtmownLFxuICAgICAgICBkaXNhYmxlZDogIXByb3BzLmlzTG9nZ2VkSW4sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ25hdGlvbmFsVGVhbUFwcGxpY2FudHNEZXRhaWxzJyxcbiAgICAgICAgbGFiZWw6ICfqta3qsIDrjIDtkZwg7ISg67CcIOyLoOyyreyekCDrqoXri6gg7IOB7IS4JyxcbiAgICAgICAgZGlzYWJsZWQ6ICFwcm9wcy5pc0xvZ2dlZEluLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICduYXRpb25hbFRlYW1BcHBsaWNhdGlvblN0YXR1cycsXG4gICAgICAgIGxhYmVsOiAn6rWt6rCA64yA7ZGcIOyEoOuwnCDsi6Dssq0g7ZiE7ZmpJyxcbiAgICAgICAgZGlzYWJsZWQ6ICFwcm9wcy5pc0xvZ2dlZEluLFxuICAgICAgfSxcbiAgICAgIHsgaWQ6ICdzZWxlY3Rpb25SZXN1bHRzJywgbGFiZWw6ICfshKDrsJzsoIQg6rKw6rO8JywgZGlzYWJsZWQ6ICFwcm9wcy5pc0xvZ2dlZEluIH0sXG4gICAgICB7IGlkOiAnc2VsZWN0aW9uUmVzdWx0c0RldGFpbHMnLCBsYWJlbDogJ+yEoOuwnOyghCDqsrDqs7wg7IOB7IS4JywgZGlzYWJsZWQ6ICFwcm9wcy5pc0xvZ2dlZEluIH0sXG4gICAgICB7IGlkOiAnZXZhbHVhdGlvbk9mU2VsZWN0aW9uJywgbGFiZWw6ICfshKDsiJgv7KeA64+E7J6QIOyEoOuwnCDtj4nqsIAnLCBkaXNhYmxlZDogIXByb3BzLmlzTG9nZ2VkSW4gfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdldmFsdWF0aW9uT2ZTZWxlY3Rpb25EZXRhaWxzJyxcbiAgICAgICAgbGFiZWw6ICfshKDsiJgv7KeA64+E7J6QIOyEoOuwnCDtj4nqsIAg7IOB7IS4JyxcbiAgICAgICAgZGlzYWJsZWQ6ICFwcm9wcy5pc0xvZ2dlZEluLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdhZmZpbGlhdGVTcG9ydHNDb21taXR0ZWUnLFxuICAgICAgICBsYWJlbDogJ+qwgOunueuLqOyytCDsoITrrLjssrTsnKHsnITsm5DtmownLFxuICAgICAgICBkaXNhYmxlZDogIXByb3BzLmlzTG9nZ2VkSW4sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2ZpbmFsU2VsZWN0aW9uU3RhdHVzJyxcbiAgICAgICAgbGFiZWw6ICfstZzsooUg7ISg7IiYL+yngOuPhOyekOyEoOuwnCDtmITtmaknLFxuICAgICAgICBkaXNhYmxlZDogIXByb3BzLmlzTG9nZ2VkSW4sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ25hdGlvbmFsVGVhbVBlcmZvcm1hbmNlUmFua2luZycsXG4gICAgICAgIGxhYmVsOiAn6rWt6rCA64yA7ZGcIOyEoOyImOyEseyggSDrsI8g6rWt7KCc656t7YK5JyxcbiAgICAgICAgZGlzYWJsZWQ6ICFwcm9wcy5pc0xvZ2dlZEluLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICduYXRpb25hbFRlYW1QZXJmb3JtYW5jZVJhbmtpbmdEZXRhaWxzJyxcbiAgICAgICAgbGFiZWw6ICfqta3qsIDrjIDtkZwg7ISg7IiY7ISx7KCBIOuwjyDqta3soJzrnq3tgrkg7IOB7IS4JyxcbiAgICAgICAgZGlzYWJsZWQ6ICFwcm9wcy5pc0xvZ2dlZEluLFxuICAgICAgfSxcbiAgICAgIHsgaWQ6ICdleGNlbGxlbnRBdGhsZXRlRXZhbHVhdGlvbicsIGxhYmVsOiAn7Jqw7IiY7ISg7IiYIO2PieqwgCcsIGRpc2FibGVkOiAhcHJvcHMuaXNMb2dnZWRJbiB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2V4Y2VsbGVudEF0aGxldGVFdmFsdWF0aW9uRGV0YWlscycsXG4gICAgICAgIGxhYmVsOiAn7Jqw7IiY7ISg7IiYIO2PieqwgCDsg4HshLgnLFxuICAgICAgICBkaXNhYmxlZDogIXByb3BzLmlzTG9nZ2VkSW4sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2ZpbmFsRXhjZWxsZW50QXRobGV0ZXNTdGF0dXMnLFxuICAgICAgICBsYWJlbDogJ+y1nOyihSDsmrDsiJjshKDsiJgg7ZiE7ZmpIOyhsO2ajCcsXG4gICAgICAgIGRpc2FibGVkOiAhcHJvcHMuaXNMb2dnZWRJbixcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAndHJhbmluZ01hbmFnZW1lbnQnLFxuICAgIGxhYmVsOiAn7ZuI66CoIOq0gOumrCcsXG4gICAgY2hpbGRyZW46IFtcbiAgICAgIHsgaWQ6ICd0cmFpbmluZ1BsYW5TdGF0dXMnLCBsYWJlbDogJ+2biOugqOqzhO2ajeyEnCDrk7HroZ3tmITtmaknLCBkaXNhYmxlZDogIXByb3BzLmlzTG9nZ2VkSW4gfSxcbiAgICAgIHsgaWQ6ICd0cmFpbmluZ1BsYW5EZXRhaWxzJywgbGFiZWw6ICftm4jroKjqs4Ttmo3shJwg65Ox66Gd7ZiE7ZmpIOyDgeyEuCcsIGRpc2FibGVkOiAhcHJvcHMuaXNMb2dnZWRJbiB9LFxuICAgICAgeyBpZDogJ3RyYWluaW5nUmVwb3J0U3RhdHVzJywgbGFiZWw6ICftm4jroKjrs7Tqs6DshJwg65Ox66Gd7ZiE7ZmpJywgZGlzYWJsZWQ6ICFwcm9wcy5pc0xvZ2dlZEluIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAndHJhaW5pbmdSZXBvcnREZXRhaWxzJyxcbiAgICAgICAgbGFiZWw6ICftm4jroKjrs7Tqs6DshJwg65Ox66Gd7ZiE7ZmpIOyDgeyEuCcsXG4gICAgICAgIGRpc2FibGVkOiAhcHJvcHMuaXNMb2dnZWRJbixcbiAgICAgIH0sXG4gICAgICB7IGlkOiAndHJhaW5pbmdSZXN1bHRzJywgbGFiZWw6ICftirjroIjsnbTri50g6rKw6rO8IO2YhO2ZqScsIGRpc2FibGVkOiAhcHJvcHMuaXNMb2dnZWRJbiB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3RyYWluaW5nUmVzdWx0c0RldGFpbHMnLFxuICAgICAgICBsYWJlbDogJ+2KuOugiOydtOuLnSDqsrDqs7wg7ZiE7ZmpIOyDgeyEuCcsXG4gICAgICAgIGRpc2FibGVkOiAhcHJvcHMuaXNMb2dnZWRJbixcbiAgICAgIH0sXG4gICAgICB7IGlkOiAnZXh0ZXJuYWxUcmFpbmluZ1N0YXR1cycsIGxhYmVsOiAn7LSM7Jm4IO2biOugqOyLoOyyrSDtmITtmaknLCBkaXNhYmxlZDogIXByb3BzLmlzTG9nZ2VkSW4gfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdleHRlcm5hbFRyYWluaW5nRGV0YWlscycsXG4gICAgICAgIGxhYmVsOiAn7LSM7Jm4IO2biOugqOyLoOyyrSDtmITtmakg7IOB7IS4JyxcbiAgICAgICAgZGlzYWJsZWQ6ICFwcm9wcy5pc0xvZ2dlZEluLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdleHRlcm5hbFRyYWluaW5nQXBwcm92YWwnLFxuICAgICAgICBsYWJlbDogJ+y0jOyZuCDtm4jroKjsi6Dssq0g7Iq57J2464yA7IOBJyxcbiAgICAgICAgZGlzYWJsZWQ6ICFwcm9wcy5pc0xvZ2dlZEluLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdleHRlcm5hbFRyYWluaW5nQXBwcm92YWxEZXRhaWxzJyxcbiAgICAgICAgbGFiZWw6ICfstIzsmbgg7ZuI66Co7Iug7LKtIOyKueyduOuMgOyDgSDsg4HshLgnLFxuICAgICAgICBkaXNhYmxlZDogIXByb3BzLmlzTG9nZ2VkSW4sXG4gICAgICB9LFxuICAgICAgeyBpZDogJ2V4dGVybmFsVHJhaW5pbmdPbmdvaW5nJywgbGFiZWw6ICfstIzsmbgg7ZuI66CoIO2YhO2ZqScsIGRpc2FibGVkOiAhcHJvcHMuaXNMb2dnZWRJbiB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3N0YXRpc3RpY3NNYW5hZ2VtZW50JyxcbiAgICBsYWJlbDogJ+2GteqzhCDqtIDrpqwnLFxuICAgIGNoaWxkcmVuOiBbXG4gICAgICB7IGlkOiAnYXBwbGljYXRpb25CeVNwb3J0JywgbGFiZWw6ICfsooXrqqnrs4Qg7Iug7LKtIO2GteqzhCcsIGRpc2FibGVkOiAhcHJvcHMuaXNMb2dnZWRJbiB9LFxuICAgICAgeyBpZDogJ2FwcGxpY2F0aW9uQnlSZWdpb24nLCBsYWJlbDogJ+yngOyXreuzhCDsi6Dssq0g7Ya16rOEJywgZGlzYWJsZWQ6ICFwcm9wcy5pc0xvZ2dlZEluIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnYXBwbGljYXRpb25CeURpc2FiaWxpdHlUeXBlJyxcbiAgICAgICAgbGFiZWw6ICfsnqXslaDsnKDtmJXrs4Qg7Iug7LKtIO2GteqzhCcsXG4gICAgICAgIGRpc2FibGVkOiAhcHJvcHMuaXNMb2dnZWRJbixcbiAgICAgIH0sXG4gICAgICB7IGlkOiAndHJhaW5pbmdJblZpbGxhZ2UnLCBsYWJlbDogJ+y0jOuCtCDtm4jroKgg7Ya16rOEJywgZGlzYWJsZWQ6ICFwcm9wcy5pc0xvZ2dlZEluIH0sXG4gICAgICB7IGlkOiAndHJhaW5pbmdPdXRPZlZpbGxhZ2UnLCBsYWJlbDogJ+y0jOyZuCDtm4jroKgg7Ya16rOEJywgZGlzYWJsZWQ6ICFwcm9wcy5pc0xvZ2dlZEluIH0sXG4gICAgICB7IGlkOiAndHJhaW5pbmdCeVNwb3J0JywgbGFiZWw6ICfsooXrqqnrs4Qg7ZuI66CoIO2GteqzhCcsIGRpc2FibGVkOiAhcHJvcHMuaXNMb2dnZWRJbiB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ21lbnVOYXZpZ2F0aW9uJyxcbiAgICBsYWJlbDogJ+uplOuJtCDsnbTrj5knLFxuICAgIGNoaWxkcmVuOiBbeyBpZDogJ2hvbWVNZW51JywgbGFiZWw6ICdLUEMg7ZmIJyB9XSxcbiAgfSxcbl0pXG5cbi8vIOuhnOq3uOyduCDsg4Htg5wg67OA7ZmU7JeQIOuUsOudvCDrqZTribQg7ZWt66qp7J2YIO2ZnOyEse2ZlCDsg4Htg5zrpbwg7JeF642w7J207Yq4XG4vLyAncmVnaXN0ZXJVc2VyJyDrqZTribTripQg7ZWt7IOBIO2ZnOyEse2ZlOuQqC5cbmNvbnN0IHVwZGF0ZU1lbnVUcmVlID0gKCkgPT4ge1xuICBtZW51VHJlZS52YWx1ZS5mb3JFYWNoKChub2RlKSA9PiB7XG4gICAgaWYgKG5vZGUuY2hpbGRyZW4pIHtcbiAgICAgIG5vZGUuY2hpbGRyZW4uZm9yRWFjaCgoY2hpbGQpID0+IHtcbiAgICAgICAgLy8g7IKs7Jqp7J6QIOuTseuhnSDrqZTribTripQg7ZWt7IOBIO2ZnOyEse2ZlFxuICAgICAgICBpZiAoY2hpbGQuaWQgPT09ICdob21lTWVudScpIHtcbiAgICAgICAgICBjaGlsZC5kaXNhYmxlZCA9IGZhbHNlXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY2hpbGQuZGlzYWJsZWQgPSAhcHJvcHMuaXNMb2dnZWRJbiAvLyDroZzqt7jsnbgg7IOB7YOc7JeQIOuUsOudvCBkaXNhYmxlZCDshKTsoJVcbiAgICAgICAgfVxuICAgICAgfSlcbiAgICB9XG4gIH0pXG59XG5cbi8vIO2KuOumrCDrqZTribQg7YG066atIOydtOuypO2KuCDtlbjrk6Trn6xcbi8vIDEuIO2VmOychCDrhbjrk5zqsIAg7J6I64qUIOqyveyasDog7ZW064u5IOuFuOuTnOulvCDtmZXsnqUg65iQ64qUIOy2leyGjFxuLy8gMi4g7ZWY7JyEIOuFuOuTnOqwgCDsl4bripQg6rK97JqwOiDrqZTribQg7JWh7IWYIOyLpO2WiVxuY29uc3QgaGFuZGxlVHJlZUNsaWNrID0gKHNlbGVjdGVkTm9kZSkgPT4ge1xuICAvLyDshKDtg53rkJwg64W465Oc6rCAIOuwsOyXtOyduOyngCDtmZXsnbggKOuLpOykkSDshKDtg50g6rCA64ql7ISxKVxuICBjb25zdCBub2RlSWQgPSBBcnJheS5pc0FycmF5KHNlbGVjdGVkTm9kZSkgPyBzZWxlY3RlZE5vZGVbMF0gOiBzZWxlY3RlZE5vZGVcblxuICAvLyDrhbjrk5wg6rKA7IOJICjstZzsg4HsnIQg64W465Oc7J247KeAIO2ZleyduO2VmOq4sCDsnITtlbQpXG4gIGNvbnN0IGZpbmROb2RlQnlJZCA9IChub2RlcywgaWQpID0+IHtcbiAgICBmb3IgKGNvbnN0IG5vZGUgb2Ygbm9kZXMpIHtcbiAgICAgIGlmIChub2RlLmlkID09PSBpZCkge1xuICAgICAgICByZXR1cm4gbm9kZVxuICAgICAgfVxuICAgICAgaWYgKG5vZGUuY2hpbGRyZW4pIHtcbiAgICAgICAgY29uc3QgZm91bmQgPSBmaW5kTm9kZUJ5SWQobm9kZS5jaGlsZHJlbiwgaWQpXG4gICAgICAgIGlmIChmb3VuZCkgcmV0dXJuIGZvdW5kXG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBudWxsXG4gIH1cblxuICBjb25zdCBjbGlja2VkTm9kZSA9IGZpbmROb2RlQnlJZChtZW51VHJlZS52YWx1ZSwgbm9kZUlkKVxuXG4gIGlmIChjbGlja2VkTm9kZSAmJiBjbGlja2VkTm9kZS5jaGlsZHJlbikge1xuICAgIC8vIOy1nOyDgeychCDrhbjrk5zsnbTqsbDrgpgg7ZWY7JyEIOuFuOuTnOqwgCDsnojripQg6rK97JqwIC0+IOyZvOyqvSDrqZTribQg7Yag6riAIOuPmeyekVxuICAgIGNvbnN0IGlzRXhwYW5kZWQgPSBleHBhbmRlZE5vZGVzLnZhbHVlLmluY2x1ZGVzKG5vZGVJZClcbiAgICBpZiAoaXNFeHBhbmRlZCkge1xuICAgICAgLy8g7J2066+4IOyXtOugpCDsnojri6TrqbQg64ur7J2MXG4gICAgICBleHBhbmRlZE5vZGVzLnZhbHVlID0gZXhwYW5kZWROb2Rlcy52YWx1ZS5maWx0ZXIoKGlkKSA9PiBpZCAhPT0gbm9kZUlkKVxuICAgIH0gZWxzZSB7XG4gICAgICAvLyDri6vtmIAg7J6I64uk66m0IOyXtOydjFxuICAgICAgZXhwYW5kZWROb2Rlcy52YWx1ZS5wdXNoKG5vZGVJZClcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgLy8g7ZWY7JyEIOuFuOuTnOqwgCDsl4bripQg6rK97JqwXG4gICAgaWYgKG5vZGVJZC5lbmRzV2l0aCgnTWVudScpKSB7XG4gICAgICAvLyBub2RlSWTqsIAgXCJNZW51XCLroZwg64Gd64KgIOqyveyasCBoYW5kbGVHb3RvUHJvamVjdCDsi6TtlolcbiAgICAgIGhhbmRsZUdvdG9Qcm9qZWN0KG5vZGVJZClcbiAgICB9IGVsc2Uge1xuICAgICAgLy8g7J2867CYIOuFuOuTnCDtgbTrpq0g7IucIGhhbmRsZUNsaWNrQWN0aW9uIOyLpO2WiVxuICAgICAgaGFuZGxlQ2xpY2tBY3Rpb24obm9kZUlkKVxuICAgIH1cbiAgfVxufVxuXG4vLyDshKDtg53rkJwg66mU64m0IOyVoeyFmOydhCDsi6Ttlolcbi8vIOy7tO2PrOuEjO2KuOqwgCDslrjrp4jsmrTtirjrkJwg7IOB7YOc7JeQ7ISc64qUIOuPmeyeke2VmOyngCDslYrsnYwuXG5jb25zdCBoYW5kbGVDbGlja0FjdGlvbiA9IGFzeW5jIChhY3Rpb24pID0+IHtcbiAgaWYgKGlzVW5tb3VudGVkLnZhbHVlKSB7XG4gICAgY29uc29sZS5sb2coJ+y7tO2PrOuEjO2KuOqwgCDslrjrp4jsmrTtirjrkJjslrQg7JWh7IWY7J20IOyLpO2WieuQmOyngCDslYrsirXri4jri6QuJylcbiAgICByZXR1cm4gLy8g7Ja466eI7Jq07Yq4IOyDge2DnCDtmZXsnbhcbiAgfVxuICBlbWl0KCdsaW5rLWFjdGlvbicsIGFjdGlvbilcbn1cblxuLy8g7ISg7YOd65CcIO2UhOuhnOygne2KuOuhnCDsnbTrj5kg7Iuk7ZaJXG5jb25zdCBoYW5kbGVHb3RvUHJvamVjdCA9IGFzeW5jIChhY3Rpb24pID0+IHtcbiAgaWYgKGlzVW5tb3VudGVkLnZhbHVlKSB7XG4gICAgcmV0dXJuIC8vIOyWuOuniOyatO2KuCDsg4Htg5wg7ZmV7J24XG4gIH1cbiAgZW1pdCgnbWVudS1hY3Rpb24nLCBhY3Rpb24pXG59XG4vLyDroZzqt7jsnbgg7IOB7YOcIOuzgO2ZlCDqsJDsp4Bcbi8vIHByb3BzLmlzTG9nZ2VkSW7snbQg67OA6rK965CY66m0IOuplOuJtCDtirjrpqwg7IOB7YOc66W8IOyXheuNsOydtO2KuFxud2F0Y2goXG4gICgpID0+IHByb3BzLmlzTG9nZ2VkSW4sXG4gICgpID0+IHtcbiAgICB1cGRhdGVNZW51VHJlZSgpXG4gIH0sXG4gIHsgaW1tZWRpYXRlOiB0cnVlIH0sXG4pXG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8cS1sYXlvdXQgdmlldz1cImhIaCBscFIgZkZmXCIgY2xhc3M9XCJmdWxsLWhlaWdodFwiPlxuICAgIDxxLWhlYWRlciBlbGV2YXRlZD5cbiAgICAgIDxxLXRvb2xiYXI+XG4gICAgICAgIDwhLS0g7ZaE67KE6rGwIOuyhO2KvDog7IKs7J2065OcIOuplOuJtCDthqDquIAgLS0+XG4gICAgICAgIDxxLWJ0biBmbGF0IHJvdW5kIGRlbnNlIGljb249XCJtZW51XCIgQGNsaWNrPVwidG9nZ2xlRHJhd2VyXCIgLz5cbiAgICAgICAgPHEtdG9vbGJhci10aXRsZT5cbiAgICAgICAgICDqta3qsIDrjIDtkZzqtIDrpqzsi5zsiqTthZxcbiAgICAgICAgICA8IS0tIOuhnOq3uOyduOuQnCDqsr3smrAg7IKs7Jqp7J6QIOydtOumhCDtkZzsi5wgLS0+XG4gICAgICAgICAgPHNwYW5cbiAgICAgICAgICAgIHYtaWY9XCJ1c2VybmFtZSAmJiB1c2VybmFtZS50cmltKCkgIT09ICcnXCJcbiAgICAgICAgICAgIHN0eWxlPVwiZm9udC1zaXplOiAxNHB4OyBkaXNwbGF5OiBpbmxpbmUtYmxvY2s7IG1hcmdpbi1sZWZ0OiA4cHhcIlxuICAgICAgICAgICAgPi0ge3sgdXNlcm5hbWUgfX3ri5g8L3NwYW5cbiAgICAgICAgICA+XG4gICAgICAgIDwvcS10b29sYmFyLXRpdGxlPlxuICAgICAgICA8cS1idG4tZ3JvdXAgc3ByZWFkPlxuICAgICAgICAgIDwhLS0g7ZmIIOuyhO2KvCAtLT5cbiAgICAgICAgICA8cS1idG4gZmxhdCByb3VuZCBkZW5zZSBpY29uPVwiaG9tZVwiIEBjbGljaz1cImhhbmRsZU5hdmlnYXRlKCdob21lJylcIiAvPlxuICAgICAgICAgIDwhLS0g66Gc6re47JWE7JuDIOuyhO2KvCAo66Gc6re47J24IOyDge2DnOyduCDqsr3smrDsl5Drp4wg7ZGc7IucKSAtLT5cbiAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgIGZsYXRcbiAgICAgICAgICAgIHJvdW5kXG4gICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgbGFiZWw9XCLroZzqt7jslYTsm4NcIlxuICAgICAgICAgICAgaWNvbj1cImxvZ291dFwiXG4gICAgICAgICAgICBzdHlsZT1cIm1pbi13aWR0aDogMTAwcHg7IHdoaXRlLXNwYWNlOiBub3dyYXBcIlxuICAgICAgICAgICAgQGNsaWNrPVwiaGFuZGxlTmF2aWdhdGUoJ2xvZ291dCcpXCJcbiAgICAgICAgICAgIHYtaWY9XCJpc0xvZ2dlZEluXCJcbiAgICAgICAgICAvPlxuICAgICAgICA8L3EtYnRuLWdyb3VwPlxuICAgICAgPC9xLXRvb2xiYXI+XG4gICAgPC9xLWhlYWRlcj5cbiAgICA8IS0tIHRyZWUgTWV1bnXsg4Hri6jsnbQg6rCA66Ck7KC47IScIOy2lOqwgO2VqC4g7JuQ7J24IO2MjOyVhSDspJEgLS0+XG4gICAgPHEtYmFubmVyPjwvcS1iYW5uZXI+XG4gICAgPCEtLSDtmZTrqbTsnYQg7IS466Gc66GcIOu2hO2VoCAtLT5cbiAgICA8cS1zcGxpdHRlciB2LW1vZGVsPVwic3BsaXR0ZXJQb3NpdGlvblwiIDpsaW1pdHM9XCJbMTUsIDUwXVwiIHZlcnRpY2FsPlxuICAgICAgPCEtLSDtirjrpqzrqZTribQg7Lu07Y+s64SM7Yq4IC0tPlxuICAgICAgPHRlbXBsYXRlICNiZWZvcmU+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJmdWxsLWhlaWdodC10cmVlXCIgdi1zaG93PVwic2hvd1RyZWVNZW51XCI+XG4gICAgICAgICAgPFRyZWVNZW51QWRtaW5cbiAgICAgICAgICAgIDppc0xvZ2dlZEluPVwiaXNMb2dnZWRJblwiXG4gICAgICAgICAgICBAbGluay1hY3Rpb249XCJoYW5kbGVOYXZpZ2F0ZVwiXG4gICAgICAgICAgICBAbWVudS1hY3Rpb249XCJoYW5kbGVHb3RvUHJvamVjdFwiXG4gICAgICAgICAgLz5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L3RlbXBsYXRlPlxuICAgICAgPHRlbXBsYXRlICNhZnRlcj5cbiAgICAgICAgPCEtLSDrqZTsnbgg7ZmU66m0IOy9mO2FkOy4oCAtLT5cbiAgICAgICAgPHEtcGFnZS1jb250YWluZXI+XG4gICAgICAgICAgPCEtLSDrqZTribTsl5DshJwg7ISg7YOd7ZWcIOu3sOulvCDtkZzsi5wgLS0+XG4gICAgICAgICAgPHJvdXRlci12aWV3IEB1cGRhdGUtc3RhdHVzPVwiaGFuZGxlVXBkYXRlU3RhdHVzXCIgLz5cbiAgICAgICAgICA8cS1jYXJkLXNlY3Rpb24gdi1pZj1cIm1lc3NhZ2VcIj5cbiAgICAgICAgICAgIDxxLWJhbm5lciB0eXBlPVwid2FybmluZ1wiPnt7IG1lc3NhZ2UgfX08L3EtYmFubmVyPlxuICAgICAgICAgIDwvcS1jYXJkLXNlY3Rpb24+XG4gICAgICAgIDwvcS1wYWdlLWNvbnRhaW5lcj5cbiAgICAgIDwvdGVtcGxhdGU+XG4gICAgPC9xLXNwbGl0dGVyPlxuICA8L3EtbGF5b3V0PlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdCBzZXR1cD5cbmltcG9ydCB7IHJlZiwgb25Nb3VudGVkLCBvbkJlZm9yZU1vdW50IH0gZnJvbSAndnVlJ1xuaW1wb3J0IHsgdXNlUm91dGVyIH0gZnJvbSAndnVlLXJvdXRlcidcbmltcG9ydCB7IERpYWxvZyB9IGZyb20gJ3F1YXNhcidcbmltcG9ydCBUcmVlTWVudUFkbWluIGZyb20gJy4vVHJlZU1lbnVBZG1pbi52dWUnIC8vIOyCrOydtOuTnCDrqZTribQg7Lu07Y+s64SM7Yq4XG5pbXBvcnQgeyBuYXZpZ2F0ZSB9IGZyb20gJy4uL3V0aWxzL25hdmlnYXRlJyAvLyDtjpjsnbTsp4Ag7J2064+ZIOycoO2LuOumrO2LsCDtlajsiJhcbmltcG9ydCB7IEFQSXMgfSBmcm9tICcuLi91dGlscy9BUElzJ1xuaW1wb3J0IHtcbiAgY2xlYXJTZXNzaW9uQnlDb250ZXh0LFxuICBzYXZlU2Vzc2lvbkNvbnRleHQsXG4gIHNhdmVTZXNzaW9uRGF0YSxcbn0gZnJvbSAnLi4vdXRpbHMvc2Vzc2lvbkZ1bmN0aW9ucycgLy8g7IS47IWYIOyEpOyglSDsnKDti7jrpqzti7Ag7ZWo7IiYXG5pbXBvcnQgeyBtZXNzYWdlQ29tbW9uIH0gZnJvbSAnLi4vdXRpbHMvbWVzc2FnZUNvbW1vbidcblxuLy8g7LSI6riwIOyImOyngSDrtoTtlaAg7JyE7LmYICglKVxuY29uc3Qgc3BsaXR0ZXJQb3NpdGlvbiA9IHJlZigxNSkgLy8g7LSI6riwIOyImOyngSDrtoTtlaAg7JyE7LmYICglKVxuXG4vL3Z1ZS1yb3V0ZXIg7IKs7JqpXG5jb25zdCByb3V0ZXIgPSB1c2VSb3V0ZXIoKVxuXG4vLyBzZXNzaW9uQ29udGV4dDog6rK966GcIOuwjyDroZzsu6wg7Iqk7Yag66as7KeAIOygkeuRkOyCrOyXkCDsgqzsmqlcbmNvbnN0IHNlc3Npb25Db250ZXh0ID0gJ2twYydcblxuLy8g66Gc7LusIOyEuOyFmCDrjbDsnbTthLAgKEFjY2VzcyBUb2tlbiwg7IKs7Jqp7J6QIOydtOumhCwg7KCE7ZmU67KI7Zi4LCByb2xlLCDshLjshZjsl5DshJwg7ISg7YOd7ZWcIOqyveq4sOyepSwg6rK96riw67KI7Zi466W8IOyggOyepSlcbmxldCBsb2NhbFNlc3Npb25EYXRhID0gJydcblxuLy8g7IOB7YOcIOq0gOumrCAtIOuplOuJtCDrsoTtirwg7Zmc7ISx7ZmUIOuTsVxuY29uc3QgbWVzc2FnZSA9IHJlZignJylcbmNvbnN0IGlzTG9nZ2VkSW4gPSByZWYoZmFsc2UpIC8vIOuhnOq3uOyduCDsg4Htg5wg7Jes67aAXG5jb25zdCB1c2VybmFtZSA9IHJlZignJykgLy/roZzqt7jsnbgg7IKs7Jqp7J6QIOydtOumhFxuY29uc3Qgc2hvd1RyZWVNZW51ID0gcmVmKHRydWUpIC8vIOyCrOydtOuTnCDrqZTribQg7Je066a8IOuwjyDri6vtnpggZmxhZ1xuXG4vLyDsgqzsnbTrk5wg66mU64m066W8IO2GoOq4gFxuY29uc3QgdG9nZ2xlRHJhd2VyID0gKCkgPT4ge1xuICBzaG93VHJlZU1lbnUudmFsdWUgPSAhc2hvd1RyZWVNZW51LnZhbHVlXG59XG5cbi8vIHJvdXRlci12aWV37JeQ7IScIOyDge2DnOqwgCDrs4Dqsr3rkJjsl4jsnYTrlYwg7JeF642w7J207Yq4IO2VqOyImCAoZS5nLiDroZzqt7jsnbgg7Iuk7ZaJIOuTsSlcbmNvbnN0IGhhbmRsZVVwZGF0ZVN0YXR1cyA9IChzdGF0dXMpID0+IHtcbiAgaXNMb2dnZWRJbi52YWx1ZSA9IHN0YXR1cy5pc0xvZ2dlZEluIC8vIOuhnOq3uOyduCDsg4Htg5wg7JeF642w7J207Yq4XG4gIHVzZXJuYW1lLnZhbHVlID0gc3RhdHVzLnVzZXJuYW1lIC8vVG9vbOuwlOyXkCDroZzqt7jsnbgg7IKs7Jqp7J6QIOydtOumhCDsl4XrjbDsnbTtirhcbn1cblxuLy8g66Gc6re47J24IOyDge2DnCDstIjquLDtmZQgKOuhnOq3uOyVhOybgyDsg4Htg5wpXG5jb25zdCByZXNldExvZ2luU3RhdHVzID0gKCkgPT4ge1xuICBpc0xvZ2dlZEluLnZhbHVlID0gZmFsc2VcbiAgdXNlcm5hbWUudmFsdWUgPSAnJ1xufVxuXG4vLyDroZzqt7jsnbgg7IOB7YOc66GcIOyEpOyglVxuY29uc3Qgc2V0TG9nZ2VkSW4gPSAoKSA9PiB7XG4gIGlzTG9nZ2VkSW4udmFsdWUgPSB0cnVlXG4gIHVzZXJuYW1lLnZhbHVlID0gbG9jYWxTZXNzaW9uRGF0YS51c2VybmFtZVxufVxuXG4vL2xvZ291dO2BtOumreyLnOyXkOuKlCBsb2dvdXTsiJjtlontlZjqs6Ao7IS47IWYIOuNsOydtO2EsCDsgq3soJwg65OxKSDrgpjrqLjsp4DripQg7J2064+ZXG5jb25zdCBoYW5kbGVOYXZpZ2F0ZSA9IGFzeW5jIChhY3Rpb24pID0+IHtcbiAgaWYgKGFjdGlvbiA9PT0gJ2xvZ291dCcpIHtcbiAgICBhd2FpdCBoYW5kbGVMb2dvdXQoKVxuICB9IGVsc2Uge1xuICAgIG5hdmlnYXRlKHJvdXRlciwgc2Vzc2lvbkNvbnRleHQsIGFjdGlvbilcbiAgfVxufVxuXG5jb25zdCBoYW5kbGVHb3RvUHJvamVjdCA9IGFzeW5jIChhY3Rpb24pID0+IHtcbiAgY29uc3QgYmFzZVVybCA9IGdldEJhc2VVcmwoYWN0aW9uKVxuICB0cnkge1xuICAgIC8vIGNvbnN0IHVybCA9IGAke2Jhc2VVcmx9Lz9hdXRoVG9rZW49JHtlbmNvZGVVUklDb21wb25lbnQoYXV0aFRva2VuKX0mcmVmcmVzaD0ke2VuY29kZVVSSUNvbXBvbmVudChyZWZyZXNoKX1gXG4gICAgY29uc3QgdXJsID0gYCR7YmFzZVVybH1gXG4gICAgd2luZG93LmxvY2F0aW9uLmhyZWYgPSB1cmxcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBjb25zb2xlLmVycm9yKCdFcnJvciBnZW5lcmF0aW5nIFVSTDonLCBlcnJvci5tZXNzYWdlKVxuICB9XG59XG5cbi8vIGFjdGlvbuyXkCDrlLDrnbwgYmFzZVVybCDshKTsoJVcbmNvbnN0IGdldEJhc2VVcmwgPSAoYWN0aW9uKSA9PiB7XG4gIHN3aXRjaCAoYWN0aW9uKSB7XG4gICAgY2FzZSAnaG9tZU1lbnUnOlxuICAgICAgcmV0dXJuICdodHRwOi8vbG9jYWxob3N0OjkwMDEva3BjaG9tZSdcbiAgICBkZWZhdWx0OlxuICAgICAgdGhyb3cgbmV3IEVycm9yKGBVbmtub3duIG1lbnUgYWN0aW9uIGZvciBiYXNlVXJsOiAke2FjdGlvbn1gKVxuICB9XG59XG5cbi8vIOuhnOq3uOyVhOybgyDsspjrpqwg7ZWo7IiYXG5jb25zdCBoYW5kbGVMb2dvdXQgPSBhc3luYyAoKSA9PiB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaChBUElzLkxPR09VVCwge1xuICAgICAgbWV0aG9kOiAnUE9TVCcsXG4gICAgICBoZWFkZXJzOiB7XG4gICAgICAgICdDb250ZW50LVR5cGUnOiAnYXBwbGljYXRpb24veC13d3ctZm9ybS11cmxlbmNvZGVkJywgLy8g7JqU7LKtIOuNsOydtO2EsCDtmJXsi50g7KeA7KCVXG4gICAgICB9LFxuICAgICAgYm9keTogbmV3IFVSTFNlYXJjaFBhcmFtcyh7XG4gICAgICAgIHVzZXJuYW1lOiAnJywgLy8gU3ByaW5nIFNlY3VyaXR57JqpIOyCrOyaqeyekCDsnbTrpoQgKOuhnOq3uOyVhOybg+yXkOyEnOuKlCBudWxs66GcIOyghOuLrClcbiAgICAgICAgcGFzc3dvcmQ6ICcnLCAvLyBTcHJpbmcgU2VjdXJpdHnsmqkg67mE67CA67KI7Zi4ICjroZzqt7jslYTsm4Psl5DshJzripQgbnVsbOuhnCDsoITri6wpXG4gICAgICB9KS50b1N0cmluZygpLCAvLyBgcXMuc3RyaW5naWZ5YOyZgCDsnKDsgqztlZwg7J6R7JeFIOyImO2WiVxuICAgICAgY3JlZGVudGlhbHM6ICdpbmNsdWRlJywgLy8g7L+g7YKk7JmAIO2VqOq7mCDsmpTssq0g7KCE7IahXG4gICAgfSlcblxuICAgIGlmICghcmVzcG9uc2Uub2spIHtcbiAgICAgIC8vIEhUVFAg7IOB7YOcIOy9lOuTnOqwgCAyMDAtMjk56rCAIOyVhOuLiOuptCDshLjshZgg642w7J207YSwIOyCreygnCDtm4Qg66Gc6re47J247Jy866GcIOydtOuPmVxuICAgICAgY2xlYXJTZXNzaW9uQnlDb250ZXh0KHNlc3Npb25Db250ZXh0KVxuICAgICAgcmVzZXRMb2dpblN0YXR1cygpXG4gICAgICBjb25zdCBlcnJvclJlc3BvbnNlID0gYXdhaXQgcmVzcG9uc2UuanNvbigpXG4gICAgICBjb25zb2xlLmVycm9yKCdsb2dvdXQgZXJyb3I6JywgZXJyb3JSZXNwb25zZSlcbiAgICAgIGhhbmRsZUdvdG9Qcm9qZWN0KCdob21lTWVudScpXG4gICAgICByZXR1cm5cbiAgICB9XG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgaGFuZGxlRXJyb3IoZXJyb3IpIC8vIOyXkOufrCDsspjrpqwg7ZWo7IiYIO2YuOy2nFxuICB9XG5cbiAgY2xlYXJTZXNzaW9uQnlDb250ZXh0KHNlc3Npb25Db250ZXh0KVxuICByZXNldExvZ2luU3RhdHVzKClcbiAgRGlhbG9nLmNyZWF0ZSh7XG4gICAgdGl0bGU6ICfslYzrprwnLFxuICAgIG1lc3NhZ2U6ICfroZzqt7jslYTsm4Mg65CY7JeI7Iq164uI64ukLicsXG4gICAgb2s6IHtcbiAgICAgIGxhYmVsOiAn7ZmV7J24JyxcbiAgICAgIGNvbG9yOiAncHJpbWFyeScsXG4gICAgfSxcbiAgICBwZXJzaXN0ZW50OiB0cnVlLFxuICB9KVxuICBoYW5kbGVHb3RvUHJvamVjdCgnaG9tZU1lbnUnKVxufVxuXG4vLyDsmKTrpZgg66mU7Iuc7KeAIOy2nOugpVxuY29uc3QgaGFuZGxlRXJyb3IgPSAoZXJyb3IpID0+IHtcbiAgaWYgKGVycm9yLm1lc3NhZ2UgPT09ICdGYWlsZWQgdG8gZmV0Y2gnKSB7XG4gICAgbWVzc2FnZS52YWx1ZSA9IG1lc3NhZ2VDb21tb24uRVJSX05FVFdPUktcbiAgfSBlbHNlIHtcbiAgICBtZXNzYWdlLnZhbHVlID0gbWVzc2FnZUNvbW1vbi5FUlJfRVRDXG4gICAgY29uc29sZS5lcnJvcignQW4gZXJyb3Igb2NjdXJyZWQ6JywgZXJyb3IubWVzc2FnZSlcbiAgfVxufVxuXG4vL+ydtO2bhCDsgqzsmqntlaAgc2Vzc2lvbkNvbnRleHTrpbwg7KCA7J6l7ZWc64ukLlxub25CZWZvcmVNb3VudCgoKSA9PiB7XG4gIHNhdmVTZXNzaW9uQ29udGV4dChzZXNzaW9uQ29udGV4dClcbn0pXG5cbm9uTW91bnRlZChhc3luYyAoKSA9PiB7XG4gIC8vIFVSTOydmCDsv7zrpqwg66y47J6Q7Je0IOqwgOyguOyYpOq4sFxuICBjb25zdCBxdWVyeVN0cmluZyA9IHdpbmRvdy5sb2NhdGlvbi5zZWFyY2hcblxuICAvLyBVUkxTZWFyY2hQYXJhbXMg6rCd7LK0IOyDneyEsSDrsI8g7L+866asIO2MjOudvOuplO2EsCDstpTstpxcbiAgY29uc3QgcGFyYW1zID0gbmV3IFVSTFNlYXJjaFBhcmFtcyhxdWVyeVN0cmluZylcbiAgY29uc3QgYXV0aFRva2VuID0gcGFyYW1zLmdldCgnYXV0aFRva2VuJylcbiAgY29uc3QgcmVmcmVzaCA9IHBhcmFtcy5nZXQoJ3JlZnJlc2gnKVxuXG4gIGNvbnNvbGUubG9nKCdBY2Nlc3MgVG9rZW4gZnJvbSBxdWVyeSBzdHJpbmc6JywgYXV0aFRva2VuKVxuICBjb25zb2xlLmxvZygnUmVmcmVzaCBmcm9tIHF1ZXJ5IHN0cmluZzo6JywgcmVmcmVzaClcblxuICBpZiAoYXV0aFRva2VuICYmIHJlZnJlc2gpIHtcbiAgICBzYXZlU2Vzc2lvbkNvbnRleHQoc2Vzc2lvbkNvbnRleHQpXG4gICAgc2F2ZVNlc3Npb25EYXRhKHNlc3Npb25Db250ZXh0LCB7XG4gICAgICBhdXRoVG9rZW46IGF1dGhUb2tlbixcbiAgICAgIHJlZnJlc2g6IHJlZnJlc2gsXG4gICAgfSlcbiAgICBzZXRMb2dnZWRJbigpXG4gIH1cbn0pXG48L3NjcmlwdD5cbi5mdWxsLWhlaWdodCB7IGhlaWdodDogMTAwJTsgd2lkdGg6IDEwMCU7IH0gLmZ1bGwtaGVpZ2h0LXRyZWUgeyBoZWlnaHQ6IDEwMCU7IG92ZXJmbG93OiBhdXRvOyAvKlxu7Yq466asIOuplOuJtOqwgCDquLgg6rK97JqwIOyKpO2BrOuhpCDtl4jsmqkgKi8gfVxuPHN0eWxlIHNjb3BlZD48L3N0eWxlPlxuIl0sIm5hbWVzIjpbInN0b3AiLCJvZmZzZXQiLCJ2YWx1ZSIsImhlaWdodCIsIndpZHRoIiwibWV0YSIsIm5vZGUiLCJrZXkiLCJfY3JlYXRlQmxvY2siLCJfd2l0aEN0eCIsIl9jcmVhdGVWTm9kZSIsIl9jcmVhdGVUZXh0Vk5vZGUiLCJfb3BlbkJsb2NrIiwiX2NyZWF0ZUVsZW1lbnRCbG9jayIsIl90b0Rpc3BsYXlTdHJpbmciLCJfY3JlYXRlQ29tbWVudFZOb2RlIiwiX3dpdGhEaXJlY3RpdmVzIiwiX2NyZWF0ZUVsZW1lbnRWTm9kZSJdLCJtYXBwaW5ncyI6Ijs7O0FBS0EsTUFBQSxnQkFBZSxnQkFBZ0I7QUFBQSxFQUM3QixNQUFNO0FBQUEsRUFFTixPQUFPO0FBQUEsSUFDTCxRQUFRO0FBQUEsRUFDVDtBQUFBLEVBRUQsTUFBTyxPQUFPLEVBQUUsU0FBUztBQUN2QixVQUFNLFVBQVU7QUFBQSxNQUFTLE1BQ3ZCLCtCQUNHLE1BQU0sV0FBVyxPQUFPLGdCQUFnQjtBQUFBLElBQ2pEO0FBRUksV0FBTyxNQUFNLEVBQUUsT0FBTyxFQUFFLE9BQU8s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VTtBQUFBLGNBQ3RCLGNBQWEsT0FBYztBQUFBLGNBQzNCLGNBQWEsT0FBaUI7QUFBQTs7b0JBSkcsT0FBWSxZQUFBO0FBQUE7O1FBUXpDLGVBRVQsTUFNbUI7QUFBQSxVQU5uQkEsWUFNbUIsZ0JBQUEsTUFBQTtBQUFBLFlBdEQzQixTQUFBRCxRQWtEVSxNQUFtRDtBQUFBLGNBQW5EQyxZQUFtRCx3QkFBQSxFQUFyQyxnQkFBZSxPQUFrQixtQkFBQSxDQUFBO0FBQUEsY0FDekIsT0FBTyxXQUE3QkUsVUFBQSxHQUFBSixZQUVpQjtnQkFyRDNCLFNBQUFDLFFBb0RZLE1BQWlEO0FBQUEsa0JBQWpEQyxZQUFpRCxTQUFBLEVBQUEsTUFBQSxVQUFuQyxHQUFVO0FBQUEsb0JBcERwQyxTQUFBRCxRQW9EcUMsTUFBYTtBQUFBLHNCQXBEbERFLGdCQUFBRyxnQkFvRHdDLE9BQU8sT0FBQSxHQUFBLENBQUE7QUFBQTtvQkFwRC9DLEdBQUE7QUFBQTs7Z0JBQUEsR0FBQTtBQUFBLG9CQUFBQyxtQkFBQSxJQUFBLElBQUE7QUFBQTtZQUFBLEdBQUE7QUFBQTs7UUFBQSxHQUFBO0FBQUE7O0lBQUEsR0FBQTtBQUFBOzs7IiwieF9nb29nbGVfaWdub3JlTGlzdCI6WzAsMSwyLDMsNCw1LDYsNyw4LDksMTAsMTEsMTIsMTNdfQ==
