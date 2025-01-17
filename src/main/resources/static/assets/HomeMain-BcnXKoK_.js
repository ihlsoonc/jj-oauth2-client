import { c as createComponent, a as computed, h, b as hSlot, i as inject, e as emptyRenderFn, l as layoutKey, r as ref, w as watch, o as onBeforeUnmount, d as hUniqueSlot, g as getCurrentInstance, p as provide, f as pageContainerKey, j as createDirective, k as client, n as noop, m as leftClick, q as addEvt, s as preventDraggable, t as prevent, u as stop, v as position, x as cleanEvt, y as stopAndPrevent, z as useDarkProps, A as useDark, B as hDir, C as hMergeSlot, D as nextTick, E as scrollTargetProp, F as onMounted, G as getScrollTarget, H as listenOpts, I as getVerticalScrollPosition, J as getHorizontalScrollPosition, K as isRuntimeSsrPreHydration, L as getScrollbarWidth, M as reactive, N as onUnmounted, T as Transition, O as onBeforeUpdate, P as shouldIgnoreKey, Q as QSpinner, R as QIcon, S as QCheckbox, U as withDirectives, V as vShow, W as injectProp, _ as _export_sfc, X as openBlock, Y as createBlock, Z as useRouter, $ as onBeforeMount, a0 as resolveComponent, a1 as withCtx, a2 as Dialog, a3 as createVNode, a4 as QBtn, a5 as createTextVNode, a6 as createElementBlock, a7 as toDisplayString, a8 as createCommentVNode, a9 as createBaseVNode, aa as QCardSection } from "./index-BQNzZIgk.js";
import { Q as QResizeObserver, g as getModifierDirections, s as shouldStart } from "./touch-kvySXWlQ.js";
import { s as saveSessionContext, f as fetchSessionData, A as APIs, c as clearSessionByContext, m as messageCommon, Q as QBanner } from "./messageCommon-BpIt0ACQ.js";
import { c as clearSelection } from "./selection-GpupwicU.js";
import { n as navigate } from "./navigate-c_dnOBxK.js";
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
  __name: "TreeMenu",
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
        id: "menuNavigation",
        label: "메뉴 이동",
        children: [
          { id: "playerMenu", label: "국가대표관리시스템", disabled: !props.isLoggedIn },
          { id: "trainingMenu", label: "선수육성관리시스템", disabled: !props.isLoggedIn },
          { id: "operationMenu", label: "장애인체육단체운영관리시스템", disabled: false }
        ]
      },
      {
        id: "userManagement",
        label: "사용자 관리",
        children: [
          { id: "updateUser", label: "사용자 정보 수정", disabled: !props.isLoggedIn },
          { id: "changePassword", label: "비밀번호 변경 및 재설정", disabled: !props.isLoggedIn },
          { id: "registerUser", label: "사용자 등록", disabled: false }
        ]
      }
    ]);
    const updateMenuTree = () => {
      menuTree.value.forEach((node) => {
        if (node.children) {
          node.children.forEach((child) => {
            if (child.id === "registerUser") {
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
      console.log("--- 메뉴 이동 ", action);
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
const TreeMenu = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__file", "TreeMenu.vue"]]);
const sessionContext = "kpc";
const _sfc_main = {
  __name: "HomeMain",
  setup(__props, { expose: __expose }) {
    __expose();
    const splitterPosition = ref(18);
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
      localSessionData = fetchSessionData(sessionContext, ["authToken", "username", "refresh"]);
      const authToken = localSessionData.authToken;
      const refresh = localSessionData.refresh;
      const baseUrl = getBaseUrl(action);
      if (!authToken) {
        console.log("Access 토큰 정보가 없습니다. 다시 로그인하세요.");
      }
      if (!refresh) {
        console.log("Refresh 토큰 정보가 없습니다. 다시 로그인하세요.");
      }
      try {
        const url = `${baseUrl}/?authToken=${encodeURIComponent(authToken)}&refresh=${encodeURIComponent(refresh)}`;
        console.log("----- home url to go :", url);
        window.location.href = url;
      } catch (error) {
        console.error("Error generating URL:", error.message);
      }
    };
    const getBaseUrl = (action) => {
      switch (action) {
        case "playerMenu":
          return "http://localhost:9001/kpcplayer";
        case "trainingMenu":
          return "http://localhost:9001/kpctraining";
        case "operationMenu":
          return "http://localhost:9001/kpcoperation";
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
          const errorResponse = await response.json();
          console.error("logout error:", errorResponse);
          clearSessionByContext(sessionContext);
          resetLoginStatus();
          handleNavigate("login");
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
      handleNavigate("home");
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
    onMounted(() => {
      localSessionData = fetchSessionData(sessionContext, ["authToken", "telno", "username", "refresh"]);
      if (localSessionData.authToken) {
        setLoggedIn();
      } else {
        resetLoginStatus();
      }
      handleNavigate("home");
    });
    const __returned__ = { splitterPosition, router, sessionContext, get localSessionData() {
      return localSessionData;
    }, set localSessionData(v) {
      localSessionData = v;
    }, message, isLoggedIn, username, showTreeMenu, toggleDrawer, handleUpdateStatus, resetLoginStatus, setLoggedIn, handleNavigate, handleGotoProject, getBaseUrl, handleLogout, handleError, ref, onMounted, onBeforeMount, get useRouter() {
      return useRouter;
    }, get Dialog() {
      return Dialog;
    }, TreeMenu, get navigate() {
      return navigate;
    }, get APIs() {
      return APIs;
    }, get clearSessionByContext() {
      return clearSessionByContext;
    }, get fetchSessionData() {
      return fetchSessionData;
    }, get saveSessionContext() {
      return saveSessionContext;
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
                  _cache[4] || (_cache[4] = createTextVNode(" 선수관리 시스템 홈 ")),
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
                  !$setup.isLoggedIn ? (openBlock(), createBlock(QBtn, {
                    key: 0,
                    flat: "",
                    round: "",
                    dense: "",
                    label: "로그인",
                    style: { "min-width": "80px", "white-space": "nowrap" },
                    onClick: _cache[1] || (_cache[1] = ($event) => $setup.handleNavigate("login"))
                  })) : createCommentVNode("", true),
                  $setup.isLoggedIn ? (openBlock(), createBlock(QBtn, {
                    key: 1,
                    flat: "",
                    round: "",
                    dense: "",
                    label: "로그아웃",
                    icon: "logout",
                    style: { "min-width": "100px", "white-space": "nowrap" },
                    onClick: _cache[2] || (_cache[2] = ($event) => $setup.handleNavigate("logout"))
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
        "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.splitterPosition = $event),
        limits: [15, 50],
        vertical: ""
      }, {
        before: withCtx(() => [
          withDirectives(createBaseVNode("div", _hoisted_2, [
            createVNode($setup["TreeMenu"], {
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
const HomeMain = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__file", "HomeMain.vue"]]);
export {
  HomeMain as default
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiSG9tZU1haW4tQmNuWEtvS18uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvdG9vbGJhci9RVG9vbGJhclRpdGxlLmpzIiwiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvY29tcG9uZW50cy9idG4tZ3JvdXAvUUJ0bkdyb3VwLmpzIiwiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvY29tcG9uZW50cy90b29sYmFyL1FUb29sYmFyLmpzIiwiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvY29tcG9uZW50cy9oZWFkZXIvUUhlYWRlci5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvcGFnZS9RUGFnZUNvbnRhaW5lci5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2RpcmVjdGl2ZXMvdG91Y2gtcGFuL1RvdWNoUGFuLmpzIiwiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvY29tcG9uZW50cy9zcGxpdHRlci9RU3BsaXR0ZXIuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb25lbnRzL3Njcm9sbC1vYnNlcnZlci9RU2Nyb2xsT2JzZXJ2ZXIuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb25lbnRzL2xheW91dC9RTGF5b3V0LmpzIiwiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvY29tcG9uZW50cy9zbGlkZS10cmFuc2l0aW9uL1FTbGlkZVRyYW5zaXRpb24uanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb25lbnRzL3RyZWUvUVRyZWUuanMiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9UcmVlTWVudS52dWUiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9Ib21lTWFpbi52dWUiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgaCwgY29tcHV0ZWQgfSBmcm9tICd2dWUnXG5cbmltcG9ydCB7IGNyZWF0ZUNvbXBvbmVudCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuY3JlYXRlL2NyZWF0ZS5qcydcbmltcG9ydCB7IGhTbG90IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5yZW5kZXIvcmVuZGVyLmpzJ1xuXG5leHBvcnQgZGVmYXVsdCBjcmVhdGVDb21wb25lbnQoe1xuICBuYW1lOiAnUVRvb2xiYXJUaXRsZScsXG5cbiAgcHJvcHM6IHtcbiAgICBzaHJpbms6IEJvb2xlYW5cbiAgfSxcblxuICBzZXR1cCAocHJvcHMsIHsgc2xvdHMgfSkge1xuICAgIGNvbnN0IGNsYXNzZXMgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgJ3EtdG9vbGJhcl9fdGl0bGUgZWxsaXBzaXMnXG4gICAgICArIChwcm9wcy5zaHJpbmsgPT09IHRydWUgPyAnIGNvbC1zaHJpbmsnIDogJycpXG4gICAgKVxuXG4gICAgcmV0dXJuICgpID0+IGgoJ2RpdicsIHsgY2xhc3M6IGNsYXNzZXMudmFsdWUgfSwgaFNsb3Qoc2xvdHMuZGVmYXVsdCkpXG4gIH1cbn0pXG4iLCJpbXBvcnQgeyBoLCBjb21wdXRlZCB9IGZyb20gJ3Z1ZSdcblxuaW1wb3J0IHsgY3JlYXRlQ29tcG9uZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuaW1wb3J0IHsgaFNsb3QgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnJlbmRlci9yZW5kZXIuanMnXG5cbmV4cG9ydCBkZWZhdWx0IGNyZWF0ZUNvbXBvbmVudCh7XG4gIG5hbWU6ICdRQnRuR3JvdXAnLFxuXG4gIHByb3BzOiB7XG4gICAgdW5lbGV2YXRlZDogQm9vbGVhbixcbiAgICBvdXRsaW5lOiBCb29sZWFuLFxuICAgIGZsYXQ6IEJvb2xlYW4sXG4gICAgcm91bmRlZDogQm9vbGVhbixcbiAgICBzcXVhcmU6IEJvb2xlYW4sXG4gICAgcHVzaDogQm9vbGVhbixcbiAgICBzdHJldGNoOiBCb29sZWFuLFxuICAgIGdsb3NzeTogQm9vbGVhbixcbiAgICBzcHJlYWQ6IEJvb2xlYW5cbiAgfSxcblxuICBzZXR1cCAocHJvcHMsIHsgc2xvdHMgfSkge1xuICAgIGNvbnN0IGNsYXNzZXMgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBjb25zdCBjbHMgPSBbICd1bmVsZXZhdGVkJywgJ291dGxpbmUnLCAnZmxhdCcsICdyb3VuZGVkJywgJ3NxdWFyZScsICdwdXNoJywgJ3N0cmV0Y2gnLCAnZ2xvc3N5JyBdXG4gICAgICAgIC5maWx0ZXIodCA9PiBwcm9wc1sgdCBdID09PSB0cnVlKVxuICAgICAgICAubWFwKHQgPT4gYHEtYnRuLWdyb3VwLS0keyB0IH1gKS5qb2luKCcgJylcblxuICAgICAgcmV0dXJuIGBxLWJ0bi1ncm91cCByb3cgbm8td3JhcCR7IGNscy5sZW5ndGggIT09IDAgPyAnICcgKyBjbHMgOiAnJyB9YFxuICAgICAgICArIChwcm9wcy5zcHJlYWQgPT09IHRydWUgPyAnIHEtYnRuLWdyb3VwLS1zcHJlYWQnIDogJyBpbmxpbmUnKVxuICAgIH0pXG5cbiAgICByZXR1cm4gKCkgPT4gaCgnZGl2JywgeyBjbGFzczogY2xhc3Nlcy52YWx1ZSB9LCBoU2xvdChzbG90cy5kZWZhdWx0KSlcbiAgfVxufSlcbiIsImltcG9ydCB7IGgsIGNvbXB1dGVkIH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgeyBjcmVhdGVDb21wb25lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmNyZWF0ZS9jcmVhdGUuanMnXG5pbXBvcnQgeyBoU2xvdCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUucmVuZGVyL3JlbmRlci5qcydcblxuZXhwb3J0IGRlZmF1bHQgY3JlYXRlQ29tcG9uZW50KHtcbiAgbmFtZTogJ1FUb29sYmFyJyxcblxuICBwcm9wczoge1xuICAgIGluc2V0OiBCb29sZWFuXG4gIH0sXG5cbiAgc2V0dXAgKHByb3BzLCB7IHNsb3RzIH0pIHtcbiAgICBjb25zdCBjbGFzc2VzID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgICdxLXRvb2xiYXIgcm93IG5vLXdyYXAgaXRlbXMtY2VudGVyJ1xuICAgICAgKyAocHJvcHMuaW5zZXQgPT09IHRydWUgPyAnIHEtdG9vbGJhci0taW5zZXQnIDogJycpXG4gICAgKVxuXG4gICAgcmV0dXJuICgpID0+IGgoJ2RpdicsIHsgY2xhc3M6IGNsYXNzZXMudmFsdWUsIHJvbGU6ICd0b29sYmFyJyB9LCBoU2xvdChzbG90cy5kZWZhdWx0KSlcbiAgfVxufSlcbiIsImltcG9ydCB7IGgsIHJlZiwgY29tcHV0ZWQsIHdhdGNoLCBvbkJlZm9yZVVubW91bnQsIGluamVjdCwgZ2V0Q3VycmVudEluc3RhbmNlIH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgUVJlc2l6ZU9ic2VydmVyIGZyb20gJy4uL3Jlc2l6ZS1vYnNlcnZlci9RUmVzaXplT2JzZXJ2ZXIuanMnXG5cbmltcG9ydCB7IGNyZWF0ZUNvbXBvbmVudCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuY3JlYXRlL2NyZWF0ZS5qcydcbmltcG9ydCB7IGhVbmlxdWVTbG90IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5yZW5kZXIvcmVuZGVyLmpzJ1xuaW1wb3J0IHsgbGF5b3V0S2V5LCBlbXB0eVJlbmRlckZuIH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5zeW1ib2xzL3N5bWJvbHMuanMnXG5cbmV4cG9ydCBkZWZhdWx0IGNyZWF0ZUNvbXBvbmVudCh7XG4gIG5hbWU6ICdRSGVhZGVyJyxcblxuICBwcm9wczoge1xuICAgIG1vZGVsVmFsdWU6IHtcbiAgICAgIHR5cGU6IEJvb2xlYW4sXG4gICAgICBkZWZhdWx0OiB0cnVlXG4gICAgfSxcbiAgICByZXZlYWw6IEJvb2xlYW4sXG4gICAgcmV2ZWFsT2Zmc2V0OiB7XG4gICAgICB0eXBlOiBOdW1iZXIsXG4gICAgICBkZWZhdWx0OiAyNTBcbiAgICB9LFxuICAgIGJvcmRlcmVkOiBCb29sZWFuLFxuICAgIGVsZXZhdGVkOiBCb29sZWFuLFxuXG4gICAgaGVpZ2h0SGludDoge1xuICAgICAgdHlwZTogWyBTdHJpbmcsIE51bWJlciBdLFxuICAgICAgZGVmYXVsdDogNTBcbiAgICB9XG4gIH0sXG5cbiAgZW1pdHM6IFsgJ3JldmVhbCcsICdmb2N1c2luJyBdLFxuXG4gIHNldHVwIChwcm9wcywgeyBzbG90cywgZW1pdCB9KSB7XG4gICAgY29uc3QgeyBwcm94eTogeyAkcSB9IH0gPSBnZXRDdXJyZW50SW5zdGFuY2UoKVxuXG4gICAgY29uc3QgJGxheW91dCA9IGluamVjdChsYXlvdXRLZXksIGVtcHR5UmVuZGVyRm4pXG4gICAgaWYgKCRsYXlvdXQgPT09IGVtcHR5UmVuZGVyRm4pIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1FIZWFkZXIgbmVlZHMgdG8gYmUgY2hpbGQgb2YgUUxheW91dCcpXG4gICAgICByZXR1cm4gZW1wdHlSZW5kZXJGblxuICAgIH1cblxuICAgIGNvbnN0IHNpemUgPSByZWYocGFyc2VJbnQocHJvcHMuaGVpZ2h0SGludCwgMTApKVxuICAgIGNvbnN0IHJldmVhbGVkID0gcmVmKHRydWUpXG5cbiAgICBjb25zdCBmaXhlZCA9IGNvbXB1dGVkKCgpID0+XG4gICAgICBwcm9wcy5yZXZlYWwgPT09IHRydWVcbiAgICAgIHx8ICRsYXlvdXQudmlldy52YWx1ZS5pbmRleE9mKCdIJykgIT09IC0xXG4gICAgICB8fCAoJHEucGxhdGZvcm0uaXMuaW9zICYmICRsYXlvdXQuaXNDb250YWluZXIudmFsdWUgPT09IHRydWUpXG4gICAgKVxuXG4gICAgY29uc3Qgb2Zmc2V0ID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgaWYgKHByb3BzLm1vZGVsVmFsdWUgIT09IHRydWUpIHtcbiAgICAgICAgcmV0dXJuIDBcbiAgICAgIH1cbiAgICAgIGlmIChmaXhlZC52YWx1ZSA9PT0gdHJ1ZSkge1xuICAgICAgICByZXR1cm4gcmV2ZWFsZWQudmFsdWUgPT09IHRydWUgPyBzaXplLnZhbHVlIDogMFxuICAgICAgfVxuICAgICAgY29uc3Qgb2Zmc2V0ID0gc2l6ZS52YWx1ZSAtICRsYXlvdXQuc2Nyb2xsLnZhbHVlLnBvc2l0aW9uXG4gICAgICByZXR1cm4gb2Zmc2V0ID4gMCA/IG9mZnNldCA6IDBcbiAgICB9KVxuXG4gICAgY29uc3QgaGlkZGVuID0gY29tcHV0ZWQoKCkgPT4gcHJvcHMubW9kZWxWYWx1ZSAhPT0gdHJ1ZVxuICAgICAgfHwgKGZpeGVkLnZhbHVlID09PSB0cnVlICYmIHJldmVhbGVkLnZhbHVlICE9PSB0cnVlKVxuICAgIClcblxuICAgIGNvbnN0IHJldmVhbE9uRm9jdXMgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgcHJvcHMubW9kZWxWYWx1ZSA9PT0gdHJ1ZSAmJiBoaWRkZW4udmFsdWUgPT09IHRydWUgJiYgcHJvcHMucmV2ZWFsID09PSB0cnVlXG4gICAgKVxuXG4gICAgY29uc3QgY2xhc3NlcyA9IGNvbXB1dGVkKCgpID0+XG4gICAgICAncS1oZWFkZXIgcS1sYXlvdXRfX3NlY3Rpb24tLW1hcmdpbmFsICdcbiAgICAgICsgKGZpeGVkLnZhbHVlID09PSB0cnVlID8gJ2ZpeGVkJyA6ICdhYnNvbHV0ZScpICsgJy10b3AnXG4gICAgICArIChwcm9wcy5ib3JkZXJlZCA9PT0gdHJ1ZSA/ICcgcS1oZWFkZXItLWJvcmRlcmVkJyA6ICcnKVxuICAgICAgKyAoaGlkZGVuLnZhbHVlID09PSB0cnVlID8gJyBxLWhlYWRlci0taGlkZGVuJyA6ICcnKVxuICAgICAgKyAocHJvcHMubW9kZWxWYWx1ZSAhPT0gdHJ1ZSA/ICcgcS1sYXlvdXQtLXByZXZlbnQtZm9jdXMnIDogJycpXG4gICAgKVxuXG4gICAgY29uc3Qgc3R5bGUgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBjb25zdFxuICAgICAgICB2aWV3ID0gJGxheW91dC5yb3dzLnZhbHVlLnRvcCxcbiAgICAgICAgY3NzID0ge31cblxuICAgICAgaWYgKHZpZXdbIDAgXSA9PT0gJ2wnICYmICRsYXlvdXQubGVmdC5zcGFjZSA9PT0gdHJ1ZSkge1xuICAgICAgICBjc3NbICRxLmxhbmcucnRsID09PSB0cnVlID8gJ3JpZ2h0JyA6ICdsZWZ0JyBdID0gYCR7ICRsYXlvdXQubGVmdC5zaXplIH1weGBcbiAgICAgIH1cbiAgICAgIGlmICh2aWV3WyAyIF0gPT09ICdyJyAmJiAkbGF5b3V0LnJpZ2h0LnNwYWNlID09PSB0cnVlKSB7XG4gICAgICAgIGNzc1sgJHEubGFuZy5ydGwgPT09IHRydWUgPyAnbGVmdCcgOiAncmlnaHQnIF0gPSBgJHsgJGxheW91dC5yaWdodC5zaXplIH1weGBcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIGNzc1xuICAgIH0pXG5cbiAgICBmdW5jdGlvbiB1cGRhdGVMYXlvdXQgKHByb3AsIHZhbCkge1xuICAgICAgJGxheW91dC51cGRhdGUoJ2hlYWRlcicsIHByb3AsIHZhbClcbiAgICB9XG5cbiAgICBmdW5jdGlvbiB1cGRhdGVMb2NhbCAocHJvcCwgdmFsKSB7XG4gICAgICBpZiAocHJvcC52YWx1ZSAhPT0gdmFsKSB7XG4gICAgICAgIHByb3AudmFsdWUgPSB2YWxcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvblJlc2l6ZSAoeyBoZWlnaHQgfSkge1xuICAgICAgdXBkYXRlTG9jYWwoc2l6ZSwgaGVpZ2h0KVxuICAgICAgdXBkYXRlTGF5b3V0KCdzaXplJywgaGVpZ2h0KVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIG9uRm9jdXNpbiAoZXZ0KSB7XG4gICAgICBpZiAocmV2ZWFsT25Gb2N1cy52YWx1ZSA9PT0gdHJ1ZSkge1xuICAgICAgICB1cGRhdGVMb2NhbChyZXZlYWxlZCwgdHJ1ZSlcbiAgICAgIH1cblxuICAgICAgZW1pdCgnZm9jdXNpbicsIGV2dClcbiAgICB9XG5cbiAgICB3YXRjaCgoKSA9PiBwcm9wcy5tb2RlbFZhbHVlLCB2YWwgPT4ge1xuICAgICAgdXBkYXRlTGF5b3V0KCdzcGFjZScsIHZhbClcbiAgICAgIHVwZGF0ZUxvY2FsKHJldmVhbGVkLCB0cnVlKVxuICAgICAgJGxheW91dC5hbmltYXRlKClcbiAgICB9KVxuXG4gICAgd2F0Y2gob2Zmc2V0LCB2YWwgPT4ge1xuICAgICAgdXBkYXRlTGF5b3V0KCdvZmZzZXQnLCB2YWwpXG4gICAgfSlcblxuICAgIHdhdGNoKCgpID0+IHByb3BzLnJldmVhbCwgdmFsID0+IHtcbiAgICAgIHZhbCA9PT0gZmFsc2UgJiYgdXBkYXRlTG9jYWwocmV2ZWFsZWQsIHByb3BzLm1vZGVsVmFsdWUpXG4gICAgfSlcblxuICAgIHdhdGNoKHJldmVhbGVkLCB2YWwgPT4ge1xuICAgICAgJGxheW91dC5hbmltYXRlKClcbiAgICAgIGVtaXQoJ3JldmVhbCcsIHZhbClcbiAgICB9KVxuXG4gICAgd2F0Y2goJGxheW91dC5zY3JvbGwsIHNjcm9sbCA9PiB7XG4gICAgICBwcm9wcy5yZXZlYWwgPT09IHRydWUgJiYgdXBkYXRlTG9jYWwocmV2ZWFsZWQsXG4gICAgICAgIHNjcm9sbC5kaXJlY3Rpb24gPT09ICd1cCdcbiAgICAgICAgfHwgc2Nyb2xsLnBvc2l0aW9uIDw9IHByb3BzLnJldmVhbE9mZnNldFxuICAgICAgICB8fCBzY3JvbGwucG9zaXRpb24gLSBzY3JvbGwuaW5mbGVjdGlvblBvaW50IDwgMTAwXG4gICAgICApXG4gICAgfSlcblxuICAgIGNvbnN0IGluc3RhbmNlID0ge31cblxuICAgICRsYXlvdXQuaW5zdGFuY2VzLmhlYWRlciA9IGluc3RhbmNlXG4gICAgcHJvcHMubW9kZWxWYWx1ZSA9PT0gdHJ1ZSAmJiB1cGRhdGVMYXlvdXQoJ3NpemUnLCBzaXplLnZhbHVlKVxuICAgIHVwZGF0ZUxheW91dCgnc3BhY2UnLCBwcm9wcy5tb2RlbFZhbHVlKVxuICAgIHVwZGF0ZUxheW91dCgnb2Zmc2V0Jywgb2Zmc2V0LnZhbHVlKVxuXG4gICAgb25CZWZvcmVVbm1vdW50KCgpID0+IHtcbiAgICAgIGlmICgkbGF5b3V0Lmluc3RhbmNlcy5oZWFkZXIgPT09IGluc3RhbmNlKSB7XG4gICAgICAgICRsYXlvdXQuaW5zdGFuY2VzLmhlYWRlciA9IHZvaWQgMFxuICAgICAgICB1cGRhdGVMYXlvdXQoJ3NpemUnLCAwKVxuICAgICAgICB1cGRhdGVMYXlvdXQoJ29mZnNldCcsIDApXG4gICAgICAgIHVwZGF0ZUxheW91dCgnc3BhY2UnLCBmYWxzZSlcbiAgICAgIH1cbiAgICB9KVxuXG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIGNvbnN0IGNoaWxkID0gaFVuaXF1ZVNsb3Qoc2xvdHMuZGVmYXVsdCwgW10pXG5cbiAgICAgIHByb3BzLmVsZXZhdGVkID09PSB0cnVlICYmIGNoaWxkLnB1c2goXG4gICAgICAgIGgoJ2RpdicsIHtcbiAgICAgICAgICBjbGFzczogJ3EtbGF5b3V0X19zaGFkb3cgYWJzb2x1dGUtZnVsbCBvdmVyZmxvdy1oaWRkZW4gbm8tcG9pbnRlci1ldmVudHMnXG4gICAgICAgIH0pXG4gICAgICApXG5cbiAgICAgIGNoaWxkLnB1c2goXG4gICAgICAgIGgoUVJlc2l6ZU9ic2VydmVyLCB7XG4gICAgICAgICAgZGVib3VuY2U6IDAsXG4gICAgICAgICAgb25SZXNpemVcbiAgICAgICAgfSlcbiAgICAgIClcblxuICAgICAgcmV0dXJuIGgoJ2hlYWRlcicsIHtcbiAgICAgICAgY2xhc3M6IGNsYXNzZXMudmFsdWUsXG4gICAgICAgIHN0eWxlOiBzdHlsZS52YWx1ZSxcbiAgICAgICAgb25Gb2N1c2luXG4gICAgICB9LCBjaGlsZClcbiAgICB9XG4gIH1cbn0pXG4iLCJpbXBvcnQgeyBoLCBjb21wdXRlZCwgcHJvdmlkZSwgaW5qZWN0LCBnZXRDdXJyZW50SW5zdGFuY2UgfSBmcm9tICd2dWUnXG5cbmltcG9ydCB7IGNyZWF0ZUNvbXBvbmVudCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuY3JlYXRlL2NyZWF0ZS5qcydcbmltcG9ydCB7IGhTbG90IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5yZW5kZXIvcmVuZGVyLmpzJ1xuaW1wb3J0IHsgcGFnZUNvbnRhaW5lcktleSwgbGF5b3V0S2V5LCBlbXB0eVJlbmRlckZuIH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5zeW1ib2xzL3N5bWJvbHMuanMnXG5cbmV4cG9ydCBkZWZhdWx0IGNyZWF0ZUNvbXBvbmVudCh7XG4gIG5hbWU6ICdRUGFnZUNvbnRhaW5lcicsXG5cbiAgc2V0dXAgKF8sIHsgc2xvdHMgfSkge1xuICAgIGNvbnN0IHsgcHJveHk6IHsgJHEgfSB9ID0gZ2V0Q3VycmVudEluc3RhbmNlKClcblxuICAgIGNvbnN0ICRsYXlvdXQgPSBpbmplY3QobGF5b3V0S2V5LCBlbXB0eVJlbmRlckZuKVxuICAgIGlmICgkbGF5b3V0ID09PSBlbXB0eVJlbmRlckZuKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdRUGFnZUNvbnRhaW5lciBuZWVkcyB0byBiZSBjaGlsZCBvZiBRTGF5b3V0JylcbiAgICAgIHJldHVybiBlbXB0eVJlbmRlckZuXG4gICAgfVxuXG4gICAgcHJvdmlkZShwYWdlQ29udGFpbmVyS2V5LCB0cnVlKVxuXG4gICAgY29uc3Qgc3R5bGUgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBjb25zdCBjc3MgPSB7fVxuXG4gICAgICBpZiAoJGxheW91dC5oZWFkZXIuc3BhY2UgPT09IHRydWUpIHtcbiAgICAgICAgY3NzLnBhZGRpbmdUb3AgPSBgJHsgJGxheW91dC5oZWFkZXIuc2l6ZSB9cHhgXG4gICAgICB9XG4gICAgICBpZiAoJGxheW91dC5yaWdodC5zcGFjZSA9PT0gdHJ1ZSkge1xuICAgICAgICBjc3NbIGBwYWRkaW5nJHsgJHEubGFuZy5ydGwgPT09IHRydWUgPyAnTGVmdCcgOiAnUmlnaHQnIH1gIF0gPSBgJHsgJGxheW91dC5yaWdodC5zaXplIH1weGBcbiAgICAgIH1cbiAgICAgIGlmICgkbGF5b3V0LmZvb3Rlci5zcGFjZSA9PT0gdHJ1ZSkge1xuICAgICAgICBjc3MucGFkZGluZ0JvdHRvbSA9IGAkeyAkbGF5b3V0LmZvb3Rlci5zaXplIH1weGBcbiAgICAgIH1cbiAgICAgIGlmICgkbGF5b3V0LmxlZnQuc3BhY2UgPT09IHRydWUpIHtcbiAgICAgICAgY3NzWyBgcGFkZGluZyR7ICRxLmxhbmcucnRsID09PSB0cnVlID8gJ1JpZ2h0JyA6ICdMZWZ0JyB9YCBdID0gYCR7ICRsYXlvdXQubGVmdC5zaXplIH1weGBcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIGNzc1xuICAgIH0pXG5cbiAgICByZXR1cm4gKCkgPT4gaCgnZGl2Jywge1xuICAgICAgY2xhc3M6ICdxLXBhZ2UtY29udGFpbmVyJyxcbiAgICAgIHN0eWxlOiBzdHlsZS52YWx1ZVxuICAgIH0sIGhTbG90KHNsb3RzLmRlZmF1bHQpKVxuICB9XG59KVxuIiwiaW1wb3J0IHsgY2xpZW50IH0gZnJvbSAnLi4vLi4vcGx1Z2lucy9wbGF0Zm9ybS9QbGF0Zm9ybS5qcydcblxuaW1wb3J0IHsgY3JlYXRlRGlyZWN0aXZlIH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuaW1wb3J0IHsgZ2V0TW9kaWZpZXJEaXJlY3Rpb25zLCBzaG91bGRTdGFydCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUudG91Y2gvdG91Y2guanMnXG5pbXBvcnQgeyBhZGRFdnQsIGNsZWFuRXZ0LCBwb3NpdGlvbiwgbGVmdENsaWNrLCBwcmV2ZW50LCBzdG9wLCBzdG9wQW5kUHJldmVudCwgcHJldmVudERyYWdnYWJsZSwgbm9vcCB9IGZyb20gJy4uLy4uL3V0aWxzL2V2ZW50L2V2ZW50LmpzJ1xuaW1wb3J0IHsgY2xlYXJTZWxlY3Rpb24gfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnNlbGVjdGlvbi9zZWxlY3Rpb24uanMnXG5pbXBvcnQgZ2V0U1NSUHJvcHMgZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5ub29wLXNzci1kaXJlY3RpdmUtdHJhbnNmb3JtL25vb3Atc3NyLWRpcmVjdGl2ZS10cmFuc2Zvcm0uanMnXG5cbmZ1bmN0aW9uIGdldENoYW5nZXMgKGV2dCwgY3R4LCBpc0ZpbmFsKSB7XG4gIGNvbnN0IHBvcyA9IHBvc2l0aW9uKGV2dClcbiAgbGV0XG4gICAgZGlyLFxuICAgIGRpc3RYID0gcG9zLmxlZnQgLSBjdHguZXZlbnQueCxcbiAgICBkaXN0WSA9IHBvcy50b3AgLSBjdHguZXZlbnQueSxcbiAgICBhYnNYID0gTWF0aC5hYnMoZGlzdFgpLFxuICAgIGFic1kgPSBNYXRoLmFicyhkaXN0WSlcblxuICBjb25zdCBkaXJlY3Rpb24gPSBjdHguZGlyZWN0aW9uXG5cbiAgaWYgKGRpcmVjdGlvbi5ob3Jpem9udGFsID09PSB0cnVlICYmIGRpcmVjdGlvbi52ZXJ0aWNhbCAhPT0gdHJ1ZSkge1xuICAgIGRpciA9IGRpc3RYIDwgMCA/ICdsZWZ0JyA6ICdyaWdodCdcbiAgfVxuICBlbHNlIGlmIChkaXJlY3Rpb24uaG9yaXpvbnRhbCAhPT0gdHJ1ZSAmJiBkaXJlY3Rpb24udmVydGljYWwgPT09IHRydWUpIHtcbiAgICBkaXIgPSBkaXN0WSA8IDAgPyAndXAnIDogJ2Rvd24nXG4gIH1cbiAgZWxzZSBpZiAoZGlyZWN0aW9uLnVwID09PSB0cnVlICYmIGRpc3RZIDwgMCkge1xuICAgIGRpciA9ICd1cCdcbiAgICBpZiAoYWJzWCA+IGFic1kpIHtcbiAgICAgIGlmIChkaXJlY3Rpb24ubGVmdCA9PT0gdHJ1ZSAmJiBkaXN0WCA8IDApIHtcbiAgICAgICAgZGlyID0gJ2xlZnQnXG4gICAgICB9XG4gICAgICBlbHNlIGlmIChkaXJlY3Rpb24ucmlnaHQgPT09IHRydWUgJiYgZGlzdFggPiAwKSB7XG4gICAgICAgIGRpciA9ICdyaWdodCdcbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgZWxzZSBpZiAoZGlyZWN0aW9uLmRvd24gPT09IHRydWUgJiYgZGlzdFkgPiAwKSB7XG4gICAgZGlyID0gJ2Rvd24nXG4gICAgaWYgKGFic1ggPiBhYnNZKSB7XG4gICAgICBpZiAoZGlyZWN0aW9uLmxlZnQgPT09IHRydWUgJiYgZGlzdFggPCAwKSB7XG4gICAgICAgIGRpciA9ICdsZWZ0J1xuICAgICAgfVxuICAgICAgZWxzZSBpZiAoZGlyZWN0aW9uLnJpZ2h0ID09PSB0cnVlICYmIGRpc3RYID4gMCkge1xuICAgICAgICBkaXIgPSAncmlnaHQnXG4gICAgICB9XG4gICAgfVxuICB9XG4gIGVsc2UgaWYgKGRpcmVjdGlvbi5sZWZ0ID09PSB0cnVlICYmIGRpc3RYIDwgMCkge1xuICAgIGRpciA9ICdsZWZ0J1xuICAgIGlmIChhYnNYIDwgYWJzWSkge1xuICAgICAgaWYgKGRpcmVjdGlvbi51cCA9PT0gdHJ1ZSAmJiBkaXN0WSA8IDApIHtcbiAgICAgICAgZGlyID0gJ3VwJ1xuICAgICAgfVxuICAgICAgZWxzZSBpZiAoZGlyZWN0aW9uLmRvd24gPT09IHRydWUgJiYgZGlzdFkgPiAwKSB7XG4gICAgICAgIGRpciA9ICdkb3duJ1xuICAgICAgfVxuICAgIH1cbiAgfVxuICBlbHNlIGlmIChkaXJlY3Rpb24ucmlnaHQgPT09IHRydWUgJiYgZGlzdFggPiAwKSB7XG4gICAgZGlyID0gJ3JpZ2h0J1xuICAgIGlmIChhYnNYIDwgYWJzWSkge1xuICAgICAgaWYgKGRpcmVjdGlvbi51cCA9PT0gdHJ1ZSAmJiBkaXN0WSA8IDApIHtcbiAgICAgICAgZGlyID0gJ3VwJ1xuICAgICAgfVxuICAgICAgZWxzZSBpZiAoZGlyZWN0aW9uLmRvd24gPT09IHRydWUgJiYgZGlzdFkgPiAwKSB7XG4gICAgICAgIGRpciA9ICdkb3duJ1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGxldCBzeW50aGV0aWMgPSBmYWxzZVxuXG4gIGlmIChkaXIgPT09IHZvaWQgMCAmJiBpc0ZpbmFsID09PSBmYWxzZSkge1xuICAgIGlmIChjdHguZXZlbnQuaXNGaXJzdCA9PT0gdHJ1ZSB8fCBjdHguZXZlbnQubGFzdERpciA9PT0gdm9pZCAwKSB7XG4gICAgICByZXR1cm4ge31cbiAgICB9XG5cbiAgICBkaXIgPSBjdHguZXZlbnQubGFzdERpclxuICAgIHN5bnRoZXRpYyA9IHRydWVcblxuICAgIGlmIChkaXIgPT09ICdsZWZ0JyB8fCBkaXIgPT09ICdyaWdodCcpIHtcbiAgICAgIHBvcy5sZWZ0IC09IGRpc3RYXG4gICAgICBhYnNYID0gMFxuICAgICAgZGlzdFggPSAwXG4gICAgfVxuICAgIGVsc2Uge1xuICAgICAgcG9zLnRvcCAtPSBkaXN0WVxuICAgICAgYWJzWSA9IDBcbiAgICAgIGRpc3RZID0gMFxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB7XG4gICAgc3ludGhldGljLFxuICAgIHBheWxvYWQ6IHtcbiAgICAgIGV2dCxcbiAgICAgIHRvdWNoOiBjdHguZXZlbnQubW91c2UgIT09IHRydWUsXG4gICAgICBtb3VzZTogY3R4LmV2ZW50Lm1vdXNlID09PSB0cnVlLFxuICAgICAgcG9zaXRpb246IHBvcyxcbiAgICAgIGRpcmVjdGlvbjogZGlyLFxuICAgICAgaXNGaXJzdDogY3R4LmV2ZW50LmlzRmlyc3QsXG4gICAgICBpc0ZpbmFsOiBpc0ZpbmFsID09PSB0cnVlLFxuICAgICAgZHVyYXRpb246IERhdGUubm93KCkgLSBjdHguZXZlbnQudGltZSxcbiAgICAgIGRpc3RhbmNlOiB7XG4gICAgICAgIHg6IGFic1gsXG4gICAgICAgIHk6IGFic1lcbiAgICAgIH0sXG4gICAgICBvZmZzZXQ6IHtcbiAgICAgICAgeDogZGlzdFgsXG4gICAgICAgIHk6IGRpc3RZXG4gICAgICB9LFxuICAgICAgZGVsdGE6IHtcbiAgICAgICAgeDogcG9zLmxlZnQgLSBjdHguZXZlbnQubGFzdFgsXG4gICAgICAgIHk6IHBvcy50b3AgLSBjdHguZXZlbnQubGFzdFlcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxubGV0IHVpZCA9IDBcblxuZXhwb3J0IGRlZmF1bHQgY3JlYXRlRGlyZWN0aXZlKF9fUVVBU0FSX1NTUl9TRVJWRVJfX1xuICA/IHsgbmFtZTogJ3RvdWNoLXBhbicsIGdldFNTUlByb3BzIH1cbiAgOiB7XG4gICAgICBuYW1lOiAndG91Y2gtcGFuJyxcblxuICAgICAgYmVmb3JlTW91bnQgKGVsLCB7IHZhbHVlLCBtb2RpZmllcnMgfSkge1xuICAgICAgICAvLyBlYXJseSByZXR1cm4sIHdlIGRvbid0IG5lZWQgdG8gZG8gYW55dGhpbmdcbiAgICAgICAgaWYgKFxuICAgICAgICAgIG1vZGlmaWVycy5tb3VzZSAhPT0gdHJ1ZVxuICAgICAgICAgICYmIGNsaWVudC5oYXMudG91Y2ggIT09IHRydWVcbiAgICAgICAgKSByZXR1cm5cblxuICAgICAgICBmdW5jdGlvbiBoYW5kbGVFdmVudCAoZXZ0LCBtb3VzZUV2ZW50KSB7XG4gICAgICAgICAgaWYgKG1vZGlmaWVycy5tb3VzZSA9PT0gdHJ1ZSAmJiBtb3VzZUV2ZW50ID09PSB0cnVlKSB7XG4gICAgICAgICAgICBzdG9wQW5kUHJldmVudChldnQpXG4gICAgICAgICAgfVxuICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgbW9kaWZpZXJzLnN0b3AgPT09IHRydWUgJiYgc3RvcChldnQpXG4gICAgICAgICAgICBtb2RpZmllcnMucHJldmVudCA9PT0gdHJ1ZSAmJiBwcmV2ZW50KGV2dClcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBjdHggPSB7XG4gICAgICAgICAgdWlkOiAncXZ0cF8nICsgKHVpZCsrKSxcbiAgICAgICAgICBoYW5kbGVyOiB2YWx1ZSxcbiAgICAgICAgICBtb2RpZmllcnMsXG4gICAgICAgICAgZGlyZWN0aW9uOiBnZXRNb2RpZmllckRpcmVjdGlvbnMobW9kaWZpZXJzKSxcblxuICAgICAgICAgIG5vb3AsXG5cbiAgICAgICAgICBtb3VzZVN0YXJ0IChldnQpIHtcbiAgICAgICAgICAgIGlmIChzaG91bGRTdGFydChldnQsIGN0eCkgJiYgbGVmdENsaWNrKGV2dCkpIHtcbiAgICAgICAgICAgICAgYWRkRXZ0KGN0eCwgJ3RlbXAnLCBbXG4gICAgICAgICAgICAgICAgWyBkb2N1bWVudCwgJ21vdXNlbW92ZScsICdtb3ZlJywgJ25vdFBhc3NpdmVDYXB0dXJlJyBdLFxuICAgICAgICAgICAgICAgIFsgZG9jdW1lbnQsICdtb3VzZXVwJywgJ2VuZCcsICdwYXNzaXZlQ2FwdHVyZScgXVxuICAgICAgICAgICAgICBdKVxuXG4gICAgICAgICAgICAgIGN0eC5zdGFydChldnQsIHRydWUpXG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSxcblxuICAgICAgICAgIHRvdWNoU3RhcnQgKGV2dCkge1xuICAgICAgICAgICAgaWYgKHNob3VsZFN0YXJ0KGV2dCwgY3R4KSkge1xuICAgICAgICAgICAgICBjb25zdCB0YXJnZXQgPSBldnQudGFyZ2V0XG5cbiAgICAgICAgICAgICAgYWRkRXZ0KGN0eCwgJ3RlbXAnLCBbXG4gICAgICAgICAgICAgICAgWyB0YXJnZXQsICd0b3VjaG1vdmUnLCAnbW92ZScsICdub3RQYXNzaXZlQ2FwdHVyZScgXSxcbiAgICAgICAgICAgICAgICBbIHRhcmdldCwgJ3RvdWNoY2FuY2VsJywgJ2VuZCcsICdwYXNzaXZlQ2FwdHVyZScgXSxcbiAgICAgICAgICAgICAgICBbIHRhcmdldCwgJ3RvdWNoZW5kJywgJ2VuZCcsICdwYXNzaXZlQ2FwdHVyZScgXVxuICAgICAgICAgICAgICBdKVxuXG4gICAgICAgICAgICAgIGN0eC5zdGFydChldnQpXG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSxcblxuICAgICAgICAgIHN0YXJ0IChldnQsIG1vdXNlRXZlbnQpIHtcbiAgICAgICAgICAgIGNsaWVudC5pcy5maXJlZm94ID09PSB0cnVlICYmIHByZXZlbnREcmFnZ2FibGUoZWwsIHRydWUpXG4gICAgICAgICAgICBjdHgubGFzdEV2dCA9IGV2dFxuXG4gICAgICAgICAgICAvKlxuICAgICAgICAgICAgKiBTdG9wIHByb3BhZ2F0aW9uIHNvIHBvc3NpYmxlIHVwcGVyIHYtdG91Y2gtcGFuIGRvbid0IGNhdGNoIHRoaXMgYXMgd2VsbDtcbiAgICAgICAgICAgICogSWYgd2UncmUgbm90IHRoZSB0YXJnZXQgKGJhc2VkIG9uIG1vZGlmaWVycyksIHdlJ2xsIHJlLWVtaXQgdGhlIGV2ZW50IGxhdGVyXG4gICAgICAgICAgICAqL1xuICAgICAgICAgICAgaWYgKG1vdXNlRXZlbnQgPT09IHRydWUgfHwgbW9kaWZpZXJzLnN0b3AgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgLypcbiAgICAgICAgICAgICAgKiBhcmUgd2UgZGlyZWN0bHkgc3dpdGNoaW5nIHRvIGRldGVjdGVkIHN0YXRlP1xuICAgICAgICAgICAgICAqIGNsb25lIGV2ZW50IG9ubHkgb3RoZXJ3aXNlXG4gICAgICAgICAgICAgICovXG4gICAgICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICAgICBjdHguZGlyZWN0aW9uLmFsbCAhPT0gdHJ1ZVxuICAgICAgICAgICAgICAgIC8vIGFjY291bnQgZm9yIFVNRCB0b28gd2hlcmUgbW9kaWZpZXJzIHdpbGwgYmUgbG93ZXJjYXNlZCB0byB3b3JrXG4gICAgICAgICAgICAgICAgJiYgKG1vdXNlRXZlbnQgIT09IHRydWUgfHwgKGN0eC5tb2RpZmllcnMubW91c2VBbGxEaXIgIT09IHRydWUgJiYgY3R4Lm1vZGlmaWVycy5tb3VzZWFsbGRpciAhPT0gdHJ1ZSkpXG4gICAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGNsb25lID0gZXZ0LnR5cGUuaW5kZXhPZignbW91c2UnKSAhPT0gLTFcbiAgICAgICAgICAgICAgICAgID8gbmV3IE1vdXNlRXZlbnQoZXZ0LnR5cGUsIGV2dClcbiAgICAgICAgICAgICAgICAgIDogbmV3IFRvdWNoRXZlbnQoZXZ0LnR5cGUsIGV2dClcblxuICAgICAgICAgICAgICAgIGV2dC5kZWZhdWx0UHJldmVudGVkID09PSB0cnVlICYmIHByZXZlbnQoY2xvbmUpXG4gICAgICAgICAgICAgICAgZXZ0LmNhbmNlbEJ1YmJsZSA9PT0gdHJ1ZSAmJiBzdG9wKGNsb25lKVxuXG4gICAgICAgICAgICAgICAgT2JqZWN0LmFzc2lnbihjbG9uZSwge1xuICAgICAgICAgICAgICAgICAgcUtleUV2ZW50OiBldnQucUtleUV2ZW50LFxuICAgICAgICAgICAgICAgICAgcUNsaWNrT3V0c2lkZTogZXZ0LnFDbGlja091dHNpZGUsXG4gICAgICAgICAgICAgICAgICBxQW5jaG9ySGFuZGxlZDogZXZ0LnFBbmNob3JIYW5kbGVkLFxuICAgICAgICAgICAgICAgICAgcUNsb25lZEJ5OiBldnQucUNsb25lZEJ5ID09PSB2b2lkIDBcbiAgICAgICAgICAgICAgICAgICAgPyBbIGN0eC51aWQgXVxuICAgICAgICAgICAgICAgICAgICA6IGV2dC5xQ2xvbmVkQnkuY29uY2F0KGN0eC51aWQpXG4gICAgICAgICAgICAgICAgfSlcblxuICAgICAgICAgICAgICAgIGN0eC5pbml0aWFsRXZlbnQgPSB7XG4gICAgICAgICAgICAgICAgICB0YXJnZXQ6IGV2dC50YXJnZXQsXG4gICAgICAgICAgICAgICAgICBldmVudDogY2xvbmVcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICBzdG9wKGV2dClcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgY29uc3QgeyBsZWZ0LCB0b3AgfSA9IHBvc2l0aW9uKGV2dClcblxuICAgICAgICAgICAgY3R4LmV2ZW50ID0ge1xuICAgICAgICAgICAgICB4OiBsZWZ0LFxuICAgICAgICAgICAgICB5OiB0b3AsXG4gICAgICAgICAgICAgIHRpbWU6IERhdGUubm93KCksXG4gICAgICAgICAgICAgIG1vdXNlOiBtb3VzZUV2ZW50ID09PSB0cnVlLFxuICAgICAgICAgICAgICBkZXRlY3RlZDogZmFsc2UsXG4gICAgICAgICAgICAgIGlzRmlyc3Q6IHRydWUsXG4gICAgICAgICAgICAgIGlzRmluYWw6IGZhbHNlLFxuICAgICAgICAgICAgICBsYXN0WDogbGVmdCxcbiAgICAgICAgICAgICAgbGFzdFk6IHRvcFxuICAgICAgICAgICAgfVxuICAgICAgICAgIH0sXG5cbiAgICAgICAgICBtb3ZlIChldnQpIHtcbiAgICAgICAgICAgIGlmIChjdHguZXZlbnQgPT09IHZvaWQgMCkgcmV0dXJuXG5cbiAgICAgICAgICAgIGNvbnN0XG4gICAgICAgICAgICAgIHBvcyA9IHBvc2l0aW9uKGV2dCksXG4gICAgICAgICAgICAgIGRpc3RYID0gcG9zLmxlZnQgLSBjdHguZXZlbnQueCxcbiAgICAgICAgICAgICAgZGlzdFkgPSBwb3MudG9wIC0gY3R4LmV2ZW50LnlcblxuICAgICAgICAgICAgLy8gcHJldmVudCBidWdneSBicm93c2VyIGJlaGF2aW9yIChsaWtlIEJsaW5rLWJhc2VkIGVuZ2luZSBvbmVzIG9uIFdpbmRvd3MpXG4gICAgICAgICAgICAvLyB3aGVyZSB0aGUgbW91c2Vtb3ZlIGV2ZW50IG9jY3VycyBldmVuIGlmIHRoZXJlJ3Mgbm8gbW92ZW1lbnQgYWZ0ZXIgbW91c2Vkb3duXG4gICAgICAgICAgICAvLyBodHRwczovL2J1Z3MuY2hyb21pdW0ub3JnL3AvY2hyb21pdW0vaXNzdWVzL2RldGFpbD9pZD0xNjE0NjRcbiAgICAgICAgICAgIC8vIGh0dHBzOi8vYnVncy5jaHJvbWl1bS5vcmcvcC9jaHJvbWl1bS9pc3N1ZXMvZGV0YWlsP2lkPTcyMTM0MVxuICAgICAgICAgICAgLy8gaHR0cHM6Ly9naXRodWIuY29tL3F1YXNhcmZyYW1ld29yay9xdWFzYXIvaXNzdWVzLzEwNzIxXG4gICAgICAgICAgICBpZiAoZGlzdFggPT09IDAgJiYgZGlzdFkgPT09IDApIHJldHVyblxuXG4gICAgICAgICAgICBjdHgubGFzdEV2dCA9IGV2dFxuXG4gICAgICAgICAgICBjb25zdCBpc01vdXNlRXZ0ID0gY3R4LmV2ZW50Lm1vdXNlID09PSB0cnVlXG4gICAgICAgICAgICBjb25zdCBzdGFydCA9ICgpID0+IHtcbiAgICAgICAgICAgICAgaGFuZGxlRXZlbnQoZXZ0LCBpc01vdXNlRXZ0KVxuXG4gICAgICAgICAgICAgIGxldCBjdXJzb3JcbiAgICAgICAgICAgICAgaWYgKG1vZGlmaWVycy5wcmVzZXJ2ZUN1cnNvciAhPT0gdHJ1ZSAmJiBtb2RpZmllcnMucHJlc2VydmVjdXJzb3IgIT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBjdXJzb3IgPSBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuc3R5bGUuY3Vyc29yIHx8ICcnXG4gICAgICAgICAgICAgICAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnN0eWxlLmN1cnNvciA9ICdncmFiYmluZydcbiAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgIGlzTW91c2VFdnQgPT09IHRydWUgJiYgZG9jdW1lbnQuYm9keS5jbGFzc0xpc3QuYWRkKCduby1wb2ludGVyLWV2ZW50cy0tY2hpbGRyZW4nKVxuICAgICAgICAgICAgICBkb2N1bWVudC5ib2R5LmNsYXNzTGlzdC5hZGQoJ25vbi1zZWxlY3RhYmxlJylcbiAgICAgICAgICAgICAgY2xlYXJTZWxlY3Rpb24oKVxuXG4gICAgICAgICAgICAgIGN0eC5zdHlsZUNsZWFudXAgPSB3aXRoRGVsYXllZEZuID0+IHtcbiAgICAgICAgICAgICAgICBjdHguc3R5bGVDbGVhbnVwID0gdm9pZCAwXG5cbiAgICAgICAgICAgICAgICBpZiAoY3Vyc29yICE9PSB2b2lkIDApIHtcbiAgICAgICAgICAgICAgICAgIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5zdHlsZS5jdXJzb3IgPSBjdXJzb3JcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBkb2N1bWVudC5ib2R5LmNsYXNzTGlzdC5yZW1vdmUoJ25vbi1zZWxlY3RhYmxlJylcblxuICAgICAgICAgICAgICAgIGlmIChpc01vdXNlRXZ0ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgICBjb25zdCByZW1vdmUgPSAoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGRvY3VtZW50LmJvZHkuY2xhc3NMaXN0LnJlbW92ZSgnbm8tcG9pbnRlci1ldmVudHMtLWNoaWxkcmVuJylcbiAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgaWYgKHdpdGhEZWxheWVkRm4gIT09IHZvaWQgMCkge1xuICAgICAgICAgICAgICAgICAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICByZW1vdmUoKVxuICAgICAgICAgICAgICAgICAgICAgIHdpdGhEZWxheWVkRm4oKVxuICAgICAgICAgICAgICAgICAgICB9LCA1MClcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIGVsc2UgeyByZW1vdmUoKSB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGVsc2UgaWYgKHdpdGhEZWxheWVkRm4gIT09IHZvaWQgMCkge1xuICAgICAgICAgICAgICAgICAgd2l0aERlbGF5ZWRGbigpXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChjdHguZXZlbnQuZGV0ZWN0ZWQgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgY3R4LmV2ZW50LmlzRmlyc3QgIT09IHRydWUgJiYgaGFuZGxlRXZlbnQoZXZ0LCBjdHguZXZlbnQubW91c2UpXG5cbiAgICAgICAgICAgICAgY29uc3QgeyBwYXlsb2FkLCBzeW50aGV0aWMgfSA9IGdldENoYW5nZXMoZXZ0LCBjdHgsIGZhbHNlKVxuXG4gICAgICAgICAgICAgIGlmIChwYXlsb2FkICE9PSB2b2lkIDApIHtcbiAgICAgICAgICAgICAgICBpZiAoY3R4LmhhbmRsZXIocGF5bG9hZCkgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgICBjdHguZW5kKGV2dClcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICBpZiAoY3R4LnN0eWxlQ2xlYW51cCA9PT0gdm9pZCAwICYmIGN0eC5ldmVudC5pc0ZpcnN0ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgICAgIHN0YXJ0KClcbiAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgY3R4LmV2ZW50Lmxhc3RYID0gcGF5bG9hZC5wb3NpdGlvbi5sZWZ0XG4gICAgICAgICAgICAgICAgICBjdHguZXZlbnQubGFzdFkgPSBwYXlsb2FkLnBvc2l0aW9uLnRvcFxuICAgICAgICAgICAgICAgICAgY3R4LmV2ZW50Lmxhc3REaXIgPSBzeW50aGV0aWMgPT09IHRydWUgPyB2b2lkIDAgOiBwYXlsb2FkLmRpcmVjdGlvblxuICAgICAgICAgICAgICAgICAgY3R4LmV2ZW50LmlzRmlyc3QgPSBmYWxzZVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgIHJldHVyblxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAoXG4gICAgICAgICAgICAgIGN0eC5kaXJlY3Rpb24uYWxsID09PSB0cnVlXG4gICAgICAgICAgICAgIC8vIGFjY291bnQgZm9yIFVNRCB0b28gd2hlcmUgbW9kaWZpZXJzIHdpbGwgYmUgbG93ZXJjYXNlZCB0byB3b3JrXG4gICAgICAgICAgICAgIHx8IChpc01vdXNlRXZ0ID09PSB0cnVlICYmIChjdHgubW9kaWZpZXJzLm1vdXNlQWxsRGlyID09PSB0cnVlIHx8IGN0eC5tb2RpZmllcnMubW91c2VhbGxkaXIgPT09IHRydWUpKVxuICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgIHN0YXJ0KClcbiAgICAgICAgICAgICAgY3R4LmV2ZW50LmRldGVjdGVkID0gdHJ1ZVxuICAgICAgICAgICAgICBjdHgubW92ZShldnQpXG4gICAgICAgICAgICAgIHJldHVyblxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBjb25zdFxuICAgICAgICAgICAgICBhYnNYID0gTWF0aC5hYnMoZGlzdFgpLFxuICAgICAgICAgICAgICBhYnNZID0gTWF0aC5hYnMoZGlzdFkpXG5cbiAgICAgICAgICAgIGlmIChhYnNYICE9PSBhYnNZKSB7XG4gICAgICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICAgICAoY3R4LmRpcmVjdGlvbi5ob3Jpem9udGFsID09PSB0cnVlICYmIGFic1ggPiBhYnNZKVxuICAgICAgICAgICAgICAgIHx8IChjdHguZGlyZWN0aW9uLnZlcnRpY2FsID09PSB0cnVlICYmIGFic1ggPCBhYnNZKVxuICAgICAgICAgICAgICAgIHx8IChjdHguZGlyZWN0aW9uLnVwID09PSB0cnVlICYmIGFic1ggPCBhYnNZICYmIGRpc3RZIDwgMClcbiAgICAgICAgICAgICAgICB8fCAoY3R4LmRpcmVjdGlvbi5kb3duID09PSB0cnVlICYmIGFic1ggPCBhYnNZICYmIGRpc3RZID4gMClcbiAgICAgICAgICAgICAgICB8fCAoY3R4LmRpcmVjdGlvbi5sZWZ0ID09PSB0cnVlICYmIGFic1ggPiBhYnNZICYmIGRpc3RYIDwgMClcbiAgICAgICAgICAgICAgICB8fCAoY3R4LmRpcmVjdGlvbi5yaWdodCA9PT0gdHJ1ZSAmJiBhYnNYID4gYWJzWSAmJiBkaXN0WCA+IDApXG4gICAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgIGN0eC5ldmVudC5kZXRlY3RlZCA9IHRydWVcbiAgICAgICAgICAgICAgICBjdHgubW92ZShldnQpXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgY3R4LmVuZChldnQsIHRydWUpXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9LFxuXG4gICAgICAgICAgZW5kIChldnQsIGFib3J0KSB7XG4gICAgICAgICAgICBpZiAoY3R4LmV2ZW50ID09PSB2b2lkIDApIHJldHVyblxuXG4gICAgICAgICAgICBjbGVhbkV2dChjdHgsICd0ZW1wJylcbiAgICAgICAgICAgIGNsaWVudC5pcy5maXJlZm94ID09PSB0cnVlICYmIHByZXZlbnREcmFnZ2FibGUoZWwsIGZhbHNlKVxuXG4gICAgICAgICAgICBpZiAoYWJvcnQgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgY3R4LnN0eWxlQ2xlYW51cCAhPT0gdm9pZCAwICYmIGN0eC5zdHlsZUNsZWFudXAoKVxuXG4gICAgICAgICAgICAgIGlmIChjdHguZXZlbnQuZGV0ZWN0ZWQgIT09IHRydWUgJiYgY3R4LmluaXRpYWxFdmVudCAhPT0gdm9pZCAwKSB7XG4gICAgICAgICAgICAgICAgY3R4LmluaXRpYWxFdmVudC50YXJnZXQuZGlzcGF0Y2hFdmVudChjdHguaW5pdGlhbEV2ZW50LmV2ZW50KVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlbHNlIGlmIChjdHguZXZlbnQuZGV0ZWN0ZWQgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgY3R4LmV2ZW50LmlzRmlyc3QgPT09IHRydWUgJiYgY3R4LmhhbmRsZXIoZ2V0Q2hhbmdlcyhldnQgPT09IHZvaWQgMCA/IGN0eC5sYXN0RXZ0IDogZXZ0LCBjdHgpLnBheWxvYWQpXG5cbiAgICAgICAgICAgICAgY29uc3QgeyBwYXlsb2FkIH0gPSBnZXRDaGFuZ2VzKGV2dCA9PT0gdm9pZCAwID8gY3R4Lmxhc3RFdnQgOiBldnQsIGN0eCwgdHJ1ZSlcbiAgICAgICAgICAgICAgY29uc3QgZm4gPSAoKSA9PiB7IGN0eC5oYW5kbGVyKHBheWxvYWQpIH1cblxuICAgICAgICAgICAgICBpZiAoY3R4LnN0eWxlQ2xlYW51cCAhPT0gdm9pZCAwKSB7XG4gICAgICAgICAgICAgICAgY3R4LnN0eWxlQ2xlYW51cChmbilcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICBmbigpXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgY3R4LmV2ZW50ID0gdm9pZCAwXG4gICAgICAgICAgICBjdHguaW5pdGlhbEV2ZW50ID0gdm9pZCAwXG4gICAgICAgICAgICBjdHgubGFzdEV2dCA9IHZvaWQgMFxuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGVsLl9fcXRvdWNocGFuID0gY3R4XG5cbiAgICAgICAgaWYgKG1vZGlmaWVycy5tb3VzZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgIC8vIGFjY291bnQgZm9yIFVNRCB0b28gd2hlcmUgbW9kaWZpZXJzIHdpbGwgYmUgbG93ZXJjYXNlZCB0byB3b3JrXG4gICAgICAgICAgY29uc3QgY2FwdHVyZSA9IG1vZGlmaWVycy5tb3VzZUNhcHR1cmUgPT09IHRydWUgfHwgbW9kaWZpZXJzLm1vdXNlY2FwdHVyZSA9PT0gdHJ1ZVxuICAgICAgICAgICAgPyAnQ2FwdHVyZSdcbiAgICAgICAgICAgIDogJydcblxuICAgICAgICAgIGFkZEV2dChjdHgsICdtYWluJywgW1xuICAgICAgICAgICAgWyBlbCwgJ21vdXNlZG93bicsICdtb3VzZVN0YXJ0JywgYHBhc3NpdmUkeyBjYXB0dXJlIH1gIF1cbiAgICAgICAgICBdKVxuICAgICAgICB9XG5cbiAgICAgICAgY2xpZW50Lmhhcy50b3VjaCA9PT0gdHJ1ZSAmJiBhZGRFdnQoY3R4LCAnbWFpbicsIFtcbiAgICAgICAgICBbIGVsLCAndG91Y2hzdGFydCcsICd0b3VjaFN0YXJ0JywgYHBhc3NpdmUkeyBtb2RpZmllcnMuY2FwdHVyZSA9PT0gdHJ1ZSA/ICdDYXB0dXJlJyA6ICcnIH1gIF0sXG4gICAgICAgICAgWyBlbCwgJ3RvdWNobW92ZScsICdub29wJywgJ25vdFBhc3NpdmVDYXB0dXJlJyBdIC8vIGNhbm5vdCBiZSBwYXNzaXZlIChleDogaU9TIHNjcm9sbClcbiAgICAgICAgXSlcbiAgICAgIH0sXG5cbiAgICAgIHVwZGF0ZWQgKGVsLCBiaW5kaW5ncykge1xuICAgICAgICBjb25zdCBjdHggPSBlbC5fX3F0b3VjaHBhblxuXG4gICAgICAgIGlmIChjdHggIT09IHZvaWQgMCkge1xuICAgICAgICAgIGlmIChiaW5kaW5ncy5vbGRWYWx1ZSAhPT0gYmluZGluZ3MudmFsdWUpIHtcbiAgICAgICAgICAgIHR5cGVvZiB2YWx1ZSAhPT0gJ2Z1bmN0aW9uJyAmJiBjdHguZW5kKClcbiAgICAgICAgICAgIGN0eC5oYW5kbGVyID0gYmluZGluZ3MudmFsdWVcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBjdHguZGlyZWN0aW9uID0gZ2V0TW9kaWZpZXJEaXJlY3Rpb25zKGJpbmRpbmdzLm1vZGlmaWVycylcbiAgICAgICAgfVxuICAgICAgfSxcblxuICAgICAgYmVmb3JlVW5tb3VudCAoZWwpIHtcbiAgICAgICAgY29uc3QgY3R4ID0gZWwuX19xdG91Y2hwYW5cblxuICAgICAgICBpZiAoY3R4ICE9PSB2b2lkIDApIHtcbiAgICAgICAgICAvLyBlbWl0IHRoZSBlbmQgZXZlbnQgd2hlbiB0aGUgZGlyZWN0aXZlIGlzIGRlc3Ryb3llZCB3aGlsZSBhY3RpdmVcbiAgICAgICAgICAvLyB0aGlzIGlzIG9ubHkgbmVlZGVkIGluIFRvdWNoUGFuIGJlY2F1c2UgdGhlIHJlc3Qgb2YgdGhlIHRvdWNoIGRpcmVjdGl2ZXMgZG8gbm90IGVtaXQgYW4gZW5kIGV2ZW50XG4gICAgICAgICAgLy8gdGhlIGNvbmRpdGlvbiBpcyBhbHNvIGNoZWNrZWQgaW4gdGhlIHN0YXJ0IG9mIGZ1bmN0aW9uIGJ1dCB3ZSBhdm9pZCB0aGUgY2FsbFxuICAgICAgICAgIGN0eC5ldmVudCAhPT0gdm9pZCAwICYmIGN0eC5lbmQoKVxuXG4gICAgICAgICAgY2xlYW5FdnQoY3R4LCAnbWFpbicpXG4gICAgICAgICAgY2xlYW5FdnQoY3R4LCAndGVtcCcpXG5cbiAgICAgICAgICBjbGllbnQuaXMuZmlyZWZveCA9PT0gdHJ1ZSAmJiBwcmV2ZW50RHJhZ2dhYmxlKGVsLCBmYWxzZSlcbiAgICAgICAgICBjdHguc3R5bGVDbGVhbnVwICE9PSB2b2lkIDAgJiYgY3R4LnN0eWxlQ2xlYW51cCgpXG5cbiAgICAgICAgICBkZWxldGUgZWwuX19xdG91Y2hwYW5cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbilcbiIsImltcG9ydCB7IGgsIHJlZiwgY29tcHV0ZWQsIHdhdGNoLCBuZXh0VGljaywgZ2V0Q3VycmVudEluc3RhbmNlIH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgVG91Y2hQYW4gZnJvbSAnLi4vLi4vZGlyZWN0aXZlcy90b3VjaC1wYW4vVG91Y2hQYW4uanMnXG5cbmltcG9ydCB1c2VEYXJrLCB7IHVzZURhcmtQcm9wcyB9IGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLWRhcmsvdXNlLWRhcmsuanMnXG5cbmltcG9ydCB7IGNyZWF0ZUNvbXBvbmVudCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuY3JlYXRlL2NyZWF0ZS5qcydcbmltcG9ydCB7IGhTbG90LCBoTWVyZ2VTbG90LCBoRGlyIH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5yZW5kZXIvcmVuZGVyLmpzJ1xuXG5leHBvcnQgZGVmYXVsdCBjcmVhdGVDb21wb25lbnQoe1xuICBuYW1lOiAnUVNwbGl0dGVyJyxcblxuICBwcm9wczoge1xuICAgIC4uLnVzZURhcmtQcm9wcyxcblxuICAgIG1vZGVsVmFsdWU6IHtcbiAgICAgIHR5cGU6IE51bWJlcixcbiAgICAgIHJlcXVpcmVkOiB0cnVlXG4gICAgfSxcbiAgICByZXZlcnNlOiBCb29sZWFuLFxuICAgIHVuaXQ6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIGRlZmF1bHQ6ICclJyxcbiAgICAgIHZhbGlkYXRvcjogdiA9PiBbICclJywgJ3B4JyBdLmluY2x1ZGVzKHYpXG4gICAgfSxcblxuICAgIGxpbWl0czoge1xuICAgICAgdHlwZTogQXJyYXksXG4gICAgICB2YWxpZGF0b3I6IHYgPT4ge1xuICAgICAgICBpZiAodi5sZW5ndGggIT09IDIpIHJldHVybiBmYWxzZVxuICAgICAgICBpZiAodHlwZW9mIHZbIDAgXSAhPT0gJ251bWJlcicgfHwgdHlwZW9mIHZbIDEgXSAhPT0gJ251bWJlcicpIHJldHVybiBmYWxzZVxuICAgICAgICByZXR1cm4gdlsgMCBdID49IDAgJiYgdlsgMCBdIDw9IHZbIDEgXVxuICAgICAgfVxuICAgIH0sXG5cbiAgICBlbWl0SW1tZWRpYXRlbHk6IEJvb2xlYW4sXG5cbiAgICBob3Jpem9udGFsOiBCb29sZWFuLFxuICAgIGRpc2FibGU6IEJvb2xlYW4sXG5cbiAgICBiZWZvcmVDbGFzczogWyBBcnJheSwgU3RyaW5nLCBPYmplY3QgXSxcbiAgICBhZnRlckNsYXNzOiBbIEFycmF5LCBTdHJpbmcsIE9iamVjdCBdLFxuXG4gICAgc2VwYXJhdG9yQ2xhc3M6IFsgQXJyYXksIFN0cmluZywgT2JqZWN0IF0sXG4gICAgc2VwYXJhdG9yU3R5bGU6IFsgQXJyYXksIFN0cmluZywgT2JqZWN0IF1cbiAgfSxcblxuICBlbWl0czogWyAndXBkYXRlOm1vZGVsVmFsdWUnIF0sXG5cbiAgc2V0dXAgKHByb3BzLCB7IHNsb3RzLCBlbWl0IH0pIHtcbiAgICBjb25zdCB7IHByb3h5OiB7ICRxIH0gfSA9IGdldEN1cnJlbnRJbnN0YW5jZSgpXG4gICAgY29uc3QgaXNEYXJrID0gdXNlRGFyayhwcm9wcywgJHEpXG5cbiAgICBjb25zdCByb290UmVmID0gcmVmKG51bGwpXG4gICAgY29uc3Qgc2lkZVJlZnMgPSB7XG4gICAgICBiZWZvcmU6IHJlZihudWxsKSxcbiAgICAgIGFmdGVyOiByZWYobnVsbClcbiAgICB9XG5cbiAgICBjb25zdCBjbGFzc2VzID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgICdxLXNwbGl0dGVyIG5vLXdyYXAgJ1xuICAgICAgKyBgJHsgcHJvcHMuaG9yaXpvbnRhbCA9PT0gdHJ1ZSA/ICdxLXNwbGl0dGVyLS1ob3Jpem9udGFsIGNvbHVtbicgOiAncS1zcGxpdHRlci0tdmVydGljYWwgcm93JyB9YFxuICAgICAgKyBgIHEtc3BsaXR0ZXItLSR7IHByb3BzLmRpc2FibGUgPT09IHRydWUgPyAnZGlzYWJsZWQnIDogJ3dvcmthYmxlJyB9YFxuICAgICAgKyAoaXNEYXJrLnZhbHVlID09PSB0cnVlID8gJyBxLXNwbGl0dGVyLS1kYXJrJyA6ICcnKVxuICAgIClcblxuICAgIGNvbnN0IHByb3BOYW1lID0gY29tcHV0ZWQoKCkgPT4gKHByb3BzLmhvcml6b250YWwgPT09IHRydWUgPyAnaGVpZ2h0JyA6ICd3aWR0aCcpKVxuICAgIGNvbnN0IHNpZGUgPSBjb21wdXRlZCgoKSA9PiAocHJvcHMucmV2ZXJzZSAhPT0gdHJ1ZSA/ICdiZWZvcmUnIDogJ2FmdGVyJykpXG5cbiAgICBjb25zdCBjb21wdXRlZExpbWl0cyA9IGNvbXB1dGVkKCgpID0+IChcbiAgICAgIHByb3BzLmxpbWl0cyAhPT0gdm9pZCAwXG4gICAgICAgID8gcHJvcHMubGltaXRzXG4gICAgICAgIDogKHByb3BzLnVuaXQgPT09ICclJyA/IFsgMTAsIDkwIF0gOiBbIDUwLCBJbmZpbml0eSBdKVxuICAgICkpXG5cbiAgICBmdW5jdGlvbiBnZXRDU1NWYWx1ZSAodmFsdWUpIHtcbiAgICAgIHJldHVybiAocHJvcHMudW5pdCA9PT0gJyUnID8gdmFsdWUgOiBNYXRoLnJvdW5kKHZhbHVlKSkgKyBwcm9wcy51bml0XG4gICAgfVxuXG4gICAgY29uc3Qgc3R5bGVzID0gY29tcHV0ZWQoKCkgPT4gKHtcbiAgICAgIFsgc2lkZS52YWx1ZSBdOiB7XG4gICAgICAgIFsgcHJvcE5hbWUudmFsdWUgXTogZ2V0Q1NTVmFsdWUocHJvcHMubW9kZWxWYWx1ZSlcbiAgICAgIH1cbiAgICB9KSlcblxuICAgIGxldCBfX2RpciwgX19tYXhWYWx1ZSwgX192YWx1ZSwgX19tdWx0aXBsaWVyLCBfX25vcm1hbGl6ZWRcblxuICAgIGZ1bmN0aW9uIHBhbiAoZXZ0KSB7XG4gICAgICBpZiAoZXZ0LmlzRmlyc3QgPT09IHRydWUpIHtcbiAgICAgICAgY29uc3Qgc2l6ZSA9IHJvb3RSZWYudmFsdWUuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KClbIHByb3BOYW1lLnZhbHVlIF1cblxuICAgICAgICBfX2RpciA9IHByb3BzLmhvcml6b250YWwgPT09IHRydWUgPyAndXAnIDogJ2xlZnQnXG4gICAgICAgIF9fbWF4VmFsdWUgPSBwcm9wcy51bml0ID09PSAnJScgPyAxMDAgOiBzaXplXG4gICAgICAgIF9fdmFsdWUgPSBNYXRoLm1pbihfX21heFZhbHVlLCBjb21wdXRlZExpbWl0cy52YWx1ZVsgMSBdLCBNYXRoLm1heChjb21wdXRlZExpbWl0cy52YWx1ZVsgMCBdLCBwcm9wcy5tb2RlbFZhbHVlKSlcbiAgICAgICAgX19tdWx0aXBsaWVyID0gKHByb3BzLnJldmVyc2UgIT09IHRydWUgPyAxIDogLTEpXG4gICAgICAgICAgKiAocHJvcHMuaG9yaXpvbnRhbCA9PT0gdHJ1ZSA/IDEgOiAoJHEubGFuZy5ydGwgPT09IHRydWUgPyAtMSA6IDEpKVxuICAgICAgICAgICogKHByb3BzLnVuaXQgPT09ICclJyA/IChzaXplID09PSAwID8gMCA6IDEwMCAvIHNpemUpIDogMSlcblxuICAgICAgICByb290UmVmLnZhbHVlLmNsYXNzTGlzdC5hZGQoJ3Etc3BsaXR0ZXItLWFjdGl2ZScpXG4gICAgICAgIHJldHVyblxuICAgICAgfVxuXG4gICAgICBpZiAoZXZ0LmlzRmluYWwgPT09IHRydWUpIHtcbiAgICAgICAgaWYgKF9fbm9ybWFsaXplZCAhPT0gcHJvcHMubW9kZWxWYWx1ZSkge1xuICAgICAgICAgIGVtaXQoJ3VwZGF0ZTptb2RlbFZhbHVlJywgX19ub3JtYWxpemVkKVxuICAgICAgICB9XG5cbiAgICAgICAgcm9vdFJlZi52YWx1ZS5jbGFzc0xpc3QucmVtb3ZlKCdxLXNwbGl0dGVyLS1hY3RpdmUnKVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgY29uc3QgdmFsID0gX192YWx1ZVxuICAgICAgICArIF9fbXVsdGlwbGllclxuICAgICAgICAqIChldnQuZGlyZWN0aW9uID09PSBfX2RpciA/IC0xIDogMSlcbiAgICAgICAgKiBldnQuZGlzdGFuY2VbIHByb3BzLmhvcml6b250YWwgPT09IHRydWUgPyAneScgOiAneCcgXVxuXG4gICAgICBfX25vcm1hbGl6ZWQgPSBNYXRoLm1pbihfX21heFZhbHVlLCBjb21wdXRlZExpbWl0cy52YWx1ZVsgMSBdLCBNYXRoLm1heChjb21wdXRlZExpbWl0cy52YWx1ZVsgMCBdLCB2YWwpKVxuXG4gICAgICBzaWRlUmVmc1sgc2lkZS52YWx1ZSBdLnZhbHVlLnN0eWxlWyBwcm9wTmFtZS52YWx1ZSBdID0gZ2V0Q1NTVmFsdWUoX19ub3JtYWxpemVkKVxuXG4gICAgICBpZiAocHJvcHMuZW1pdEltbWVkaWF0ZWx5ID09PSB0cnVlICYmIHByb3BzLm1vZGVsVmFsdWUgIT09IF9fbm9ybWFsaXplZCkge1xuICAgICAgICBlbWl0KCd1cGRhdGU6bW9kZWxWYWx1ZScsIF9fbm9ybWFsaXplZClcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBzZXBEaXJlY3RpdmUgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICAvLyBpZiBwcm9wcy5kaXNhYmxlICE9PSB0cnVlXG4gICAgICByZXR1cm4gWyBbXG4gICAgICAgIFRvdWNoUGFuLFxuICAgICAgICBwYW4sXG4gICAgICAgIHZvaWQgMCxcbiAgICAgICAge1xuICAgICAgICAgIFsgcHJvcHMuaG9yaXpvbnRhbCA9PT0gdHJ1ZSA/ICd2ZXJ0aWNhbCcgOiAnaG9yaXpvbnRhbCcgXTogdHJ1ZSxcbiAgICAgICAgICBwcmV2ZW50OiB0cnVlLFxuICAgICAgICAgIHN0b3A6IHRydWUsXG4gICAgICAgICAgbW91c2U6IHRydWUsXG4gICAgICAgICAgbW91c2VBbGxEaXI6IHRydWVcbiAgICAgICAgfVxuICAgICAgXSBdXG4gICAgfSlcblxuICAgIGZ1bmN0aW9uIG5vcm1hbGl6ZSAodmFsLCBsaW1pdHMpIHtcbiAgICAgIGlmICh2YWwgPCBsaW1pdHNbIDAgXSkge1xuICAgICAgICBlbWl0KCd1cGRhdGU6bW9kZWxWYWx1ZScsIGxpbWl0c1sgMCBdKVxuICAgICAgfVxuICAgICAgZWxzZSBpZiAodmFsID4gbGltaXRzWyAxIF0pIHtcbiAgICAgICAgZW1pdCgndXBkYXRlOm1vZGVsVmFsdWUnLCBsaW1pdHNbIDEgXSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICB3YXRjaCgoKSA9PiBwcm9wcy5tb2RlbFZhbHVlLCB2ID0+IHtcbiAgICAgIG5vcm1hbGl6ZSh2LCBjb21wdXRlZExpbWl0cy52YWx1ZSlcbiAgICB9KVxuXG4gICAgd2F0Y2goKCkgPT4gcHJvcHMubGltaXRzLCAoKSA9PiB7XG4gICAgICBuZXh0VGljaygoKSA9PiB7XG4gICAgICAgIG5vcm1hbGl6ZShwcm9wcy5tb2RlbFZhbHVlLCBjb21wdXRlZExpbWl0cy52YWx1ZSlcbiAgICAgIH0pXG4gICAgfSlcblxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBjb25zdCBjaGlsZCA9IFtcbiAgICAgICAgaCgnZGl2Jywge1xuICAgICAgICAgIHJlZjogc2lkZVJlZnMuYmVmb3JlLFxuICAgICAgICAgIGNsYXNzOiBbXG4gICAgICAgICAgICAncS1zcGxpdHRlcl9fcGFuZWwgcS1zcGxpdHRlcl9fYmVmb3JlJyArIChwcm9wcy5yZXZlcnNlID09PSB0cnVlID8gJyBjb2wnIDogJycpLFxuICAgICAgICAgICAgcHJvcHMuYmVmb3JlQ2xhc3NcbiAgICAgICAgICBdLFxuICAgICAgICAgIHN0eWxlOiBzdHlsZXMudmFsdWUuYmVmb3JlXG4gICAgICAgIH0sIGhTbG90KHNsb3RzLmJlZm9yZSkpLFxuXG4gICAgICAgIGgoJ2RpdicsIHtcbiAgICAgICAgICBjbGFzczogW1xuICAgICAgICAgICAgJ3Etc3BsaXR0ZXJfX3NlcGFyYXRvcicsXG4gICAgICAgICAgICBwcm9wcy5zZXBhcmF0b3JDbGFzc1xuICAgICAgICAgIF0sXG4gICAgICAgICAgc3R5bGU6IHByb3BzLnNlcGFyYXRvclN0eWxlLFxuICAgICAgICAgICdhcmlhLWRpc2FibGVkJzogcHJvcHMuZGlzYWJsZSA9PT0gdHJ1ZSA/ICd0cnVlJyA6IHZvaWQgMFxuICAgICAgICB9LCBbXG4gICAgICAgICAgaERpcihcbiAgICAgICAgICAgICdkaXYnLFxuICAgICAgICAgICAgeyBjbGFzczogJ3Etc3BsaXR0ZXJfX3NlcGFyYXRvci1hcmVhIGFic29sdXRlLWZ1bGwnIH0sXG4gICAgICAgICAgICBoU2xvdChzbG90cy5zZXBhcmF0b3IpLFxuICAgICAgICAgICAgJ3NlcCcsXG4gICAgICAgICAgICBwcm9wcy5kaXNhYmxlICE9PSB0cnVlLFxuICAgICAgICAgICAgKCkgPT4gc2VwRGlyZWN0aXZlLnZhbHVlXG4gICAgICAgICAgKVxuICAgICAgICBdKSxcblxuICAgICAgICBoKCdkaXYnLCB7XG4gICAgICAgICAgcmVmOiBzaWRlUmVmcy5hZnRlcixcbiAgICAgICAgICBjbGFzczogW1xuICAgICAgICAgICAgJ3Etc3BsaXR0ZXJfX3BhbmVsIHEtc3BsaXR0ZXJfX2FmdGVyJyArIChwcm9wcy5yZXZlcnNlID09PSB0cnVlID8gJycgOiAnIGNvbCcpLFxuICAgICAgICAgICAgcHJvcHMuYWZ0ZXJDbGFzc1xuICAgICAgICAgIF0sXG4gICAgICAgICAgc3R5bGU6IHN0eWxlcy52YWx1ZS5hZnRlclxuICAgICAgICB9LCBoU2xvdChzbG90cy5hZnRlcikpXG4gICAgICBdXG5cbiAgICAgIHJldHVybiBoKCdkaXYnLCB7XG4gICAgICAgIGNsYXNzOiBjbGFzc2VzLnZhbHVlLFxuICAgICAgICByZWY6IHJvb3RSZWZcbiAgICAgIH0sIGhNZXJnZVNsb3Qoc2xvdHMuZGVmYXVsdCwgY2hpbGQpKVxuICAgIH1cbiAgfVxufSlcbiIsImltcG9ydCB7IHdhdGNoLCBvbk1vdW50ZWQsIG9uQmVmb3JlVW5tb3VudCwgZ2V0Q3VycmVudEluc3RhbmNlIH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgeyBjcmVhdGVDb21wb25lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmNyZWF0ZS9jcmVhdGUuanMnXG5pbXBvcnQgeyBnZXRTY3JvbGxUYXJnZXQsIGdldFZlcnRpY2FsU2Nyb2xsUG9zaXRpb24sIGdldEhvcml6b250YWxTY3JvbGxQb3NpdGlvbiwgc2Nyb2xsVGFyZ2V0UHJvcCB9IGZyb20gJy4uLy4uL3V0aWxzL3Njcm9sbC9zY3JvbGwuanMnXG5pbXBvcnQgeyBsaXN0ZW5PcHRzLCBub29wIH0gZnJvbSAnLi4vLi4vdXRpbHMvZXZlbnQvZXZlbnQuanMnXG5cbmNvbnN0IHsgcGFzc2l2ZSB9ID0gbGlzdGVuT3B0c1xuY29uc3QgYXhpc1ZhbHVlcyA9IFsgJ2JvdGgnLCAnaG9yaXpvbnRhbCcsICd2ZXJ0aWNhbCcgXVxuXG5leHBvcnQgZGVmYXVsdCBjcmVhdGVDb21wb25lbnQoe1xuICBuYW1lOiAnUVNjcm9sbE9ic2VydmVyJyxcblxuICBwcm9wczoge1xuICAgIGF4aXM6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIHZhbGlkYXRvcjogdiA9PiBheGlzVmFsdWVzLmluY2x1ZGVzKHYpLFxuICAgICAgZGVmYXVsdDogJ3ZlcnRpY2FsJ1xuICAgIH0sXG5cbiAgICBkZWJvdW5jZTogWyBTdHJpbmcsIE51bWJlciBdLFxuXG4gICAgc2Nyb2xsVGFyZ2V0OiBzY3JvbGxUYXJnZXRQcm9wXG4gIH0sXG5cbiAgZW1pdHM6IFsgJ3Njcm9sbCcgXSxcblxuICBzZXR1cCAocHJvcHMsIHsgZW1pdCB9KSB7XG4gICAgY29uc3Qgc2Nyb2xsID0ge1xuICAgICAgcG9zaXRpb246IHtcbiAgICAgICAgdG9wOiAwLFxuICAgICAgICBsZWZ0OiAwXG4gICAgICB9LFxuXG4gICAgICBkaXJlY3Rpb246ICdkb3duJyxcbiAgICAgIGRpcmVjdGlvbkNoYW5nZWQ6IGZhbHNlLFxuXG4gICAgICBkZWx0YToge1xuICAgICAgICB0b3A6IDAsXG4gICAgICAgIGxlZnQ6IDBcbiAgICAgIH0sXG5cbiAgICAgIGluZmxlY3Rpb25Qb2ludDoge1xuICAgICAgICB0b3A6IDAsXG4gICAgICAgIGxlZnQ6IDBcbiAgICAgIH1cbiAgICB9XG5cbiAgICBsZXQgY2xlYXJUaW1lciA9IG51bGwsIGxvY2FsU2Nyb2xsVGFyZ2V0LCBwYXJlbnRFbFxuXG4gICAgd2F0Y2goKCkgPT4gcHJvcHMuc2Nyb2xsVGFyZ2V0LCAoKSA9PiB7XG4gICAgICB1bmNvbmZpZ3VyZVNjcm9sbFRhcmdldCgpXG4gICAgICBjb25maWd1cmVTY3JvbGxUYXJnZXQoKVxuICAgIH0pXG5cbiAgICBmdW5jdGlvbiBlbWl0RXZlbnQgKCkge1xuICAgICAgY2xlYXJUaW1lciAhPT0gbnVsbCAmJiBjbGVhclRpbWVyKClcblxuICAgICAgY29uc3QgdG9wID0gTWF0aC5tYXgoMCwgZ2V0VmVydGljYWxTY3JvbGxQb3NpdGlvbihsb2NhbFNjcm9sbFRhcmdldCkpXG4gICAgICBjb25zdCBsZWZ0ID0gZ2V0SG9yaXpvbnRhbFNjcm9sbFBvc2l0aW9uKGxvY2FsU2Nyb2xsVGFyZ2V0KVxuXG4gICAgICBjb25zdCBkZWx0YSA9IHtcbiAgICAgICAgdG9wOiB0b3AgLSBzY3JvbGwucG9zaXRpb24udG9wLFxuICAgICAgICBsZWZ0OiBsZWZ0IC0gc2Nyb2xsLnBvc2l0aW9uLmxlZnRcbiAgICAgIH1cblxuICAgICAgaWYgKFxuICAgICAgICAocHJvcHMuYXhpcyA9PT0gJ3ZlcnRpY2FsJyAmJiBkZWx0YS50b3AgPT09IDApXG4gICAgICAgIHx8IChwcm9wcy5heGlzID09PSAnaG9yaXpvbnRhbCcgJiYgZGVsdGEubGVmdCA9PT0gMClcbiAgICAgICkgcmV0dXJuXG5cbiAgICAgIGNvbnN0IGN1ckRpciA9IE1hdGguYWJzKGRlbHRhLnRvcCkgPj0gTWF0aC5hYnMoZGVsdGEubGVmdClcbiAgICAgICAgPyAoZGVsdGEudG9wIDwgMCA/ICd1cCcgOiAnZG93bicpXG4gICAgICAgIDogKGRlbHRhLmxlZnQgPCAwID8gJ2xlZnQnIDogJ3JpZ2h0JylcblxuICAgICAgc2Nyb2xsLnBvc2l0aW9uID0geyB0b3AsIGxlZnQgfVxuICAgICAgc2Nyb2xsLmRpcmVjdGlvbkNoYW5nZWQgPSBzY3JvbGwuZGlyZWN0aW9uICE9PSBjdXJEaXJcbiAgICAgIHNjcm9sbC5kZWx0YSA9IGRlbHRhXG5cbiAgICAgIGlmIChzY3JvbGwuZGlyZWN0aW9uQ2hhbmdlZCA9PT0gdHJ1ZSkge1xuICAgICAgICBzY3JvbGwuZGlyZWN0aW9uID0gY3VyRGlyXG4gICAgICAgIHNjcm9sbC5pbmZsZWN0aW9uUG9pbnQgPSBzY3JvbGwucG9zaXRpb25cbiAgICAgIH1cblxuICAgICAgZW1pdCgnc2Nyb2xsJywgeyAuLi5zY3JvbGwgfSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBjb25maWd1cmVTY3JvbGxUYXJnZXQgKCkge1xuICAgICAgbG9jYWxTY3JvbGxUYXJnZXQgPSBnZXRTY3JvbGxUYXJnZXQocGFyZW50RWwsIHByb3BzLnNjcm9sbFRhcmdldClcbiAgICAgIGxvY2FsU2Nyb2xsVGFyZ2V0LmFkZEV2ZW50TGlzdGVuZXIoJ3Njcm9sbCcsIHRyaWdnZXIsIHBhc3NpdmUpXG4gICAgICB0cmlnZ2VyKHRydWUpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gdW5jb25maWd1cmVTY3JvbGxUYXJnZXQgKCkge1xuICAgICAgaWYgKGxvY2FsU2Nyb2xsVGFyZ2V0ICE9PSB2b2lkIDApIHtcbiAgICAgICAgbG9jYWxTY3JvbGxUYXJnZXQucmVtb3ZlRXZlbnRMaXN0ZW5lcignc2Nyb2xsJywgdHJpZ2dlciwgcGFzc2l2ZSlcbiAgICAgICAgbG9jYWxTY3JvbGxUYXJnZXQgPSB2b2lkIDBcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiB0cmlnZ2VyIChpbW1lZGlhdGVseSkge1xuICAgICAgaWYgKGltbWVkaWF0ZWx5ID09PSB0cnVlIHx8IHByb3BzLmRlYm91bmNlID09PSAwIHx8IHByb3BzLmRlYm91bmNlID09PSAnMCcpIHtcbiAgICAgICAgZW1pdEV2ZW50KClcbiAgICAgIH1cbiAgICAgIGVsc2UgaWYgKGNsZWFyVGltZXIgPT09IG51bGwpIHtcbiAgICAgICAgY29uc3QgWyB0aW1lciwgZm4gXSA9IHByb3BzLmRlYm91bmNlXG4gICAgICAgICAgPyBbIHNldFRpbWVvdXQoZW1pdEV2ZW50LCBwcm9wcy5kZWJvdW5jZSksIGNsZWFyVGltZW91dCBdXG4gICAgICAgICAgOiBbIHJlcXVlc3RBbmltYXRpb25GcmFtZShlbWl0RXZlbnQpLCBjYW5jZWxBbmltYXRpb25GcmFtZSBdXG5cbiAgICAgICAgY2xlYXJUaW1lciA9ICgpID0+IHtcbiAgICAgICAgICBmbih0aW1lcilcbiAgICAgICAgICBjbGVhclRpbWVyID0gbnVsbFxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgeyBwcm94eSB9ID0gZ2V0Q3VycmVudEluc3RhbmNlKClcblxuICAgIHdhdGNoKCgpID0+IHByb3h5LiRxLmxhbmcucnRsLCBlbWl0RXZlbnQpXG5cbiAgICBvbk1vdW50ZWQoKCkgPT4ge1xuICAgICAgcGFyZW50RWwgPSBwcm94eS4kZWwucGFyZW50Tm9kZVxuICAgICAgY29uZmlndXJlU2Nyb2xsVGFyZ2V0KClcbiAgICB9KVxuXG4gICAgb25CZWZvcmVVbm1vdW50KCgpID0+IHtcbiAgICAgIGNsZWFyVGltZXIgIT09IG51bGwgJiYgY2xlYXJUaW1lcigpXG4gICAgICB1bmNvbmZpZ3VyZVNjcm9sbFRhcmdldCgpXG4gICAgfSlcblxuICAgIC8vIGV4cG9zZSBwdWJsaWMgbWV0aG9kc1xuICAgIE9iamVjdC5hc3NpZ24ocHJveHksIHtcbiAgICAgIHRyaWdnZXIsXG4gICAgICBnZXRQb3NpdGlvbjogKCkgPT4gc2Nyb2xsXG4gICAgfSlcblxuICAgIHJldHVybiBub29wXG4gIH1cbn0pXG4iLCJpbXBvcnQgeyBoLCByZWYsIHJlYWN0aXZlLCBjb21wdXRlZCwgd2F0Y2gsIHByb3ZpZGUsIG9uVW5tb3VudGVkLCBnZXRDdXJyZW50SW5zdGFuY2UgfSBmcm9tICd2dWUnXG5cbmltcG9ydCB7IGlzUnVudGltZVNzclByZUh5ZHJhdGlvbiB9IGZyb20gJy4uLy4uL3BsdWdpbnMvcGxhdGZvcm0vUGxhdGZvcm0uanMnXG5cbmltcG9ydCBRU2Nyb2xsT2JzZXJ2ZXIgZnJvbSAnLi4vc2Nyb2xsLW9ic2VydmVyL1FTY3JvbGxPYnNlcnZlci5qcydcbmltcG9ydCBRUmVzaXplT2JzZXJ2ZXIgZnJvbSAnLi4vcmVzaXplLW9ic2VydmVyL1FSZXNpemVPYnNlcnZlci5qcydcblxuaW1wb3J0IHsgY3JlYXRlQ29tcG9uZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuaW1wb3J0IHsgZ2V0U2Nyb2xsYmFyV2lkdGggfSBmcm9tICcuLi8uLi91dGlscy9zY3JvbGwvc2Nyb2xsLmpzJ1xuaW1wb3J0IHsgaE1lcmdlU2xvdCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUucmVuZGVyL3JlbmRlci5qcydcbmltcG9ydCB7IGxheW91dEtleSB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuc3ltYm9scy9zeW1ib2xzLmpzJ1xuXG5leHBvcnQgZGVmYXVsdCBjcmVhdGVDb21wb25lbnQoe1xuICBuYW1lOiAnUUxheW91dCcsXG5cbiAgcHJvcHM6IHtcbiAgICBjb250YWluZXI6IEJvb2xlYW4sXG4gICAgdmlldzoge1xuICAgICAgdHlwZTogU3RyaW5nLFxuICAgICAgZGVmYXVsdDogJ2hoaCBscHIgZmZmJyxcbiAgICAgIHZhbGlkYXRvcjogdiA9PiAvXihofGwpaChofHIpIGxwciAoZnxsKWYoZnxyKSQvLnRlc3Qodi50b0xvd2VyQ2FzZSgpKVxuICAgIH0sXG5cbiAgICBvblNjcm9sbDogRnVuY3Rpb24sXG4gICAgb25TY3JvbGxIZWlnaHQ6IEZ1bmN0aW9uLFxuICAgIG9uUmVzaXplOiBGdW5jdGlvblxuICB9LFxuXG4gIHNldHVwIChwcm9wcywgeyBzbG90cywgZW1pdCB9KSB7XG4gICAgY29uc3QgeyBwcm94eTogeyAkcSB9IH0gPSBnZXRDdXJyZW50SW5zdGFuY2UoKVxuXG4gICAgY29uc3Qgcm9vdFJlZiA9IHJlZihudWxsKVxuXG4gICAgLy8gcGFnZSByZWxhdGVkXG4gICAgY29uc3QgaGVpZ2h0ID0gcmVmKCRxLnNjcmVlbi5oZWlnaHQpXG4gICAgY29uc3Qgd2lkdGggPSByZWYocHJvcHMuY29udGFpbmVyID09PSB0cnVlID8gMCA6ICRxLnNjcmVlbi53aWR0aClcbiAgICBjb25zdCBzY3JvbGwgPSByZWYoeyBwb3NpdGlvbjogMCwgZGlyZWN0aW9uOiAnZG93bicsIGluZmxlY3Rpb25Qb2ludDogMCB9KVxuXG4gICAgLy8gY29udGFpbmVyIG9ubHkgcHJvcFxuICAgIGNvbnN0IGNvbnRhaW5lckhlaWdodCA9IHJlZigwKVxuICAgIGNvbnN0IHNjcm9sbGJhcldpZHRoID0gcmVmKGlzUnVudGltZVNzclByZUh5ZHJhdGlvbi52YWx1ZSA9PT0gdHJ1ZSA/IDAgOiBnZXRTY3JvbGxiYXJXaWR0aCgpKVxuXG4gICAgY29uc3QgY2xhc3NlcyA9IGNvbXB1dGVkKCgpID0+XG4gICAgICAncS1sYXlvdXQgcS1sYXlvdXQtLSdcbiAgICAgICsgKHByb3BzLmNvbnRhaW5lciA9PT0gdHJ1ZSA/ICdjb250YWluZXJpemVkJyA6ICdzdGFuZGFyZCcpXG4gICAgKVxuXG4gICAgY29uc3Qgc3R5bGUgPSBjb21wdXRlZCgoKSA9PiAoXG4gICAgICBwcm9wcy5jb250YWluZXIgPT09IGZhbHNlXG4gICAgICAgID8geyBtaW5IZWlnaHQ6ICRxLnNjcmVlbi5oZWlnaHQgKyAncHgnIH1cbiAgICAgICAgOiBudWxsXG4gICAgKSlcblxuICAgIC8vIHVzZWQgYnkgY29udGFpbmVyIG9ubHlcbiAgICBjb25zdCB0YXJnZXRTdHlsZSA9IGNvbXB1dGVkKCgpID0+IChcbiAgICAgIHNjcm9sbGJhcldpZHRoLnZhbHVlICE9PSAwXG4gICAgICAgID8geyBbICRxLmxhbmcucnRsID09PSB0cnVlID8gJ2xlZnQnIDogJ3JpZ2h0JyBdOiBgJHsgc2Nyb2xsYmFyV2lkdGgudmFsdWUgfXB4YCB9XG4gICAgICAgIDogbnVsbFxuICAgICkpXG5cbiAgICBjb25zdCB0YXJnZXRDaGlsZFN0eWxlID0gY29tcHV0ZWQoKCkgPT4gKFxuICAgICAgc2Nyb2xsYmFyV2lkdGgudmFsdWUgIT09IDBcbiAgICAgICAgPyB7XG4gICAgICAgICAgICBbICRxLmxhbmcucnRsID09PSB0cnVlID8gJ3JpZ2h0JyA6ICdsZWZ0JyBdOiAwLFxuICAgICAgICAgICAgWyAkcS5sYW5nLnJ0bCA9PT0gdHJ1ZSA/ICdsZWZ0JyA6ICdyaWdodCcgXTogYC0keyBzY3JvbGxiYXJXaWR0aC52YWx1ZSB9cHhgLFxuICAgICAgICAgICAgd2lkdGg6IGBjYWxjKDEwMCUgKyAkeyBzY3JvbGxiYXJXaWR0aC52YWx1ZSB9cHgpYFxuICAgICAgICAgIH1cbiAgICAgICAgOiBudWxsXG4gICAgKSlcblxuICAgIGZ1bmN0aW9uIG9uUGFnZVNjcm9sbCAoZGF0YSkge1xuICAgICAgaWYgKHByb3BzLmNvbnRhaW5lciA9PT0gdHJ1ZSB8fCBkb2N1bWVudC5xU2Nyb2xsUHJldmVudGVkICE9PSB0cnVlKSB7XG4gICAgICAgIGNvbnN0IGluZm8gPSB7XG4gICAgICAgICAgcG9zaXRpb246IGRhdGEucG9zaXRpb24udG9wLFxuICAgICAgICAgIGRpcmVjdGlvbjogZGF0YS5kaXJlY3Rpb24sXG4gICAgICAgICAgZGlyZWN0aW9uQ2hhbmdlZDogZGF0YS5kaXJlY3Rpb25DaGFuZ2VkLFxuICAgICAgICAgIGluZmxlY3Rpb25Qb2ludDogZGF0YS5pbmZsZWN0aW9uUG9pbnQudG9wLFxuICAgICAgICAgIGRlbHRhOiBkYXRhLmRlbHRhLnRvcFxuICAgICAgICB9XG5cbiAgICAgICAgc2Nyb2xsLnZhbHVlID0gaW5mb1xuICAgICAgICBwcm9wcy5vblNjcm9sbCAhPT0gdm9pZCAwICYmIGVtaXQoJ3Njcm9sbCcsIGluZm8pXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25QYWdlUmVzaXplIChkYXRhKSB7XG4gICAgICBjb25zdCB7IGhlaWdodDogbmV3SGVpZ2h0LCB3aWR0aDogbmV3V2lkdGggfSA9IGRhdGFcbiAgICAgIGxldCByZXNpemVkID0gZmFsc2VcblxuICAgICAgaWYgKGhlaWdodC52YWx1ZSAhPT0gbmV3SGVpZ2h0KSB7XG4gICAgICAgIHJlc2l6ZWQgPSB0cnVlXG4gICAgICAgIGhlaWdodC52YWx1ZSA9IG5ld0hlaWdodFxuICAgICAgICBwcm9wcy5vblNjcm9sbEhlaWdodCAhPT0gdm9pZCAwICYmIGVtaXQoJ3Njcm9sbEhlaWdodCcsIG5ld0hlaWdodClcbiAgICAgICAgdXBkYXRlU2Nyb2xsYmFyV2lkdGgoKVxuICAgICAgfVxuICAgICAgaWYgKHdpZHRoLnZhbHVlICE9PSBuZXdXaWR0aCkge1xuICAgICAgICByZXNpemVkID0gdHJ1ZVxuICAgICAgICB3aWR0aC52YWx1ZSA9IG5ld1dpZHRoXG4gICAgICB9XG5cbiAgICAgIGlmIChyZXNpemVkID09PSB0cnVlICYmIHByb3BzLm9uUmVzaXplICE9PSB2b2lkIDApIHtcbiAgICAgICAgZW1pdCgncmVzaXplJywgZGF0YSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvbkNvbnRhaW5lclJlc2l6ZSAoeyBoZWlnaHQgfSkge1xuICAgICAgaWYgKGNvbnRhaW5lckhlaWdodC52YWx1ZSAhPT0gaGVpZ2h0KSB7XG4gICAgICAgIGNvbnRhaW5lckhlaWdodC52YWx1ZSA9IGhlaWdodFxuICAgICAgICB1cGRhdGVTY3JvbGxiYXJXaWR0aCgpXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gdXBkYXRlU2Nyb2xsYmFyV2lkdGggKCkge1xuICAgICAgaWYgKHByb3BzLmNvbnRhaW5lciA9PT0gdHJ1ZSkge1xuICAgICAgICBjb25zdCB3aWR0aCA9IGhlaWdodC52YWx1ZSA+IGNvbnRhaW5lckhlaWdodC52YWx1ZVxuICAgICAgICAgID8gZ2V0U2Nyb2xsYmFyV2lkdGgoKVxuICAgICAgICAgIDogMFxuXG4gICAgICAgIGlmIChzY3JvbGxiYXJXaWR0aC52YWx1ZSAhPT0gd2lkdGgpIHtcbiAgICAgICAgICBzY3JvbGxiYXJXaWR0aC52YWx1ZSA9IHdpZHRoXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBsZXQgYW5pbWF0ZVRpbWVyID0gbnVsbFxuXG4gICAgY29uc3QgJGxheW91dCA9IHtcbiAgICAgIGluc3RhbmNlczoge30sXG4gICAgICB2aWV3OiBjb21wdXRlZCgoKSA9PiBwcm9wcy52aWV3KSxcbiAgICAgIGlzQ29udGFpbmVyOiBjb21wdXRlZCgoKSA9PiBwcm9wcy5jb250YWluZXIpLFxuXG4gICAgICByb290UmVmLFxuXG4gICAgICBoZWlnaHQsXG4gICAgICBjb250YWluZXJIZWlnaHQsXG4gICAgICBzY3JvbGxiYXJXaWR0aCxcbiAgICAgIHRvdGFsV2lkdGg6IGNvbXB1dGVkKCgpID0+IHdpZHRoLnZhbHVlICsgc2Nyb2xsYmFyV2lkdGgudmFsdWUpLFxuXG4gICAgICByb3dzOiBjb21wdXRlZCgoKSA9PiB7XG4gICAgICAgIGNvbnN0IHJvd3MgPSBwcm9wcy52aWV3LnRvTG93ZXJDYXNlKCkuc3BsaXQoJyAnKVxuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIHRvcDogcm93c1sgMCBdLnNwbGl0KCcnKSxcbiAgICAgICAgICBtaWRkbGU6IHJvd3NbIDEgXS5zcGxpdCgnJyksXG4gICAgICAgICAgYm90dG9tOiByb3dzWyAyIF0uc3BsaXQoJycpXG4gICAgICAgIH1cbiAgICAgIH0pLFxuXG4gICAgICBoZWFkZXI6IHJlYWN0aXZlKHsgc2l6ZTogMCwgb2Zmc2V0OiAwLCBzcGFjZTogZmFsc2UgfSksXG4gICAgICByaWdodDogcmVhY3RpdmUoeyBzaXplOiAzMDAsIG9mZnNldDogMCwgc3BhY2U6IGZhbHNlIH0pLFxuICAgICAgZm9vdGVyOiByZWFjdGl2ZSh7IHNpemU6IDAsIG9mZnNldDogMCwgc3BhY2U6IGZhbHNlIH0pLFxuICAgICAgbGVmdDogcmVhY3RpdmUoeyBzaXplOiAzMDAsIG9mZnNldDogMCwgc3BhY2U6IGZhbHNlIH0pLFxuXG4gICAgICBzY3JvbGwsXG5cbiAgICAgIGFuaW1hdGUgKCkge1xuICAgICAgICBpZiAoYW5pbWF0ZVRpbWVyICE9PSBudWxsKSB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KGFuaW1hdGVUaW1lcilcbiAgICAgICAgfVxuICAgICAgICBlbHNlIHtcbiAgICAgICAgICBkb2N1bWVudC5ib2R5LmNsYXNzTGlzdC5hZGQoJ3EtYm9keS0tbGF5b3V0LWFuaW1hdGUnKVxuICAgICAgICB9XG5cbiAgICAgICAgYW5pbWF0ZVRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgICAgYW5pbWF0ZVRpbWVyID0gbnVsbFxuICAgICAgICAgIGRvY3VtZW50LmJvZHkuY2xhc3NMaXN0LnJlbW92ZSgncS1ib2R5LS1sYXlvdXQtYW5pbWF0ZScpXG4gICAgICAgIH0sIDE1NSlcbiAgICAgIH0sXG5cbiAgICAgIHVwZGF0ZSAocGFydCwgcHJvcCwgdmFsKSB7XG4gICAgICAgICRsYXlvdXRbIHBhcnQgXVsgcHJvcCBdID0gdmFsXG4gICAgICB9XG4gICAgfVxuXG4gICAgcHJvdmlkZShsYXlvdXRLZXksICRsYXlvdXQpXG5cbiAgICAvLyBwcmV2ZW50IHNjcm9sbGJhciBmbGlja2VyIHdoaWxlIHJlc2l6aW5nIHdpbmRvdyBoZWlnaHRcbiAgICAvLyBpZiBubyBwYWdlIHNjcm9sbGJhciBpcyBhbHJlYWR5IHByZXNlbnRcbiAgICBpZiAoX19RVUFTQVJfU1NSX1NFUlZFUl9fICE9PSB0cnVlICYmIGdldFNjcm9sbGJhcldpZHRoKCkgPiAwKSB7XG4gICAgICBsZXQgdGltZXIgPSBudWxsXG4gICAgICBjb25zdCBlbCA9IGRvY3VtZW50LmJvZHlcblxuICAgICAgZnVuY3Rpb24gcmVzdG9yZVNjcm9sbGJhciAoKSB7XG4gICAgICAgIHRpbWVyID0gbnVsbFxuICAgICAgICBlbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRlLXNjcm9sbGJhcicpXG4gICAgICB9XG5cbiAgICAgIGZ1bmN0aW9uIGhpZGVTY3JvbGxiYXIgKCkge1xuICAgICAgICBpZiAodGltZXIgPT09IG51bGwpIHtcbiAgICAgICAgICAvLyBpZiBpdCBoYXMgbm8gc2Nyb2xsYmFyIHRoZW4gdGhlcmUncyBub3RoaW5nIHRvIGRvXG4gICAgICAgICAgaWYgKGVsLnNjcm9sbEhlaWdodCA+ICRxLnNjcmVlbi5oZWlnaHQpIHJldHVyblxuXG4gICAgICAgICAgZWwuY2xhc3NMaXN0LmFkZCgnaGlkZS1zY3JvbGxiYXInKVxuICAgICAgICB9XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcilcbiAgICAgICAgfVxuXG4gICAgICAgIHRpbWVyID0gc2V0VGltZW91dChyZXN0b3JlU2Nyb2xsYmFyLCAzMDApXG4gICAgICB9XG5cbiAgICAgIGZ1bmN0aW9uIHVwZGF0ZVNjcm9sbEV2ZW50IChhY3Rpb24pIHtcbiAgICAgICAgaWYgKHRpbWVyICE9PSBudWxsICYmIGFjdGlvbiA9PT0gJ3JlbW92ZScpIHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpXG4gICAgICAgICAgcmVzdG9yZVNjcm9sbGJhcigpXG4gICAgICAgIH1cblxuICAgICAgICB3aW5kb3dbIGAkeyBhY3Rpb24gfUV2ZW50TGlzdGVuZXJgIF0oJ3Jlc2l6ZScsIGhpZGVTY3JvbGxiYXIpXG4gICAgICB9XG5cbiAgICAgIHdhdGNoKFxuICAgICAgICAoKSA9PiAocHJvcHMuY29udGFpbmVyICE9PSB0cnVlID8gJ2FkZCcgOiAncmVtb3ZlJyksXG4gICAgICAgIHVwZGF0ZVNjcm9sbEV2ZW50XG4gICAgICApXG5cbiAgICAgIHByb3BzLmNvbnRhaW5lciAhPT0gdHJ1ZSAmJiB1cGRhdGVTY3JvbGxFdmVudCgnYWRkJylcblxuICAgICAgb25Vbm1vdW50ZWQoKCkgPT4ge1xuICAgICAgICB1cGRhdGVTY3JvbGxFdmVudCgncmVtb3ZlJylcbiAgICAgIH0pXG4gICAgfVxuXG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIGNvbnN0IGNvbnRlbnQgPSBoTWVyZ2VTbG90KHNsb3RzLmRlZmF1bHQsIFtcbiAgICAgICAgaChRU2Nyb2xsT2JzZXJ2ZXIsIHsgb25TY3JvbGw6IG9uUGFnZVNjcm9sbCB9KSxcbiAgICAgICAgaChRUmVzaXplT2JzZXJ2ZXIsIHsgb25SZXNpemU6IG9uUGFnZVJlc2l6ZSB9KVxuICAgICAgXSlcblxuICAgICAgY29uc3QgbGF5b3V0ID0gaCgnZGl2Jywge1xuICAgICAgICBjbGFzczogY2xhc3Nlcy52YWx1ZSxcbiAgICAgICAgc3R5bGU6IHN0eWxlLnZhbHVlLFxuICAgICAgICByZWY6IHByb3BzLmNvbnRhaW5lciA9PT0gdHJ1ZSA/IHZvaWQgMCA6IHJvb3RSZWYsXG4gICAgICAgIHRhYmluZGV4OiAtMVxuICAgICAgfSwgY29udGVudClcblxuICAgICAgaWYgKHByb3BzLmNvbnRhaW5lciA9PT0gdHJ1ZSkge1xuICAgICAgICByZXR1cm4gaCgnZGl2Jywge1xuICAgICAgICAgIGNsYXNzOiAncS1sYXlvdXQtY29udGFpbmVyIG92ZXJmbG93LWhpZGRlbicsXG4gICAgICAgICAgcmVmOiByb290UmVmXG4gICAgICAgIH0sIFtcbiAgICAgICAgICBoKFFSZXNpemVPYnNlcnZlciwgeyBvblJlc2l6ZTogb25Db250YWluZXJSZXNpemUgfSksXG4gICAgICAgICAgaCgnZGl2Jywge1xuICAgICAgICAgICAgY2xhc3M6ICdhYnNvbHV0ZS1mdWxsJyxcbiAgICAgICAgICAgIHN0eWxlOiB0YXJnZXRTdHlsZS52YWx1ZVxuICAgICAgICAgIH0sIFtcbiAgICAgICAgICAgIGgoJ2RpdicsIHtcbiAgICAgICAgICAgICAgY2xhc3M6ICdzY3JvbGwnLFxuICAgICAgICAgICAgICBzdHlsZTogdGFyZ2V0Q2hpbGRTdHlsZS52YWx1ZVxuICAgICAgICAgICAgfSwgWyBsYXlvdXQgXSlcbiAgICAgICAgICBdKVxuICAgICAgICBdKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gbGF5b3V0XG4gICAgfVxuICB9XG59KVxuIiwiaW1wb3J0IHsgaCwgb25CZWZvcmVVbm1vdW50LCBUcmFuc2l0aW9uIH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgeyBjcmVhdGVDb21wb25lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmNyZWF0ZS9jcmVhdGUuanMnXG5cbmV4cG9ydCBkZWZhdWx0IGNyZWF0ZUNvbXBvbmVudCh7XG4gIG5hbWU6ICdRU2xpZGVUcmFuc2l0aW9uJyxcblxuICBwcm9wczoge1xuICAgIGFwcGVhcjogQm9vbGVhbixcbiAgICBkdXJhdGlvbjoge1xuICAgICAgdHlwZTogTnVtYmVyLFxuICAgICAgZGVmYXVsdDogMzAwXG4gICAgfVxuICB9LFxuXG4gIGVtaXRzOiBbICdzaG93JywgJ2hpZGUnIF0sXG5cbiAgc2V0dXAgKHByb3BzLCB7IHNsb3RzLCBlbWl0IH0pIHtcbiAgICBsZXQgYW5pbWF0aW5nID0gZmFsc2UsIGRvbmVGbiwgZWxlbWVudFxuICAgIGxldCB0aW1lciA9IG51bGwsIHRpbWVyRmFsbGJhY2sgPSBudWxsLCBhbmltTGlzdGVuZXIsIGxhc3RFdmVudFxuXG4gICAgZnVuY3Rpb24gY2xlYW51cCAoKSB7XG4gICAgICBkb25lRm4gJiYgZG9uZUZuKClcbiAgICAgIGRvbmVGbiA9IG51bGxcbiAgICAgIGFuaW1hdGluZyA9IGZhbHNlXG5cbiAgICAgIGlmICh0aW1lciAhPT0gbnVsbCkge1xuICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpXG4gICAgICAgIHRpbWVyID0gbnVsbFxuICAgICAgfVxuXG4gICAgICBpZiAodGltZXJGYWxsYmFjayAhPT0gbnVsbCkge1xuICAgICAgICBjbGVhclRpbWVvdXQodGltZXJGYWxsYmFjaylcbiAgICAgICAgdGltZXJGYWxsYmFjayA9IG51bGxcbiAgICAgIH1cblxuICAgICAgZWxlbWVudCAhPT0gdm9pZCAwICYmIGVsZW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigndHJhbnNpdGlvbmVuZCcsIGFuaW1MaXN0ZW5lcilcbiAgICAgIGFuaW1MaXN0ZW5lciA9IG51bGxcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBiZWdpbiAoZWwsIGhlaWdodCwgZG9uZSkge1xuICAgICAgLy8gaGVyZSBvdmVyZmxvd1kgaXMgJ2hpZGRlbidcbiAgICAgIGlmIChoZWlnaHQgIT09IHZvaWQgMCkge1xuICAgICAgICBlbC5zdHlsZS5oZWlnaHQgPSBgJHsgaGVpZ2h0IH1weGBcbiAgICAgIH1cbiAgICAgIGVsLnN0eWxlLnRyYW5zaXRpb24gPSBgaGVpZ2h0ICR7IHByb3BzLmR1cmF0aW9uIH1tcyBjdWJpYy1iZXppZXIoLjI1LCAuOCwgLjUwLCAxKWBcblxuICAgICAgYW5pbWF0aW5nID0gdHJ1ZVxuICAgICAgZG9uZUZuID0gZG9uZVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGVuZCAoZWwsIGV2ZW50KSB7XG4gICAgICBlbC5zdHlsZS5vdmVyZmxvd1kgPSBudWxsXG4gICAgICBlbC5zdHlsZS5oZWlnaHQgPSBudWxsXG4gICAgICBlbC5zdHlsZS50cmFuc2l0aW9uID0gbnVsbFxuICAgICAgY2xlYW51cCgpXG4gICAgICBldmVudCAhPT0gbGFzdEV2ZW50ICYmIGVtaXQoZXZlbnQpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25FbnRlciAoZWwsIGRvbmUpIHtcbiAgICAgIGxldCBwb3MgPSAwXG4gICAgICBlbGVtZW50ID0gZWxcblxuICAgICAgLy8gaWYgYW5pbWF0aW9uZyBvdmVyZmxvd1kgaXMgYWxyZWFkeSAnaGlkZGVuJ1xuICAgICAgaWYgKGFuaW1hdGluZyA9PT0gdHJ1ZSkge1xuICAgICAgICBjbGVhbnVwKClcbiAgICAgICAgcG9zID0gZWwub2Zmc2V0SGVpZ2h0ID09PSBlbC5zY3JvbGxIZWlnaHQgPyAwIDogdm9pZCAwXG4gICAgICB9XG4gICAgICBlbHNlIHtcbiAgICAgICAgbGFzdEV2ZW50ID0gJ2hpZGUnXG4gICAgICAgIGVsLnN0eWxlLm92ZXJmbG93WSA9ICdoaWRkZW4nXG4gICAgICB9XG5cbiAgICAgIGJlZ2luKGVsLCBwb3MsIGRvbmUpXG5cbiAgICAgIHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgIHRpbWVyID0gbnVsbFxuICAgICAgICBlbC5zdHlsZS5oZWlnaHQgPSBgJHsgZWwuc2Nyb2xsSGVpZ2h0IH1weGBcbiAgICAgICAgYW5pbUxpc3RlbmVyID0gZXZ0ID0+IHtcbiAgICAgICAgICB0aW1lckZhbGxiYWNrID0gbnVsbFxuXG4gICAgICAgICAgaWYgKE9iamVjdChldnQpICE9PSBldnQgfHwgZXZ0LnRhcmdldCA9PT0gZWwpIHtcbiAgICAgICAgICAgIGVuZChlbCwgJ3Nob3cnKVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCd0cmFuc2l0aW9uZW5kJywgYW5pbUxpc3RlbmVyKVxuICAgICAgICB0aW1lckZhbGxiYWNrID0gc2V0VGltZW91dChhbmltTGlzdGVuZXIsIHByb3BzLmR1cmF0aW9uICogMS4xKVxuICAgICAgfSwgMTAwKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIG9uTGVhdmUgKGVsLCBkb25lKSB7XG4gICAgICBsZXQgcG9zXG4gICAgICBlbGVtZW50ID0gZWxcblxuICAgICAgaWYgKGFuaW1hdGluZyA9PT0gdHJ1ZSkge1xuICAgICAgICBjbGVhbnVwKClcbiAgICAgIH1cbiAgICAgIGVsc2Uge1xuICAgICAgICBsYXN0RXZlbnQgPSAnc2hvdydcbiAgICAgICAgLy8gd2UgbmVlZCB0byBzZXQgb3ZlcmZsb3dZICdoaWRkZW4nIGJlZm9yZSBjYWxjdWxhdGluZyB0aGUgaGVpZ2h0XG4gICAgICAgIC8vIG9yIGVsc2Ugd2UgZ2V0IHNtYWxsIGRpZmZlcmVuY2VzXG4gICAgICAgIGVsLnN0eWxlLm92ZXJmbG93WSA9ICdoaWRkZW4nXG4gICAgICAgIHBvcyA9IGVsLnNjcm9sbEhlaWdodFxuICAgICAgfVxuXG4gICAgICBiZWdpbihlbCwgcG9zLCBkb25lKVxuXG4gICAgICB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICB0aW1lciA9IG51bGxcbiAgICAgICAgZWwuc3R5bGUuaGVpZ2h0ID0gMFxuICAgICAgICBhbmltTGlzdGVuZXIgPSBldnQgPT4ge1xuICAgICAgICAgIHRpbWVyRmFsbGJhY2sgPSBudWxsXG5cbiAgICAgICAgICBpZiAoT2JqZWN0KGV2dCkgIT09IGV2dCB8fCBldnQudGFyZ2V0ID09PSBlbCkge1xuICAgICAgICAgICAgZW5kKGVsLCAnaGlkZScpXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ3RyYW5zaXRpb25lbmQnLCBhbmltTGlzdGVuZXIpXG4gICAgICAgIHRpbWVyRmFsbGJhY2sgPSBzZXRUaW1lb3V0KGFuaW1MaXN0ZW5lciwgcHJvcHMuZHVyYXRpb24gKiAxLjEpXG4gICAgICB9LCAxMDApXG4gICAgfVxuXG4gICAgb25CZWZvcmVVbm1vdW50KCgpID0+IHtcbiAgICAgIGFuaW1hdGluZyA9PT0gdHJ1ZSAmJiBjbGVhbnVwKClcbiAgICB9KVxuXG4gICAgcmV0dXJuICgpID0+IGgoVHJhbnNpdGlvbiwge1xuICAgICAgY3NzOiBmYWxzZSxcbiAgICAgIGFwcGVhcjogcHJvcHMuYXBwZWFyLFxuICAgICAgb25FbnRlcixcbiAgICAgIG9uTGVhdmVcbiAgICB9LCBzbG90cy5kZWZhdWx0KVxuICB9XG59KVxuIiwiaW1wb3J0IHtcbiAgaCwgcmVmLCBjb21wdXRlZCwgd2F0Y2gsXG4gIHdpdGhEaXJlY3RpdmVzLCB2U2hvdywgbmV4dFRpY2ssIGdldEN1cnJlbnRJbnN0YW5jZSwgb25CZWZvcmVVcGRhdGVcbn0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgUUljb24gZnJvbSAnLi4vaWNvbi9RSWNvbi5qcydcbmltcG9ydCBRQ2hlY2tib3ggZnJvbSAnLi4vY2hlY2tib3gvUUNoZWNrYm94LmpzJ1xuaW1wb3J0IFFTbGlkZVRyYW5zaXRpb24gZnJvbSAnLi4vc2xpZGUtdHJhbnNpdGlvbi9RU2xpZGVUcmFuc2l0aW9uLmpzJ1xuaW1wb3J0IFFTcGlubmVyIGZyb20gJy4uL3NwaW5uZXIvUVNwaW5uZXIuanMnXG5cbmltcG9ydCB1c2VEYXJrLCB7IHVzZURhcmtQcm9wcyB9IGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLWRhcmsvdXNlLWRhcmsuanMnXG5cbmltcG9ydCB7IGNyZWF0ZUNvbXBvbmVudCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuY3JlYXRlL2NyZWF0ZS5qcydcbmltcG9ydCB7IHN0b3BBbmRQcmV2ZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvZXZlbnQvZXZlbnQuanMnXG5pbXBvcnQgeyBzaG91bGRJZ25vcmVLZXkgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmtleWJvYXJkL2tleS1jb21wb3NpdGlvbi5qcydcbmltcG9ydCB7IGluamVjdFByb3AgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmluamVjdC1vYmotcHJvcC9pbmplY3Qtb2JqLXByb3AuanMnXG5cbmNvbnN0IHRpY2tTdHJhdGVneU9wdGlvbnMgPSBbICdub25lJywgJ3N0cmljdCcsICdsZWFmJywgJ2xlYWYtZmlsdGVyZWQnIF1cblxuZXhwb3J0IGRlZmF1bHQgY3JlYXRlQ29tcG9uZW50KHtcbiAgbmFtZTogJ1FUcmVlJyxcblxuICBwcm9wczoge1xuICAgIC4uLnVzZURhcmtQcm9wcyxcblxuICAgIG5vZGVzOiB7XG4gICAgICB0eXBlOiBBcnJheSxcbiAgICAgIHJlcXVpcmVkOiB0cnVlXG4gICAgfSxcbiAgICBub2RlS2V5OiB7XG4gICAgICB0eXBlOiBTdHJpbmcsXG4gICAgICByZXF1aXJlZDogdHJ1ZVxuICAgIH0sXG4gICAgbGFiZWxLZXk6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIGRlZmF1bHQ6ICdsYWJlbCdcbiAgICB9LFxuICAgIGNoaWxkcmVuS2V5OiB7XG4gICAgICB0eXBlOiBTdHJpbmcsXG4gICAgICBkZWZhdWx0OiAnY2hpbGRyZW4nXG4gICAgfSxcblxuICAgIGRlbnNlOiBCb29sZWFuLFxuXG4gICAgY29sb3I6IFN0cmluZyxcbiAgICBjb250cm9sQ29sb3I6IFN0cmluZyxcbiAgICB0ZXh0Q29sb3I6IFN0cmluZyxcbiAgICBzZWxlY3RlZENvbG9yOiBTdHJpbmcsXG5cbiAgICBpY29uOiBTdHJpbmcsXG5cbiAgICB0aWNrU3RyYXRlZ3k6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIGRlZmF1bHQ6ICdub25lJyxcbiAgICAgIHZhbGlkYXRvcjogdiA9PiB0aWNrU3RyYXRlZ3lPcHRpb25zLmluY2x1ZGVzKHYpXG4gICAgfSxcbiAgICB0aWNrZWQ6IEFycmF5LCAvLyB2LW1vZGVsOnRpY2tlZFxuICAgIGV4cGFuZGVkOiBBcnJheSwgLy8gdi1tb2RlbDpleHBhbmRlZFxuICAgIHNlbGVjdGVkOiB7fSwgLy8gdi1tb2RlbDpzZWxlY3RlZFxuXG4gICAgbm9TZWxlY3Rpb25VbnNldDogQm9vbGVhbixcblxuICAgIGRlZmF1bHRFeHBhbmRBbGw6IEJvb2xlYW4sXG4gICAgYWNjb3JkaW9uOiBCb29sZWFuLFxuXG4gICAgZmlsdGVyOiBTdHJpbmcsXG4gICAgZmlsdGVyTWV0aG9kOiBGdW5jdGlvbixcblxuICAgIGR1cmF0aW9uOiB7fSxcbiAgICBub0Nvbm5lY3RvcnM6IEJvb2xlYW4sXG4gICAgbm9UcmFuc2l0aW9uOiBCb29sZWFuLFxuXG4gICAgbm9Ob2Rlc0xhYmVsOiBTdHJpbmcsXG4gICAgbm9SZXN1bHRzTGFiZWw6IFN0cmluZ1xuICB9LFxuXG4gIGVtaXRzOiBbXG4gICAgJ3VwZGF0ZTpleHBhbmRlZCcsXG4gICAgJ3VwZGF0ZTp0aWNrZWQnLFxuICAgICd1cGRhdGU6c2VsZWN0ZWQnLFxuICAgICdsYXp5TG9hZCcsXG4gICAgJ2FmdGVyU2hvdycsXG4gICAgJ2FmdGVySGlkZSdcbiAgXSxcblxuICBzZXR1cCAocHJvcHMsIHsgc2xvdHMsIGVtaXQgfSkge1xuICAgIGNvbnN0IHsgcHJveHkgfSA9IGdldEN1cnJlbnRJbnN0YW5jZSgpXG4gICAgY29uc3QgeyAkcSB9ID0gcHJveHlcblxuICAgIGNvbnN0IGlzRGFyayA9IHVzZURhcmsocHJvcHMsICRxKVxuXG4gICAgY29uc3QgbGF6eSA9IHJlZih7fSlcbiAgICBjb25zdCBpbm5lclRpY2tlZCA9IHJlZihwcm9wcy50aWNrZWQgfHwgW10pXG4gICAgY29uc3QgaW5uZXJFeHBhbmRlZCA9IHJlZihwcm9wcy5leHBhbmRlZCB8fCBbXSlcblxuICAgIGxldCBibHVyVGFyZ2V0cyA9IHt9XG5cbiAgICBvbkJlZm9yZVVwZGF0ZSgoKSA9PiB7XG4gICAgICBibHVyVGFyZ2V0cyA9IHt9XG4gICAgfSlcblxuICAgIGNvbnN0IGNsYXNzZXMgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgYHEtdHJlZSBxLXRyZWUtLSR7IHByb3BzLmRlbnNlID09PSB0cnVlID8gJ2RlbnNlJyA6ICdzdGFuZGFyZCcgfWBcbiAgICAgICsgKHByb3BzLm5vQ29ubmVjdG9ycyA9PT0gdHJ1ZSA/ICcgcS10cmVlLS1uby1jb25uZWN0b3JzJyA6ICcnKVxuICAgICAgKyAoaXNEYXJrLnZhbHVlID09PSB0cnVlID8gJyBxLXRyZWUtLWRhcmsnIDogJycpXG4gICAgICArIChwcm9wcy5jb2xvciAhPT0gdm9pZCAwID8gYCB0ZXh0LSR7IHByb3BzLmNvbG9yIH1gIDogJycpXG4gICAgKVxuXG4gICAgY29uc3QgaGFzU2VsZWN0aW9uID0gY29tcHV0ZWQoKCkgPT4gcHJvcHMuc2VsZWN0ZWQgIT09IHZvaWQgMClcblxuICAgIGNvbnN0IGNvbXB1dGVkSWNvbiA9IGNvbXB1dGVkKCgpID0+IHByb3BzLmljb24gfHwgJHEuaWNvblNldC50cmVlLmljb24pXG5cbiAgICBjb25zdCBjb21wdXRlZENvbnRyb2xDb2xvciA9IGNvbXB1dGVkKCgpID0+IHByb3BzLmNvbnRyb2xDb2xvciB8fCBwcm9wcy5jb2xvcilcblxuICAgIGNvbnN0IHRleHRDb2xvckNsYXNzID0gY29tcHV0ZWQoKCkgPT4gKFxuICAgICAgcHJvcHMudGV4dENvbG9yICE9PSB2b2lkIDBcbiAgICAgICAgPyBgIHRleHQtJHsgcHJvcHMudGV4dENvbG9yIH1gXG4gICAgICAgIDogJydcbiAgICApKVxuXG4gICAgY29uc3Qgc2VsZWN0ZWRDb2xvckNsYXNzID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgY29uc3QgY29sb3IgPSBwcm9wcy5zZWxlY3RlZENvbG9yIHx8IHByb3BzLmNvbG9yXG4gICAgICByZXR1cm4gY29sb3IgPyBgIHRleHQtJHsgY29sb3IgfWAgOiAnJ1xuICAgIH0pXG5cbiAgICBjb25zdCBjb21wdXRlZEZpbHRlck1ldGhvZCA9IGNvbXB1dGVkKCgpID0+IChcbiAgICAgIHByb3BzLmZpbHRlck1ldGhvZCAhPT0gdm9pZCAwXG4gICAgICAgID8gcHJvcHMuZmlsdGVyTWV0aG9kXG4gICAgICAgIDogKG5vZGUsIGZpbHRlcikgPT4ge1xuICAgICAgICAgICAgY29uc3QgZmlsdCA9IGZpbHRlci50b0xvd2VyQ2FzZSgpXG4gICAgICAgICAgICByZXR1cm4gbm9kZVsgcHJvcHMubGFiZWxLZXkgXVxuICAgICAgICAgICAgJiYgbm9kZVsgcHJvcHMubGFiZWxLZXkgXS50b0xvd2VyQ2FzZSgpLmluZGV4T2YoZmlsdCkgIT09IC0xXG4gICAgICAgICAgfVxuICAgICkpXG5cbiAgICBjb25zdCBtZXRhID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgY29uc3QgbWV0YSA9IHt9XG5cbiAgICAgIGNvbnN0IHRyYXZlbCA9IChub2RlLCBwYXJlbnQpID0+IHtcbiAgICAgICAgY29uc3QgdGlja1N0cmF0ZWd5ID0gbm9kZS50aWNrU3RyYXRlZ3kgfHwgKHBhcmVudCA/IHBhcmVudC50aWNrU3RyYXRlZ3kgOiBwcm9wcy50aWNrU3RyYXRlZ3kpXG4gICAgICAgIGNvbnN0XG4gICAgICAgICAga2V5ID0gbm9kZVsgcHJvcHMubm9kZUtleSBdLFxuICAgICAgICAgIGlzUGFyZW50ID0gbm9kZVsgcHJvcHMuY2hpbGRyZW5LZXkgXSAmJiBBcnJheS5pc0FycmF5KG5vZGVbIHByb3BzLmNoaWxkcmVuS2V5IF0pICYmIG5vZGVbIHByb3BzLmNoaWxkcmVuS2V5IF0ubGVuZ3RoICE9PSAwLFxuICAgICAgICAgIHNlbGVjdGFibGUgPSBub2RlLmRpc2FibGVkICE9PSB0cnVlICYmIGhhc1NlbGVjdGlvbi52YWx1ZSA9PT0gdHJ1ZSAmJiBub2RlLnNlbGVjdGFibGUgIT09IGZhbHNlLFxuICAgICAgICAgIGV4cGFuZGFibGUgPSBub2RlLmRpc2FibGVkICE9PSB0cnVlICYmIG5vZGUuZXhwYW5kYWJsZSAhPT0gZmFsc2UsXG4gICAgICAgICAgaGFzVGlja2luZyA9IHRpY2tTdHJhdGVneSAhPT0gJ25vbmUnLFxuICAgICAgICAgIHN0cmljdFRpY2tpbmcgPSB0aWNrU3RyYXRlZ3kgPT09ICdzdHJpY3QnLFxuICAgICAgICAgIGxlYWZGaWx0ZXJlZFRpY2tpbmcgPSB0aWNrU3RyYXRlZ3kgPT09ICdsZWFmLWZpbHRlcmVkJyxcbiAgICAgICAgICBsZWFmVGlja2luZyA9IHRpY2tTdHJhdGVneSA9PT0gJ2xlYWYnIHx8IHRpY2tTdHJhdGVneSA9PT0gJ2xlYWYtZmlsdGVyZWQnXG5cbiAgICAgICAgbGV0IHRpY2thYmxlID0gbm9kZS5kaXNhYmxlZCAhPT0gdHJ1ZSAmJiBub2RlLnRpY2thYmxlICE9PSBmYWxzZVxuICAgICAgICBpZiAobGVhZlRpY2tpbmcgPT09IHRydWUgJiYgdGlja2FibGUgPT09IHRydWUgJiYgcGFyZW50ICYmIHBhcmVudC50aWNrYWJsZSAhPT0gdHJ1ZSkge1xuICAgICAgICAgIHRpY2thYmxlID0gZmFsc2VcbiAgICAgICAgfVxuXG4gICAgICAgIGxldCBsb2NhbExhenkgPSBub2RlLmxhenlcbiAgICAgICAgaWYgKFxuICAgICAgICAgIGxvY2FsTGF6eSA9PT0gdHJ1ZVxuICAgICAgICAgICYmIGxhenkudmFsdWVbIGtleSBdICE9PSB2b2lkIDBcbiAgICAgICAgICAmJiBBcnJheS5pc0FycmF5KG5vZGVbIHByb3BzLmNoaWxkcmVuS2V5IF0pID09PSB0cnVlXG4gICAgICAgICkge1xuICAgICAgICAgIGxvY2FsTGF6eSA9IGxhenkudmFsdWVbIGtleSBdXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBtID0ge1xuICAgICAgICAgIGtleSxcbiAgICAgICAgICBwYXJlbnQsXG4gICAgICAgICAgaXNQYXJlbnQsXG4gICAgICAgICAgbGF6eTogbG9jYWxMYXp5LFxuICAgICAgICAgIGRpc2FibGVkOiBub2RlLmRpc2FibGVkLFxuICAgICAgICAgIGxpbms6IG5vZGUuZGlzYWJsZWQgIT09IHRydWUgJiYgKHNlbGVjdGFibGUgPT09IHRydWUgfHwgKGV4cGFuZGFibGUgPT09IHRydWUgJiYgKGlzUGFyZW50ID09PSB0cnVlIHx8IGxvY2FsTGF6eSA9PT0gdHJ1ZSkpKSxcbiAgICAgICAgICBjaGlsZHJlbjogW10sXG4gICAgICAgICAgbWF0Y2hlc0ZpbHRlcjogcHJvcHMuZmlsdGVyID8gY29tcHV0ZWRGaWx0ZXJNZXRob2QudmFsdWUobm9kZSwgcHJvcHMuZmlsdGVyKSA6IHRydWUsXG5cbiAgICAgICAgICBzZWxlY3RlZDoga2V5ID09PSBwcm9wcy5zZWxlY3RlZCAmJiBzZWxlY3RhYmxlID09PSB0cnVlLFxuICAgICAgICAgIHNlbGVjdGFibGUsXG4gICAgICAgICAgZXhwYW5kZWQ6IGlzUGFyZW50ID09PSB0cnVlID8gaW5uZXJFeHBhbmRlZC52YWx1ZS5pbmNsdWRlcyhrZXkpIDogZmFsc2UsXG4gICAgICAgICAgZXhwYW5kYWJsZSxcbiAgICAgICAgICBub1RpY2s6IG5vZGUubm9UaWNrID09PSB0cnVlIHx8IChzdHJpY3RUaWNraW5nICE9PSB0cnVlICYmIGxvY2FsTGF6eSAmJiBsb2NhbExhenkgIT09ICdsb2FkZWQnKSxcbiAgICAgICAgICB0aWNrYWJsZSxcbiAgICAgICAgICB0aWNrU3RyYXRlZ3ksXG4gICAgICAgICAgaGFzVGlja2luZyxcbiAgICAgICAgICBzdHJpY3RUaWNraW5nLFxuICAgICAgICAgIGxlYWZGaWx0ZXJlZFRpY2tpbmcsXG4gICAgICAgICAgbGVhZlRpY2tpbmcsXG4gICAgICAgICAgdGlja2VkOiBzdHJpY3RUaWNraW5nID09PSB0cnVlXG4gICAgICAgICAgICA/IGlubmVyVGlja2VkLnZhbHVlLmluY2x1ZGVzKGtleSlcbiAgICAgICAgICAgIDogKGlzUGFyZW50ID09PSB0cnVlID8gZmFsc2UgOiBpbm5lclRpY2tlZC52YWx1ZS5pbmNsdWRlcyhrZXkpKVxuICAgICAgICB9XG5cbiAgICAgICAgbWV0YVsga2V5IF0gPSBtXG5cbiAgICAgICAgaWYgKGlzUGFyZW50ID09PSB0cnVlKSB7XG4gICAgICAgICAgbS5jaGlsZHJlbiA9IG5vZGVbIHByb3BzLmNoaWxkcmVuS2V5IF0ubWFwKG4gPT4gdHJhdmVsKG4sIG0pKVxuXG4gICAgICAgICAgaWYgKHByb3BzLmZpbHRlcikge1xuICAgICAgICAgICAgaWYgKG0ubWF0Y2hlc0ZpbHRlciAhPT0gdHJ1ZSkge1xuICAgICAgICAgICAgICBtLm1hdGNoZXNGaWx0ZXIgPSBtLmNoaWxkcmVuLnNvbWUobiA9PiBuLm1hdGNoZXNGaWx0ZXIpXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlbHNlIGlmIChcbiAgICAgICAgICAgICAgbS5ub1RpY2sgIT09IHRydWVcbiAgICAgICAgICAgICAgJiYgbS5kaXNhYmxlZCAhPT0gdHJ1ZVxuICAgICAgICAgICAgICAmJiBtLnRpY2thYmxlID09PSB0cnVlXG4gICAgICAgICAgICAgICYmIGxlYWZGaWx0ZXJlZFRpY2tpbmcgPT09IHRydWVcbiAgICAgICAgICAgICAgJiYgbS5jaGlsZHJlbi5ldmVyeShuID0+IG4ubWF0Y2hlc0ZpbHRlciAhPT0gdHJ1ZSB8fCBuLm5vVGljayA9PT0gdHJ1ZSB8fCBuLnRpY2thYmxlICE9PSB0cnVlKSA9PT0gdHJ1ZVxuICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgIG0udGlja2FibGUgPSBmYWxzZVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cblxuICAgICAgICAgIGlmIChtLm1hdGNoZXNGaWx0ZXIgPT09IHRydWUpIHtcbiAgICAgICAgICAgIGlmIChtLm5vVGljayAhPT0gdHJ1ZSAmJiBzdHJpY3RUaWNraW5nICE9PSB0cnVlICYmIG0uY2hpbGRyZW4uZXZlcnkobiA9PiBuLm5vVGljaykgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgbS5ub1RpY2sgPSB0cnVlXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChsZWFmVGlja2luZykge1xuICAgICAgICAgICAgICBtLnRpY2tlZCA9IGZhbHNlXG4gICAgICAgICAgICAgIG0uaW5kZXRlcm1pbmF0ZSA9IG0uY2hpbGRyZW4uc29tZShub2RlID0+IG5vZGUuaW5kZXRlcm1pbmF0ZSA9PT0gdHJ1ZSlcbiAgICAgICAgICAgICAgbS50aWNrYWJsZSA9IG0udGlja2FibGUgPT09IHRydWUgJiYgbS5jaGlsZHJlbi5zb21lKG5vZGUgPT4gbm9kZS50aWNrYWJsZSlcblxuICAgICAgICAgICAgICBpZiAobS5pbmRldGVybWluYXRlICE9PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgY29uc3Qgc2VsID0gbS5jaGlsZHJlblxuICAgICAgICAgICAgICAgICAgLnJlZHVjZSgoYWNjLCBtZXRhKSA9PiAobWV0YS50aWNrZWQgPT09IHRydWUgPyBhY2MgKyAxIDogYWNjKSwgMClcblxuICAgICAgICAgICAgICAgIGlmIChzZWwgPT09IG0uY2hpbGRyZW4ubGVuZ3RoKSB7XG4gICAgICAgICAgICAgICAgICBtLnRpY2tlZCA9IHRydWVcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZWxzZSBpZiAoc2VsID4gMCkge1xuICAgICAgICAgICAgICAgICAgbS5pbmRldGVybWluYXRlID0gdHJ1ZVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgIGlmIChtLmluZGV0ZXJtaW5hdGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBtLmluZGV0ZXJtaW5hdGVOZXh0U3RhdGUgPSBtLmNoaWxkcmVuXG4gICAgICAgICAgICAgICAgICAuZXZlcnkobWV0YSA9PiBtZXRhLnRpY2thYmxlICE9PSB0cnVlIHx8IG1ldGEudGlja2VkICE9PSB0cnVlKVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIG1cbiAgICAgIH1cblxuICAgICAgcHJvcHMubm9kZXMuZm9yRWFjaChub2RlID0+IHRyYXZlbChub2RlLCBudWxsKSlcbiAgICAgIHJldHVybiBtZXRhXG4gICAgfSlcblxuICAgIHdhdGNoKCgpID0+IHByb3BzLnRpY2tlZCwgdmFsID0+IHtcbiAgICAgIGlubmVyVGlja2VkLnZhbHVlID0gdmFsXG4gICAgfSlcblxuICAgIHdhdGNoKCgpID0+IHByb3BzLmV4cGFuZGVkLCB2YWwgPT4ge1xuICAgICAgaW5uZXJFeHBhbmRlZC52YWx1ZSA9IHZhbFxuICAgIH0pXG5cbiAgICBmdW5jdGlvbiBnZXROb2RlQnlLZXkgKGtleSkge1xuICAgICAgY29uc3QgcmVkdWNlID0gW10ucmVkdWNlXG5cbiAgICAgIGNvbnN0IGZpbmQgPSAocmVzdWx0LCBub2RlKSA9PiB7XG4gICAgICAgIGlmIChyZXN1bHQgfHwgIW5vZGUpIHtcbiAgICAgICAgICByZXR1cm4gcmVzdWx0XG4gICAgICAgIH1cbiAgICAgICAgaWYgKEFycmF5LmlzQXJyYXkobm9kZSkgPT09IHRydWUpIHtcbiAgICAgICAgICByZXR1cm4gcmVkdWNlLmNhbGwoT2JqZWN0KG5vZGUpLCBmaW5kLCByZXN1bHQpXG4gICAgICAgIH1cbiAgICAgICAgaWYgKG5vZGVbIHByb3BzLm5vZGVLZXkgXSA9PT0ga2V5KSB7XG4gICAgICAgICAgcmV0dXJuIG5vZGVcbiAgICAgICAgfVxuICAgICAgICBpZiAobm9kZVsgcHJvcHMuY2hpbGRyZW5LZXkgXSkge1xuICAgICAgICAgIHJldHVybiBmaW5kKG51bGwsIG5vZGVbIHByb3BzLmNoaWxkcmVuS2V5IF0pXG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIGZpbmQobnVsbCwgcHJvcHMubm9kZXMpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZ2V0VGlja2VkTm9kZXMgKCkge1xuICAgICAgcmV0dXJuIGlubmVyVGlja2VkLnZhbHVlLm1hcChrZXkgPT4gZ2V0Tm9kZUJ5S2V5KGtleSkpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZ2V0RXhwYW5kZWROb2RlcyAoKSB7XG4gICAgICByZXR1cm4gaW5uZXJFeHBhbmRlZC52YWx1ZS5tYXAoa2V5ID0+IGdldE5vZGVCeUtleShrZXkpKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGlzRXhwYW5kZWQgKGtleSkge1xuICAgICAgcmV0dXJuIGtleSAmJiBtZXRhLnZhbHVlWyBrZXkgXVxuICAgICAgICA/IG1ldGEudmFsdWVbIGtleSBdLmV4cGFuZGVkXG4gICAgICAgIDogZmFsc2VcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBjb2xsYXBzZUFsbCAoKSB7XG4gICAgICBpZiAocHJvcHMuZXhwYW5kZWQgIT09IHZvaWQgMCkge1xuICAgICAgICBlbWl0KCd1cGRhdGU6ZXhwYW5kZWQnLCBbXSlcbiAgICAgIH1cbiAgICAgIGVsc2Uge1xuICAgICAgICBpbm5lckV4cGFuZGVkLnZhbHVlID0gW11cbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBleHBhbmRBbGwgKCkge1xuICAgICAgY29uc3QgZXhwYW5kZWQgPSBbXVxuICAgICAgY29uc3QgdHJhdmVsID0gbm9kZSA9PiB7XG4gICAgICAgIGlmIChub2RlWyBwcm9wcy5jaGlsZHJlbktleSBdICYmIG5vZGVbIHByb3BzLmNoaWxkcmVuS2V5IF0ubGVuZ3RoICE9PSAwKSB7XG4gICAgICAgICAgaWYgKG5vZGUuZXhwYW5kYWJsZSAhPT0gZmFsc2UgJiYgbm9kZS5kaXNhYmxlZCAhPT0gdHJ1ZSkge1xuICAgICAgICAgICAgZXhwYW5kZWQucHVzaChub2RlWyBwcm9wcy5ub2RlS2V5IF0pXG4gICAgICAgICAgICBub2RlWyBwcm9wcy5jaGlsZHJlbktleSBdLmZvckVhY2godHJhdmVsKVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBwcm9wcy5ub2Rlcy5mb3JFYWNoKHRyYXZlbClcblxuICAgICAgaWYgKHByb3BzLmV4cGFuZGVkICE9PSB2b2lkIDApIHtcbiAgICAgICAgZW1pdCgndXBkYXRlOmV4cGFuZGVkJywgZXhwYW5kZWQpXG4gICAgICB9XG4gICAgICBlbHNlIHtcbiAgICAgICAgaW5uZXJFeHBhbmRlZC52YWx1ZSA9IGV4cGFuZGVkXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gc2V0RXhwYW5kZWQgKGtleSwgc3RhdGUsIG5vZGUgPSBnZXROb2RlQnlLZXkoa2V5KSwgbSA9IG1ldGEudmFsdWVbIGtleSBdKSB7XG4gICAgICBpZiAobS5sYXp5ICYmIG0ubGF6eSAhPT0gJ2xvYWRlZCcpIHtcbiAgICAgICAgaWYgKG0ubGF6eSA9PT0gJ2xvYWRpbmcnKSByZXR1cm5cblxuICAgICAgICBsYXp5LnZhbHVlWyBrZXkgXSA9ICdsb2FkaW5nJ1xuICAgICAgICBpZiAoQXJyYXkuaXNBcnJheShub2RlWyBwcm9wcy5jaGlsZHJlbktleSBdKSAhPT0gdHJ1ZSkge1xuICAgICAgICAgIG5vZGVbIHByb3BzLmNoaWxkcmVuS2V5IF0gPSBbXVxuICAgICAgICB9XG4gICAgICAgIGVtaXQoJ2xhenlMb2FkJywge1xuICAgICAgICAgIG5vZGUsXG4gICAgICAgICAga2V5LFxuICAgICAgICAgIGRvbmU6IGNoaWxkcmVuID0+IHtcbiAgICAgICAgICAgIGxhenkudmFsdWVbIGtleSBdID0gJ2xvYWRlZCdcbiAgICAgICAgICAgIG5vZGVbIHByb3BzLmNoaWxkcmVuS2V5IF0gPSBBcnJheS5pc0FycmF5KGNoaWxkcmVuKSA9PT0gdHJ1ZSA/IGNoaWxkcmVuIDogW11cbiAgICAgICAgICAgIG5leHRUaWNrKCgpID0+IHtcbiAgICAgICAgICAgICAgY29uc3QgbG9jYWxNZXRhID0gbWV0YS52YWx1ZVsga2V5IF1cbiAgICAgICAgICAgICAgaWYgKGxvY2FsTWV0YSAmJiBsb2NhbE1ldGEuaXNQYXJlbnQgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBsb2NhbFNldEV4cGFuZGVkKGtleSwgdHJ1ZSlcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSlcbiAgICAgICAgICB9LFxuICAgICAgICAgIGZhaWw6ICgpID0+IHtcbiAgICAgICAgICAgIGRlbGV0ZSBsYXp5LnZhbHVlWyBrZXkgXVxuICAgICAgICAgICAgaWYgKG5vZGVbIHByb3BzLmNoaWxkcmVuS2V5IF0ubGVuZ3RoID09PSAwKSB7XG4gICAgICAgICAgICAgIGRlbGV0ZSBub2RlWyBwcm9wcy5jaGlsZHJlbktleSBdXG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9KVxuICAgICAgfVxuICAgICAgZWxzZSBpZiAobS5pc1BhcmVudCA9PT0gdHJ1ZSAmJiBtLmV4cGFuZGFibGUgPT09IHRydWUpIHtcbiAgICAgICAgbG9jYWxTZXRFeHBhbmRlZChrZXksIHN0YXRlKVxuICAgICAgfVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGxvY2FsU2V0RXhwYW5kZWQgKGtleSwgc3RhdGUpIHtcbiAgICAgIGxldCB0YXJnZXQgPSBpbm5lckV4cGFuZGVkLnZhbHVlXG4gICAgICBjb25zdCBzaG91bGRFbWl0ID0gcHJvcHMuZXhwYW5kZWQgIT09IHZvaWQgMFxuXG4gICAgICBpZiAoc2hvdWxkRW1pdCA9PT0gdHJ1ZSkge1xuICAgICAgICB0YXJnZXQgPSB0YXJnZXQuc2xpY2UoKVxuICAgICAgfVxuXG4gICAgICBpZiAoc3RhdGUpIHtcbiAgICAgICAgaWYgKHByb3BzLmFjY29yZGlvbikge1xuICAgICAgICAgIGlmIChtZXRhLnZhbHVlWyBrZXkgXSkge1xuICAgICAgICAgICAgY29uc3QgY29sbGFwc2UgPSBbXVxuICAgICAgICAgICAgaWYgKG1ldGEudmFsdWVbIGtleSBdLnBhcmVudCkge1xuICAgICAgICAgICAgICBtZXRhLnZhbHVlWyBrZXkgXS5wYXJlbnQuY2hpbGRyZW4uZm9yRWFjaChtID0+IHtcbiAgICAgICAgICAgICAgICBpZiAobS5rZXkgIT09IGtleSAmJiBtLmV4cGFuZGFibGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAgIGNvbGxhcHNlLnB1c2gobS5rZXkpXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgIHByb3BzLm5vZGVzLmZvckVhY2gobm9kZSA9PiB7XG4gICAgICAgICAgICAgICAgY29uc3QgayA9IG5vZGVbIHByb3BzLm5vZGVLZXkgXVxuICAgICAgICAgICAgICAgIGlmIChrICE9PSBrZXkpIHtcbiAgICAgICAgICAgICAgICAgIGNvbGxhcHNlLnB1c2goaylcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY29sbGFwc2UubGVuZ3RoICE9PSAwKSB7XG4gICAgICAgICAgICAgIHRhcmdldCA9IHRhcmdldC5maWx0ZXIoayA9PiBjb2xsYXBzZS5pbmNsdWRlcyhrKSA9PT0gZmFsc2UpXG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgdGFyZ2V0ID0gdGFyZ2V0LmNvbmNhdChbIGtleSBdKVxuICAgICAgICAgIC5maWx0ZXIoKGtleSwgaW5kZXgsIHNlbGYpID0+IHNlbGYuaW5kZXhPZihrZXkpID09PSBpbmRleClcbiAgICAgIH1cbiAgICAgIGVsc2Uge1xuICAgICAgICB0YXJnZXQgPSB0YXJnZXQuZmlsdGVyKGsgPT4gayAhPT0ga2V5KVxuICAgICAgfVxuXG4gICAgICBpZiAoc2hvdWxkRW1pdCA9PT0gdHJ1ZSkge1xuICAgICAgICBlbWl0KCd1cGRhdGU6ZXhwYW5kZWQnLCB0YXJnZXQpXG4gICAgICB9XG4gICAgICBlbHNlIHtcbiAgICAgICAgaW5uZXJFeHBhbmRlZC52YWx1ZSA9IHRhcmdldFxuICAgICAgfVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGlzVGlja2VkIChrZXkpIHtcbiAgICAgIHJldHVybiBrZXkgJiYgbWV0YS52YWx1ZVsga2V5IF1cbiAgICAgICAgPyBtZXRhLnZhbHVlWyBrZXkgXS50aWNrZWRcbiAgICAgICAgOiBmYWxzZVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIHNldFRpY2tlZCAoa2V5cywgc3RhdGUpIHtcbiAgICAgIGxldCB0YXJnZXQgPSBpbm5lclRpY2tlZC52YWx1ZVxuICAgICAgY29uc3Qgc2hvdWxkRW1pdCA9IHByb3BzLnRpY2tlZCAhPT0gdm9pZCAwXG5cbiAgICAgIGlmIChzaG91bGRFbWl0ID09PSB0cnVlKSB7XG4gICAgICAgIHRhcmdldCA9IHRhcmdldC5zbGljZSgpXG4gICAgICB9XG5cbiAgICAgIGlmIChzdGF0ZSkge1xuICAgICAgICB0YXJnZXQgPSB0YXJnZXQuY29uY2F0KGtleXMpXG4gICAgICAgICAgLmZpbHRlcigoa2V5LCBpbmRleCwgc2VsZikgPT4gc2VsZi5pbmRleE9mKGtleSkgPT09IGluZGV4KVxuICAgICAgfVxuICAgICAgZWxzZSB7XG4gICAgICAgIHRhcmdldCA9IHRhcmdldC5maWx0ZXIoayA9PiBrZXlzLmluY2x1ZGVzKGspID09PSBmYWxzZSlcbiAgICAgIH1cblxuICAgICAgaWYgKHNob3VsZEVtaXQgPT09IHRydWUpIHtcbiAgICAgICAgZW1pdCgndXBkYXRlOnRpY2tlZCcsIHRhcmdldClcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBnZXRTbG90U2NvcGUgKG5vZGUsIG1ldGEsIGtleSkge1xuICAgICAgY29uc3Qgc2NvcGUgPSB7IHRyZWU6IHByb3h5LCBub2RlLCBrZXksIGNvbG9yOiBwcm9wcy5jb2xvciwgZGFyazogaXNEYXJrLnZhbHVlIH1cblxuICAgICAgaW5qZWN0UHJvcChcbiAgICAgICAgc2NvcGUsXG4gICAgICAgICdleHBhbmRlZCcsXG4gICAgICAgICgpID0+IHsgcmV0dXJuIG1ldGEuZXhwYW5kZWQgfSxcbiAgICAgICAgdmFsID0+IHsgdmFsICE9PSBtZXRhLmV4cGFuZGVkICYmIHNldEV4cGFuZGVkKGtleSwgdmFsKSB9XG4gICAgICApXG5cbiAgICAgIGluamVjdFByb3AoXG4gICAgICAgIHNjb3BlLFxuICAgICAgICAndGlja2VkJyxcbiAgICAgICAgKCkgPT4geyByZXR1cm4gbWV0YS50aWNrZWQgfSxcbiAgICAgICAgdmFsID0+IHsgdmFsICE9PSBtZXRhLnRpY2tlZCAmJiBzZXRUaWNrZWQoWyBrZXkgXSwgdmFsKSB9XG4gICAgICApXG5cbiAgICAgIHJldHVybiBzY29wZVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGdldENoaWxkcmVuIChub2Rlcykge1xuICAgICAgcmV0dXJuIChcbiAgICAgICAgcHJvcHMuZmlsdGVyXG4gICAgICAgICAgPyBub2Rlcy5maWx0ZXIobiA9PiBtZXRhLnZhbHVlWyBuWyBwcm9wcy5ub2RlS2V5IF0gXS5tYXRjaGVzRmlsdGVyKVxuICAgICAgICAgIDogbm9kZXNcbiAgICAgICkubWFwKGNoaWxkID0+IGdldE5vZGUoY2hpbGQpKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGdldE5vZGVNZWRpYSAobm9kZSkge1xuICAgICAgaWYgKG5vZGUuaWNvbiAhPT0gdm9pZCAwKSB7XG4gICAgICAgIHJldHVybiBoKFFJY29uLCB7XG4gICAgICAgICAgY2xhc3M6ICdxLXRyZWVfX2ljb24gcS1tci1zbScsXG4gICAgICAgICAgbmFtZTogbm9kZS5pY29uLFxuICAgICAgICAgIGNvbG9yOiBub2RlLmljb25Db2xvclxuICAgICAgICB9KVxuICAgICAgfVxuICAgICAgY29uc3Qgc3JjID0gbm9kZS5pbWcgfHwgbm9kZS5hdmF0YXJcbiAgICAgIGlmIChzcmMpIHtcbiAgICAgICAgcmV0dXJuIGgoJ2ltZycsIHtcbiAgICAgICAgICBjbGFzczogYHEtdHJlZV9fJHsgbm9kZS5pbWcgPyAnaW1nJyA6ICdhdmF0YXInIH0gcS1tci1zbWAsXG4gICAgICAgICAgc3JjXG4gICAgICAgIH0pXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25TaG93ICgpIHtcbiAgICAgIGVtaXQoJ2FmdGVyU2hvdycpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25IaWRlICgpIHtcbiAgICAgIGVtaXQoJ2FmdGVySGlkZScpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZ2V0Tm9kZSAobm9kZSkge1xuICAgICAgY29uc3RcbiAgICAgICAga2V5ID0gbm9kZVsgcHJvcHMubm9kZUtleSBdLFxuICAgICAgICBtID0gbWV0YS52YWx1ZVsga2V5IF0sXG4gICAgICAgIGhlYWRlciA9IG5vZGUuaGVhZGVyXG4gICAgICAgICAgPyBzbG90c1sgYGhlYWRlci0keyBub2RlLmhlYWRlciB9YCBdIHx8IHNsb3RzWyAnZGVmYXVsdC1oZWFkZXInIF1cbiAgICAgICAgICA6IHNsb3RzWyAnZGVmYXVsdC1oZWFkZXInIF1cblxuICAgICAgY29uc3QgY2hpbGRyZW4gPSBtLmlzUGFyZW50ID09PSB0cnVlXG4gICAgICAgID8gZ2V0Q2hpbGRyZW4obm9kZVsgcHJvcHMuY2hpbGRyZW5LZXkgXSlcbiAgICAgICAgOiBbXVxuXG4gICAgICBjb25zdCBpc1BhcmVudCA9IGNoaWxkcmVuLmxlbmd0aCAhPT0gMCB8fCAobS5sYXp5ICYmIG0ubGF6eSAhPT0gJ2xvYWRlZCcpXG5cbiAgICAgIGxldCBib2R5ID0gbm9kZS5ib2R5XG4gICAgICAgID8gc2xvdHNbIGBib2R5LSR7IG5vZGUuYm9keSB9YCBdIHx8IHNsb3RzWyAnZGVmYXVsdC1ib2R5JyBdXG4gICAgICAgIDogc2xvdHNbICdkZWZhdWx0LWJvZHknIF1cblxuICAgICAgY29uc3Qgc2xvdFNjb3BlID0gaGVhZGVyICE9PSB2b2lkIDAgfHwgYm9keSAhPT0gdm9pZCAwXG4gICAgICAgID8gZ2V0U2xvdFNjb3BlKG5vZGUsIG0sIGtleSlcbiAgICAgICAgOiBudWxsXG5cbiAgICAgIGlmIChib2R5ICE9PSB2b2lkIDApIHtcbiAgICAgICAgYm9keSA9IGgoJ2RpdicsIHsgY2xhc3M6ICdxLXRyZWVfX25vZGUtYm9keSByZWxhdGl2ZS1wb3NpdGlvbicgfSwgW1xuICAgICAgICAgIGgoJ2RpdicsIHsgY2xhc3M6IHRleHRDb2xvckNsYXNzLnZhbHVlIH0sIFtcbiAgICAgICAgICAgIGJvZHkoc2xvdFNjb3BlKVxuICAgICAgICAgIF0pXG4gICAgICAgIF0pXG4gICAgICB9XG5cbiAgICAgIHJldHVybiBoKCdkaXYnLCB7XG4gICAgICAgIGtleSxcbiAgICAgICAgY2xhc3M6ICdxLXRyZWVfX25vZGUgcmVsYXRpdmUtcG9zaXRpb24nXG4gICAgICAgICAgKyBgIHEtdHJlZV9fbm9kZS0tJHsgaXNQYXJlbnQgPT09IHRydWUgPyAncGFyZW50JyA6ICdjaGlsZCcgfWBcbiAgICAgIH0sIFtcbiAgICAgICAgaCgnZGl2Jywge1xuICAgICAgICAgIGNsYXNzOiAncS10cmVlX19ub2RlLWhlYWRlciByZWxhdGl2ZS1wb3NpdGlvbiByb3cgbm8td3JhcCBpdGVtcy1jZW50ZXInXG4gICAgICAgICAgICArIChtLmxpbmsgPT09IHRydWUgPyAnIHEtdHJlZV9fbm9kZS0tbGluayBxLWhvdmVyYWJsZSBxLWZvY3VzYWJsZScgOiAnJylcbiAgICAgICAgICAgICsgKG0uc2VsZWN0ZWQgPT09IHRydWUgPyAnIHEtdHJlZV9fbm9kZS0tc2VsZWN0ZWQnIDogJycpXG4gICAgICAgICAgICArIChtLmRpc2FibGVkID09PSB0cnVlID8gJyBxLXRyZWVfX25vZGUtLWRpc2FibGVkJyA6ICcnKSxcbiAgICAgICAgICB0YWJpbmRleDogbS5saW5rID09PSB0cnVlID8gMCA6IC0xLFxuICAgICAgICAgIGFyaWFFeHBhbmRlZDogY2hpbGRyZW4ubGVuZ3RoID4gMCA/IG0uZXhwYW5kZWQgOiBudWxsLFxuICAgICAgICAgIHJvbGU6ICd0cmVlaXRlbScsXG4gICAgICAgICAgb25DbGljazogKGUpID0+IHtcbiAgICAgICAgICAgIG9uQ2xpY2sobm9kZSwgbSwgZSlcbiAgICAgICAgICB9LFxuICAgICAgICAgIG9uS2V5cHJlc3MgKGUpIHtcbiAgICAgICAgICAgIGlmIChzaG91bGRJZ25vcmVLZXkoZSkgIT09IHRydWUpIHtcbiAgICAgICAgICAgICAgaWYgKGUua2V5Q29kZSA9PT0gMTMpIHsgb25DbGljayhub2RlLCBtLCBlLCB0cnVlKSB9XG4gICAgICAgICAgICAgIGVsc2UgaWYgKGUua2V5Q29kZSA9PT0gMzIpIHsgb25FeHBhbmRDbGljayhub2RlLCBtLCBlLCB0cnVlKSB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9LCBbXG4gICAgICAgICAgaCgnZGl2Jywge1xuICAgICAgICAgICAgY2xhc3M6ICdxLWZvY3VzLWhlbHBlcicsXG4gICAgICAgICAgICB0YWJpbmRleDogLTEsXG4gICAgICAgICAgICByZWY6IGVsID0+IHsgYmx1clRhcmdldHNbIG0ua2V5IF0gPSBlbCB9XG4gICAgICAgICAgfSksXG5cbiAgICAgICAgICBtLmxhenkgPT09ICdsb2FkaW5nJ1xuICAgICAgICAgICAgPyBoKFFTcGlubmVyLCB7XG4gICAgICAgICAgICAgIGNsYXNzOiAncS10cmVlX19zcGlubmVyJyxcbiAgICAgICAgICAgICAgY29sb3I6IGNvbXB1dGVkQ29udHJvbENvbG9yLnZhbHVlXG4gICAgICAgICAgICB9KVxuICAgICAgICAgICAgOiAoXG4gICAgICAgICAgICAgICAgaXNQYXJlbnQgPT09IHRydWVcbiAgICAgICAgICAgICAgICAgID8gaChRSWNvbiwge1xuICAgICAgICAgICAgICAgICAgICBjbGFzczogJ3EtdHJlZV9fYXJyb3cnXG4gICAgICAgICAgICAgICAgICAgICsgKG0uZXhwYW5kZWQgPT09IHRydWUgPyAnIHEtdHJlZV9fYXJyb3ctLXJvdGF0ZScgOiAnJyksXG4gICAgICAgICAgICAgICAgICAgIG5hbWU6IGNvbXB1dGVkSWNvbi52YWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgb25DbGljayAoZSkgeyBvbkV4cGFuZENsaWNrKG5vZGUsIG0sIGUpIH1cbiAgICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgICA6IG51bGxcbiAgICAgICAgICAgICAgKSxcblxuICAgICAgICAgIG0uaGFzVGlja2luZyA9PT0gdHJ1ZSAmJiBtLm5vVGljayAhPT0gdHJ1ZVxuICAgICAgICAgICAgPyBoKFFDaGVja2JveCwge1xuICAgICAgICAgICAgICBjbGFzczogJ3EtdHJlZV9fdGlja2JveCcsXG4gICAgICAgICAgICAgIG1vZGVsVmFsdWU6IG0uaW5kZXRlcm1pbmF0ZSA9PT0gdHJ1ZSA/IG51bGwgOiBtLnRpY2tlZCxcbiAgICAgICAgICAgICAgY29sb3I6IGNvbXB1dGVkQ29udHJvbENvbG9yLnZhbHVlLFxuICAgICAgICAgICAgICBkYXJrOiBpc0RhcmsudmFsdWUsXG4gICAgICAgICAgICAgIGRlbnNlOiB0cnVlLFxuICAgICAgICAgICAgICBrZWVwQ29sb3I6IHRydWUsXG4gICAgICAgICAgICAgIGRpc2FibGU6IG0udGlja2FibGUgIT09IHRydWUsXG4gICAgICAgICAgICAgIG9uS2V5ZG93bjogc3RvcEFuZFByZXZlbnQsXG4gICAgICAgICAgICAgICdvblVwZGF0ZTptb2RlbFZhbHVlJzogdiA9PiB7XG4gICAgICAgICAgICAgICAgb25UaWNrZWRDbGljayhtLCB2KVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KVxuICAgICAgICAgICAgOiBudWxsLFxuXG4gICAgICAgICAgaCgnZGl2Jywge1xuICAgICAgICAgICAgY2xhc3M6ICdxLXRyZWVfX25vZGUtaGVhZGVyLWNvbnRlbnQgY29sIHJvdyBuby13cmFwIGl0ZW1zLWNlbnRlcidcbiAgICAgICAgICAgICAgKyAobS5zZWxlY3RlZCA9PT0gdHJ1ZSA/IHNlbGVjdGVkQ29sb3JDbGFzcy52YWx1ZSA6IHRleHRDb2xvckNsYXNzLnZhbHVlKVxuICAgICAgICAgIH0sIFtcbiAgICAgICAgICAgIGhlYWRlclxuICAgICAgICAgICAgICA/IGhlYWRlcihzbG90U2NvcGUpXG4gICAgICAgICAgICAgIDogW1xuICAgICAgICAgICAgICAgICAgZ2V0Tm9kZU1lZGlhKG5vZGUpLFxuICAgICAgICAgICAgICAgICAgaCgnZGl2Jywgbm9kZVsgcHJvcHMubGFiZWxLZXkgXSlcbiAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgXSlcbiAgICAgICAgXSksXG5cbiAgICAgICAgaXNQYXJlbnQgPT09IHRydWVcbiAgICAgICAgICA/IChcbiAgICAgICAgICAgICAgcHJvcHMubm9UcmFuc2l0aW9uID09PSB0cnVlXG4gICAgICAgICAgICAgICAgPyAoXG4gICAgICAgICAgICAgICAgICAgIG0uZXhwYW5kZWQgPT09IHRydWVcbiAgICAgICAgICAgICAgICAgICAgICA/IGgoJ2RpdicsIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzOiAncS10cmVlX19ub2RlLWNvbGxhcHNpYmxlJyArIHRleHRDb2xvckNsYXNzLnZhbHVlLFxuICAgICAgICAgICAgICAgICAgICAgICAga2V5OiBgJHsga2V5IH1fX3FgXG4gICAgICAgICAgICAgICAgICAgICAgfSwgW1xuICAgICAgICAgICAgICAgICAgICAgICAgYm9keSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGgoJ2RpdicsIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3M6ICdxLXRyZWVfX2NoaWxkcmVuJ1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICsgKG0uZGlzYWJsZWQgPT09IHRydWUgPyAnIHEtdHJlZV9fbm9kZS0tZGlzYWJsZWQnIDogJycpLFxuICAgICAgICAgICAgICAgICAgICAgICAgICByb2xlOiAnZ3JvdXAnXG4gICAgICAgICAgICAgICAgICAgICAgICB9LCBjaGlsZHJlbilcbiAgICAgICAgICAgICAgICAgICAgICBdKVxuICAgICAgICAgICAgICAgICAgICAgIDogbnVsbFxuICAgICAgICAgICAgICAgICAgKVxuXG4gICAgICAgICAgICAgICAgOiBoKFFTbGlkZVRyYW5zaXRpb24sIHtcbiAgICAgICAgICAgICAgICAgIGR1cmF0aW9uOiBwcm9wcy5kdXJhdGlvbixcbiAgICAgICAgICAgICAgICAgIG9uU2hvdyxcbiAgICAgICAgICAgICAgICAgIG9uSGlkZVxuICAgICAgICAgICAgICAgIH0sICgpID0+IHdpdGhEaXJlY3RpdmVzKFxuICAgICAgICAgICAgICAgICAgaCgnZGl2Jywge1xuICAgICAgICAgICAgICAgICAgICBjbGFzczogJ3EtdHJlZV9fbm9kZS1jb2xsYXBzaWJsZScgKyB0ZXh0Q29sb3JDbGFzcy52YWx1ZSxcbiAgICAgICAgICAgICAgICAgICAga2V5OiBgJHsga2V5IH1fX3FgXG4gICAgICAgICAgICAgICAgICB9LCBbXG4gICAgICAgICAgICAgICAgICAgIGJvZHksXG4gICAgICAgICAgICAgICAgICAgIGgoJ2RpdicsIHtcbiAgICAgICAgICAgICAgICAgICAgICBjbGFzczogJ3EtdHJlZV9fY2hpbGRyZW4nXG4gICAgICAgICAgICAgICAgICAgICAgICArIChtLmRpc2FibGVkID09PSB0cnVlID8gJyBxLXRyZWVfX25vZGUtLWRpc2FibGVkJyA6ICcnKSxcbiAgICAgICAgICAgICAgICAgICAgICByb2xlOiAnZ3JvdXAnXG4gICAgICAgICAgICAgICAgICAgIH0sIGNoaWxkcmVuKVxuICAgICAgICAgICAgICAgICAgXSksXG4gICAgICAgICAgICAgICAgICBbIFsgdlNob3csIG0uZXhwYW5kZWQgXSBdXG4gICAgICAgICAgICAgICAgKSlcbiAgICAgICAgICAgIClcbiAgICAgICAgICA6IGJvZHlcbiAgICAgIF0pXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gYmx1ciAoa2V5KSB7XG4gICAgICBjb25zdCBibHVyVGFyZ2V0ID0gYmx1clRhcmdldHNbIGtleSBdXG4gICAgICBibHVyVGFyZ2V0ICYmIGJsdXJUYXJnZXQuZm9jdXMoKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIG9uQ2xpY2sgKG5vZGUsIG1ldGEsIGUsIGtleWJvYXJkKSB7XG4gICAgICBrZXlib2FyZCAhPT0gdHJ1ZSAmJiBtZXRhLnNlbGVjdGFibGUgIT09IGZhbHNlICYmIGJsdXIobWV0YS5rZXkpXG5cbiAgICAgIGlmIChoYXNTZWxlY3Rpb24udmFsdWUgJiYgbWV0YS5zZWxlY3RhYmxlKSB7XG4gICAgICAgIGlmIChwcm9wcy5ub1NlbGVjdGlvblVuc2V0ID09PSBmYWxzZSkge1xuICAgICAgICAgIGVtaXQoJ3VwZGF0ZTpzZWxlY3RlZCcsIG1ldGEua2V5ICE9PSBwcm9wcy5zZWxlY3RlZCA/IG1ldGEua2V5IDogbnVsbClcbiAgICAgICAgfVxuICAgICAgICBlbHNlIGlmIChtZXRhLmtleSAhPT0gcHJvcHMuc2VsZWN0ZWQpIHtcbiAgICAgICAgICBlbWl0KCd1cGRhdGU6c2VsZWN0ZWQnLCBtZXRhLmtleSA9PT0gdm9pZCAwID8gbnVsbCA6IG1ldGEua2V5KVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBlbHNlIHtcbiAgICAgICAgb25FeHBhbmRDbGljayhub2RlLCBtZXRhLCBlLCBrZXlib2FyZClcbiAgICAgIH1cblxuICAgICAgaWYgKHR5cGVvZiBub2RlLmhhbmRsZXIgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgbm9kZS5oYW5kbGVyKG5vZGUpXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25FeHBhbmRDbGljayAobm9kZSwgbWV0YSwgZSwga2V5Ym9hcmQpIHtcbiAgICAgIGlmIChlICE9PSB2b2lkIDApIHtcbiAgICAgICAgc3RvcEFuZFByZXZlbnQoZSlcbiAgICAgIH1cbiAgICAgIGtleWJvYXJkICE9PSB0cnVlICYmIG1ldGEuc2VsZWN0YWJsZSAhPT0gZmFsc2UgJiYgYmx1cihtZXRhLmtleSlcbiAgICAgIHNldEV4cGFuZGVkKG1ldGEua2V5LCAhbWV0YS5leHBhbmRlZCwgbm9kZSwgbWV0YSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvblRpY2tlZENsaWNrIChtZXRhLCBzdGF0ZSkge1xuICAgICAgaWYgKG1ldGEuaW5kZXRlcm1pbmF0ZSA9PT0gdHJ1ZSkge1xuICAgICAgICBzdGF0ZSA9IG1ldGEuaW5kZXRlcm1pbmF0ZU5leHRTdGF0ZVxuICAgICAgfVxuICAgICAgaWYgKG1ldGEuc3RyaWN0VGlja2luZykge1xuICAgICAgICBzZXRUaWNrZWQoWyBtZXRhLmtleSBdLCBzdGF0ZSlcbiAgICAgIH1cbiAgICAgIGVsc2UgaWYgKG1ldGEubGVhZlRpY2tpbmcpIHtcbiAgICAgICAgY29uc3Qga2V5cyA9IFtdXG4gICAgICAgIGNvbnN0IHRyYXZlbCA9IG1ldGEgPT4ge1xuICAgICAgICAgIGlmIChtZXRhLmlzUGFyZW50KSB7XG4gICAgICAgICAgICBpZiAoc3RhdGUgIT09IHRydWUgJiYgbWV0YS5ub1RpY2sgIT09IHRydWUgJiYgbWV0YS50aWNrYWJsZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICBrZXlzLnB1c2gobWV0YS5rZXkpXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAobWV0YS5sZWFmVGlja2luZyA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICBtZXRhLmNoaWxkcmVuLmZvckVhY2godHJhdmVsKVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgICBlbHNlIGlmIChcbiAgICAgICAgICAgIG1ldGEubm9UaWNrICE9PSB0cnVlXG4gICAgICAgICAgICAmJiBtZXRhLnRpY2thYmxlID09PSB0cnVlXG4gICAgICAgICAgICAmJiAobWV0YS5sZWFmRmlsdGVyZWRUaWNraW5nICE9PSB0cnVlIHx8IG1ldGEubWF0Y2hlc0ZpbHRlciA9PT0gdHJ1ZSlcbiAgICAgICAgICApIHtcbiAgICAgICAgICAgIGtleXMucHVzaChtZXRhLmtleSlcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgdHJhdmVsKG1ldGEpXG4gICAgICAgIHNldFRpY2tlZChrZXlzLCBzdGF0ZSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICBwcm9wcy5kZWZhdWx0RXhwYW5kQWxsID09PSB0cnVlICYmIGV4cGFuZEFsbCgpXG5cbiAgICAvLyBleHBvc2UgcHVibGljIG1ldGhvZHNcbiAgICBPYmplY3QuYXNzaWduKHByb3h5LCB7XG4gICAgICBnZXROb2RlQnlLZXksXG4gICAgICBnZXRUaWNrZWROb2RlcyxcbiAgICAgIGdldEV4cGFuZGVkTm9kZXMsXG4gICAgICBpc0V4cGFuZGVkLFxuICAgICAgY29sbGFwc2VBbGwsXG4gICAgICBleHBhbmRBbGwsXG4gICAgICBzZXRFeHBhbmRlZCxcbiAgICAgIGlzVGlja2VkLFxuICAgICAgc2V0VGlja2VkXG4gICAgfSlcblxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBjb25zdCBjaGlsZHJlbiA9IGdldENoaWxkcmVuKHByb3BzLm5vZGVzKVxuXG4gICAgICByZXR1cm4gaChcbiAgICAgICAgJ2RpdicsIHtcbiAgICAgICAgICBjbGFzczogY2xhc3Nlcy52YWx1ZSxcbiAgICAgICAgICByb2xlOiAndHJlZSdcbiAgICAgICAgfSxcbiAgICAgICAgY2hpbGRyZW4ubGVuZ3RoID09PSAwXG4gICAgICAgICAgPyAoXG4gICAgICAgICAgICAgIHByb3BzLmZpbHRlclxuICAgICAgICAgICAgICAgID8gcHJvcHMubm9SZXN1bHRzTGFiZWwgfHwgJHEubGFuZy50cmVlLm5vUmVzdWx0c1xuICAgICAgICAgICAgICAgIDogcHJvcHMubm9Ob2Rlc0xhYmVsIHx8ICRxLmxhbmcudHJlZS5ub05vZGVzXG4gICAgICAgICAgICApXG4gICAgICAgICAgOiBjaGlsZHJlblxuICAgICAgKVxuICAgIH1cbiAgfVxufSlcbiIsIjx0ZW1wbGF0ZT5cbiAgPCEtLSDtirjrpqwg66mU64m0IC0tPlxuICA8cS10cmVlXG4gICAgOm5vZGVzPVwibWVudVRyZWVcIlxuICAgIG5vZGUta2V5PVwiaWRcIlxuICAgIEB1cGRhdGU6c2VsZWN0ZWQ9XCJoYW5kbGVUcmVlQ2xpY2tcIlxuICAgIHNlbGVjdGVkPVwic2VsZWN0ZWROb2RlXCJcbiAgICB2LW1vZGVsOmV4cGFuZGVkPVwiZXhwYW5kZWROb2Rlc1wiXG4gICAgOmV4cGFuZGFibGU9XCJ0cnVlXCJcbiAgICBzdHlsZT1cIm1pbi13aWR0aDogMjAwcHg7IG1heC13aWR0aDogNjAwcHhcIlxuICA+XG4gIDwvcS10cmVlPlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdCBzZXR1cD5cbmltcG9ydCB7IHJlZiwgb25Nb3VudGVkLCB3YXRjaCB9IGZyb20gJ3Z1ZSdcblxuY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wcyh7XG4gIGlzTG9nZ2VkSW46IHtcbiAgICB0eXBlOiBCb29sZWFuLFxuICAgIHJlcXVpcmVkOiB0cnVlLFxuICB9LFxufSlcblxuY29uc3QgZW1pdCA9IGRlZmluZUVtaXRzKFsnbGluay1hY3Rpb24nLCAnbWVudS1hY3Rpb24nXSlcbmNvbnN0IGlzVW5tb3VudGVkID0gcmVmKGZhbHNlKSAvLyDslrjrp4jsmrTtirgg7IOB7YOc66W8IOy2lOyggVxuY29uc3QgZXhwYW5kZWROb2RlcyA9IHJlZihbXSkgLy8g7ZmV7J6l65CcIOuFuOuTnCDsg4Htg5zrpbwg6rSA66asLCDquLDrs7ggaWNvbuycvOuhnCB0cmVl66W8IGV4cGFuZC9jbG9zZe2VoCDsiJgg7J6I7Jy864KYLCDtlZjsnITrhbjrk5zqsIAg7J6I64qUIOuplOuJtOydtOumhCDsnpDssrTrpbwgY2xpY2vtlbTrj4QgZXhwYW5kL2Nsb3Nl65CY6rKMIOq0gOumrFxuXG4vLyDsu7Ttj6zrhIztirjqsIAgdW5Nb3VudOuQmOyXiOuKlOyngCDtmZXsnbhcbm9uTW91bnRlZCgoKSA9PiB7XG4gIGlzVW5tb3VudGVkLnZhbHVlID0gZmFsc2UgLy8g66eI7Jq07Yq4IOyLnCDstIjquLDtmZRcbn0pXG5cbi8vIOuplOuJtCDtirjrpqwg642w7J207YSwOiDqsIEg64W465Oc64qUIGlkLCBsYWJlbCwg7ZWY7JyEIOuFuOuTnChjaGlsZHJlbinroZwg6rWs7ISxXG4vLyDroZzqt7jsnbgg7IOB7YOc7JeQIOuUsOudvCBkaXNhYmxlZCDsl6zrtoDrpbwg7ISk7KCVXG4vLyBpZOuKlCByb3V0ZXMuanPsnZgg7J2066aE7J2EIOq4sOyIoO2VqC5cbmNvbnN0IG1lbnVUcmVlID0gcmVmKFtcbiAge1xuICAgIGlkOiAnbWVudU5hdmlnYXRpb24nLFxuICAgIGxhYmVsOiAn66mU64m0IOydtOuPmScsXG4gICAgY2hpbGRyZW46IFtcbiAgICAgIHsgaWQ6ICdwbGF5ZXJNZW51JywgbGFiZWw6ICfqta3qsIDrjIDtkZzqtIDrpqzsi5zsiqTthZwnLCBkaXNhYmxlZDogIXByb3BzLmlzTG9nZ2VkSW4gfSxcbiAgICAgIHsgaWQ6ICd0cmFpbmluZ01lbnUnLCBsYWJlbDogJ+yEoOyImOycoeyEseq0gOumrOyLnOyKpO2FnCcsIGRpc2FibGVkOiAhcHJvcHMuaXNMb2dnZWRJbiB9LFxuICAgICAgeyBpZDogJ29wZXJhdGlvbk1lbnUnLCBsYWJlbDogJ+yepeyVoOyduOyytOycoeuLqOyytOyatOyYgeq0gOumrOyLnOyKpO2FnCcsIGRpc2FibGVkOiBmYWxzZSB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3VzZXJNYW5hZ2VtZW50JyxcbiAgICBsYWJlbDogJ+yCrOyaqeyekCDqtIDrpqwnLFxuICAgIGNoaWxkcmVuOiBbXG4gICAgICB7IGlkOiAndXBkYXRlVXNlcicsIGxhYmVsOiAn7IKs7Jqp7J6QIOygleuztCDsiJjsoJUnLCBkaXNhYmxlZDogIXByb3BzLmlzTG9nZ2VkSW4gfSxcbiAgICAgIHsgaWQ6ICdjaGFuZ2VQYXNzd29yZCcsIGxhYmVsOiAn67mE67CA67KI7Zi4IOuzgOqyvSDrsI8g7J6s7ISk7KCVJywgZGlzYWJsZWQ6ICFwcm9wcy5pc0xvZ2dlZEluIH0sXG4gICAgICB7IGlkOiAncmVnaXN0ZXJVc2VyJywgbGFiZWw6ICfsgqzsmqnsnpAg65Ox66GdJywgZGlzYWJsZWQ6IGZhbHNlIH0sXG4gICAgXSxcbiAgfSxcbl0pXG5cbi8vIOuhnOq3uOyduCDsg4Htg5wg67OA7ZmU7JeQIOuUsOudvCDrqZTribQg7ZWt66qp7J2YIO2ZnOyEse2ZlCDsg4Htg5zrpbwg7JeF642w7J207Yq4XG4vLyAncmVnaXN0ZXJVc2VyJyDrqZTribTripQg7ZWt7IOBIO2ZnOyEse2ZlOuQqC5cbmNvbnN0IHVwZGF0ZU1lbnVUcmVlID0gKCkgPT4ge1xuICBtZW51VHJlZS52YWx1ZS5mb3JFYWNoKChub2RlKSA9PiB7XG4gICAgaWYgKG5vZGUuY2hpbGRyZW4pIHtcbiAgICAgIG5vZGUuY2hpbGRyZW4uZm9yRWFjaCgoY2hpbGQpID0+IHtcbiAgICAgICAgLy8g7IKs7Jqp7J6QIOuTseuhnSDrqZTribTripQg7ZWt7IOBIO2ZnOyEse2ZlFxuICAgICAgICBpZiAoY2hpbGQuaWQgPT09ICdyZWdpc3RlclVzZXInKSB7XG4gICAgICAgICAgY2hpbGQuZGlzYWJsZWQgPSBmYWxzZVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGNoaWxkLmRpc2FibGVkID0gIXByb3BzLmlzTG9nZ2VkSW4gLy8g66Gc6re47J24IOyDge2DnOyXkCDrlLDrnbwgZGlzYWJsZWQg7ISk7KCVXG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgfVxuICB9KVxufVxuXG4vLyDtirjrpqwg66mU64m0IO2BtOumrSDsnbTrsqTtirgg7ZW465Ok65+sXG4vLyAxLiDtlZjsnIQg64W465Oc6rCAIOyeiOuKlCDqsr3smrA6IO2VtOuLuSDrhbjrk5zrpbwg7ZmV7J6lIOuYkOuKlCDstpXshoxcbi8vIDIuIO2VmOychCDrhbjrk5zqsIAg7JeG64qUIOqyveyasDog66mU64m0IOyVoeyFmCDsi6TtlolcbmNvbnN0IGhhbmRsZVRyZWVDbGljayA9IChzZWxlY3RlZE5vZGUpID0+IHtcbiAgLy8g7ISg7YOd65CcIOuFuOuTnOqwgCDrsLDsl7Tsnbjsp4Ag7ZmV7J24ICjri6TspJEg7ISg7YOdIOqwgOuKpeyEsSlcbiAgY29uc3Qgbm9kZUlkID0gQXJyYXkuaXNBcnJheShzZWxlY3RlZE5vZGUpID8gc2VsZWN0ZWROb2RlWzBdIDogc2VsZWN0ZWROb2RlXG5cbiAgLy8g64W465OcIOqygOyDiSAo7LWc7IOB7JyEIOuFuOuTnOyduOyngCDtmZXsnbjtlZjquLAg7JyE7ZW0KVxuICBjb25zdCBmaW5kTm9kZUJ5SWQgPSAobm9kZXMsIGlkKSA9PiB7XG4gICAgZm9yIChjb25zdCBub2RlIG9mIG5vZGVzKSB7XG4gICAgICBpZiAobm9kZS5pZCA9PT0gaWQpIHtcbiAgICAgICAgcmV0dXJuIG5vZGVcbiAgICAgIH1cbiAgICAgIGlmIChub2RlLmNoaWxkcmVuKSB7XG4gICAgICAgIGNvbnN0IGZvdW5kID0gZmluZE5vZGVCeUlkKG5vZGUuY2hpbGRyZW4sIGlkKVxuICAgICAgICBpZiAoZm91bmQpIHJldHVybiBmb3VuZFxuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gbnVsbFxuICB9XG5cbiAgY29uc3QgY2xpY2tlZE5vZGUgPSBmaW5kTm9kZUJ5SWQobWVudVRyZWUudmFsdWUsIG5vZGVJZClcblxuICBpZiAoY2xpY2tlZE5vZGUgJiYgY2xpY2tlZE5vZGUuY2hpbGRyZW4pIHtcbiAgICAvLyDstZzsg4HsnIQg64W465Oc7J206rGw64KYIO2VmOychCDrhbjrk5zqsIAg7J6I64qUIOqyveyasCAtPiDsmbzsqr0g66mU64m0IO2GoOq4gCDrj5nsnpFcbiAgICBjb25zdCBpc0V4cGFuZGVkID0gZXhwYW5kZWROb2Rlcy52YWx1ZS5pbmNsdWRlcyhub2RlSWQpXG4gICAgaWYgKGlzRXhwYW5kZWQpIHtcbiAgICAgIC8vIOydtOuvuCDsl7TroKQg7J6I64uk66m0IOuLq+ydjFxuICAgICAgZXhwYW5kZWROb2Rlcy52YWx1ZSA9IGV4cGFuZGVkTm9kZXMudmFsdWUuZmlsdGVyKChpZCkgPT4gaWQgIT09IG5vZGVJZClcbiAgICB9IGVsc2Uge1xuICAgICAgLy8g64ur7ZiAIOyeiOuLpOuptCDsl7TsnYxcbiAgICAgIGV4cGFuZGVkTm9kZXMudmFsdWUucHVzaChub2RlSWQpXG4gICAgfVxuICB9IGVsc2Uge1xuICAgIC8vIO2VmOychCDrhbjrk5zqsIAg7JeG64qUIOqyveyasFxuICAgIGlmIChub2RlSWQuZW5kc1dpdGgoJ01lbnUnKSkge1xuICAgICAgLy8gbm9kZUlk6rCAIFwiTWVudVwi66GcIOuBneuCoCDqsr3smrAgaGFuZGxlR290b1Byb2plY3Qg7Iuk7ZaJXG4gICAgICBoYW5kbGVHb3RvUHJvamVjdChub2RlSWQpXG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIOydvOuwmCDrhbjrk5wg7YG066atIOyLnCBoYW5kbGVDbGlja0FjdGlvbiDsi6TtlolcbiAgICAgIGhhbmRsZUNsaWNrQWN0aW9uKG5vZGVJZClcbiAgICB9XG4gIH1cbn1cblxuLy8g7ISg7YOd65CcIOuplOuJtCDslaHshZjsnYQg7Iuk7ZaJXG4vLyDsu7Ttj6zrhIztirjqsIAg7Ja466eI7Jq07Yq465CcIOyDge2DnOyXkOyEnOuKlCDrj5nsnpHtlZjsp4Ag7JWK7J2MLlxuY29uc3QgaGFuZGxlQ2xpY2tBY3Rpb24gPSBhc3luYyAoYWN0aW9uKSA9PiB7XG4gIGlmIChpc1VubW91bnRlZC52YWx1ZSkge1xuICAgIGNvbnNvbGUubG9nKCfsu7Ttj6zrhIztirjqsIAg7Ja466eI7Jq07Yq465CY7Ja0IOyVoeyFmOydtCDsi6TtlonrkJjsp4Ag7JWK7Iq164uI64ukLicpXG4gICAgcmV0dXJuIC8vIOyWuOuniOyatO2KuCDsg4Htg5wg7ZmV7J24XG4gIH1cbiAgZW1pdCgnbGluay1hY3Rpb24nLCBhY3Rpb24pXG59XG5cbi8vIOyEoO2DneuQnCDtlITroZzsoJ3tirjroZwg7J2064+ZIOyLpO2WiVxuY29uc3QgaGFuZGxlR290b1Byb2plY3QgPSBhc3luYyAoYWN0aW9uKSA9PiB7XG4gIGlmIChpc1VubW91bnRlZC52YWx1ZSkge1xuICAgIHJldHVybiAvLyDslrjrp4jsmrTtirgg7IOB7YOcIO2ZleyduFxuICB9XG4gIGNvbnNvbGUubG9nKCctLS0g66mU64m0IOydtOuPmSAnLCBhY3Rpb24pXG4gIGVtaXQoJ21lbnUtYWN0aW9uJywgYWN0aW9uKVxufVxuXG4vLyDroZzqt7jsnbgg7IOB7YOcIOuzgO2ZlCDqsJDsp4Bcbi8vIHByb3BzLmlzTG9nZ2VkSW7snbQg67OA6rK965CY66m0IOuplOuJtCDtirjrpqwg7IOB7YOc66W8IOyXheuNsOydtO2KuFxud2F0Y2goXG4gICgpID0+IHByb3BzLmlzTG9nZ2VkSW4sXG4gICgpID0+IHtcbiAgICB1cGRhdGVNZW51VHJlZSgpXG4gIH0sXG4gIHsgaW1tZWRpYXRlOiB0cnVlIH0sXG4pXG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8cS1sYXlvdXQgdmlldz1cImhIaCBscFIgZkZmXCIgY2xhc3M9XCJmdWxsLWhlaWdodFwiPlxuICAgIDxxLWhlYWRlciBlbGV2YXRlZD5cbiAgICAgIDxxLXRvb2xiYXI+XG4gICAgICAgIDwhLS0g7ZaE67KE6rGwIOuyhO2KvDog7IKs7J2065OcIOuplOuJtCDthqDquIAgLS0+XG4gICAgICAgIDxxLWJ0biBmbGF0IHJvdW5kIGRlbnNlIGljb249XCJtZW51XCIgQGNsaWNrPVwidG9nZ2xlRHJhd2VyXCIgLz5cbiAgICAgICAgPHEtdG9vbGJhci10aXRsZT5cbiAgICAgICAgICDshKDsiJjqtIDrpqwg7Iuc7Iqk7YWcIO2ZiFxuICAgICAgICAgIDwhLS0g66Gc6re47J2465CcIOqyveyasCDsgqzsmqnsnpAg7J2066aEIO2RnOyLnCAtLT5cbiAgICAgICAgICA8c3BhblxuICAgICAgICAgICAgdi1pZj1cInVzZXJuYW1lICYmIHVzZXJuYW1lLnRyaW0oKSAhPT0gJydcIlxuICAgICAgICAgICAgc3R5bGU9XCJmb250LXNpemU6IDE0cHg7IGRpc3BsYXk6IGlubGluZS1ibG9jazsgbWFyZ2luLWxlZnQ6IDhweFwiXG4gICAgICAgICAgICA+LSB7eyB1c2VybmFtZSB9feuLmDwvc3BhblxuICAgICAgICAgID5cbiAgICAgICAgPC9xLXRvb2xiYXItdGl0bGU+XG4gICAgICAgIDxxLWJ0bi1ncm91cCBzcHJlYWQ+XG4gICAgICAgICAgPCEtLSDtmYgg67KE7Yq8IC0tPlxuICAgICAgICAgIDxxLWJ0biBmbGF0IHJvdW5kIGRlbnNlIGljb249XCJob21lXCIgQGNsaWNrPVwiaGFuZGxlTmF2aWdhdGUoJ2hvbWUnKVwiIC8+XG4gICAgICAgICAgPCEtLSDroZzqt7jsnbgg67KE7Yq8ICjroZzqt7jsnbgg7IOB7YOc6rCAIOyVhOuLjCDqsr3smrDsl5Drp4wg7ZGc7IucKSAtLT5cbiAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgIGZsYXRcbiAgICAgICAgICAgIHJvdW5kXG4gICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgbGFiZWw9XCLroZzqt7jsnbhcIlxuICAgICAgICAgICAgdi1pZj1cIiFpc0xvZ2dlZEluXCJcbiAgICAgICAgICAgIHN0eWxlPVwibWluLXdpZHRoOiA4MHB4OyB3aGl0ZS1zcGFjZTogbm93cmFwXCJcbiAgICAgICAgICAgIEBjbGljaz1cImhhbmRsZU5hdmlnYXRlKCdsb2dpbicpXCJcbiAgICAgICAgICAvPlxuICAgICAgICAgIDwhLS0g66Gc6re47JWE7JuDIOuyhO2KvCAo66Gc6re47J24IOyDge2DnOyduCDqsr3smrDsl5Drp4wg7ZGc7IucKSAtLT5cbiAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgIGZsYXRcbiAgICAgICAgICAgIHJvdW5kXG4gICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgbGFiZWw9XCLroZzqt7jslYTsm4NcIlxuICAgICAgICAgICAgaWNvbj1cImxvZ291dFwiXG4gICAgICAgICAgICBzdHlsZT1cIm1pbi13aWR0aDogMTAwcHg7IHdoaXRlLXNwYWNlOiBub3dyYXBcIlxuICAgICAgICAgICAgQGNsaWNrPVwiaGFuZGxlTmF2aWdhdGUoJ2xvZ291dCcpXCJcbiAgICAgICAgICAgIHYtaWY9XCJpc0xvZ2dlZEluXCJcbiAgICAgICAgICAvPlxuICAgICAgICA8L3EtYnRuLWdyb3VwPlxuICAgICAgPC9xLXRvb2xiYXI+XG4gICAgPC9xLWhlYWRlcj5cbiAgICA8IS0tIHRyZWUgTWV1bnXsg4Hri6jsnbQg6rCA66Ck7KC47IScIHEtYmFubmVyIOy2lOqwgO2VqC4g7JuQ7J24IO2MjOyVhSDspJEgLS0+XG4gICAgPHEtYmFubmVyPjwvcS1iYW5uZXI+XG4gICAgPCEtLSDtmZTrqbTsnYQg7IS466Gc66GcIOu2hO2VoCAtLT5cbiAgICA8cS1zcGxpdHRlciB2LW1vZGVsPVwic3BsaXR0ZXJQb3NpdGlvblwiIDpsaW1pdHM9XCJbMTUsIDUwXVwiIHZlcnRpY2FsPlxuICAgICAgPCEtLSDtirjrpqzrqZTribQg7Lu07Y+s64SM7Yq4IC0tPlxuICAgICAgPHRlbXBsYXRlICNiZWZvcmU+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJmdWxsLWhlaWdodC10cmVlXCIgdi1zaG93PVwic2hvd1RyZWVNZW51XCI+XG4gICAgICAgICAgPFRyZWVNZW51XG4gICAgICAgICAgICA6aXNMb2dnZWRJbj1cImlzTG9nZ2VkSW5cIlxuICAgICAgICAgICAgQGxpbmstYWN0aW9uPVwiaGFuZGxlTmF2aWdhdGVcIlxuICAgICAgICAgICAgQG1lbnUtYWN0aW9uPVwiaGFuZGxlR290b1Byb2plY3RcIlxuICAgICAgICAgIC8+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC90ZW1wbGF0ZT5cbiAgICAgIDx0ZW1wbGF0ZSAjYWZ0ZXI+XG4gICAgICAgIDwhLS0g66mU7J24IO2ZlOuptCDsvZjthZDsuKAgLS0+XG4gICAgICAgIDxxLXBhZ2UtY29udGFpbmVyPlxuICAgICAgICAgIDwhLS0g66mU64m07JeQ7IScIOyEoO2Dne2VnCDrt7Drpbwg7ZGc7IucIC0tPlxuICAgICAgICAgIDxyb3V0ZXItdmlldyBAdXBkYXRlLXN0YXR1cz1cImhhbmRsZVVwZGF0ZVN0YXR1c1wiIC8+XG4gICAgICAgICAgPHEtY2FyZC1zZWN0aW9uIHYtaWY9XCJtZXNzYWdlXCI+XG4gICAgICAgICAgICA8cS1iYW5uZXIgdHlwZT1cIndhcm5pbmdcIj57eyBtZXNzYWdlIH19PC9xLWJhbm5lcj5cbiAgICAgICAgICA8L3EtY2FyZC1zZWN0aW9uPlxuICAgICAgICA8L3EtcGFnZS1jb250YWluZXI+XG4gICAgICA8L3RlbXBsYXRlPlxuICAgIDwvcS1zcGxpdHRlcj5cbiAgPC9xLWxheW91dD5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXA+XG5pbXBvcnQgeyByZWYsIG9uTW91bnRlZCwgb25CZWZvcmVNb3VudCB9IGZyb20gJ3Z1ZSdcbmltcG9ydCB7IHVzZVJvdXRlciB9IGZyb20gJ3Z1ZS1yb3V0ZXInXG5pbXBvcnQgeyBEaWFsb2cgfSBmcm9tICdxdWFzYXInXG5pbXBvcnQgVHJlZU1lbnUgZnJvbSAnLi9UcmVlTWVudS52dWUnIC8vIOyCrOydtOuTnCDrqZTribQg7Lu07Y+s64SM7Yq4XG5pbXBvcnQgeyBuYXZpZ2F0ZSB9IGZyb20gJy4uL3V0aWxzL25hdmlnYXRlJyAvLyDtjpjsnbTsp4Ag7J2064+ZIOycoO2LuOumrO2LsCDtlajsiJhcbmltcG9ydCB7IEFQSXMgfSBmcm9tICcuLi91dGlscy9BUElzJ1xuaW1wb3J0IHtcbiAgY2xlYXJTZXNzaW9uQnlDb250ZXh0LCAvL+yEuOyFmCDrjbDsnbTthLDrpbwg7IKt7KCcXG4gIGZldGNoU2Vzc2lvbkRhdGEsIC8v7IS47IWYQ29udGV4dOuzhOuhnCDshLjshZgg642w7J207YSw66W8IOuhnOy7rCDsiqTthqDrpqzsp4Dsl5DshJwg6rCA7KC47Jik64qUIO2VqOyImFxuICBzYXZlU2Vzc2lvbkNvbnRleHQsIC8v7IS47IWYIOy7qO2FjeyKpO2KuOulvCDroZzsu6wg7Iqk7Yag66as7KeA7JeQIOyggOyepVxufSBmcm9tICcuLi91dGlscy9zZXNzaW9uRnVuY3Rpb25zJyAvLyDshLjshZgg7ISk7KCVIOycoO2LuOumrO2LsCDtlajsiJhcbmltcG9ydCB7IG1lc3NhZ2VDb21tb24gfSBmcm9tICcuLi91dGlscy9tZXNzYWdlQ29tbW9uJ1xuXG4vLyDstIjquLAg7IiY7KeBIOu2hO2VoCDsnITsuZggKCUpXG5jb25zdCBzcGxpdHRlclBvc2l0aW9uID0gcmVmKDE4KSAvLyDstIjquLAg7IiY7KeBIOu2hO2VoCDsnITsuZggKCUpXG5cbi8vdnVlLXJvdXRlciDsgqzsmqlcbmNvbnN0IHJvdXRlciA9IHVzZVJvdXRlcigpXG5cbi8vIHNlc3Npb25Db250ZXh0OiDqsr3roZwg67CPIOuhnOy7rCDsiqTthqDrpqzsp4Ag7KCR65GQ7IKs7JeQIOyCrOyaqVxuY29uc3Qgc2Vzc2lvbkNvbnRleHQgPSAna3BjJ1xuXG4vLyDroZzsu6wg7IS47IWYIOuNsOydtO2EsCAo7Yag7YGwLCDsgqzsmqnsnpAg7KCV67O0LCDstZzqt7wg7ISg7YOdIOyCrO2VrSDrk7Eg7KCA7J6lXFwpXG5sZXQgbG9jYWxTZXNzaW9uRGF0YSA9ICcnXG5cbi8vIOyDge2DnCDqtIDrpqwgLSDrqZTribQg67KE7Yq8IO2ZnOyEse2ZlCDrk7FcbmNvbnN0IG1lc3NhZ2UgPSByZWYoJycpXG5jb25zdCBpc0xvZ2dlZEluID0gcmVmKGZhbHNlKSAvLyDroZzqt7jsnbgg7IOB7YOcIOyXrOu2gFxuY29uc3QgdXNlcm5hbWUgPSByZWYoJycpIC8v66Gc6re47J24IOyCrOyaqeyekCDsnbTrpoRcbmNvbnN0IHNob3dUcmVlTWVudSA9IHJlZih0cnVlKSAvLyDsgqzsnbTrk5wg66mU64m0IOyXtOumvCDrsI8g64ur7Z6YIGZsYWdcblxuLy8g7IKs7J2065OcIOuplOuJtOulvCDthqDquIBcbmNvbnN0IHRvZ2dsZURyYXdlciA9ICgpID0+IHtcbiAgc2hvd1RyZWVNZW51LnZhbHVlID0gIXNob3dUcmVlTWVudS52YWx1ZVxufVxuXG4vLyByb3V0ZXItdmlld+yXkOyEnCDsg4Htg5zqsIAg67OA6rK965CY7JeI7J2E65WMIOyXheuNsOydtO2KuCDtlajsiJggKGUuZy4g66Gc6re47J24IOyLpO2WiSDrk7EpXG5jb25zdCBoYW5kbGVVcGRhdGVTdGF0dXMgPSAoc3RhdHVzKSA9PiB7XG4gIGlzTG9nZ2VkSW4udmFsdWUgPSBzdGF0dXMuaXNMb2dnZWRJbiAvLyDroZzqt7jsnbgg7IOB7YOcIOyXheuNsOydtO2KuFxuICB1c2VybmFtZS52YWx1ZSA9IHN0YXR1cy51c2VybmFtZSAvL1Rvb2zrsJTsl5Ag66Gc6re47J24IOyCrOyaqeyekCDsnbTrpoQg7JeF642w7J207Yq4XG59XG5cbi8vIOuhnOq3uOyduCDsg4Htg5wg7LSI6riw7ZmUICjroZzqt7jslYTsm4Mg7IOB7YOcKVxuY29uc3QgcmVzZXRMb2dpblN0YXR1cyA9ICgpID0+IHtcbiAgaXNMb2dnZWRJbi52YWx1ZSA9IGZhbHNlXG4gIHVzZXJuYW1lLnZhbHVlID0gJydcbn1cblxuLy8g66Gc6re47J24IOyDge2DnOuhnCDshKTsoJVcbmNvbnN0IHNldExvZ2dlZEluID0gKCkgPT4ge1xuICBpc0xvZ2dlZEluLnZhbHVlID0gdHJ1ZVxuICB1c2VybmFtZS52YWx1ZSA9IGxvY2FsU2Vzc2lvbkRhdGEudXNlcm5hbWVcbn1cblxuLy9sb2dvdXTtgbTrpq3si5zsl5DripQgbG9nb3V07IiY7ZaJ7ZWY6rOgKOyEuOyFmCDrjbDsnbTthLAg7IKt7KCcIOuTsSkg64KY66i47KeA64qUIOydtOuPmVxuY29uc3QgaGFuZGxlTmF2aWdhdGUgPSBhc3luYyAoYWN0aW9uKSA9PiB7XG4gIGlmIChhY3Rpb24gPT09ICdsb2dvdXQnKSB7XG4gICAgYXdhaXQgaGFuZGxlTG9nb3V0KClcbiAgfSBlbHNlIHtcbiAgICBuYXZpZ2F0ZShyb3V0ZXIsIHNlc3Npb25Db250ZXh0LCBhY3Rpb24pXG4gIH1cbn1cblxuY29uc3QgaGFuZGxlR290b1Byb2plY3QgPSBhc3luYyAoYWN0aW9uKSA9PiB7XG4gIGxvY2FsU2Vzc2lvbkRhdGEgPSBmZXRjaFNlc3Npb25EYXRhKHNlc3Npb25Db250ZXh0LCBbJ2F1dGhUb2tlbicsICd1c2VybmFtZScsICdyZWZyZXNoJ10pXG4gIGNvbnN0IGF1dGhUb2tlbiA9IGxvY2FsU2Vzc2lvbkRhdGEuYXV0aFRva2VuXG4gIGNvbnN0IHJlZnJlc2ggPSBsb2NhbFNlc3Npb25EYXRhLnJlZnJlc2hcbiAgY29uc3QgYmFzZVVybCA9IGdldEJhc2VVcmwoYWN0aW9uKVxuXG4gIGlmICghYXV0aFRva2VuKSB7XG4gICAgY29uc29sZS5sb2coJ0FjY2VzcyDthqDtgbAg7KCV67O06rCAIOyXhuyKteuLiOuLpC4g64uk7IucIOuhnOq3uOyduO2VmOyEuOyalC4nKVxuICB9XG4gIGlmICghcmVmcmVzaCkge1xuICAgIGNvbnNvbGUubG9nKCdSZWZyZXNoIO2GoO2BsCDsoJXrs7TqsIAg7JeG7Iq164uI64ukLiDri6Tsi5wg66Gc6re47J247ZWY7IS47JqULicpXG4gIH1cblxuICB0cnkge1xuICAgIGNvbnN0IHVybCA9IGAke2Jhc2VVcmx9Lz9hdXRoVG9rZW49JHtlbmNvZGVVUklDb21wb25lbnQoYXV0aFRva2VuKX0mcmVmcmVzaD0ke2VuY29kZVVSSUNvbXBvbmVudChyZWZyZXNoKX1gXG4gICAgY29uc29sZS5sb2coJy0tLS0tIGhvbWUgdXJsIHRvIGdvIDonLCB1cmwpXG4gICAgd2luZG93LmxvY2F0aW9uLmhyZWYgPSB1cmxcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBjb25zb2xlLmVycm9yKCdFcnJvciBnZW5lcmF0aW5nIFVSTDonLCBlcnJvci5tZXNzYWdlKVxuICB9XG59XG5cbi8vIGFjdGlvbuyXkCDrlLDrnbwgYmFzZVVybCDshKTsoJVcbmNvbnN0IGdldEJhc2VVcmwgPSAoYWN0aW9uKSA9PiB7XG4gIC8vbG9jYWxob3N0OjkwMDAva3BjaG9tZS9pbmRleC5odG1sIy9cbiAgc3dpdGNoIChhY3Rpb24pIHtcbiAgICBjYXNlICdwbGF5ZXJNZW51JzpcbiAgICAgIHJldHVybiAnaHR0cDovL2xvY2FsaG9zdDo5MDAxL2twY3BsYXllcidcbiAgICBjYXNlICd0cmFpbmluZ01lbnUnOlxuICAgICAgcmV0dXJuICdodHRwOi8vbG9jYWxob3N0OjkwMDEva3BjdHJhaW5pbmcnXG4gICAgY2FzZSAnb3BlcmF0aW9uTWVudSc6XG4gICAgICByZXR1cm4gJ2h0dHA6Ly9sb2NhbGhvc3Q6OTAwMS9rcGNvcGVyYXRpb24nXG4gICAgZGVmYXVsdDpcbiAgICAgIHRocm93IG5ldyBFcnJvcihgVW5rbm93biBtZW51IGFjdGlvbiBmb3IgYmFzZVVybDogJHthY3Rpb259YClcbiAgfVxufVxuXG4vLyDroZzqt7jslYTsm4Mg7LKY66asIO2VqOyImFxuY29uc3QgaGFuZGxlTG9nb3V0ID0gYXN5bmMgKCkgPT4ge1xuICB0cnkge1xuICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2goQVBJcy5MT0dPVVQsIHtcbiAgICAgIG1ldGhvZDogJ1BPU1QnLFxuICAgICAgaGVhZGVyczoge1xuICAgICAgICAnQ29udGVudC1UeXBlJzogJ2FwcGxpY2F0aW9uL3gtd3d3LWZvcm0tdXJsZW5jb2RlZCcsIC8vIOyalOyyrSDrjbDsnbTthLAg7ZiV7IudIOyngOyglVxuICAgICAgfSxcbiAgICAgIGJvZHk6IG5ldyBVUkxTZWFyY2hQYXJhbXMoe1xuICAgICAgICB1c2VybmFtZTogJycsIC8vIFNwcmluZyBTZWN1cml0eeyaqSDsgqzsmqnsnpAg7J2066aEICjroZzqt7jslYTsm4Psl5DshJzripQgbnVsbOuhnCDsoITri6wpXG4gICAgICAgIHBhc3N3b3JkOiAnJywgLy8gU3ByaW5nIFNlY3VyaXR57JqpIOu5hOuwgOuyiO2YuCAo66Gc6re47JWE7JuD7JeQ7ISc64qUIG51bGzroZwg7KCE64usKVxuICAgICAgfSkudG9TdHJpbmcoKSwgLy8gYHFzLnN0cmluZ2lmeWDsmYAg7Jyg7IKs7ZWcIOyekeyXhSDsiJjtlolcbiAgICAgIGNyZWRlbnRpYWxzOiAnaW5jbHVkZScsIC8vIOy/oO2CpOyZgCDtlajqu5gg7JqU7LKtIOyghOyGoVxuICAgIH0pXG5cbiAgICBpZiAoIXJlc3BvbnNlLm9rKSB7XG4gICAgICAvLyBIVFRQIOyDge2DnCDsvZTrk5zqsIAgMjAwLTI5OeqwgCDslYTri4jrqbQg7JeQ65+sIOyymOumrCA6IOyEuOyFmCDsoJXrs7Trpbwg7IKt7KCc7ZWY6rOgIGxvZ2lu7Jy866GcIOydtOuPme2VnOuLpC5cbiAgICAgIGNvbnN0IGVycm9yUmVzcG9uc2UgPSBhd2FpdCByZXNwb25zZS5qc29uKClcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ2xvZ291dCBlcnJvcjonLCBlcnJvclJlc3BvbnNlKVxuICAgICAgY2xlYXJTZXNzaW9uQnlDb250ZXh0KHNlc3Npb25Db250ZXh0KVxuICAgICAgcmVzZXRMb2dpblN0YXR1cygpXG4gICAgICBoYW5kbGVOYXZpZ2F0ZSgnbG9naW4nKVxuICAgICAgcmV0dXJuXG4gICAgfVxuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGhhbmRsZUVycm9yKGVycm9yKSAvLyDsl5Drn6wg7LKY66asIO2VqOyImCDtmLjstpxcbiAgfVxuXG4gIGNsZWFyU2Vzc2lvbkJ5Q29udGV4dChzZXNzaW9uQ29udGV4dClcbiAgcmVzZXRMb2dpblN0YXR1cygpXG4gIERpYWxvZy5jcmVhdGUoe1xuICAgIHRpdGxlOiAn7JWM66a8JyxcbiAgICBtZXNzYWdlOiAn66Gc6re47JWE7JuDIOuQmOyXiOyKteuLiOuLpC4nLFxuICAgIG9rOiB7XG4gICAgICBsYWJlbDogJ+2ZleyduCcsXG4gICAgICBjb2xvcjogJ3ByaW1hcnknLFxuICAgIH0sXG4gICAgcGVyc2lzdGVudDogdHJ1ZSxcbiAgfSlcbiAgaGFuZGxlTmF2aWdhdGUoJ2hvbWUnKVxufVxuXG4vLyDsmKTrpZgg66mU7Iuc7KeAIOy2nOugpVxuY29uc3QgaGFuZGxlRXJyb3IgPSAoZXJyb3IpID0+IHtcbiAgaWYgKGVycm9yLm1lc3NhZ2UgPT09ICdGYWlsZWQgdG8gZmV0Y2gnKSB7XG4gICAgbWVzc2FnZS52YWx1ZSA9IG1lc3NhZ2VDb21tb24uRVJSX05FVFdPUktcbiAgfSBlbHNlIHtcbiAgICBtZXNzYWdlLnZhbHVlID0gbWVzc2FnZUNvbW1vbi5FUlJfRVRDXG4gICAgY29uc29sZS5lcnJvcignQW4gZXJyb3Igb2NjdXJyZWQ6JywgZXJyb3IubWVzc2FnZSlcbiAgfVxufVxuXG4vL+ydtO2bhCDsgqzsmqntlaAgc2Vzc2lvbkNvbnRleHTrpbwg7KCA7J6l7ZWc64ukLlxub25CZWZvcmVNb3VudCgoKSA9PiB7XG4gIHNhdmVTZXNzaW9uQ29udGV4dChzZXNzaW9uQ29udGV4dClcbn0pXG5cbi8vc2Vzc2lvbkNvbnRleHTsl5Ag7ZW064u565CY64qUIOyEuOyFmOuNsOydtO2EsOqwgCDsnojripQg6rK97JqwIOuplOuJtOulvCDroZzqt7jsnbgg7IOB7YOc66GcIO2ZnOyEse2ZlCwg7IS47IWYIOuNsOydtO2EsOqwgCDsl4bsnLzrqbQg7ZmI7ZmU66m0IOq3uOuMgOuhnC5cbm9uTW91bnRlZCgoKSA9PiB7XG4gIGxvY2FsU2Vzc2lvbkRhdGEgPSBmZXRjaFNlc3Npb25EYXRhKHNlc3Npb25Db250ZXh0LCBbJ2F1dGhUb2tlbicsICd0ZWxubycsICd1c2VybmFtZScsICdyZWZyZXNoJ10pXG4gIGlmIChsb2NhbFNlc3Npb25EYXRhLmF1dGhUb2tlbikge1xuICAgIHNldExvZ2dlZEluKClcbiAgfSBlbHNlIHtcbiAgICByZXNldExvZ2luU3RhdHVzKClcbiAgfVxuICBoYW5kbGVOYXZpZ2F0ZSgnaG9tZScpXG59KVxuPC9zY3JpcHQ+XG4uZnVsbC1oZWlnaHQgeyBoZWlnaHQ6IDEwMCU7IHdpZHRoOiAxMDAlOyB9IC5mdWxsLWhlaWdodC10cmVlIHsgaGVpZ2h0OiAxMDAlOyBvdmVyZmxvdzogYXV0bzsgfSAvKlxu7Yq466asIOuplOuJtOqwgCDquLgg6rK97JqwIOyKpO2BrOuhpCDtl4jsmqkgKi9cbjxzdHlsZSBzY29wZWQ+PC9zdHlsZT5cbiJdLCJuYW1lcyI6WyJvZmZzZXQiLCJ2YWx1ZSIsImhlaWdodCIsIndpZHRoIiwibWV0YSIsIm5vZGUiLCJrZXkiLCJfY3JlYXRlQmxvY2siLCJfd2l0aEN0eCIsIl9jcmVhdGVWTm9kZSIsIl9jcmVhdGVUZXh0Vk5vZGUiLCJfb3BlbkJsb2NrIiwiX2NyZWF0ZUVsZW1lbnRCbG9jayIsIl90b0Rpc3BsYXlTdHJpbmciLCJfY3JlYXRlQ29tbWVudFZOb2RlIiwiX3dpdGhEaXJlY3RpdmVzIiwiX2NyZWF0ZUVsZW1lbnRWTm9kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7QUFLQSxNQUFBLGdCQUFlLGdCQUFnQjtBQUFBLEVBQzdCLE1BQU07QUFBQSxFQUVOLE9BQU87QUFBQSxJQUNMLFFBQVE7QUFBQSxFQUNUO0FBQUEsRUFFRCxNQUFPLE9BQU8sRUFBRSxTQUFTO0FBQ3ZCLFVBQU0sVUFBVTtBQUFBLE1BQVMsTUFDdkIsK0JBQ0csTUFBTSxXQUFXLE9BQU8sZ0JBQWdCO0FBQUEsSUFDakQ7QUFFSSxXQUFPLE1BQU0sRUFBRSxPQUFPLEVBQUUsT0FBTyxRQUFRLFNBQVMsTUFBTSxNQUFNLE9BQU8sQ0FBQztBQUFBLEVBQ3hFO0FBQ0EsQ0FBQztBQ2ZELE1BQUEsWUFBZSxnQkFBZ0I7QUFBQSxFQUM3QixNQUFNO0FBQUEsRUFFTixPQUFPO0FBQUEsSUFDTCxZQUFZO0FBQUEsSUFDWixTQUFTO0FBQUEsSUFDVCxNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxRQUFRO0FBQUEsSUFDUixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxRQUFRO0FBQUEsSUFDUixRQUFRO0FBQUEsRUFDVDtBQUFBLEVBRUQsTUFBTyxPQUFPLEVBQUUsU0FBUztBQUN2QixVQUFNLFVBQVUsU0FBUyxNQUFNO0FBQzdCLFlBQU0sTUFBTSxDQUFFLGNBQWMsV0FBVyxRQUFRLFdBQVcsVUFBVSxRQUFRLFdBQVcsUUFBUSxFQUM1RixPQUFPLE9BQUssTUFBTyxDQUFHLE1BQUssSUFBSSxFQUMvQixJQUFJLE9BQUssZ0JBQWlCLENBQUMsRUFBRyxFQUFFLEtBQUssR0FBRztBQUUzQyxhQUFPLDBCQUEyQixJQUFJLFdBQVcsSUFBSSxNQUFNLE1BQU0sRUFBSSxNQUNoRSxNQUFNLFdBQVcsT0FBTyx5QkFBeUI7QUFBQSxJQUN2RCxDQUFBO0FBRUQsV0FBTyxNQUFNLEVBQUUsT0FBTyxFQUFFLE9BQU8sUUFBUSxTQUFTLE1BQU0sTUFBTSxPQUFPLENBQUM7QUFBQSxFQUN4RTtBQUNBLENBQUM7QUMzQkQsTUFBQSxXQUFlLGdCQUFnQjtBQUFBLEVBQzdCLE1BQU07QUFBQSxFQUVOLE9BQU87QUFBQSxJQUNMLE9BQU87QUFBQSxFQUNSO0FBQUEsRUFFRCxNQUFPLE9BQU8sRUFBRSxTQUFTO0FBQ3ZCLFVBQU0sVUFBVTtBQUFBLE1BQVMsTUFDdkIsd0NBQ0csTUFBTSxVQUFVLE9BQU8sc0JBQXNCO0FBQUEsSUFDdEQ7QUFFSSxXQUFPLE1BQU0sRUFBRSxPQUFPLEVBQUUsT0FBTyxRQUFRLE9BQU8sTUFBTSxVQUFXLEdBQUUsTUFBTSxNQUFNLE9BQU8sQ0FBQztBQUFBLEVBQ3pGO0FBQ0EsQ0FBQztBQ1pELE1BQUEsVUFBZSxnQkFBZ0I7QUFBQSxFQUM3QixNQUFNO0FBQUEsRUFFTixPQUFPO0FBQUEsSUFDTCxZQUFZO0FBQUEsTUFDVixNQUFNO0FBQUEsTUFDTixTQUFTO0FBQUEsSUFDVjtBQUFBLElBQ0QsUUFBUTtBQUFBLElBQ1IsY0FBYztBQUFBLE1BQ1osTUFBTTtBQUFBLE1BQ04sU0FBUztBQUFBLElBQ1Y7QUFBQSxJQUNELFVBQVU7QUFBQSxJQUNWLFVBQVU7QUFBQSxJQUVWLFlBQVk7QUFBQSxNQUNWLE1BQU0sQ0FBRSxRQUFRLE1BQVE7QUFBQSxNQUN4QixTQUFTO0FBQUEsSUFDZjtBQUFBLEVBQ0c7QUFBQSxFQUVELE9BQU8sQ0FBRSxVQUFVLFNBQVc7QUFBQSxFQUU5QixNQUFPLE9BQU8sRUFBRSxPQUFPLEtBQUksR0FBSTtBQUM3QixVQUFNLEVBQUUsT0FBTyxFQUFFLEdBQUUsRUFBSSxJQUFHLG1CQUFrQjtBQUU1QyxVQUFNLFVBQVUsT0FBTyxXQUFXLGFBQWE7QUFDL0MsUUFBSSxZQUFZLGVBQWU7QUFDN0IsY0FBUSxNQUFNLHNDQUFzQztBQUNwRCxhQUFPO0FBQUEsSUFDYjtBQUVJLFVBQU0sT0FBTyxJQUFJLFNBQVMsTUFBTSxZQUFZLEVBQUUsQ0FBQztBQUMvQyxVQUFNLFdBQVcsSUFBSSxJQUFJO0FBRXpCLFVBQU0sUUFBUTtBQUFBLE1BQVMsTUFDckIsTUFBTSxXQUFXLFFBQ2QsUUFBUSxLQUFLLE1BQU0sUUFBUSxHQUFHLE1BQU0sTUFDbkMsR0FBRyxTQUFTLEdBQUcsT0FBTyxRQUFRLFlBQVksVUFBVTtBQUFBLElBQzlEO0FBRUksVUFBTSxTQUFTLFNBQVMsTUFBTTtBQUM1QixVQUFJLE1BQU0sZUFBZSxNQUFNO0FBQzdCLGVBQU87QUFBQSxNQUNmO0FBQ00sVUFBSSxNQUFNLFVBQVUsTUFBTTtBQUN4QixlQUFPLFNBQVMsVUFBVSxPQUFPLEtBQUssUUFBUTtBQUFBLE1BQ3REO0FBQ00sWUFBTUEsVUFBUyxLQUFLLFFBQVEsUUFBUSxPQUFPLE1BQU07QUFDakQsYUFBT0EsVUFBUyxJQUFJQSxVQUFTO0FBQUEsSUFDOUIsQ0FBQTtBQUVELFVBQU0sU0FBUztBQUFBLE1BQVMsTUFBTSxNQUFNLGVBQWUsUUFDN0MsTUFBTSxVQUFVLFFBQVEsU0FBUyxVQUFVO0FBQUEsSUFDckQ7QUFFSSxVQUFNLGdCQUFnQjtBQUFBLE1BQVMsTUFDN0IsTUFBTSxlQUFlLFFBQVEsT0FBTyxVQUFVLFFBQVEsTUFBTSxXQUFXO0FBQUEsSUFDN0U7QUFFSSxVQUFNLFVBQVU7QUFBQSxNQUFTLE1BQ3ZCLDJDQUNHLE1BQU0sVUFBVSxPQUFPLFVBQVUsY0FBYyxVQUMvQyxNQUFNLGFBQWEsT0FBTyx3QkFBd0IsT0FDbEQsT0FBTyxVQUFVLE9BQU8sc0JBQXNCLE9BQzlDLE1BQU0sZUFBZSxPQUFPLDZCQUE2QjtBQUFBLElBQ2xFO0FBRUksVUFBTSxRQUFRLFNBQVMsTUFBTTtBQUMzQixZQUNFLE9BQU8sUUFBUSxLQUFLLE1BQU0sS0FDMUIsTUFBTSxDQUFBO0FBRVIsVUFBSSxLQUFNLE9BQVEsT0FBTyxRQUFRLEtBQUssVUFBVSxNQUFNO0FBQ3BELFlBQUssR0FBRyxLQUFLLFFBQVEsT0FBTyxVQUFVLE1BQU0sSUFBSyxHQUFJLFFBQVEsS0FBSyxJQUFJO0FBQUEsTUFDOUU7QUFDTSxVQUFJLEtBQU0sT0FBUSxPQUFPLFFBQVEsTUFBTSxVQUFVLE1BQU07QUFDckQsWUFBSyxHQUFHLEtBQUssUUFBUSxPQUFPLFNBQVMsT0FBTyxJQUFLLEdBQUksUUFBUSxNQUFNLElBQUk7QUFBQSxNQUMvRTtBQUVNLGFBQU87QUFBQSxJQUNSLENBQUE7QUFFRCxhQUFTLGFBQWMsTUFBTSxLQUFLO0FBQ2hDLGNBQVEsT0FBTyxVQUFVLE1BQU0sR0FBRztBQUFBLElBQ3hDO0FBRUksYUFBUyxZQUFhLE1BQU0sS0FBSztBQUMvQixVQUFJLEtBQUssVUFBVSxLQUFLO0FBQ3RCLGFBQUssUUFBUTtBQUFBLE1BQ3JCO0FBQUEsSUFDQTtBQUVJLGFBQVMsU0FBVSxFQUFFLFVBQVU7QUFDN0Isa0JBQVksTUFBTSxNQUFNO0FBQ3hCLG1CQUFhLFFBQVEsTUFBTTtBQUFBLElBQ2pDO0FBRUksYUFBUyxVQUFXLEtBQUs7QUFDdkIsVUFBSSxjQUFjLFVBQVUsTUFBTTtBQUNoQyxvQkFBWSxVQUFVLElBQUk7QUFBQSxNQUNsQztBQUVNLFdBQUssV0FBVyxHQUFHO0FBQUEsSUFDekI7QUFFSSxVQUFNLE1BQU0sTUFBTSxZQUFZLFNBQU87QUFDbkMsbUJBQWEsU0FBUyxHQUFHO0FBQ3pCLGtCQUFZLFVBQVUsSUFBSTtBQUMxQixjQUFRLFFBQU87QUFBQSxJQUNoQixDQUFBO0FBRUQsVUFBTSxRQUFRLFNBQU87QUFDbkIsbUJBQWEsVUFBVSxHQUFHO0FBQUEsSUFDM0IsQ0FBQTtBQUVELFVBQU0sTUFBTSxNQUFNLFFBQVEsU0FBTztBQUMvQixjQUFRLFNBQVMsWUFBWSxVQUFVLE1BQU0sVUFBVTtBQUFBLElBQ3hELENBQUE7QUFFRCxVQUFNLFVBQVUsU0FBTztBQUNyQixjQUFRLFFBQU87QUFDZixXQUFLLFVBQVUsR0FBRztBQUFBLElBQ25CLENBQUE7QUFFRCxVQUFNLFFBQVEsUUFBUSxZQUFVO0FBQzlCLFlBQU0sV0FBVyxRQUFRO0FBQUEsUUFBWTtBQUFBLFFBQ25DLE9BQU8sY0FBYyxRQUNsQixPQUFPLFlBQVksTUFBTSxnQkFDekIsT0FBTyxXQUFXLE9BQU8sa0JBQWtCO0FBQUEsTUFDdEQ7QUFBQSxJQUNLLENBQUE7QUFFRCxVQUFNLFdBQVcsQ0FBQTtBQUVqQixZQUFRLFVBQVUsU0FBUztBQUMzQixVQUFNLGVBQWUsUUFBUSxhQUFhLFFBQVEsS0FBSyxLQUFLO0FBQzVELGlCQUFhLFNBQVMsTUFBTSxVQUFVO0FBQ3RDLGlCQUFhLFVBQVUsT0FBTyxLQUFLO0FBRW5DLG9CQUFnQixNQUFNO0FBQ3BCLFVBQUksUUFBUSxVQUFVLFdBQVcsVUFBVTtBQUN6QyxnQkFBUSxVQUFVLFNBQVM7QUFDM0IscUJBQWEsUUFBUSxDQUFDO0FBQ3RCLHFCQUFhLFVBQVUsQ0FBQztBQUN4QixxQkFBYSxTQUFTLEtBQUs7QUFBQSxNQUNuQztBQUFBLElBQ0ssQ0FBQTtBQUVELFdBQU8sTUFBTTtBQUNYLFlBQU0sUUFBUSxZQUFZLE1BQU0sU0FBUyxDQUFFLENBQUE7QUFFM0MsWUFBTSxhQUFhLFFBQVEsTUFBTTtBQUFBLFFBQy9CLEVBQUUsT0FBTztBQUFBLFVBQ1AsT0FBTztBQUFBLFFBQ1IsQ0FBQTtBQUFBLE1BQ1Q7QUFFTSxZQUFNO0FBQUEsUUFDSixFQUFFLGlCQUFpQjtBQUFBLFVBQ2pCLFVBQVU7QUFBQSxVQUNWO0FBQUEsUUFDRCxDQUFBO0FBQUEsTUFDVDtBQUVNLGFBQU8sRUFBRSxVQUFVO0FBQUEsUUFDakIsT0FBTyxRQUFRO0FBQUEsUUFDZixPQUFPLE1BQU07QUFBQSxRQUNiO0FBQUEsTUFDUixHQUFTLEtBQUs7QUFBQSxJQUNkO0FBQUEsRUFDQTtBQUNBLENBQUM7QUMvS0QsTUFBQSxpQkFBZSxnQkFBZ0I7QUFBQSxFQUM3QixNQUFNO0FBQUEsRUFFTixNQUFPLEdBQUcsRUFBRSxTQUFTO0FBQ25CLFVBQU0sRUFBRSxPQUFPLEVBQUUsR0FBRSxFQUFJLElBQUcsbUJBQWtCO0FBRTVDLFVBQU0sVUFBVSxPQUFPLFdBQVcsYUFBYTtBQUMvQyxRQUFJLFlBQVksZUFBZTtBQUM3QixjQUFRLE1BQU0sNkNBQTZDO0FBQzNELGFBQU87QUFBQSxJQUNiO0FBRUksWUFBUSxrQkFBa0IsSUFBSTtBQUU5QixVQUFNLFFBQVEsU0FBUyxNQUFNO0FBQzNCLFlBQU0sTUFBTSxDQUFBO0FBRVosVUFBSSxRQUFRLE9BQU8sVUFBVSxNQUFNO0FBQ2pDLFlBQUksYUFBYSxHQUFJLFFBQVEsT0FBTyxJQUFJO0FBQUEsTUFDaEQ7QUFDTSxVQUFJLFFBQVEsTUFBTSxVQUFVLE1BQU07QUFDaEMsWUFBSyxVQUFXLEdBQUcsS0FBSyxRQUFRLE9BQU8sU0FBUyxPQUFTLEVBQUcsSUFBRyxHQUFJLFFBQVEsTUFBTSxJQUFJO0FBQUEsTUFDN0Y7QUFDTSxVQUFJLFFBQVEsT0FBTyxVQUFVLE1BQU07QUFDakMsWUFBSSxnQkFBZ0IsR0FBSSxRQUFRLE9BQU8sSUFBSTtBQUFBLE1BQ25EO0FBQ00sVUFBSSxRQUFRLEtBQUssVUFBVSxNQUFNO0FBQy9CLFlBQUssVUFBVyxHQUFHLEtBQUssUUFBUSxPQUFPLFVBQVUsTUFBUSxFQUFHLElBQUcsR0FBSSxRQUFRLEtBQUssSUFBSTtBQUFBLE1BQzVGO0FBRU0sYUFBTztBQUFBLElBQ1IsQ0FBQTtBQUVELFdBQU8sTUFBTSxFQUFFLE9BQU87QUFBQSxNQUNwQixPQUFPO0FBQUEsTUFDUCxPQUFPLE1BQU07QUFBQSxJQUNuQixHQUFPLE1BQU0sTUFBTSxPQUFPLENBQUM7QUFBQSxFQUMzQjtBQUNBLENBQUM7QUNwQ0QsU0FBUyxXQUFZLEtBQUssS0FBSyxTQUFTO0FBQ2hDLFFBQUEsTUFBTSxTQUFTLEdBQUc7QUFFdEIsTUFBQSxLQUNBLFFBQVEsSUFBSSxPQUFPLElBQUksTUFBTSxHQUM3QixRQUFRLElBQUksTUFBTSxJQUFJLE1BQU0sR0FDNUIsT0FBTyxLQUFLLElBQUksS0FBSyxHQUNyQixPQUFPLEtBQUssSUFBSSxLQUFLO0FBRXZCLFFBQU0sWUFBWSxJQUFJO0FBRXRCLE1BQUksVUFBVSxlQUFlLFFBQVEsVUFBVSxhQUFhLE1BQU07QUFDMUQsVUFBQSxRQUFRLElBQUksU0FBUztBQUFBLEVBQUEsV0FFcEIsVUFBVSxlQUFlLFFBQVEsVUFBVSxhQUFhLE1BQU07QUFDL0QsVUFBQSxRQUFRLElBQUksT0FBTztBQUFBLEVBRWxCLFdBQUEsVUFBVSxPQUFPLFFBQVEsUUFBUSxHQUFHO0FBQ3JDLFVBQUE7QUFDTixRQUFJLE9BQU8sTUFBTTtBQUNmLFVBQUksVUFBVSxTQUFTLFFBQVEsUUFBUSxHQUFHO0FBQ2xDLGNBQUE7QUFBQSxNQUVDLFdBQUEsVUFBVSxVQUFVLFFBQVEsUUFBUSxHQUFHO0FBQ3hDLGNBQUE7QUFBQSxNQUFBO0FBQUEsSUFDUjtBQUFBLEVBR0ssV0FBQSxVQUFVLFNBQVMsUUFBUSxRQUFRLEdBQUc7QUFDdkMsVUFBQTtBQUNOLFFBQUksT0FBTyxNQUFNO0FBQ2YsVUFBSSxVQUFVLFNBQVMsUUFBUSxRQUFRLEdBQUc7QUFDbEMsY0FBQTtBQUFBLE1BRUMsV0FBQSxVQUFVLFVBQVUsUUFBUSxRQUFRLEdBQUc7QUFDeEMsY0FBQTtBQUFBLE1BQUE7QUFBQSxJQUNSO0FBQUEsRUFHSyxXQUFBLFVBQVUsU0FBUyxRQUFRLFFBQVEsR0FBRztBQUN2QyxVQUFBO0FBQ04sUUFBSSxPQUFPLE1BQU07QUFDZixVQUFJLFVBQVUsT0FBTyxRQUFRLFFBQVEsR0FBRztBQUNoQyxjQUFBO0FBQUEsTUFFQyxXQUFBLFVBQVUsU0FBUyxRQUFRLFFBQVEsR0FBRztBQUN2QyxjQUFBO0FBQUEsTUFBQTtBQUFBLElBQ1I7QUFBQSxFQUdLLFdBQUEsVUFBVSxVQUFVLFFBQVEsUUFBUSxHQUFHO0FBQ3hDLFVBQUE7QUFDTixRQUFJLE9BQU8sTUFBTTtBQUNmLFVBQUksVUFBVSxPQUFPLFFBQVEsUUFBUSxHQUFHO0FBQ2hDLGNBQUE7QUFBQSxNQUVDLFdBQUEsVUFBVSxTQUFTLFFBQVEsUUFBUSxHQUFHO0FBQ3ZDLGNBQUE7QUFBQSxNQUFBO0FBQUEsSUFDUjtBQUFBLEVBQ0Y7QUFHRixNQUFJLFlBQVk7QUFFWixNQUFBLFFBQVEsVUFBVSxZQUFZLE9BQU87QUFDdkMsUUFBSSxJQUFJLE1BQU0sWUFBWSxRQUFRLElBQUksTUFBTSxZQUFZLFFBQVE7QUFDOUQsYUFBTyxDQUFDO0FBQUEsSUFBQTtBQUdWLFVBQU0sSUFBSSxNQUFNO0FBQ0osZ0JBQUE7QUFFUixRQUFBLFFBQVEsVUFBVSxRQUFRLFNBQVM7QUFDckMsVUFBSSxRQUFRO0FBQ0wsYUFBQTtBQUNDLGNBQUE7QUFBQSxJQUFBLE9BRUw7QUFDSCxVQUFJLE9BQU87QUFDSixhQUFBO0FBQ0MsY0FBQTtBQUFBLElBQUE7QUFBQSxFQUNWO0FBR0ssU0FBQTtBQUFBLElBQ0w7QUFBQSxJQUNBLFNBQVM7QUFBQSxNQUNQO0FBQUEsTUFDQSxPQUFPLElBQUksTUFBTSxVQUFVO0FBQUEsTUFDM0IsT0FBTyxJQUFJLE1BQU0sVUFBVTtBQUFBLE1BQzNCLFVBQVU7QUFBQSxNQUNWLFdBQVc7QUFBQSxNQUNYLFNBQVMsSUFBSSxNQUFNO0FBQUEsTUFDbkIsU0FBUyxZQUFZO0FBQUEsTUFDckIsVUFBVSxLQUFLLElBQUksSUFBSSxJQUFJLE1BQU07QUFBQSxNQUNqQyxVQUFVO0FBQUEsUUFDUixHQUFHO0FBQUEsUUFDSCxHQUFHO0FBQUEsTUFDTDtBQUFBLE1BQ0EsUUFBUTtBQUFBLFFBQ04sR0FBRztBQUFBLFFBQ0gsR0FBRztBQUFBLE1BQ0w7QUFBQSxNQUNBLE9BQU87QUFBQSxRQUNMLEdBQUcsSUFBSSxPQUFPLElBQUksTUFBTTtBQUFBLFFBQ3hCLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTTtBQUFBLE1BQUE7QUFBQSxJQUN6QjtBQUFBLEVBRUo7QUFDRjtBQUVBLElBQUksTUFBTTtBQUVWLE1BQUEsV0FBZTtBQUFBLEVBRVg7QUFBQSxJQUNFLE1BQU07QUFBQSxJQUVOLFlBQWEsSUFBSSxFQUFFLE9BQUFDLFFBQU8sYUFBYTtBQUVyQyxVQUNFLFVBQVUsVUFBVSxRQUNqQixPQUFPLElBQUksVUFBVSxLQUN4QjtBQUVPLGVBQUEsWUFBYSxLQUFLLFlBQVk7QUFDckMsWUFBSSxVQUFVLFVBQVUsUUFBUSxlQUFlLE1BQU07QUFDbkQseUJBQWUsR0FBRztBQUFBLFFBQUEsT0FFZjtBQUNPLG9CQUFBLFNBQVMsUUFBUSxLQUFLLEdBQUc7QUFDekIsb0JBQUEsWUFBWSxRQUFRLFFBQVEsR0FBRztBQUFBLFFBQUE7QUFBQSxNQUMzQztBQUdGLFlBQU0sTUFBTTtBQUFBLFFBQ1YsS0FBSyxVQUFXO0FBQUEsUUFDaEIsU0FBU0E7QUFBQUEsUUFDVDtBQUFBLFFBQ0EsV0FBVyxzQkFBc0IsU0FBUztBQUFBLFFBRTFDO0FBQUEsUUFFQSxXQUFZLEtBQUs7QUFDZixjQUFJLFlBQVksS0FBSyxHQUFHLEtBQUssVUFBVSxHQUFHLEdBQUc7QUFDM0MsbUJBQU8sS0FBSyxRQUFRO0FBQUEsY0FDbEIsQ0FBRSxVQUFVLGFBQWEsUUFBUSxtQkFBb0I7QUFBQSxjQUNyRCxDQUFFLFVBQVUsV0FBVyxPQUFPLGdCQUFpQjtBQUFBLFlBQUEsQ0FDaEQ7QUFFRyxnQkFBQSxNQUFNLEtBQUssSUFBSTtBQUFBLFVBQUE7QUFBQSxRQUV2QjtBQUFBLFFBRUEsV0FBWSxLQUFLO0FBQ1gsY0FBQSxZQUFZLEtBQUssR0FBRyxHQUFHO0FBQ3pCLGtCQUFNLFNBQVMsSUFBSTtBQUVuQixtQkFBTyxLQUFLLFFBQVE7QUFBQSxjQUNsQixDQUFFLFFBQVEsYUFBYSxRQUFRLG1CQUFvQjtBQUFBLGNBQ25ELENBQUUsUUFBUSxlQUFlLE9BQU8sZ0JBQWlCO0FBQUEsY0FDakQsQ0FBRSxRQUFRLFlBQVksT0FBTyxnQkFBaUI7QUFBQSxZQUFBLENBQy9DO0FBRUQsZ0JBQUksTUFBTSxHQUFHO0FBQUEsVUFBQTtBQUFBLFFBRWpCO0FBQUEsUUFFQSxNQUFPLEtBQUssWUFBWTtBQUN0QixpQkFBTyxHQUFHLFlBQVksUUFBUSxpQkFBaUIsSUFBSSxJQUFJO0FBQ3ZELGNBQUksVUFBVTtBQU1kLGNBQUksZUFBZSxRQUFRLFVBQVUsU0FBUyxNQUFNO0FBS2xELGdCQUNFLElBQUksVUFBVSxRQUFRLFNBRWxCLGVBQWUsUUFBUyxJQUFJLFVBQVUsZ0JBQWdCLFFBQVEsSUFBSSxVQUFVLGdCQUFnQixPQUNoRztBQUNBLG9CQUFNLFFBQVEsSUFBSSxLQUFLLFFBQVEsT0FBTyxNQUFNLEtBQ3hDLElBQUksV0FBVyxJQUFJLE1BQU0sR0FBRyxJQUM1QixJQUFJLFdBQVcsSUFBSSxNQUFNLEdBQUc7QUFFNUIsa0JBQUEscUJBQXFCLFFBQVEsUUFBUSxLQUFLO0FBQzFDLGtCQUFBLGlCQUFpQixRQUFRLEtBQUssS0FBSztBQUV2QyxxQkFBTyxPQUFPLE9BQU87QUFBQSxnQkFDbkIsV0FBVyxJQUFJO0FBQUEsZ0JBQ2YsZUFBZSxJQUFJO0FBQUEsZ0JBQ25CLGdCQUFnQixJQUFJO0FBQUEsZ0JBQ3BCLFdBQVcsSUFBSSxjQUFjLFNBQ3pCLENBQUUsSUFBSSxHQUFJLElBQ1YsSUFBSSxVQUFVLE9BQU8sSUFBSSxHQUFHO0FBQUEsY0FBQSxDQUNqQztBQUVELGtCQUFJLGVBQWU7QUFBQSxnQkFDakIsUUFBUSxJQUFJO0FBQUEsZ0JBQ1osT0FBTztBQUFBLGNBQ1Q7QUFBQSxZQUFBO0FBR0YsaUJBQUssR0FBRztBQUFBLFVBQUE7QUFHVixnQkFBTSxFQUFFLE1BQU0sUUFBUSxTQUFTLEdBQUc7QUFFbEMsY0FBSSxRQUFRO0FBQUEsWUFDVixHQUFHO0FBQUEsWUFDSCxHQUFHO0FBQUEsWUFDSCxNQUFNLEtBQUssSUFBSTtBQUFBLFlBQ2YsT0FBTyxlQUFlO0FBQUEsWUFDdEIsVUFBVTtBQUFBLFlBQ1YsU0FBUztBQUFBLFlBQ1QsU0FBUztBQUFBLFlBQ1QsT0FBTztBQUFBLFlBQ1AsT0FBTztBQUFBLFVBQ1Q7QUFBQSxRQUNGO0FBQUEsUUFFQSxLQUFNLEtBQUs7QUFDTCxjQUFBLElBQUksVUFBVSxPQUFRO0FBRTFCLGdCQUNFLE1BQU0sU0FBUyxHQUFHLEdBQ2xCLFFBQVEsSUFBSSxPQUFPLElBQUksTUFBTSxHQUM3QixRQUFRLElBQUksTUFBTSxJQUFJLE1BQU07QUFPMUIsY0FBQSxVQUFVLEtBQUssVUFBVSxFQUFHO0FBRWhDLGNBQUksVUFBVTtBQUVSLGdCQUFBLGFBQWEsSUFBSSxNQUFNLFVBQVU7QUFDdkMsZ0JBQU0sUUFBUSxNQUFNO0FBQ2xCLHdCQUFZLEtBQUssVUFBVTtBQUV2QixnQkFBQTtBQUNKLGdCQUFJLFVBQVUsbUJBQW1CLFFBQVEsVUFBVSxtQkFBbUIsTUFBTTtBQUNqRSx1QkFBQSxTQUFTLGdCQUFnQixNQUFNLFVBQVU7QUFDekMsdUJBQUEsZ0JBQWdCLE1BQU0sU0FBUztBQUFBLFlBQUE7QUFHMUMsMkJBQWUsUUFBUSxTQUFTLEtBQUssVUFBVSxJQUFJLDZCQUE2QjtBQUN2RSxxQkFBQSxLQUFLLFVBQVUsSUFBSSxnQkFBZ0I7QUFDN0IsMkJBQUE7QUFFZixnQkFBSSxlQUFlLENBQWlCLGtCQUFBO0FBQ2xDLGtCQUFJLGVBQWU7QUFFbkIsa0JBQUksV0FBVyxRQUFRO0FBQ1oseUJBQUEsZ0JBQWdCLE1BQU0sU0FBUztBQUFBLGNBQUE7QUFHakMsdUJBQUEsS0FBSyxVQUFVLE9BQU8sZ0JBQWdCO0FBRS9DLGtCQUFJLGVBQWUsTUFBTTtBQUN2QixzQkFBTSxTQUFTLE1BQU07QUFDViwyQkFBQSxLQUFLLFVBQVUsT0FBTyw2QkFBNkI7QUFBQSxnQkFDOUQ7QUFFQSxvQkFBSSxrQkFBa0IsUUFBUTtBQUM1Qiw2QkFBVyxNQUFNO0FBQ1IsMkJBQUE7QUFDTyxrQ0FBQTtBQUFBLHFCQUNiLEVBQUU7QUFBQSxnQkFBQSxPQUVGO0FBQVMseUJBQUE7QUFBQSxnQkFBQTtBQUFBLGNBQUUsV0FFVCxrQkFBa0IsUUFBUTtBQUNuQiw4QkFBQTtBQUFBLGNBQUE7QUFBQSxZQUVsQjtBQUFBLFVBQ0Y7QUFFSSxjQUFBLElBQUksTUFBTSxhQUFhLE1BQU07QUFDL0IsZ0JBQUksTUFBTSxZQUFZLFFBQVEsWUFBWSxLQUFLLElBQUksTUFBTSxLQUFLO0FBRTlELGtCQUFNLEVBQUUsU0FBUyxjQUFjLFdBQVcsS0FBSyxLQUFLLEtBQUs7QUFFekQsZ0JBQUksWUFBWSxRQUFRO0FBQ3RCLGtCQUFJLElBQUksUUFBUSxPQUFPLE1BQU0sT0FBTztBQUNsQyxvQkFBSSxJQUFJLEdBQUc7QUFBQSxjQUFBLE9BRVI7QUFDSCxvQkFBSSxJQUFJLGlCQUFpQixVQUFVLElBQUksTUFBTSxZQUFZLE1BQU07QUFDdkQsd0JBQUE7QUFBQSxnQkFBQTtBQUdKLG9CQUFBLE1BQU0sUUFBUSxRQUFRLFNBQVM7QUFDL0Isb0JBQUEsTUFBTSxRQUFRLFFBQVEsU0FBUztBQUNuQyxvQkFBSSxNQUFNLFVBQVUsY0FBYyxPQUFPLFNBQVMsUUFBUTtBQUMxRCxvQkFBSSxNQUFNLFVBQVU7QUFBQSxjQUFBO0FBQUEsWUFDdEI7QUFHRjtBQUFBLFVBQUE7QUFHRixjQUNFLElBQUksVUFBVSxRQUFRLFFBRWxCLGVBQWUsU0FBUyxJQUFJLFVBQVUsZ0JBQWdCLFFBQVEsSUFBSSxVQUFVLGdCQUFnQixPQUNoRztBQUNNLGtCQUFBO0FBQ04sZ0JBQUksTUFBTSxXQUFXO0FBQ3JCLGdCQUFJLEtBQUssR0FBRztBQUNaO0FBQUEsVUFBQTtBQUlBLGdCQUFBLE9BQU8sS0FBSyxJQUFJLEtBQUssR0FDckIsT0FBTyxLQUFLLElBQUksS0FBSztBQUV2QixjQUFJLFNBQVMsTUFBTTtBQUNqQixnQkFDRyxJQUFJLFVBQVUsZUFBZSxRQUFRLE9BQU8sUUFDekMsSUFBSSxVQUFVLGFBQWEsUUFBUSxPQUFPLFFBQzFDLElBQUksVUFBVSxPQUFPLFFBQVEsT0FBTyxRQUFRLFFBQVEsS0FDcEQsSUFBSSxVQUFVLFNBQVMsUUFBUSxPQUFPLFFBQVEsUUFBUSxLQUN0RCxJQUFJLFVBQVUsU0FBUyxRQUFRLE9BQU8sUUFBUSxRQUFRLEtBQ3RELElBQUksVUFBVSxVQUFVLFFBQVEsT0FBTyxRQUFRLFFBQVEsR0FDM0Q7QUFDQSxrQkFBSSxNQUFNLFdBQVc7QUFDckIsa0JBQUksS0FBSyxHQUFHO0FBQUEsWUFBQSxPQUVUO0FBQ0Msa0JBQUEsSUFBSSxLQUFLLElBQUk7QUFBQSxZQUFBO0FBQUEsVUFDbkI7QUFBQSxRQUVKO0FBQUEsUUFFQSxJQUFLLEtBQUssT0FBTztBQUNYLGNBQUEsSUFBSSxVQUFVLE9BQVE7QUFFMUIsbUJBQVMsS0FBSyxNQUFNO0FBQ3BCLGlCQUFPLEdBQUcsWUFBWSxRQUFRLGlCQUFpQixJQUFJLEtBQUs7QUFFeEQsY0FBSSxVQUFVLE1BQU07QUFDZCxnQkFBQSxpQkFBaUIsVUFBVSxJQUFJLGFBQWE7QUFFaEQsZ0JBQUksSUFBSSxNQUFNLGFBQWEsUUFBUSxJQUFJLGlCQUFpQixRQUFRO0FBQzlELGtCQUFJLGFBQWEsT0FBTyxjQUFjLElBQUksYUFBYSxLQUFLO0FBQUEsWUFBQTtBQUFBLFVBR3ZELFdBQUEsSUFBSSxNQUFNLGFBQWEsTUFBTTtBQUNwQyxnQkFBSSxNQUFNLFlBQVksUUFBUSxJQUFJLFFBQVEsV0FBVyxRQUFRLFNBQVMsSUFBSSxVQUFVLEtBQUssR0FBRyxFQUFFLE9BQU87QUFFL0Ysa0JBQUEsRUFBRSxRQUFRLElBQUksV0FBVyxRQUFRLFNBQVMsSUFBSSxVQUFVLEtBQUssS0FBSyxJQUFJO0FBQzVFLGtCQUFNLEtBQUssTUFBTTtBQUFFLGtCQUFJLFFBQVEsT0FBTztBQUFBLFlBQUU7QUFFcEMsZ0JBQUEsSUFBSSxpQkFBaUIsUUFBUTtBQUMvQixrQkFBSSxhQUFhLEVBQUU7QUFBQSxZQUFBLE9BRWhCO0FBQ0EsaUJBQUE7QUFBQSxZQUFBO0FBQUEsVUFDTDtBQUdGLGNBQUksUUFBUTtBQUNaLGNBQUksZUFBZTtBQUNuQixjQUFJLFVBQVU7QUFBQSxRQUFBO0FBQUEsTUFFbEI7QUFFQSxTQUFHLGNBQWM7QUFFYixVQUFBLFVBQVUsVUFBVSxNQUFNO0FBRTVCLGNBQU0sVUFBVSxVQUFVLGlCQUFpQixRQUFRLFVBQVUsaUJBQWlCLE9BQzFFLFlBQ0E7QUFFSixlQUFPLEtBQUssUUFBUTtBQUFBLFVBQ2xCLENBQUUsSUFBSSxhQUFhLGNBQWMsVUFBVyxPQUFRLEVBQUc7QUFBQSxRQUFBLENBQ3hEO0FBQUEsTUFBQTtBQUdILGFBQU8sSUFBSSxVQUFVLFFBQVEsT0FBTyxLQUFLLFFBQVE7QUFBQSxRQUMvQyxDQUFFLElBQUksY0FBYyxjQUFjLFVBQVcsVUFBVSxZQUFZLE9BQU8sWUFBWSxFQUFHLEVBQUc7QUFBQSxRQUM1RixDQUFFLElBQUksYUFBYSxRQUFRLG1CQUFvQjtBQUFBO0FBQUEsTUFBQSxDQUNoRDtBQUFBLElBQ0g7QUFBQSxJQUVBLFFBQVMsSUFBSSxVQUFVO0FBQ3JCLFlBQU0sTUFBTSxHQUFHO0FBRWYsVUFBSSxRQUFRLFFBQVE7QUFDZCxZQUFBLFNBQVMsYUFBYSxTQUFTLE9BQU87QUFDakMsaUJBQUEsVUFBVSxjQUFjLElBQUksSUFBSTtBQUN2QyxjQUFJLFVBQVUsU0FBUztBQUFBLFFBQUE7QUFHckIsWUFBQSxZQUFZLHNCQUFzQixTQUFTLFNBQVM7QUFBQSxNQUFBO0FBQUEsSUFFNUQ7QUFBQSxJQUVBLGNBQWUsSUFBSTtBQUNqQixZQUFNLE1BQU0sR0FBRztBQUVmLFVBQUksUUFBUSxRQUFRO0FBSWQsWUFBQSxVQUFVLFVBQVUsSUFBSSxJQUFJO0FBRWhDLGlCQUFTLEtBQUssTUFBTTtBQUNwQixpQkFBUyxLQUFLLE1BQU07QUFFcEIsZUFBTyxHQUFHLFlBQVksUUFBUSxpQkFBaUIsSUFBSSxLQUFLO0FBQ3BELFlBQUEsaUJBQWlCLFVBQVUsSUFBSSxhQUFhO0FBRWhELGVBQU8sR0FBRztBQUFBLE1BQUE7QUFBQSxJQUNaO0FBQUEsRUFDRjtBQUVOO0FDemFBLE1BQUEsWUFBZSxnQkFBZ0I7QUFBQSxFQUM3QixNQUFNO0FBQUEsRUFFTixPQUFPO0FBQUEsSUFDTCxHQUFHO0FBQUEsSUFFSCxZQUFZO0FBQUEsTUFDVixNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUEsSUFDWDtBQUFBLElBQ0QsU0FBUztBQUFBLElBQ1QsTUFBTTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sU0FBUztBQUFBLE1BQ1QsV0FBVyxPQUFLLENBQUUsS0FBSyxJQUFNLEVBQUMsU0FBUyxDQUFDO0FBQUEsSUFDekM7QUFBQSxJQUVELFFBQVE7QUFBQSxNQUNOLE1BQU07QUFBQSxNQUNOLFdBQVcsT0FBSztBQUNkLFlBQUksRUFBRSxXQUFXLEVBQUcsUUFBTztBQUMzQixZQUFJLE9BQU8sRUFBRyxPQUFRLFlBQVksT0FBTyxFQUFHLE9BQVEsU0FBVSxRQUFPO0FBQ3JFLGVBQU8sRUFBRyxNQUFPLEtBQUssRUFBRyxDQUFDLEtBQU0sRUFBRyxDQUFDO0FBQUEsTUFDNUM7QUFBQSxJQUNLO0FBQUEsSUFFRCxpQkFBaUI7QUFBQSxJQUVqQixZQUFZO0FBQUEsSUFDWixTQUFTO0FBQUEsSUFFVCxhQUFhLENBQUUsT0FBTyxRQUFRLE1BQVE7QUFBQSxJQUN0QyxZQUFZLENBQUUsT0FBTyxRQUFRLE1BQVE7QUFBQSxJQUVyQyxnQkFBZ0IsQ0FBRSxPQUFPLFFBQVEsTUFBUTtBQUFBLElBQ3pDLGdCQUFnQixDQUFFLE9BQU8sUUFBUSxNQUFNO0FBQUEsRUFDeEM7QUFBQSxFQUVELE9BQU8sQ0FBRSxtQkFBcUI7QUFBQSxFQUU5QixNQUFPLE9BQU8sRUFBRSxPQUFPLEtBQUksR0FBSTtBQUM3QixVQUFNLEVBQUUsT0FBTyxFQUFFLEdBQUUsRUFBSSxJQUFHLG1CQUFrQjtBQUM1QyxVQUFNLFNBQVMsUUFBUSxPQUFPLEVBQUU7QUFFaEMsVUFBTSxVQUFVLElBQUksSUFBSTtBQUN4QixVQUFNLFdBQVc7QUFBQSxNQUNmLFFBQVEsSUFBSSxJQUFJO0FBQUEsTUFDaEIsT0FBTyxJQUFJLElBQUk7QUFBQSxJQUNyQjtBQUVJLFVBQU0sVUFBVTtBQUFBLE1BQVMsTUFDdkIsc0JBQ00sTUFBTSxlQUFlLE9BQU8sa0NBQWtDLDBCQUE0QixnQkFDN0UsTUFBTSxZQUFZLE9BQU8sYUFBYSxVQUFZLE1BQ2xFLE9BQU8sVUFBVSxPQUFPLHNCQUFzQjtBQUFBLElBQ3ZEO0FBRUksVUFBTSxXQUFXLFNBQVMsTUFBTyxNQUFNLGVBQWUsT0FBTyxXQUFXLE9BQVE7QUFDaEYsVUFBTSxPQUFPLFNBQVMsTUFBTyxNQUFNLFlBQVksT0FBTyxXQUFXLE9BQVE7QUFFekUsVUFBTSxpQkFBaUIsU0FBUyxNQUM5QixNQUFNLFdBQVcsU0FDYixNQUFNLFNBQ0wsTUFBTSxTQUFTLE1BQU0sQ0FBRSxJQUFJLE1BQU8sQ0FBRSxJQUFJLFFBQVUsQ0FDeEQ7QUFFRCxhQUFTLFlBQWFBLFFBQU87QUFDM0IsY0FBUSxNQUFNLFNBQVMsTUFBTUEsU0FBUSxLQUFLLE1BQU1BLE1BQUssS0FBSyxNQUFNO0FBQUEsSUFDdEU7QUFFSSxVQUFNLFNBQVMsU0FBUyxPQUFPO0FBQUEsTUFDN0IsQ0FBRSxLQUFLLEtBQVMsR0FBQTtBQUFBLFFBQ2QsQ0FBRSxTQUFTLFFBQVMsWUFBWSxNQUFNLFVBQVU7QUFBQSxNQUN4RDtBQUFBLElBQ0EsRUFBTTtBQUVGLFFBQUksT0FBTyxZQUFZLFNBQVMsY0FBYztBQUU5QyxhQUFTLElBQUssS0FBSztBQUNqQixVQUFJLElBQUksWUFBWSxNQUFNO0FBQ3hCLGNBQU0sT0FBTyxRQUFRLE1BQU0sc0JBQXVCLEVBQUUsU0FBUyxLQUFLO0FBRWxFLGdCQUFRLE1BQU0sZUFBZSxPQUFPLE9BQU87QUFDM0MscUJBQWEsTUFBTSxTQUFTLE1BQU0sTUFBTTtBQUN4QyxrQkFBVSxLQUFLLElBQUksWUFBWSxlQUFlLE1BQU8sQ0FBQyxHQUFJLEtBQUssSUFBSSxlQUFlLE1BQU8sQ0FBRyxHQUFFLE1BQU0sVUFBVSxDQUFDO0FBQy9HLHdCQUFnQixNQUFNLFlBQVksT0FBTyxJQUFJLE9BQ3hDLE1BQU0sZUFBZSxPQUFPLElBQUssR0FBRyxLQUFLLFFBQVEsT0FBTyxLQUFLLE1BQzdELE1BQU0sU0FBUyxNQUFPLFNBQVMsSUFBSSxJQUFJLE1BQU0sT0FBUTtBQUUxRCxnQkFBUSxNQUFNLFVBQVUsSUFBSSxvQkFBb0I7QUFDaEQ7QUFBQSxNQUNSO0FBRU0sVUFBSSxJQUFJLFlBQVksTUFBTTtBQUN4QixZQUFJLGlCQUFpQixNQUFNLFlBQVk7QUFDckMsZUFBSyxxQkFBcUIsWUFBWTtBQUFBLFFBQ2hEO0FBRVEsZ0JBQVEsTUFBTSxVQUFVLE9BQU8sb0JBQW9CO0FBQ25EO0FBQUEsTUFDUjtBQUVNLFlBQU0sTUFBTSxVQUNSLGdCQUNDLElBQUksY0FBYyxRQUFRLEtBQUssS0FDaEMsSUFBSSxTQUFVLE1BQU0sZUFBZSxPQUFPLE1BQU0sR0FBRztBQUV2RCxxQkFBZSxLQUFLLElBQUksWUFBWSxlQUFlLE1BQU8sQ0FBRyxHQUFFLEtBQUssSUFBSSxlQUFlLE1BQU8sQ0FBQyxHQUFJLEdBQUcsQ0FBQztBQUV2RyxlQUFVLEtBQUssS0FBSyxFQUFHLE1BQU0sTUFBTyxTQUFTLFNBQVUsWUFBWSxZQUFZO0FBRS9FLFVBQUksTUFBTSxvQkFBb0IsUUFBUSxNQUFNLGVBQWUsY0FBYztBQUN2RSxhQUFLLHFCQUFxQixZQUFZO0FBQUEsTUFDOUM7QUFBQSxJQUNBO0FBRUksVUFBTSxlQUFlLFNBQVMsTUFBTTtBQUVsQyxhQUFPLENBQUU7QUFBQSxRQUNQO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsVUFDRSxDQUFFLE1BQU0sZUFBZSxPQUFPLGFBQWEsWUFBWSxHQUFJO0FBQUEsVUFDM0QsU0FBUztBQUFBLFVBQ1QsTUFBTTtBQUFBLFVBQ04sT0FBTztBQUFBLFVBQ1AsYUFBYTtBQUFBLFFBQ3ZCO0FBQUEsTUFDTyxDQUFBO0FBQUEsSUFDRixDQUFBO0FBRUQsYUFBUyxVQUFXLEtBQUssUUFBUTtBQUMvQixVQUFJLE1BQU0sT0FBUSxJQUFLO0FBQ3JCLGFBQUsscUJBQXFCLE9BQVEsQ0FBRyxDQUFBO0FBQUEsTUFDN0MsV0FDZSxNQUFNLE9BQVEsSUFBSztBQUMxQixhQUFLLHFCQUFxQixPQUFRLENBQUcsQ0FBQTtBQUFBLE1BQzdDO0FBQUEsSUFDQTtBQUVJLFVBQU0sTUFBTSxNQUFNLFlBQVksT0FBSztBQUNqQyxnQkFBVSxHQUFHLGVBQWUsS0FBSztBQUFBLElBQ2xDLENBQUE7QUFFRCxVQUFNLE1BQU0sTUFBTSxRQUFRLE1BQU07QUFDOUIsZUFBUyxNQUFNO0FBQ2Isa0JBQVUsTUFBTSxZQUFZLGVBQWUsS0FBSztBQUFBLE1BQ2pELENBQUE7QUFBQSxJQUNGLENBQUE7QUFFRCxXQUFPLE1BQU07QUFDWCxZQUFNLFFBQVE7QUFBQSxRQUNaLEVBQUUsT0FBTztBQUFBLFVBQ1AsS0FBSyxTQUFTO0FBQUEsVUFDZCxPQUFPO0FBQUEsWUFDTCwwQ0FBMEMsTUFBTSxZQUFZLE9BQU8sU0FBUztBQUFBLFlBQzVFLE1BQU07QUFBQSxVQUNQO0FBQUEsVUFDRCxPQUFPLE9BQU8sTUFBTTtBQUFBLFFBQzlCLEdBQVcsTUFBTSxNQUFNLE1BQU0sQ0FBQztBQUFBLFFBRXRCLEVBQUUsT0FBTztBQUFBLFVBQ1AsT0FBTztBQUFBLFlBQ0w7QUFBQSxZQUNBLE1BQU07QUFBQSxVQUNQO0FBQUEsVUFDRCxPQUFPLE1BQU07QUFBQSxVQUNiLGlCQUFpQixNQUFNLFlBQVksT0FBTyxTQUFTO0FBQUEsUUFDN0QsR0FBVztBQUFBLFVBQ0Q7QUFBQSxZQUNFO0FBQUEsWUFDQSxFQUFFLE9BQU8sMkNBQTRDO0FBQUEsWUFDckQsTUFBTSxNQUFNLFNBQVM7QUFBQSxZQUNyQjtBQUFBLFlBQ0EsTUFBTSxZQUFZO0FBQUEsWUFDbEIsTUFBTSxhQUFhO0FBQUEsVUFDL0I7QUFBQSxRQUNBLENBQVM7QUFBQSxRQUVELEVBQUUsT0FBTztBQUFBLFVBQ1AsS0FBSyxTQUFTO0FBQUEsVUFDZCxPQUFPO0FBQUEsWUFDTCx5Q0FBeUMsTUFBTSxZQUFZLE9BQU8sS0FBSztBQUFBLFlBQ3ZFLE1BQU07QUFBQSxVQUNQO0FBQUEsVUFDRCxPQUFPLE9BQU8sTUFBTTtBQUFBLFFBQzlCLEdBQVcsTUFBTSxNQUFNLEtBQUssQ0FBQztBQUFBLE1BQzdCO0FBRU0sYUFBTyxFQUFFLE9BQU87QUFBQSxRQUNkLE9BQU8sUUFBUTtBQUFBLFFBQ2YsS0FBSztBQUFBLE1BQ04sR0FBRSxXQUFXLE1BQU0sU0FBUyxLQUFLLENBQUM7QUFBQSxJQUN6QztBQUFBLEVBQ0E7QUFDQSxDQUFDO0FDdk1ELE1BQU0sRUFBRSxRQUFPLElBQUs7QUFDcEIsTUFBTSxhQUFhLENBQUUsUUFBUSxjQUFjLFVBQVU7QUFFckQsTUFBQSxrQkFBZSxnQkFBZ0I7QUFBQSxFQUM3QixNQUFNO0FBQUEsRUFFTixPQUFPO0FBQUEsSUFDTCxNQUFNO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixXQUFXLE9BQUssV0FBVyxTQUFTLENBQUM7QUFBQSxNQUNyQyxTQUFTO0FBQUEsSUFDVjtBQUFBLElBRUQsVUFBVSxDQUFFLFFBQVEsTUFBUTtBQUFBLElBRTVCLGNBQWM7QUFBQSxFQUNmO0FBQUEsRUFFRCxPQUFPLENBQUUsUUFBVTtBQUFBLEVBRW5CLE1BQU8sT0FBTyxFQUFFLFFBQVE7QUFDdEIsVUFBTSxTQUFTO0FBQUEsTUFDYixVQUFVO0FBQUEsUUFDUixLQUFLO0FBQUEsUUFDTCxNQUFNO0FBQUEsTUFDUDtBQUFBLE1BRUQsV0FBVztBQUFBLE1BQ1gsa0JBQWtCO0FBQUEsTUFFbEIsT0FBTztBQUFBLFFBQ0wsS0FBSztBQUFBLFFBQ0wsTUFBTTtBQUFBLE1BQ1A7QUFBQSxNQUVELGlCQUFpQjtBQUFBLFFBQ2YsS0FBSztBQUFBLFFBQ0wsTUFBTTtBQUFBLE1BQ2Q7QUFBQSxJQUNBO0FBRUksUUFBSSxhQUFhLE1BQU0sbUJBQW1CO0FBRTFDLFVBQU0sTUFBTSxNQUFNLGNBQWMsTUFBTTtBQUNwQyw4QkFBdUI7QUFDdkIsNEJBQXFCO0FBQUEsSUFDdEIsQ0FBQTtBQUVELGFBQVMsWUFBYTtBQUNwQixxQkFBZSxRQUFRLFdBQVU7QUFFakMsWUFBTSxNQUFNLEtBQUssSUFBSSxHQUFHLDBCQUEwQixpQkFBaUIsQ0FBQztBQUNwRSxZQUFNLE9BQU8sNEJBQTRCLGlCQUFpQjtBQUUxRCxZQUFNLFFBQVE7QUFBQSxRQUNaLEtBQUssTUFBTSxPQUFPLFNBQVM7QUFBQSxRQUMzQixNQUFNLE9BQU8sT0FBTyxTQUFTO0FBQUEsTUFDckM7QUFFTSxVQUNHLE1BQU0sU0FBUyxjQUFjLE1BQU0sUUFBUSxLQUN4QyxNQUFNLFNBQVMsZ0JBQWdCLE1BQU0sU0FBUyxFQUNsRDtBQUVGLFlBQU0sU0FBUyxLQUFLLElBQUksTUFBTSxHQUFHLEtBQUssS0FBSyxJQUFJLE1BQU0sSUFBSSxJQUNwRCxNQUFNLE1BQU0sSUFBSSxPQUFPLFNBQ3ZCLE1BQU0sT0FBTyxJQUFJLFNBQVM7QUFFL0IsYUFBTyxXQUFXLEVBQUUsS0FBSyxLQUFJO0FBQzdCLGFBQU8sbUJBQW1CLE9BQU8sY0FBYztBQUMvQyxhQUFPLFFBQVE7QUFFZixVQUFJLE9BQU8scUJBQXFCLE1BQU07QUFDcEMsZUFBTyxZQUFZO0FBQ25CLGVBQU8sa0JBQWtCLE9BQU87QUFBQSxNQUN4QztBQUVNLFdBQUssVUFBVSxFQUFFLEdBQUcsT0FBUSxDQUFBO0FBQUEsSUFDbEM7QUFFSSxhQUFTLHdCQUF5QjtBQUNoQywwQkFBb0IsZ0JBQWdCLFVBQVUsTUFBTSxZQUFZO0FBQ2hFLHdCQUFrQixpQkFBaUIsVUFBVSxTQUFTLE9BQU87QUFDN0QsY0FBUSxJQUFJO0FBQUEsSUFDbEI7QUFFSSxhQUFTLDBCQUEyQjtBQUNsQyxVQUFJLHNCQUFzQixRQUFRO0FBQ2hDLDBCQUFrQixvQkFBb0IsVUFBVSxTQUFTLE9BQU87QUFDaEUsNEJBQW9CO0FBQUEsTUFDNUI7QUFBQSxJQUNBO0FBRUksYUFBUyxRQUFTLGFBQWE7QUFDN0IsVUFBSSxnQkFBZ0IsUUFBUSxNQUFNLGFBQWEsS0FBSyxNQUFNLGFBQWEsS0FBSztBQUMxRSxrQkFBUztBQUFBLE1BQ2pCLFdBQ2UsZUFBZSxNQUFNO0FBQzVCLGNBQU0sQ0FBRSxPQUFPLEVBQUksSUFBRyxNQUFNLFdBQ3hCLENBQUUsV0FBVyxXQUFXLE1BQU0sUUFBUSxHQUFHLFlBQVksSUFDckQsQ0FBRSxzQkFBc0IsU0FBUyxHQUFHLG9CQUFvQjtBQUU1RCxxQkFBYSxNQUFNO0FBQ2pCLGFBQUcsS0FBSztBQUNSLHVCQUFhO0FBQUEsUUFDdkI7QUFBQSxNQUNBO0FBQUEsSUFDQTtBQUVJLFVBQU0sRUFBRSxNQUFLLElBQUssbUJBQWtCO0FBRXBDLFVBQU0sTUFBTSxNQUFNLEdBQUcsS0FBSyxLQUFLLFNBQVM7QUFFeEMsY0FBVSxNQUFNO0FBQ2QsaUJBQVcsTUFBTSxJQUFJO0FBQ3JCLDRCQUFxQjtBQUFBLElBQ3RCLENBQUE7QUFFRCxvQkFBZ0IsTUFBTTtBQUNwQixxQkFBZSxRQUFRLFdBQVU7QUFDakMsOEJBQXVCO0FBQUEsSUFDeEIsQ0FBQTtBQUdELFdBQU8sT0FBTyxPQUFPO0FBQUEsTUFDbkI7QUFBQSxNQUNBLGFBQWEsTUFBTTtBQUFBLElBQ3BCLENBQUE7QUFFRCxXQUFPO0FBQUEsRUFDWDtBQUNBLENBQUM7QUM3SEQsTUFBQSxVQUFlLGdCQUFnQjtBQUFBLEVBQzdCLE1BQU07QUFBQSxFQUVOLE9BQU87QUFBQSxJQUNMLFdBQVc7QUFBQSxJQUNYLE1BQU07QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFNBQVM7QUFBQSxNQUNULFdBQVcsQ0FBSyxNQUFBLGdDQUFnQyxLQUFLLEVBQUUsWUFBYSxDQUFBO0FBQUEsSUFDdEU7QUFBQSxJQUVBLFVBQVU7QUFBQSxJQUNWLGdCQUFnQjtBQUFBLElBQ2hCLFVBQVU7QUFBQSxFQUNaO0FBQUEsRUFFQSxNQUFPLE9BQU8sRUFBRSxPQUFPLFFBQVE7QUFDN0IsVUFBTSxFQUFFLE9BQU8sRUFBRSxHQUFHLEVBQUEsSUFBTSxtQkFBbUI7QUFFdkMsVUFBQSxVQUFVLElBQUksSUFBSTtBQUd4QixVQUFNLFNBQVMsSUFBSSxHQUFHLE9BQU8sTUFBTTtBQUM3QixVQUFBLFFBQVEsSUFBSSxNQUFNLGNBQWMsT0FBTyxJQUFJLEdBQUcsT0FBTyxLQUFLO0FBQzFELFVBQUEsU0FBUyxJQUFJLEVBQUUsVUFBVSxHQUFHLFdBQVcsUUFBUSxpQkFBaUIsR0FBRztBQUduRSxVQUFBLGtCQUFrQixJQUFJLENBQUM7QUFDN0IsVUFBTSxpQkFBaUIsSUFBSSx5QkFBeUIsVUFBVSxPQUFPLElBQUksbUJBQW1CO0FBRTVGLFVBQU0sVUFBVTtBQUFBLE1BQVMsTUFDdkIseUJBQ0csTUFBTSxjQUFjLE9BQU8sa0JBQWtCO0FBQUEsSUFDbEQ7QUFFQSxVQUFNLFFBQVEsU0FBUyxNQUNyQixNQUFNLGNBQWMsUUFDaEIsRUFBRSxXQUFXLEdBQUcsT0FBTyxTQUFTLEtBQUEsSUFDaEMsSUFDTDtBQUdLLFVBQUEsY0FBYyxTQUFTLE1BQzNCLGVBQWUsVUFBVSxJQUNyQixFQUFFLENBQUUsR0FBRyxLQUFLLFFBQVEsT0FBTyxTQUFTLE9BQVEsR0FBRyxHQUFJLGVBQWUsS0FBTSxTQUN4RSxJQUNMO0FBRUQsVUFBTSxtQkFBbUIsU0FBUyxNQUNoQyxlQUFlLFVBQVUsSUFDckI7QUFBQSxNQUNFLENBQUUsR0FBRyxLQUFLLFFBQVEsT0FBTyxVQUFVLE1BQU8sR0FBRztBQUFBLE1BQzdDLENBQUUsR0FBRyxLQUFLLFFBQVEsT0FBTyxTQUFTLE9BQVEsR0FBRyxJQUFLLGVBQWUsS0FBTTtBQUFBLE1BQ3ZFLE9BQU8sZUFBZ0IsZUFBZSxLQUFNO0FBQUEsUUFFOUMsSUFDTDtBQUVELGFBQVMsYUFBYyxNQUFNO0FBQzNCLFVBQUksTUFBTSxjQUFjLFFBQVEsU0FBUyxxQkFBcUIsTUFBTTtBQUNsRSxjQUFNLE9BQU87QUFBQSxVQUNYLFVBQVUsS0FBSyxTQUFTO0FBQUEsVUFDeEIsV0FBVyxLQUFLO0FBQUEsVUFDaEIsa0JBQWtCLEtBQUs7QUFBQSxVQUN2QixpQkFBaUIsS0FBSyxnQkFBZ0I7QUFBQSxVQUN0QyxPQUFPLEtBQUssTUFBTTtBQUFBLFFBQ3BCO0FBRUEsZUFBTyxRQUFRO0FBQ2YsY0FBTSxhQUFhLFVBQVUsS0FBSyxVQUFVLElBQUk7QUFBQSxNQUFBO0FBQUEsSUFDbEQ7QUFHRixhQUFTLGFBQWMsTUFBTTtBQUMzQixZQUFNLEVBQUUsUUFBUSxXQUFXLE9BQU8sU0FBYSxJQUFBO0FBQy9DLFVBQUksVUFBVTtBQUVWLFVBQUEsT0FBTyxVQUFVLFdBQVc7QUFDcEIsa0JBQUE7QUFDVixlQUFPLFFBQVE7QUFDZixjQUFNLG1CQUFtQixVQUFVLEtBQUssZ0JBQWdCLFNBQVM7QUFDNUMsNkJBQUE7QUFBQSxNQUFBO0FBRW5CLFVBQUEsTUFBTSxVQUFVLFVBQVU7QUFDbEIsa0JBQUE7QUFDVixjQUFNLFFBQVE7QUFBQSxNQUFBO0FBR2hCLFVBQUksWUFBWSxRQUFRLE1BQU0sYUFBYSxRQUFRO0FBQ2pELGFBQUssVUFBVSxJQUFJO0FBQUEsTUFBQTtBQUFBLElBQ3JCO0FBR0YsYUFBUyxrQkFBbUIsRUFBRSxRQUFBQyxXQUFVO0FBQ2xDLFVBQUEsZ0JBQWdCLFVBQVVBLFNBQVE7QUFDcEMsd0JBQWdCLFFBQVFBO0FBQ0gsNkJBQUE7QUFBQSxNQUFBO0FBQUEsSUFDdkI7QUFHRixhQUFTLHVCQUF3QjtBQUMzQixVQUFBLE1BQU0sY0FBYyxNQUFNO0FBQzVCLGNBQU1DLFNBQVEsT0FBTyxRQUFRLGdCQUFnQixRQUN6QyxzQkFDQTtBQUVBLFlBQUEsZUFBZSxVQUFVQSxRQUFPO0FBQ2xDLHlCQUFlLFFBQVFBO0FBQUFBLFFBQUE7QUFBQSxNQUN6QjtBQUFBLElBQ0Y7QUFHRixRQUFJLGVBQWU7QUFFbkIsVUFBTSxVQUFVO0FBQUEsTUFDZCxXQUFXLENBQUM7QUFBQSxNQUNaLE1BQU0sU0FBUyxNQUFNLE1BQU0sSUFBSTtBQUFBLE1BQy9CLGFBQWEsU0FBUyxNQUFNLE1BQU0sU0FBUztBQUFBLE1BRTNDO0FBQUEsTUFFQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQSxZQUFZLFNBQVMsTUFBTSxNQUFNLFFBQVEsZUFBZSxLQUFLO0FBQUEsTUFFN0QsTUFBTSxTQUFTLE1BQU07QUFDbkIsY0FBTSxPQUFPLE1BQU0sS0FBSyxZQUFZLEVBQUUsTUFBTSxHQUFHO0FBQ3hDLGVBQUE7QUFBQSxVQUNMLEtBQUssS0FBTSxDQUFFLEVBQUUsTUFBTSxFQUFFO0FBQUEsVUFDdkIsUUFBUSxLQUFNLENBQUUsRUFBRSxNQUFNLEVBQUU7QUFBQSxVQUMxQixRQUFRLEtBQU0sQ0FBRSxFQUFFLE1BQU0sRUFBRTtBQUFBLFFBQzVCO0FBQUEsTUFBQSxDQUNEO0FBQUEsTUFFRCxRQUFRLFNBQVMsRUFBRSxNQUFNLEdBQUcsUUFBUSxHQUFHLE9BQU8sT0FBTztBQUFBLE1BQ3JELE9BQU8sU0FBUyxFQUFFLE1BQU0sS0FBSyxRQUFRLEdBQUcsT0FBTyxPQUFPO0FBQUEsTUFDdEQsUUFBUSxTQUFTLEVBQUUsTUFBTSxHQUFHLFFBQVEsR0FBRyxPQUFPLE9BQU87QUFBQSxNQUNyRCxNQUFNLFNBQVMsRUFBRSxNQUFNLEtBQUssUUFBUSxHQUFHLE9BQU8sT0FBTztBQUFBLE1BRXJEO0FBQUEsTUFFQSxVQUFXO0FBQ1QsWUFBSSxpQkFBaUIsTUFBTTtBQUN6Qix1QkFBYSxZQUFZO0FBQUEsUUFBQSxPQUV0QjtBQUNNLG1CQUFBLEtBQUssVUFBVSxJQUFJLHdCQUF3QjtBQUFBLFFBQUE7QUFHdEQsdUJBQWUsV0FBVyxNQUFNO0FBQ2YseUJBQUE7QUFDTixtQkFBQSxLQUFLLFVBQVUsT0FBTyx3QkFBd0I7QUFBQSxXQUN0RCxHQUFHO0FBQUEsTUFDUjtBQUFBLE1BRUEsT0FBUSxNQUFNLE1BQU0sS0FBSztBQUNkLGdCQUFBLElBQUssRUFBRyxJQUFLLElBQUk7QUFBQSxNQUFBO0FBQUEsSUFFOUI7QUFFQSxZQUFRLFdBQVcsT0FBTztBQUlZLFFBQUEsc0JBQXNCLEdBQUc7QUFJN0QsVUFBUyxtQkFBVCxXQUE2QjtBQUNuQixnQkFBQTtBQUNMLFdBQUEsVUFBVSxPQUFPLGdCQUFnQjtBQUFBLE1BQ3RDLEdBRVMsZ0JBQVQsV0FBMEI7QUFDeEIsWUFBSSxVQUFVLE1BQU07QUFFbEIsY0FBSSxHQUFHLGVBQWUsR0FBRyxPQUFPLE9BQVE7QUFFckMsYUFBQSxVQUFVLElBQUksZ0JBQWdCO0FBQUEsUUFBQSxPQUU5QjtBQUNILHVCQUFhLEtBQUs7QUFBQSxRQUFBO0FBR1osZ0JBQUEsV0FBVyxrQkFBa0IsR0FBRztBQUFBLE1BQUEsR0FHakMsb0JBQVQsU0FBNEIsUUFBUTtBQUM5QixZQUFBLFVBQVUsUUFBUSxXQUFXLFVBQVU7QUFDekMsdUJBQWEsS0FBSztBQUNELDJCQUFBO0FBQUEsUUFBQTtBQUduQixlQUFRLEdBQUksTUFBTyxlQUFnQixFQUFFLFVBQVUsYUFBYTtBQUFBLE1BQzlEO0FBN0JBLFVBQUksUUFBUTtBQUNaLFlBQU0sS0FBSyxTQUFTO0FBOEJwQjtBQUFBLFFBQ0UsTUFBTyxNQUFNLGNBQWMsT0FBTyxRQUFRO0FBQUEsUUFDMUM7QUFBQSxNQUNGO0FBRU0sWUFBQSxjQUFjLFFBQVEsa0JBQWtCLEtBQUs7QUFFbkQsa0JBQVksTUFBTTtBQUNoQiwwQkFBa0IsUUFBUTtBQUFBLE1BQUEsQ0FDM0I7QUFBQSxJQUFBO0FBR0gsV0FBTyxNQUFNO0FBQ0wsWUFBQSxVQUFVLFdBQVcsTUFBTSxTQUFTO0FBQUEsUUFDeEMsRUFBRSxpQkFBaUIsRUFBRSxVQUFVLGNBQWM7QUFBQSxRQUM3QyxFQUFFLGlCQUFpQixFQUFFLFVBQVUsYUFBYyxDQUFBO0FBQUEsTUFBQSxDQUM5QztBQUVLLFlBQUEsU0FBUyxFQUFFLE9BQU87QUFBQSxRQUN0QixPQUFPLFFBQVE7QUFBQSxRQUNmLE9BQU8sTUFBTTtBQUFBLFFBQ2IsS0FBSyxNQUFNLGNBQWMsT0FBTyxTQUFTO0FBQUEsUUFDekMsVUFBVTtBQUFBLFNBQ1QsT0FBTztBQUVOLFVBQUEsTUFBTSxjQUFjLE1BQU07QUFDNUIsZUFBTyxFQUFFLE9BQU87QUFBQSxVQUNkLE9BQU87QUFBQSxVQUNQLEtBQUs7QUFBQSxRQUFBLEdBQ0o7QUFBQSxVQUNELEVBQUUsaUJBQWlCLEVBQUUsVUFBVSxtQkFBbUI7QUFBQSxVQUNsRCxFQUFFLE9BQU87QUFBQSxZQUNQLE9BQU87QUFBQSxZQUNQLE9BQU8sWUFBWTtBQUFBLFVBQUEsR0FDbEI7QUFBQSxZQUNELEVBQUUsT0FBTztBQUFBLGNBQ1AsT0FBTztBQUFBLGNBQ1AsT0FBTyxpQkFBaUI7QUFBQSxZQUMxQixHQUFHLENBQUUsTUFBTyxDQUFDO0FBQUEsVUFDZCxDQUFBO0FBQUEsUUFBQSxDQUNGO0FBQUEsTUFBQTtBQUdJLGFBQUE7QUFBQSxJQUNUO0FBQUEsRUFBQTtBQUVKLENBQUM7QUMzUEQsTUFBQSxtQkFBZSxnQkFBZ0I7QUFBQSxFQUM3QixNQUFNO0FBQUEsRUFFTixPQUFPO0FBQUEsSUFDTCxRQUFRO0FBQUEsSUFDUixVQUFVO0FBQUEsTUFDUixNQUFNO0FBQUEsTUFDTixTQUFTO0FBQUEsSUFDZjtBQUFBLEVBQ0c7QUFBQSxFQUVELE9BQU8sQ0FBRSxRQUFRLE1BQVE7QUFBQSxFQUV6QixNQUFPLE9BQU8sRUFBRSxPQUFPLEtBQUksR0FBSTtBQUM3QixRQUFJLFlBQVksT0FBTyxRQUFRO0FBQy9CLFFBQUksUUFBUSxNQUFNLGdCQUFnQixNQUFNLGNBQWM7QUFFdEQsYUFBUyxVQUFXO0FBQ2xCLGdCQUFVLE9BQU07QUFDaEIsZUFBUztBQUNULGtCQUFZO0FBRVosVUFBSSxVQUFVLE1BQU07QUFDbEIscUJBQWEsS0FBSztBQUNsQixnQkFBUTtBQUFBLE1BQ2hCO0FBRU0sVUFBSSxrQkFBa0IsTUFBTTtBQUMxQixxQkFBYSxhQUFhO0FBQzFCLHdCQUFnQjtBQUFBLE1BQ3hCO0FBRU0sa0JBQVksVUFBVSxRQUFRLG9CQUFvQixpQkFBaUIsWUFBWTtBQUMvRSxxQkFBZTtBQUFBLElBQ3JCO0FBRUksYUFBUyxNQUFPLElBQUksUUFBUSxNQUFNO0FBRWhDLFVBQUksV0FBVyxRQUFRO0FBQ3JCLFdBQUcsTUFBTSxTQUFTLEdBQUksTUFBTTtBQUFBLE1BQ3BDO0FBQ00sU0FBRyxNQUFNLGFBQWEsVUFBVyxNQUFNO0FBRXZDLGtCQUFZO0FBQ1osZUFBUztBQUFBLElBQ2Y7QUFFSSxhQUFTLElBQUssSUFBSSxPQUFPO0FBQ3ZCLFNBQUcsTUFBTSxZQUFZO0FBQ3JCLFNBQUcsTUFBTSxTQUFTO0FBQ2xCLFNBQUcsTUFBTSxhQUFhO0FBQ3RCLGNBQU87QUFDUCxnQkFBVSxhQUFhLEtBQUssS0FBSztBQUFBLElBQ3ZDO0FBRUksYUFBUyxRQUFTLElBQUksTUFBTTtBQUMxQixVQUFJLE1BQU07QUFDVixnQkFBVTtBQUdWLFVBQUksY0FBYyxNQUFNO0FBQ3RCLGdCQUFPO0FBQ1AsY0FBTSxHQUFHLGlCQUFpQixHQUFHLGVBQWUsSUFBSTtBQUFBLE1BQ3hELE9BQ1c7QUFDSCxvQkFBWTtBQUNaLFdBQUcsTUFBTSxZQUFZO0FBQUEsTUFDN0I7QUFFTSxZQUFNLElBQUksS0FBSyxJQUFJO0FBRW5CLGNBQVEsV0FBVyxNQUFNO0FBQ3ZCLGdCQUFRO0FBQ1IsV0FBRyxNQUFNLFNBQVMsR0FBSSxHQUFHLFlBQVk7QUFDckMsdUJBQWUsU0FBTztBQUNwQiwwQkFBZ0I7QUFFaEIsY0FBSSxPQUFPLEdBQUcsTUFBTSxPQUFPLElBQUksV0FBVyxJQUFJO0FBQzVDLGdCQUFJLElBQUksTUFBTTtBQUFBLFVBQzFCO0FBQUEsUUFDQTtBQUNRLFdBQUcsaUJBQWlCLGlCQUFpQixZQUFZO0FBQ2pELHdCQUFnQixXQUFXLGNBQWMsTUFBTSxXQUFXLEdBQUc7QUFBQSxNQUNyRSxHQUFTLEdBQUc7QUFBQSxJQUNaO0FBRUksYUFBUyxRQUFTLElBQUksTUFBTTtBQUMxQixVQUFJO0FBQ0osZ0JBQVU7QUFFVixVQUFJLGNBQWMsTUFBTTtBQUN0QixnQkFBTztBQUFBLE1BQ2YsT0FDVztBQUNILG9CQUFZO0FBR1osV0FBRyxNQUFNLFlBQVk7QUFDckIsY0FBTSxHQUFHO0FBQUEsTUFDakI7QUFFTSxZQUFNLElBQUksS0FBSyxJQUFJO0FBRW5CLGNBQVEsV0FBVyxNQUFNO0FBQ3ZCLGdCQUFRO0FBQ1IsV0FBRyxNQUFNLFNBQVM7QUFDbEIsdUJBQWUsU0FBTztBQUNwQiwwQkFBZ0I7QUFFaEIsY0FBSSxPQUFPLEdBQUcsTUFBTSxPQUFPLElBQUksV0FBVyxJQUFJO0FBQzVDLGdCQUFJLElBQUksTUFBTTtBQUFBLFVBQzFCO0FBQUEsUUFDQTtBQUNRLFdBQUcsaUJBQWlCLGlCQUFpQixZQUFZO0FBQ2pELHdCQUFnQixXQUFXLGNBQWMsTUFBTSxXQUFXLEdBQUc7QUFBQSxNQUNyRSxHQUFTLEdBQUc7QUFBQSxJQUNaO0FBRUksb0JBQWdCLE1BQU07QUFDcEIsb0JBQWMsUUFBUSxRQUFPO0FBQUEsSUFDOUIsQ0FBQTtBQUVELFdBQU8sTUFBTSxFQUFFLFlBQVk7QUFBQSxNQUN6QixLQUFLO0FBQUEsTUFDTCxRQUFRLE1BQU07QUFBQSxNQUNkO0FBQUEsTUFDQTtBQUFBLElBQ0QsR0FBRSxNQUFNLE9BQU87QUFBQSxFQUNwQjtBQUNBLENBQUM7QUNwSEQsTUFBTSxzQkFBc0IsQ0FBRSxRQUFRLFVBQVUsUUFBUSxlQUFlO0FBRXZFLE1BQUEsUUFBZSxnQkFBZ0I7QUFBQSxFQUM3QixNQUFNO0FBQUEsRUFFTixPQUFPO0FBQUEsSUFDTCxHQUFHO0FBQUEsSUFFSCxPQUFPO0FBQUEsTUFDTCxNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUEsSUFDWDtBQUFBLElBQ0QsU0FBUztBQUFBLE1BQ1AsTUFBTTtBQUFBLE1BQ04sVUFBVTtBQUFBLElBQ1g7QUFBQSxJQUNELFVBQVU7QUFBQSxNQUNSLE1BQU07QUFBQSxNQUNOLFNBQVM7QUFBQSxJQUNWO0FBQUEsSUFDRCxhQUFhO0FBQUEsTUFDWCxNQUFNO0FBQUEsTUFDTixTQUFTO0FBQUEsSUFDVjtBQUFBLElBRUQsT0FBTztBQUFBLElBRVAsT0FBTztBQUFBLElBQ1AsY0FBYztBQUFBLElBQ2QsV0FBVztBQUFBLElBQ1gsZUFBZTtBQUFBLElBRWYsTUFBTTtBQUFBLElBRU4sY0FBYztBQUFBLE1BQ1osTUFBTTtBQUFBLE1BQ04sU0FBUztBQUFBLE1BQ1QsV0FBVyxPQUFLLG9CQUFvQixTQUFTLENBQUM7QUFBQSxJQUMvQztBQUFBLElBQ0QsUUFBUTtBQUFBO0FBQUEsSUFDUixVQUFVO0FBQUE7QUFBQSxJQUNWLFVBQVUsQ0FBRTtBQUFBO0FBQUEsSUFFWixrQkFBa0I7QUFBQSxJQUVsQixrQkFBa0I7QUFBQSxJQUNsQixXQUFXO0FBQUEsSUFFWCxRQUFRO0FBQUEsSUFDUixjQUFjO0FBQUEsSUFFZCxVQUFVLENBQUU7QUFBQSxJQUNaLGNBQWM7QUFBQSxJQUNkLGNBQWM7QUFBQSxJQUVkLGNBQWM7QUFBQSxJQUNkLGdCQUFnQjtBQUFBLEVBQ2pCO0FBQUEsRUFFRCxPQUFPO0FBQUEsSUFDTDtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsRUFDRDtBQUFBLEVBRUQsTUFBTyxPQUFPLEVBQUUsT0FBTyxLQUFJLEdBQUk7QUFDN0IsVUFBTSxFQUFFLE1BQUssSUFBSyxtQkFBa0I7QUFDcEMsVUFBTSxFQUFFLEdBQUUsSUFBSztBQUVmLFVBQU0sU0FBUyxRQUFRLE9BQU8sRUFBRTtBQUVoQyxVQUFNLE9BQU8sSUFBSSxDQUFFLENBQUE7QUFDbkIsVUFBTSxjQUFjLElBQUksTUFBTSxVQUFVLENBQUUsQ0FBQTtBQUMxQyxVQUFNLGdCQUFnQixJQUFJLE1BQU0sWUFBWSxDQUFFLENBQUE7QUFFOUMsUUFBSSxjQUFjLENBQUE7QUFFbEIsbUJBQWUsTUFBTTtBQUNuQixvQkFBYyxDQUFBO0FBQUEsSUFDZixDQUFBO0FBRUQsVUFBTSxVQUFVO0FBQUEsTUFBUyxNQUN2QixrQkFBbUIsTUFBTSxVQUFVLE9BQU8sVUFBVSxVQUFZLE1BQzdELE1BQU0saUJBQWlCLE9BQU8sMkJBQTJCLE9BQ3pELE9BQU8sVUFBVSxPQUFPLGtCQUFrQixPQUMxQyxNQUFNLFVBQVUsU0FBUyxTQUFVLE1BQU0sS0FBTyxLQUFJO0FBQUEsSUFDN0Q7QUFFSSxVQUFNLGVBQWUsU0FBUyxNQUFNLE1BQU0sYUFBYSxNQUFNO0FBRTdELFVBQU0sZUFBZSxTQUFTLE1BQU0sTUFBTSxRQUFRLEdBQUcsUUFBUSxLQUFLLElBQUk7QUFFdEUsVUFBTSx1QkFBdUIsU0FBUyxNQUFNLE1BQU0sZ0JBQWdCLE1BQU0sS0FBSztBQUU3RSxVQUFNLGlCQUFpQixTQUFTLE1BQzlCLE1BQU0sY0FBYyxTQUNoQixTQUFVLE1BQU0sU0FBVyxLQUMzQixFQUNMO0FBRUQsVUFBTSxxQkFBcUIsU0FBUyxNQUFNO0FBQ3hDLFlBQU0sUUFBUSxNQUFNLGlCQUFpQixNQUFNO0FBQzNDLGFBQU8sUUFBUSxTQUFVLEtBQU8sS0FBSTtBQUFBLElBQ3JDLENBQUE7QUFFRCxVQUFNLHVCQUF1QixTQUFTLE1BQ3BDLE1BQU0saUJBQWlCLFNBQ25CLE1BQU0sZUFDTixDQUFDLE1BQU0sV0FBVztBQUNoQixZQUFNLE9BQU8sT0FBTyxZQUFXO0FBQy9CLGFBQU8sS0FBTSxNQUFNLFFBQVEsS0FDeEIsS0FBTSxNQUFNLFFBQVUsRUFBQyxZQUFXLEVBQUcsUUFBUSxJQUFJLE1BQU07QUFBQSxJQUN0RSxDQUNLO0FBRUQsVUFBTSxPQUFPLFNBQVMsTUFBTTtBQUMxQixZQUFNQyxRQUFPLENBQUE7QUFFYixZQUFNLFNBQVMsQ0FBQyxNQUFNLFdBQVc7QUFDL0IsY0FBTSxlQUFlLEtBQUssaUJBQWlCLFNBQVMsT0FBTyxlQUFlLE1BQU07QUFDaEYsY0FDRSxNQUFNLEtBQU0sTUFBTSxPQUFTLEdBQzNCLFdBQVcsS0FBTSxNQUFNLFdBQVcsS0FBTSxNQUFNLFFBQVEsS0FBTSxNQUFNLFdBQVcsQ0FBRSxLQUFLLEtBQU0sTUFBTSxXQUFXLEVBQUcsV0FBVyxHQUN6SCxhQUFhLEtBQUssYUFBYSxRQUFRLGFBQWEsVUFBVSxRQUFRLEtBQUssZUFBZSxPQUMxRixhQUFhLEtBQUssYUFBYSxRQUFRLEtBQUssZUFBZSxPQUMzRCxhQUFhLGlCQUFpQixRQUM5QixnQkFBZ0IsaUJBQWlCLFVBQ2pDLHNCQUFzQixpQkFBaUIsaUJBQ3ZDLGNBQWMsaUJBQWlCLFVBQVUsaUJBQWlCO0FBRTVELFlBQUksV0FBVyxLQUFLLGFBQWEsUUFBUSxLQUFLLGFBQWE7QUFDM0QsWUFBSSxnQkFBZ0IsUUFBUSxhQUFhLFFBQVEsVUFBVSxPQUFPLGFBQWEsTUFBTTtBQUNuRixxQkFBVztBQUFBLFFBQ3JCO0FBRVEsWUFBSSxZQUFZLEtBQUs7QUFDckIsWUFDRSxjQUFjLFFBQ1gsS0FBSyxNQUFPLFNBQVUsVUFDdEIsTUFBTSxRQUFRLEtBQU0sTUFBTSxXQUFhLENBQUEsTUFBTSxNQUNoRDtBQUNBLHNCQUFZLEtBQUssTUFBTyxHQUFHO0FBQUEsUUFDckM7QUFFUSxjQUFNLElBQUk7QUFBQSxVQUNSO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBLE1BQU07QUFBQSxVQUNOLFVBQVUsS0FBSztBQUFBLFVBQ2YsTUFBTSxLQUFLLGFBQWEsU0FBUyxlQUFlLFFBQVMsZUFBZSxTQUFTLGFBQWEsUUFBUSxjQUFjO0FBQUEsVUFDcEgsVUFBVSxDQUFFO0FBQUEsVUFDWixlQUFlLE1BQU0sU0FBUyxxQkFBcUIsTUFBTSxNQUFNLE1BQU0sTUFBTSxJQUFJO0FBQUEsVUFFL0UsVUFBVSxRQUFRLE1BQU0sWUFBWSxlQUFlO0FBQUEsVUFDbkQ7QUFBQSxVQUNBLFVBQVUsYUFBYSxPQUFPLGNBQWMsTUFBTSxTQUFTLEdBQUcsSUFBSTtBQUFBLFVBQ2xFO0FBQUEsVUFDQSxRQUFRLEtBQUssV0FBVyxRQUFTLGtCQUFrQixRQUFRLGFBQWEsY0FBYztBQUFBLFVBQ3RGO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBLFFBQVEsa0JBQWtCLE9BQ3RCLFlBQVksTUFBTSxTQUFTLEdBQUcsSUFDN0IsYUFBYSxPQUFPLFFBQVEsWUFBWSxNQUFNLFNBQVMsR0FBRztBQUFBLFFBQ3pFO0FBRVEsUUFBQUEsTUFBTSxHQUFHLElBQUs7QUFFZCxZQUFJLGFBQWEsTUFBTTtBQUNyQixZQUFFLFdBQVcsS0FBTSxNQUFNLFdBQVcsRUFBRyxJQUFJLE9BQUssT0FBTyxHQUFHLENBQUMsQ0FBQztBQUU1RCxjQUFJLE1BQU0sUUFBUTtBQUNoQixnQkFBSSxFQUFFLGtCQUFrQixNQUFNO0FBQzVCLGdCQUFFLGdCQUFnQixFQUFFLFNBQVMsS0FBSyxPQUFLLEVBQUUsYUFBYTtBQUFBLFlBQ3BFLFdBRWMsRUFBRSxXQUFXLFFBQ1YsRUFBRSxhQUFhLFFBQ2YsRUFBRSxhQUFhLFFBQ2Ysd0JBQXdCLFFBQ3hCLEVBQUUsU0FBUyxNQUFNLE9BQUssRUFBRSxrQkFBa0IsUUFBUSxFQUFFLFdBQVcsUUFBUSxFQUFFLGFBQWEsSUFBSSxNQUFNLE1BQ25HO0FBQ0EsZ0JBQUUsV0FBVztBQUFBLFlBQzNCO0FBQUEsVUFDQTtBQUVVLGNBQUksRUFBRSxrQkFBa0IsTUFBTTtBQUM1QixnQkFBSSxFQUFFLFdBQVcsUUFBUSxrQkFBa0IsUUFBUSxFQUFFLFNBQVMsTUFBTSxPQUFLLEVBQUUsTUFBTSxNQUFNLE1BQU07QUFDM0YsZ0JBQUUsU0FBUztBQUFBLFlBQ3pCO0FBRVksZ0JBQUksYUFBYTtBQUNmLGdCQUFFLFNBQVM7QUFDWCxnQkFBRSxnQkFBZ0IsRUFBRSxTQUFTLEtBQUssQ0FBQUMsVUFBUUEsTUFBSyxrQkFBa0IsSUFBSTtBQUNyRSxnQkFBRSxXQUFXLEVBQUUsYUFBYSxRQUFRLEVBQUUsU0FBUyxLQUFLLENBQUFBLFVBQVFBLE1BQUssUUFBUTtBQUV6RSxrQkFBSSxFQUFFLGtCQUFrQixNQUFNO0FBQzVCLHNCQUFNLE1BQU0sRUFBRSxTQUNYLE9BQU8sQ0FBQyxLQUFLRCxVQUFVQSxNQUFLLFdBQVcsT0FBTyxNQUFNLElBQUksS0FBTSxDQUFDO0FBRWxFLG9CQUFJLFFBQVEsRUFBRSxTQUFTLFFBQVE7QUFDN0Isb0JBQUUsU0FBUztBQUFBLGdCQUM3QixXQUN5QixNQUFNLEdBQUc7QUFDaEIsb0JBQUUsZ0JBQWdCO0FBQUEsZ0JBQ3BDO0FBQUEsY0FDQTtBQUVjLGtCQUFJLEVBQUUsa0JBQWtCLE1BQU07QUFDNUIsa0JBQUUseUJBQXlCLEVBQUUsU0FDMUIsTUFBTSxDQUFBQSxVQUFRQSxNQUFLLGFBQWEsUUFBUUEsTUFBSyxXQUFXLElBQUk7QUFBQSxjQUMvRTtBQUFBLFlBQ0E7QUFBQSxVQUNBO0FBQUEsUUFDQTtBQUVRLGVBQU87QUFBQSxNQUNmO0FBRU0sWUFBTSxNQUFNLFFBQVEsVUFBUSxPQUFPLE1BQU0sSUFBSSxDQUFDO0FBQzlDLGFBQU9BO0FBQUEsSUFDUixDQUFBO0FBRUQsVUFBTSxNQUFNLE1BQU0sUUFBUSxTQUFPO0FBQy9CLGtCQUFZLFFBQVE7QUFBQSxJQUNyQixDQUFBO0FBRUQsVUFBTSxNQUFNLE1BQU0sVUFBVSxTQUFPO0FBQ2pDLG9CQUFjLFFBQVE7QUFBQSxJQUN2QixDQUFBO0FBRUQsYUFBUyxhQUFjLEtBQUs7QUFDMUIsWUFBTSxTQUFTLENBQUEsRUFBRztBQUVsQixZQUFNLE9BQU8sQ0FBQyxRQUFRLFNBQVM7QUFDN0IsWUFBSSxVQUFVLENBQUMsTUFBTTtBQUNuQixpQkFBTztBQUFBLFFBQ2pCO0FBQ1EsWUFBSSxNQUFNLFFBQVEsSUFBSSxNQUFNLE1BQU07QUFDaEMsaUJBQU8sT0FBTyxLQUFLLE9BQU8sSUFBSSxHQUFHLE1BQU0sTUFBTTtBQUFBLFFBQ3ZEO0FBQ1EsWUFBSSxLQUFNLE1BQU0sT0FBTyxNQUFPLEtBQUs7QUFDakMsaUJBQU87QUFBQSxRQUNqQjtBQUNRLFlBQUksS0FBTSxNQUFNLGNBQWU7QUFDN0IsaUJBQU8sS0FBSyxNQUFNLEtBQU0sTUFBTSxXQUFhLENBQUE7QUFBQSxRQUNyRDtBQUFBLE1BQ0E7QUFFTSxhQUFPLEtBQUssTUFBTSxNQUFNLEtBQUs7QUFBQSxJQUNuQztBQUVJLGFBQVMsaUJBQWtCO0FBQ3pCLGFBQU8sWUFBWSxNQUFNLElBQUksU0FBTyxhQUFhLEdBQUcsQ0FBQztBQUFBLElBQzNEO0FBRUksYUFBUyxtQkFBb0I7QUFDM0IsYUFBTyxjQUFjLE1BQU0sSUFBSSxTQUFPLGFBQWEsR0FBRyxDQUFDO0FBQUEsSUFDN0Q7QUFFSSxhQUFTLFdBQVksS0FBSztBQUN4QixhQUFPLE9BQU8sS0FBSyxNQUFPLEdBQUcsSUFDekIsS0FBSyxNQUFPLEtBQU0sV0FDbEI7QUFBQSxJQUNWO0FBRUksYUFBUyxjQUFlO0FBQ3RCLFVBQUksTUFBTSxhQUFhLFFBQVE7QUFDN0IsYUFBSyxtQkFBbUIsQ0FBRSxDQUFBO0FBQUEsTUFDbEMsT0FDVztBQUNILHNCQUFjLFFBQVEsQ0FBQTtBQUFBLE1BQzlCO0FBQUEsSUFDQTtBQUVJLGFBQVMsWUFBYTtBQUNwQixZQUFNLFdBQVcsQ0FBQTtBQUNqQixZQUFNLFNBQVMsVUFBUTtBQUNyQixZQUFJLEtBQU0sTUFBTSxnQkFBaUIsS0FBTSxNQUFNLFdBQVcsRUFBRyxXQUFXLEdBQUc7QUFDdkUsY0FBSSxLQUFLLGVBQWUsU0FBUyxLQUFLLGFBQWEsTUFBTTtBQUN2RCxxQkFBUyxLQUFLLEtBQU0sTUFBTSxPQUFTLENBQUE7QUFDbkMsaUJBQU0sTUFBTSxXQUFhLEVBQUMsUUFBUSxNQUFNO0FBQUEsVUFDcEQ7QUFBQSxRQUNBO0FBQUEsTUFDQTtBQUVNLFlBQU0sTUFBTSxRQUFRLE1BQU07QUFFMUIsVUFBSSxNQUFNLGFBQWEsUUFBUTtBQUM3QixhQUFLLG1CQUFtQixRQUFRO0FBQUEsTUFDeEMsT0FDVztBQUNILHNCQUFjLFFBQVE7QUFBQSxNQUM5QjtBQUFBLElBQ0E7QUFFSSxhQUFTLFlBQWEsS0FBSyxPQUFPLE9BQU8sYUFBYSxHQUFHLEdBQUcsSUFBSSxLQUFLLE1BQU8sR0FBRyxHQUFJO0FBQ2pGLFVBQUksRUFBRSxRQUFRLEVBQUUsU0FBUyxVQUFVO0FBQ2pDLFlBQUksRUFBRSxTQUFTLFVBQVc7QUFFMUIsYUFBSyxNQUFPLE9BQVE7QUFDcEIsWUFBSSxNQUFNLFFBQVEsS0FBTSxNQUFNLFdBQVcsQ0FBRSxNQUFNLE1BQU07QUFDckQsZUFBTSxNQUFNLGVBQWdCLENBQUE7QUFBQSxRQUN0QztBQUNRLGFBQUssWUFBWTtBQUFBLFVBQ2Y7QUFBQSxVQUNBO0FBQUEsVUFDQSxNQUFNLGNBQVk7QUFDaEIsaUJBQUssTUFBTyxPQUFRO0FBQ3BCLGlCQUFNLE1BQU0sZUFBZ0IsTUFBTSxRQUFRLFFBQVEsTUFBTSxPQUFPLFdBQVcsQ0FBQTtBQUMxRSxxQkFBUyxNQUFNO0FBQ2Isb0JBQU0sWUFBWSxLQUFLLE1BQU8sR0FBRztBQUNqQyxrQkFBSSxhQUFhLFVBQVUsYUFBYSxNQUFNO0FBQzVDLGlDQUFpQixLQUFLLElBQUk7QUFBQSxjQUMxQztBQUFBLFlBQ2EsQ0FBQTtBQUFBLFVBQ0Y7QUFBQSxVQUNELE1BQU0sTUFBTTtBQUNWLG1CQUFPLEtBQUssTUFBTyxHQUFHO0FBQ3RCLGdCQUFJLEtBQU0sTUFBTSxXQUFXLEVBQUcsV0FBVyxHQUFHO0FBQzFDLHFCQUFPLEtBQU0sTUFBTSxXQUFXO0FBQUEsWUFDNUM7QUFBQSxVQUNBO0FBQUEsUUFDUyxDQUFBO0FBQUEsTUFDVCxXQUNlLEVBQUUsYUFBYSxRQUFRLEVBQUUsZUFBZSxNQUFNO0FBQ3JELHlCQUFpQixLQUFLLEtBQUs7QUFBQSxNQUNuQztBQUFBLElBQ0E7QUFFSSxhQUFTLGlCQUFrQixLQUFLLE9BQU87QUFDckMsVUFBSSxTQUFTLGNBQWM7QUFDM0IsWUFBTSxhQUFhLE1BQU0sYUFBYTtBQUV0QyxVQUFJLGVBQWUsTUFBTTtBQUN2QixpQkFBUyxPQUFPLE1BQUs7QUFBQSxNQUM3QjtBQUVNLFVBQUksT0FBTztBQUNULFlBQUksTUFBTSxXQUFXO0FBQ25CLGNBQUksS0FBSyxNQUFPLE1BQU87QUFDckIsa0JBQU0sV0FBVyxDQUFBO0FBQ2pCLGdCQUFJLEtBQUssTUFBTyxHQUFHLEVBQUcsUUFBUTtBQUM1QixtQkFBSyxNQUFPLEdBQUssRUFBQyxPQUFPLFNBQVMsUUFBUSxPQUFLO0FBQzdDLG9CQUFJLEVBQUUsUUFBUSxPQUFPLEVBQUUsZUFBZSxNQUFNO0FBQzFDLDJCQUFTLEtBQUssRUFBRSxHQUFHO0FBQUEsZ0JBQ3JDO0FBQUEsY0FDZSxDQUFBO0FBQUEsWUFDZixPQUNpQjtBQUNILG9CQUFNLE1BQU0sUUFBUSxVQUFRO0FBQzFCLHNCQUFNLElBQUksS0FBTSxNQUFNLE9BQU87QUFDN0Isb0JBQUksTUFBTSxLQUFLO0FBQ2IsMkJBQVMsS0FBSyxDQUFDO0FBQUEsZ0JBQ2pDO0FBQUEsY0FDZSxDQUFBO0FBQUEsWUFDZjtBQUNZLGdCQUFJLFNBQVMsV0FBVyxHQUFHO0FBQ3pCLHVCQUFTLE9BQU8sT0FBTyxPQUFLLFNBQVMsU0FBUyxDQUFDLE1BQU0sS0FBSztBQUFBLFlBQ3hFO0FBQUEsVUFDQTtBQUFBLFFBQ0E7QUFFUSxpQkFBUyxPQUFPLE9BQU8sQ0FBRSxHQUFLLENBQUEsRUFDM0IsT0FBTyxDQUFDRSxNQUFLLE9BQU8sU0FBUyxLQUFLLFFBQVFBLElBQUcsTUFBTSxLQUFLO0FBQUEsTUFDbkUsT0FDVztBQUNILGlCQUFTLE9BQU8sT0FBTyxPQUFLLE1BQU0sR0FBRztBQUFBLE1BQzdDO0FBRU0sVUFBSSxlQUFlLE1BQU07QUFDdkIsYUFBSyxtQkFBbUIsTUFBTTtBQUFBLE1BQ3RDLE9BQ1c7QUFDSCxzQkFBYyxRQUFRO0FBQUEsTUFDOUI7QUFBQSxJQUNBO0FBRUksYUFBUyxTQUFVLEtBQUs7QUFDdEIsYUFBTyxPQUFPLEtBQUssTUFBTyxHQUFHLElBQ3pCLEtBQUssTUFBTyxLQUFNLFNBQ2xCO0FBQUEsSUFDVjtBQUVJLGFBQVMsVUFBVyxNQUFNLE9BQU87QUFDL0IsVUFBSSxTQUFTLFlBQVk7QUFDekIsWUFBTSxhQUFhLE1BQU0sV0FBVztBQUVwQyxVQUFJLGVBQWUsTUFBTTtBQUN2QixpQkFBUyxPQUFPLE1BQUs7QUFBQSxNQUM3QjtBQUVNLFVBQUksT0FBTztBQUNULGlCQUFTLE9BQU8sT0FBTyxJQUFJLEVBQ3hCLE9BQU8sQ0FBQyxLQUFLLE9BQU8sU0FBUyxLQUFLLFFBQVEsR0FBRyxNQUFNLEtBQUs7QUFBQSxNQUNuRSxPQUNXO0FBQ0gsaUJBQVMsT0FBTyxPQUFPLE9BQUssS0FBSyxTQUFTLENBQUMsTUFBTSxLQUFLO0FBQUEsTUFDOUQ7QUFFTSxVQUFJLGVBQWUsTUFBTTtBQUN2QixhQUFLLGlCQUFpQixNQUFNO0FBQUEsTUFDcEM7QUFBQSxJQUNBO0FBRUksYUFBUyxhQUFjLE1BQU1GLE9BQU0sS0FBSztBQUN0QyxZQUFNLFFBQVEsRUFBRSxNQUFNLE9BQU8sTUFBTSxLQUFLLE9BQU8sTUFBTSxPQUFPLE1BQU0sT0FBTyxNQUFLO0FBRTlFO0FBQUEsUUFDRTtBQUFBLFFBQ0E7QUFBQSxRQUNBLE1BQU07QUFBRSxpQkFBT0EsTUFBSztBQUFBLFFBQVU7QUFBQSxRQUM5QixTQUFPO0FBQUUsa0JBQVFBLE1BQUssWUFBWSxZQUFZLEtBQUssR0FBRztBQUFBLFFBQUM7QUFBQSxNQUMvRDtBQUVNO0FBQUEsUUFDRTtBQUFBLFFBQ0E7QUFBQSxRQUNBLE1BQU07QUFBRSxpQkFBT0EsTUFBSztBQUFBLFFBQVE7QUFBQSxRQUM1QixTQUFPO0FBQUUsa0JBQVFBLE1BQUssVUFBVSxVQUFVLENBQUUsR0FBSyxHQUFFLEdBQUc7QUFBQSxRQUFDO0FBQUEsTUFDL0Q7QUFFTSxhQUFPO0FBQUEsSUFDYjtBQUVJLGFBQVMsWUFBYSxPQUFPO0FBQzNCLGNBQ0UsTUFBTSxTQUNGLE1BQU0sT0FBTyxPQUFLLEtBQUssTUFBTyxFQUFHLE1BQU0sT0FBUyxDQUFBLEVBQUcsYUFBYSxJQUNoRSxPQUNKLElBQUksV0FBUyxRQUFRLEtBQUssQ0FBQztBQUFBLElBQ25DO0FBRUksYUFBUyxhQUFjLE1BQU07QUFDM0IsVUFBSSxLQUFLLFNBQVMsUUFBUTtBQUN4QixlQUFPLEVBQUUsT0FBTztBQUFBLFVBQ2QsT0FBTztBQUFBLFVBQ1AsTUFBTSxLQUFLO0FBQUEsVUFDWCxPQUFPLEtBQUs7QUFBQSxRQUNiLENBQUE7QUFBQSxNQUNUO0FBQ00sWUFBTSxNQUFNLEtBQUssT0FBTyxLQUFLO0FBQzdCLFVBQUksS0FBSztBQUNQLGVBQU8sRUFBRSxPQUFPO0FBQUEsVUFDZCxPQUFPLFdBQVksS0FBSyxNQUFNLFFBQVEsUUFBUTtBQUFBLFVBQzlDO0FBQUEsUUFDRCxDQUFBO0FBQUEsTUFDVDtBQUFBLElBQ0E7QUFFSSxhQUFTLFNBQVU7QUFDakIsV0FBSyxXQUFXO0FBQUEsSUFDdEI7QUFFSSxhQUFTLFNBQVU7QUFDakIsV0FBSyxXQUFXO0FBQUEsSUFDdEI7QUFFSSxhQUFTLFFBQVMsTUFBTTtBQUN0QixZQUNFLE1BQU0sS0FBTSxNQUFNLE9BQVMsR0FDM0IsSUFBSSxLQUFLLE1BQU8sR0FBSyxHQUNyQixTQUFTLEtBQUssU0FDVixNQUFPLFVBQVcsS0FBSyxNQUFNLEVBQUcsS0FBTSxNQUFPLGdCQUFnQixJQUM3RCxNQUFPLGdCQUFnQjtBQUU3QixZQUFNLFdBQVcsRUFBRSxhQUFhLE9BQzVCLFlBQVksS0FBTSxNQUFNLFdBQWEsQ0FBQSxJQUNyQyxDQUFBO0FBRUosWUFBTSxXQUFXLFNBQVMsV0FBVyxLQUFNLEVBQUUsUUFBUSxFQUFFLFNBQVM7QUFFaEUsVUFBSSxPQUFPLEtBQUssT0FDWixNQUFPLFFBQVMsS0FBSyxJQUFJLEVBQUcsS0FBTSxNQUFPLGNBQWMsSUFDdkQsTUFBTyxjQUFjO0FBRXpCLFlBQU0sWUFBWSxXQUFXLFVBQVUsU0FBUyxTQUM1QyxhQUFhLE1BQU0sR0FBRyxHQUFHLElBQ3pCO0FBRUosVUFBSSxTQUFTLFFBQVE7QUFDbkIsZUFBTyxFQUFFLE9BQU8sRUFBRSxPQUFPLHNDQUFxQyxHQUFJO0FBQUEsVUFDaEUsRUFBRSxPQUFPLEVBQUUsT0FBTyxlQUFlLE1BQUssR0FBSTtBQUFBLFlBQ3hDLEtBQUssU0FBUztBQUFBLFVBQ2YsQ0FBQTtBQUFBLFFBQ0YsQ0FBQTtBQUFBLE1BQ1Q7QUFFTSxhQUFPLEVBQUUsT0FBTztBQUFBLFFBQ2Q7QUFBQSxRQUNBLE9BQU8sZ0RBQ2dCLGFBQWEsT0FBTyxXQUFXLE9BQVM7QUFBQSxNQUN2RSxHQUFTO0FBQUEsUUFDRCxFQUFFLE9BQU87QUFBQSxVQUNQLE9BQU8sb0VBQ0YsRUFBRSxTQUFTLE9BQU8sZ0RBQWdELE9BQ2xFLEVBQUUsYUFBYSxPQUFPLDRCQUE0QixPQUNsRCxFQUFFLGFBQWEsT0FBTyw0QkFBNEI7QUFBQSxVQUN2RCxVQUFVLEVBQUUsU0FBUyxPQUFPLElBQUk7QUFBQSxVQUNoQyxjQUFjLFNBQVMsU0FBUyxJQUFJLEVBQUUsV0FBVztBQUFBLFVBQ2pELE1BQU07QUFBQSxVQUNOLFNBQVMsQ0FBQyxNQUFNO0FBQ2Qsb0JBQVEsTUFBTSxHQUFHLENBQUM7QUFBQSxVQUNuQjtBQUFBLFVBQ0QsV0FBWSxHQUFHO0FBQ2IsZ0JBQUksZ0JBQWdCLENBQUMsTUFBTSxNQUFNO0FBQy9CLGtCQUFJLEVBQUUsWUFBWSxJQUFJO0FBQUUsd0JBQVEsTUFBTSxHQUFHLEdBQUcsSUFBSTtBQUFBLGNBQUMsV0FDeEMsRUFBRSxZQUFZLElBQUk7QUFBRSw4QkFBYyxNQUFNLEdBQUcsR0FBRyxJQUFJO0FBQUEsY0FBQztBQUFBLFlBQzFFO0FBQUEsVUFDQTtBQUFBLFFBQ0EsR0FBVztBQUFBLFVBQ0QsRUFBRSxPQUFPO0FBQUEsWUFDUCxPQUFPO0FBQUEsWUFDUCxVQUFVO0FBQUEsWUFDVixLQUFLLFFBQU07QUFBRSwwQkFBYSxFQUFFLEdBQUssSUFBRztBQUFBLFlBQUU7QUFBQSxVQUNsRCxDQUFXO0FBQUEsVUFFRCxFQUFFLFNBQVMsWUFDUCxFQUFFLFVBQVU7QUFBQSxZQUNaLE9BQU87QUFBQSxZQUNQLE9BQU8scUJBQXFCO0FBQUEsVUFDN0IsQ0FBQSxJQUVHLGFBQWEsT0FDVCxFQUFFLE9BQU87QUFBQSxZQUNULE9BQU8sbUJBQ0osRUFBRSxhQUFhLE9BQU8sMkJBQTJCO0FBQUEsWUFDcEQsTUFBTSxhQUFhO0FBQUEsWUFDbkIsUUFBUyxHQUFHO0FBQUUsNEJBQWMsTUFBTSxHQUFHLENBQUM7QUFBQSxZQUFDO0FBQUEsVUFDeEMsQ0FBQSxJQUNDO0FBQUEsVUFHVixFQUFFLGVBQWUsUUFBUSxFQUFFLFdBQVcsT0FDbEMsRUFBRSxXQUFXO0FBQUEsWUFDYixPQUFPO0FBQUEsWUFDUCxZQUFZLEVBQUUsa0JBQWtCLE9BQU8sT0FBTyxFQUFFO0FBQUEsWUFDaEQsT0FBTyxxQkFBcUI7QUFBQSxZQUM1QixNQUFNLE9BQU87QUFBQSxZQUNiLE9BQU87QUFBQSxZQUNQLFdBQVc7QUFBQSxZQUNYLFNBQVMsRUFBRSxhQUFhO0FBQUEsWUFDeEIsV0FBVztBQUFBLFlBQ1gsdUJBQXVCLE9BQUs7QUFDMUIsNEJBQWMsR0FBRyxDQUFDO0FBQUEsWUFDbEM7QUFBQSxVQUNhLENBQUEsSUFDQztBQUFBLFVBRUosRUFBRSxPQUFPO0FBQUEsWUFDUCxPQUFPLDhEQUNGLEVBQUUsYUFBYSxPQUFPLG1CQUFtQixRQUFRLGVBQWU7QUFBQSxVQUNqRixHQUFhO0FBQUEsWUFDRCxTQUNJLE9BQU8sU0FBUyxJQUNoQjtBQUFBLGNBQ0UsYUFBYSxJQUFJO0FBQUEsY0FDakIsRUFBRSxPQUFPLEtBQU0sTUFBTSxRQUFVLENBQUE7QUFBQSxZQUNqRDtBQUFBLFVBQ1csQ0FBQTtBQUFBLFFBQ1gsQ0FBUztBQUFBLFFBRUQsYUFBYSxPQUVQLE1BQU0saUJBQWlCLE9BRWpCLEVBQUUsYUFBYSxPQUNYLEVBQUUsT0FBTztBQUFBLFVBQ1QsT0FBTyw2QkFBNkIsZUFBZTtBQUFBLFVBQ25ELEtBQUssR0FBSTtRQUNqQyxHQUF5QjtBQUFBLFVBQ0Q7QUFBQSxVQUNBLEVBQUUsT0FBTztBQUFBLFlBQ1AsT0FBTyxzQkFDRixFQUFFLGFBQWEsT0FBTyw0QkFBNEI7QUFBQSxZQUN2RCxNQUFNO0FBQUEsVUFDaEMsR0FBMkIsUUFBUTtBQUFBLFFBQ1osQ0FBQSxJQUNDLE9BR04sRUFBRSxrQkFBa0I7QUFBQSxVQUNwQixVQUFVLE1BQU07QUFBQSxVQUNoQjtBQUFBLFVBQ0E7QUFBQSxRQUNELEdBQUUsTUFBTTtBQUFBLFVBQ1AsRUFBRSxPQUFPO0FBQUEsWUFDUCxPQUFPLDZCQUE2QixlQUFlO0FBQUEsWUFDbkQsS0FBSyxHQUFJO1VBQzdCLEdBQXFCO0FBQUEsWUFDRDtBQUFBLFlBQ0EsRUFBRSxPQUFPO0FBQUEsY0FDUCxPQUFPLHNCQUNGLEVBQUUsYUFBYSxPQUFPLDRCQUE0QjtBQUFBLGNBQ3ZELE1BQU07QUFBQSxZQUM1QixHQUF1QixRQUFRO0FBQUEsVUFDL0IsQ0FBbUI7QUFBQSxVQUNELENBQUUsQ0FBRSxPQUFPLEVBQUUsUUFBVSxDQUFBO0FBQUEsUUFDeEIsQ0FBQSxJQUVMO0FBQUEsTUFDTCxDQUFBO0FBQUEsSUFDUDtBQUVJLGFBQVMsS0FBTSxLQUFLO0FBQ2xCLFlBQU0sYUFBYSxZQUFhLEdBQUc7QUFDbkMsb0JBQWMsV0FBVyxNQUFLO0FBQUEsSUFDcEM7QUFFSSxhQUFTLFFBQVMsTUFBTUEsT0FBTSxHQUFHLFVBQVU7QUFDekMsbUJBQWEsUUFBUUEsTUFBSyxlQUFlLFNBQVMsS0FBS0EsTUFBSyxHQUFHO0FBRS9ELFVBQUksYUFBYSxTQUFTQSxNQUFLLFlBQVk7QUFDekMsWUFBSSxNQUFNLHFCQUFxQixPQUFPO0FBQ3BDLGVBQUssbUJBQW1CQSxNQUFLLFFBQVEsTUFBTSxXQUFXQSxNQUFLLE1BQU0sSUFBSTtBQUFBLFFBQy9FLFdBQ2lCQSxNQUFLLFFBQVEsTUFBTSxVQUFVO0FBQ3BDLGVBQUssbUJBQW1CQSxNQUFLLFFBQVEsU0FBUyxPQUFPQSxNQUFLLEdBQUc7QUFBQSxRQUN2RTtBQUFBLE1BQ0EsT0FDVztBQUNILHNCQUFjLE1BQU1BLE9BQU0sR0FBRyxRQUFRO0FBQUEsTUFDN0M7QUFFTSxVQUFJLE9BQU8sS0FBSyxZQUFZLFlBQVk7QUFDdEMsYUFBSyxRQUFRLElBQUk7QUFBQSxNQUN6QjtBQUFBLElBQ0E7QUFFSSxhQUFTLGNBQWUsTUFBTUEsT0FBTSxHQUFHLFVBQVU7QUFDL0MsVUFBSSxNQUFNLFFBQVE7QUFDaEIsdUJBQWUsQ0FBQztBQUFBLE1BQ3hCO0FBQ00sbUJBQWEsUUFBUUEsTUFBSyxlQUFlLFNBQVMsS0FBS0EsTUFBSyxHQUFHO0FBQy9ELGtCQUFZQSxNQUFLLEtBQUssQ0FBQ0EsTUFBSyxVQUFVLE1BQU1BLEtBQUk7QUFBQSxJQUN0RDtBQUVJLGFBQVMsY0FBZUEsT0FBTSxPQUFPO0FBQ25DLFVBQUlBLE1BQUssa0JBQWtCLE1BQU07QUFDL0IsZ0JBQVFBLE1BQUs7QUFBQSxNQUNyQjtBQUNNLFVBQUlBLE1BQUssZUFBZTtBQUN0QixrQkFBVSxDQUFFQSxNQUFLLEdBQUcsR0FBSSxLQUFLO0FBQUEsTUFDckMsV0FDZUEsTUFBSyxhQUFhO0FBQ3pCLGNBQU0sT0FBTyxDQUFBO0FBQ2IsY0FBTSxTQUFTLENBQUFBLFVBQVE7QUFDckIsY0FBSUEsTUFBSyxVQUFVO0FBQ2pCLGdCQUFJLFVBQVUsUUFBUUEsTUFBSyxXQUFXLFFBQVFBLE1BQUssYUFBYSxNQUFNO0FBQ3BFLG1CQUFLLEtBQUtBLE1BQUssR0FBRztBQUFBLFlBQ2hDO0FBQ1ksZ0JBQUlBLE1BQUssZ0JBQWdCLE1BQU07QUFDN0IsY0FBQUEsTUFBSyxTQUFTLFFBQVEsTUFBTTtBQUFBLFlBQzFDO0FBQUEsVUFDQSxXQUVZQSxNQUFLLFdBQVcsUUFDYkEsTUFBSyxhQUFhLFNBQ2pCQSxNQUFLLHdCQUF3QixRQUFRQSxNQUFLLGtCQUFrQixPQUNoRTtBQUNBLGlCQUFLLEtBQUtBLE1BQUssR0FBRztBQUFBLFVBQzlCO0FBQUEsUUFDQTtBQUNRLGVBQU9BLEtBQUk7QUFDWCxrQkFBVSxNQUFNLEtBQUs7QUFBQSxNQUM3QjtBQUFBLElBQ0E7QUFFSSxVQUFNLHFCQUFxQixRQUFRLFVBQVM7QUFHNUMsV0FBTyxPQUFPLE9BQU87QUFBQSxNQUNuQjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRCxDQUFBO0FBRUQsV0FBTyxNQUFNO0FBQ1gsWUFBTSxXQUFXLFlBQVksTUFBTSxLQUFLO0FBRXhDLGFBQU87QUFBQSxRQUNMO0FBQUEsUUFBTztBQUFBLFVBQ0wsT0FBTyxRQUFRO0FBQUEsVUFDZixNQUFNO0FBQUEsUUFDUDtBQUFBLFFBQ0QsU0FBUyxXQUFXLElBRWQsTUFBTSxTQUNGLE1BQU0sa0JBQWtCLEdBQUcsS0FBSyxLQUFLLFlBQ3JDLE1BQU0sZ0JBQWdCLEdBQUcsS0FBSyxLQUFLLFVBRXpDO0FBQUEsTUFDWjtBQUFBLElBQ0E7QUFBQSxFQUNBO0FBQ0EsQ0FBQzs7Ozs7Ozs7Ozs7O0FDcHNCRCxVQUFNLFFBQVE7QUFPZCxVQUFNLE9BQU87QUFDYixVQUFNLGNBQWMsSUFBSSxLQUFLO0FBQzdCLFVBQU0sZ0JBQWdCLElBQUksRUFBRTtBQUc1QixjQUFVLE1BQU07QUFDZCxrQkFBWSxRQUFRO0FBQUEsSUFDdEIsQ0FBQztBQUtELFVBQU0sV0FBVyxJQUFJO0FBQUEsTUFDbkI7QUFBQSxRQUNFLElBQUk7QUFBQSxRQUNKLE9BQU87QUFBQSxRQUNQLFVBQVU7QUFBQSxVQUNSLEVBQUUsSUFBSSxjQUFjLE9BQU8sYUFBYSxVQUFVLENBQUMsTUFBTSxXQUFZO0FBQUEsVUFDckUsRUFBRSxJQUFJLGdCQUFnQixPQUFPLGFBQWEsVUFBVSxDQUFDLE1BQU0sV0FBWTtBQUFBLFVBQ3ZFLEVBQUUsSUFBSSxpQkFBaUIsT0FBTyxrQkFBa0IsVUFBVSxNQUFPO0FBQUEsUUFDbEU7QUFBQSxNQUNGO0FBQUEsTUFDRDtBQUFBLFFBQ0UsSUFBSTtBQUFBLFFBQ0osT0FBTztBQUFBLFFBQ1AsVUFBVTtBQUFBLFVBQ1IsRUFBRSxJQUFJLGNBQWMsT0FBTyxhQUFhLFVBQVUsQ0FBQyxNQUFNLFdBQVk7QUFBQSxVQUNyRSxFQUFFLElBQUksa0JBQWtCLE9BQU8saUJBQWlCLFVBQVUsQ0FBQyxNQUFNLFdBQVk7QUFBQSxVQUM3RSxFQUFFLElBQUksZ0JBQWdCLE9BQU8sVUFBVSxVQUFVLE1BQU87QUFBQSxRQUN6RDtBQUFBLE1BQ0Y7QUFBQSxJQUNILENBQUM7QUFJRCxVQUFNLGlCQUFpQixNQUFNO0FBQzNCLGVBQVMsTUFBTSxRQUFRLENBQUMsU0FBUztBQUMvQixZQUFJLEtBQUssVUFBVTtBQUNqQixlQUFLLFNBQVMsUUFBUSxDQUFDLFVBQVU7QUFFL0IsZ0JBQUksTUFBTSxPQUFPLGdCQUFnQjtBQUMvQixvQkFBTSxXQUFXO0FBQUEsWUFDM0IsT0FBZTtBQUNMLG9CQUFNLFdBQVcsQ0FBQyxNQUFNO0FBQUEsWUFDbEM7QUFBQSxVQUNPLENBQUE7QUFBQSxRQUNQO0FBQUEsTUFDRyxDQUFBO0FBQUEsSUFDSDtBQUtBLFVBQU0sa0JBQWtCLENBQUMsaUJBQWlCO0FBRXhDLFlBQU0sU0FBUyxNQUFNLFFBQVEsWUFBWSxJQUFJLGFBQWEsQ0FBQyxJQUFJO0FBRy9ELFlBQU0sZUFBZSxDQUFDLE9BQU8sT0FBTztBQUNsQyxtQkFBVyxRQUFRLE9BQU87QUFDeEIsY0FBSSxLQUFLLE9BQU8sSUFBSTtBQUNsQixtQkFBTztBQUFBLFVBQ2Y7QUFDTSxjQUFJLEtBQUssVUFBVTtBQUNqQixrQkFBTSxRQUFRLGFBQWEsS0FBSyxVQUFVLEVBQUU7QUFDNUMsZ0JBQUksTUFBTyxRQUFPO0FBQUEsVUFDMUI7QUFBQSxRQUNBO0FBQ0ksZUFBTztBQUFBLE1BQ1g7QUFFRSxZQUFNLGNBQWMsYUFBYSxTQUFTLE9BQU8sTUFBTTtBQUV2RCxVQUFJLGVBQWUsWUFBWSxVQUFVO0FBRXZDLGNBQU0sYUFBYSxjQUFjLE1BQU0sU0FBUyxNQUFNO0FBQ3RELFlBQUksWUFBWTtBQUVkLHdCQUFjLFFBQVEsY0FBYyxNQUFNLE9BQU8sQ0FBQyxPQUFPLE9BQU8sTUFBTTtBQUFBLFFBQzVFLE9BQVc7QUFFTCx3QkFBYyxNQUFNLEtBQUssTUFBTTtBQUFBLFFBQ3JDO0FBQUEsTUFDQSxPQUFTO0FBRUwsWUFBSSxPQUFPLFNBQVMsTUFBTSxHQUFHO0FBRTNCLDRCQUFrQixNQUFNO0FBQUEsUUFDOUIsT0FBVztBQUVMLDRCQUFrQixNQUFNO0FBQUEsUUFDOUI7QUFBQSxNQUNBO0FBQUEsSUFDQTtBQUlBLFVBQU0sb0JBQW9CLE9BQU8sV0FBVztBQUMxQyxVQUFJLFlBQVksT0FBTztBQUNyQixnQkFBUSxJQUFJLDZCQUE2QjtBQUN6QztBQUFBLE1BQ0o7QUFDRSxXQUFLLGVBQWUsTUFBTTtBQUFBLElBQzVCO0FBR0EsVUFBTSxvQkFBb0IsT0FBTyxXQUFXO0FBQzFDLFVBQUksWUFBWSxPQUFPO0FBQ3JCO0FBQUEsTUFDSjtBQUNFLGNBQVEsSUFBSSxjQUFjLE1BQU07QUFDaEMsV0FBSyxlQUFlLE1BQU07QUFBQSxJQUM1QjtBQUlBO0FBQUEsTUFDRSxNQUFNLE1BQU07QUFBQSxNQUNaLE1BQU07QUFDSix1QkFBYztBQUFBLE1BQ2Y7QUFBQSxNQUNELEVBQUUsV0FBVyxLQUFNO0FBQUEsSUFDckI7Ozs7Ozs7c0JBaEpFRyxZQVNTLE9BQUE7QUFBQSxJQVJOLE9BQU8sT0FBUTtBQUFBLElBQ2hCLFlBQVM7QUFBQSxJQUNSLHFCQUFpQixPQUFlO0FBQUEsSUFDakMsVUFBUztBQUFBLElBQ0QsVUFBVSxPQUFhO0FBQUEsSUFQbkMscUJBQUEsT0FBQSxDQUFBLE1BQUEsT0FBQSxDQUFBLElBQUEsWUFPc0IsT0FBYSxnQkFBQTtBQUFBLElBQzlCLFlBQVk7QUFBQSxJQUNiLE9BQUEsRUFBMEMsYUFBQSxTQUFBLGFBQUEsUUFBQTtBQUFBOzs7QUNrRjlDLE1BQU0saUJBQWlCOzs7OztBQU52QixVQUFNLG1CQUFtQixJQUFJLEVBQUU7QUFHL0IsVUFBTSxTQUFTLFVBQVM7QUFNeEIsUUFBSSxtQkFBbUI7QUFHdkIsVUFBTSxVQUFVLElBQUksRUFBRTtBQUN0QixVQUFNLGFBQWEsSUFBSSxLQUFLO0FBQzVCLFVBQU0sV0FBVyxJQUFJLEVBQUU7QUFDdkIsVUFBTSxlQUFlLElBQUksSUFBSTtBQUc3QixVQUFNLGVBQWUsTUFBTTtBQUN6QixtQkFBYSxRQUFRLENBQUMsYUFBYTtBQUFBLElBQ3JDO0FBR0EsVUFBTSxxQkFBcUIsQ0FBQyxXQUFXO0FBQ3JDLGlCQUFXLFFBQVEsT0FBTztBQUMxQixlQUFTLFFBQVEsT0FBTztBQUFBLElBQzFCO0FBR0EsVUFBTSxtQkFBbUIsTUFBTTtBQUM3QixpQkFBVyxRQUFRO0FBQ25CLGVBQVMsUUFBUTtBQUFBLElBQ25CO0FBR0EsVUFBTSxjQUFjLE1BQU07QUFDeEIsaUJBQVcsUUFBUTtBQUNuQixlQUFTLFFBQVEsaUJBQWlCO0FBQUEsSUFDcEM7QUFHQSxVQUFNLGlCQUFpQixPQUFPLFdBQVc7QUFDdkMsVUFBSSxXQUFXLFVBQVU7QUFDdkIsY0FBTSxhQUFZO0FBQUEsTUFDdEIsT0FBUztBQUNMLGlCQUFTLFFBQVEsZ0JBQWdCLE1BQU07QUFBQSxNQUMzQztBQUFBLElBQ0E7QUFFQSxVQUFNLG9CQUFvQixPQUFPLFdBQVc7QUFDMUMseUJBQW1CLGlCQUFpQixnQkFBZ0IsQ0FBQyxhQUFhLFlBQVksU0FBUyxDQUFDO0FBQ3hGLFlBQU0sWUFBWSxpQkFBaUI7QUFDbkMsWUFBTSxVQUFVLGlCQUFpQjtBQUNqQyxZQUFNLFVBQVUsV0FBVyxNQUFNO0FBRWpDLFVBQUksQ0FBQyxXQUFXO0FBQ2QsZ0JBQVEsSUFBSSxnQ0FBZ0M7QUFBQSxNQUNoRDtBQUNFLFVBQUksQ0FBQyxTQUFTO0FBQ1osZ0JBQVEsSUFBSSxpQ0FBaUM7QUFBQSxNQUNqRDtBQUVFLFVBQUk7QUFDRixjQUFNLE1BQU0sR0FBRyxPQUFPLGVBQWUsbUJBQW1CLFNBQVMsQ0FBQyxZQUFZLG1CQUFtQixPQUFPLENBQUM7QUFDekcsZ0JBQVEsSUFBSSwwQkFBMEIsR0FBRztBQUN6QyxlQUFPLFNBQVMsT0FBTztBQUFBLE1BQ3hCLFNBQVEsT0FBTztBQUNkLGdCQUFRLE1BQU0seUJBQXlCLE1BQU0sT0FBTztBQUFBLE1BQ3hEO0FBQUEsSUFDQTtBQUdBLFVBQU0sYUFBYSxDQUFDLFdBQVc7QUFFN0IsY0FBUSxRQUFNO0FBQUEsUUFDWixLQUFLO0FBQ0gsaUJBQU87QUFBQSxRQUNULEtBQUs7QUFDSCxpQkFBTztBQUFBLFFBQ1QsS0FBSztBQUNILGlCQUFPO0FBQUEsUUFDVDtBQUNFLGdCQUFNLElBQUksTUFBTSxvQ0FBb0MsTUFBTSxFQUFFO0FBQUEsTUFDbEU7QUFBQSxJQUNBO0FBR0EsVUFBTSxlQUFlLFlBQVk7QUFDL0IsVUFBSTtBQUNGLGNBQU0sV0FBVyxNQUFNLE1BQU0sS0FBSyxRQUFRO0FBQUEsVUFDeEMsUUFBUTtBQUFBLFVBQ1IsU0FBUztBQUFBLFlBQ1AsZ0JBQWdCO0FBQUE7QUFBQSxVQUNqQjtBQUFBLFVBQ0QsTUFBTSxJQUFJLGdCQUFnQjtBQUFBLFlBQ3hCLFVBQVU7QUFBQTtBQUFBLFlBQ1YsVUFBVTtBQUFBO0FBQUEsVUFDWCxDQUFBLEVBQUUsU0FBVTtBQUFBO0FBQUEsVUFDYixhQUFhO0FBQUE7QUFBQSxRQUNkLENBQUE7QUFFRCxZQUFJLENBQUMsU0FBUyxJQUFJO0FBRWhCLGdCQUFNLGdCQUFnQixNQUFNLFNBQVMsS0FBSTtBQUN6QyxrQkFBUSxNQUFNLGlCQUFpQixhQUFhO0FBQzVDLGdDQUFzQixjQUFjO0FBQ3BDLDJCQUFnQjtBQUNoQix5QkFBZSxPQUFPO0FBQ3RCO0FBQUEsUUFDTjtBQUFBLE1BQ0csU0FBUSxPQUFPO0FBQ2Qsb0JBQVksS0FBSztBQUFBLE1BQ3JCO0FBRUUsNEJBQXNCLGNBQWM7QUFDcEMsdUJBQWdCO0FBQ2hCLGFBQU8sT0FBTztBQUFBLFFBQ1osT0FBTztBQUFBLFFBQ1AsU0FBUztBQUFBLFFBQ1QsSUFBSTtBQUFBLFVBQ0YsT0FBTztBQUFBLFVBQ1AsT0FBTztBQUFBLFFBQ1I7QUFBQSxRQUNELFlBQVk7QUFBQSxNQUNiLENBQUE7QUFDRCxxQkFBZSxNQUFNO0FBQUEsSUFDdkI7QUFHQSxVQUFNLGNBQWMsQ0FBQyxVQUFVO0FBQzdCLFVBQUksTUFBTSxZQUFZLG1CQUFtQjtBQUN2QyxnQkFBUSxRQUFRLGNBQWM7QUFBQSxNQUNsQyxPQUFTO0FBQ0wsZ0JBQVEsUUFBUSxjQUFjO0FBQzlCLGdCQUFRLE1BQU0sc0JBQXNCLE1BQU0sT0FBTztBQUFBLE1BQ3JEO0FBQUEsSUFDQTtBQUdBLGtCQUFjLE1BQU07QUFDbEIseUJBQW1CLGNBQWM7QUFBQSxJQUNuQyxDQUFDO0FBR0QsY0FBVSxNQUFNO0FBQ2QseUJBQW1CLGlCQUFpQixnQkFBZ0IsQ0FBQyxhQUFhLFNBQVMsWUFBWSxTQUFTLENBQUM7QUFDakcsVUFBSSxpQkFBaUIsV0FBVztBQUM5QixvQkFBVztBQUFBLE1BQ2YsT0FBUztBQUNMLHlCQUFnQjtBQUFBLE1BQ3BCO0FBQ0UscUJBQWUsTUFBTTtBQUFBLElBQ3ZCLENBQUM7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztFQTdPRCxLQUFBO0FBQUEsRUFXWSxPQUFBLEVBQWdFLGFBQUEsUUFBQSxXQUFBLGdCQUFBLGVBQUEsTUFBQTs7QUFxQy9ELE1BQUEsYUFBQSxFQUFBLE9BQU0sbUJBQWtCOzs7c0JBL0NuQ0EsWUFrRVcsU0FBQTtBQUFBLElBbEVELE1BQUs7QUFBQSxJQUFjLE9BQU07QUFBQTtJQURyQyxTQUFBQyxRQUVJLE1BdUNXO0FBQUEsTUF2Q1hDLFlBdUNXLFNBQUEsRUFBQSxVQUFBLEdBdkNELEdBQVE7QUFBQSxRQUZ0QixTQUFBRCxRQUdNLE1BcUNZO0FBQUEsVUFyQ1pDLFlBcUNZLFVBQUEsTUFBQTtBQUFBLFlBeENsQixTQUFBRCxRQUtRLE1BQTREO0FBQUEsY0FBNURDLFlBQTRELE1BQUE7QUFBQSxnQkFBckQsTUFBQTtBQUFBLGdCQUFLLE9BQUE7QUFBQSxnQkFBTSxPQUFBO0FBQUEsZ0JBQU0sTUFBSztBQUFBLGdCQUFRLFNBQU8sT0FBWTtBQUFBO2NBQ3hEQSxZQVFrQixlQUFBLE1BQUE7QUFBQSxnQkFkMUIsU0FBQUQsUUFNeUIsTUFHZjtBQUFBLGtCQVRWLE9BQUEsQ0FBQSxNQUFBLE9BQUEsQ0FBQSxJQUFBRSxnQkFNeUIsY0FHZjtBQUFBLGtCQUNRLE9BQVEsWUFBSSxPQUFRLFNBQUMsS0FBSSxNQUFBLE1BRGpDQyxhQUFBQyxtQkFJQyxRQUpELFlBR0csT0FBS0MsZ0JBQUEsT0FBQSxRQUFRLElBQUcsS0FBQyxDQUFBLEtBWjlCQyxtQkFBQSxJQUFBLElBQUE7QUFBQTtnQkFBQSxHQUFBO0FBQUE7Y0FlUUwsWUF3QmMsV0FBQSxFQUFBLFFBQUEsR0FBQSxHQXhCSztBQUFBLGdCQWYzQixTQUFBRCxRQWlCVSxNQUFzRTtBQUFBLGtCQUF0RUMsWUFBc0UsTUFBQTtBQUFBLG9CQUEvRCxNQUFBO0FBQUEsb0JBQUssT0FBQTtBQUFBLG9CQUFNLE9BQUE7QUFBQSxvQkFBTSxNQUFLO0FBQUEsb0JBQVEsK0NBQU8sT0FBYyxlQUFBLE1BQUE7QUFBQTttQkFPakQsT0FBVSwyQkFMbkJGLFlBUUUsTUFBQTtBQUFBLG9CQTNCWixLQUFBO0FBQUEsb0JBb0JZLE1BQUE7QUFBQSxvQkFDQSxPQUFBO0FBQUEsb0JBQ0EsT0FBQTtBQUFBLG9CQUNBLE9BQU07QUFBQSxvQkFFTixPQUFBLEVBQTRDLGFBQUEsUUFBQSxlQUFBLFNBQUE7QUFBQSxvQkFDM0MsK0NBQU8sT0FBYyxlQUFBLE9BQUE7QUFBQSx3QkExQmxDTyxtQkFBQSxJQUFBLElBQUE7QUFBQSxrQkFxQ2tCLE9BQVUsMkJBUmxCUCxZQVNFLE1BQUE7QUFBQSxvQkF0Q1osS0FBQTtBQUFBLG9CQThCWSxNQUFBO0FBQUEsb0JBQ0EsT0FBQTtBQUFBLG9CQUNBLE9BQUE7QUFBQSxvQkFDQSxPQUFNO0FBQUEsb0JBQ04sTUFBSztBQUFBLG9CQUNMLE9BQUEsRUFBNkMsYUFBQSxTQUFBLGVBQUEsU0FBQTtBQUFBLG9CQUM1QywrQ0FBTyxPQUFjLGVBQUEsUUFBQTtBQUFBLHdCQXBDbENPLG1CQUFBLElBQUEsSUFBQTtBQUFBO2dCQUFBLEdBQUE7QUFBQTs7WUFBQSxHQUFBO0FBQUE7O1FBQUEsR0FBQTtBQUFBO01BMkNJTCxZQUFxQixPQUFBO0FBQUEsTUFFckJBLFlBcUJhLFdBQUE7QUFBQSxRQWxFakIsWUE2Q3lCLE9BQWdCO0FBQUEsUUE3Q3pDLHVCQUFBLE9BQUEsQ0FBQSxNQUFBLE9BQUEsQ0FBQSxJQUFBLFlBNkN5QixPQUFnQixtQkFBQTtBQUFBLFFBQUcsUUFBUSxDQUFRLElBQUEsRUFBQTtBQUFBLFFBQUUsVUFBQTtBQUFBO1FBRTdDLGdCQUNULE1BTU07QUFBQSxVQU5OTSxlQUFBQyxnQkFNTSxPQU5OLFlBTU07QUFBQSxZQUxKUCxZQUlFLE9BQUEsVUFBQSxHQUFBO0FBQUEsY0FIQyxZQUFZLE9BQVU7QUFBQSxjQUN0QixjQUFhLE9BQWM7QUFBQSxjQUMzQixjQUFhLE9BQWlCO0FBQUE7O29CQUpHLE9BQVksWUFBQTtBQUFBOztRQVF6QyxlQUVULE1BTW1CO0FBQUEsVUFObkJBLFlBTW1CLGdCQUFBLE1BQUE7QUFBQSxZQWhFM0IsU0FBQUQsUUE0RFUsTUFBbUQ7QUFBQSxjQUFuREMsWUFBbUQsd0JBQUEsRUFBckMsZ0JBQWUsT0FBa0IsbUJBQUEsQ0FBQTtBQUFBLGNBQ3pCLE9BQU8sV0FBN0JFLFVBQUEsR0FBQUosWUFFaUI7Z0JBL0QzQixTQUFBQyxRQThEWSxNQUFpRDtBQUFBLGtCQUFqREMsWUFBaUQsU0FBQSxFQUFBLE1BQUEsVUFBbkMsR0FBVTtBQUFBLG9CQTlEcEMsU0FBQUQsUUE4RHFDLE1BQWE7QUFBQSxzQkE5RGxERSxnQkFBQUcsZ0JBOER3QyxPQUFPLE9BQUEsR0FBQSxDQUFBO0FBQUE7b0JBOUQvQyxHQUFBO0FBQUE7O2dCQUFBLEdBQUE7QUFBQSxvQkFBQUMsbUJBQUEsSUFBQSxJQUFBO0FBQUE7WUFBQSxHQUFBO0FBQUE7O1FBQUEsR0FBQTtBQUFBOztJQUFBLEdBQUE7QUFBQTs7OyIsInhfZ29vZ2xlX2lnbm9yZUxpc3QiOlswLDEsMiwzLDQsNSw2LDcsOCw5LDEwXX0=
