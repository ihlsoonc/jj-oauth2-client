import { _ as _export_sfc, Z as useRouter, r as ref, o as onMounted, X as openBlock, Y as createBlock, a1 as withCtx, ab as QCard, a3 as createVNode, a9 as createBaseVNode, aa as QCardSection, ac as QInput, a4 as QBtn, a5 as createTextVNode, a7 as toDisplayString, a8 as createCommentVNode, ad as QCardActions } from "./index-D0Gb3Wb3.js";
import { Q as QForm } from "./QForm-B8xFPMsv.js";
import { g as getSessionContext, f as fetchSessionData, A as APIs, m as messageCommon, a as saveSessionData, c as clearSessionByContext, n as navigate, Q as QBanner } from "./messageCommon-6WP6T-Yr.js";
const requiredRole = "admin";
const _sfc_main = {
  __name: "UserLogin",
  emits: ["update-status"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const router = useRouter();
    const emit = __emit;
    let sessionContext = "";
    let localSessionData = "";
    const userData = ref({ query: "", password: "" });
    const isRootUser = ref(false);
    const message = ref("");
    const handleNavigate = (action, tab) => {
      navigate(router, sessionContext, action, { tab });
    };
    const handleSubmit = async () => {
      if (!validateInput()) {
        return;
      }
      try {
        const response = await fetch(APIs.LOGIN, {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
            // login, register는 urlencoded로 보냄
          },
          credentials: "include",
          // 쿠키와 함께 요청
          body: new URLSearchParams({
            // URLSearchParams로 데이터를 urlencoded 형식으로 변환
            username: userData.value.query,
            // spring security용 사용자 이름 (사용자 전화번호)
            password: userData.value.password
            // spring security용 비밀번호
          })
        });
        if (!response.ok) {
          const errorResponse = await response.json();
          handleError({ response: { data: errorResponse } });
          return;
        }
        const responseData = await response.json();
        const roleInDB = responseData.role;
        console.log(
          `필요한 권한은(requiredRole) : ` + requiredRole + "입니다. 현재 사용자의 권한은(Role in DB) :" + roleInDB + "입니다."
        );
        if (requiredRole === roleInDB) {
          const newAccess = response.headers.get("authorization")?.replace("Bearer ", "");
          if (newAccess) {
            saveSessionData(sessionContext, {
              authToken: newAccess,
              telno: responseData.telno,
              role: responseData.role,
              username: responseData.username
            });
            emit("update-status", {
              isLoggedIn: true,
              hasSelectedMatch: false,
              username: responseData.username
            });
            handleNavigate("selectVenue");
          } else {
            message.value = "오류가 발생하였습니다. 관리자에게 문의하세요.(토큰 발급 오류)";
            clearSessionByContext(sessionContext);
            return;
          }
        } else {
          message.value = `현재 시스템에 권한이 없습니다. `;
          clearSessionByContext(sessionContext);
          resetLoginStatus();
        }
      } catch (error) {
        handleError(error);
        resetLoginStatus();
      }
    };
    const validateInput = () => {
      if (!userData.value.query) {
        alert("전화번호를 입력해 주세요.");
        return false;
      }
      if (!userData.value.query.trim()) {
        alert("전화번호를 입력해 주세요.");
        return false;
      }
      if (!userData.value.password.trim()) {
        alert("비밀번호를 입력해 주세요.");
        return false;
      }
      return true;
    };
    const resetLoginStatus = () => {
      userData.value.query = localSessionData.telno;
      userData.value.password = "...";
      emit("update-status", {
        isLoggedIn: false,
        hasSelectedMatch: false,
        username: " "
      });
    };
    const setLoggedIn = () => {
      emit("update-status", {
        isLoggedIn: true,
        hasSelectedMatch: false,
        username: localSessionData.username
      });
    };
    const handleError = (error) => {
      if (error.response) {
        console.log("오류 발생 내용 :", error.response.data);
        message.value = error.response.data.message;
      } else if (error.request) {
        message.value = messageCommon.ERR_NETWORK;
      } else if (error.message === "Failed to fetch") {
        message.value = messageCommon.ERR_NETWORK;
      } else {
        message.value = messageCommon.ERR_ETC;
      }
    };
    const revalidateUser = () => {
    };
    onMounted(async () => {
      sessionContext = getSessionContext();
      localSessionData = fetchSessionData(sessionContext, ["authToken", "telno", "username", "venueCd"]);
      if (localSessionData.telno) {
        userData.value.query = localSessionData.telno;
        userData.value.password = "";
        if (localSessionData.authToken) {
          message.value = `${localSessionData.username}님은 로그인 되어 있습니다.`;
          setLoggedIn();
        } else {
          resetLoginStatus();
          message.value = `토큰이 없습니다. 로그인 해주세요.`;
        }
      } else {
        message.value = "로그인해 주세요.";
        resetLoginStatus();
      }
      isRootUser.value = false;
    });
    const __returned__ = { router, emit, get sessionContext() {
      return sessionContext;
    }, set sessionContext(v) {
      sessionContext = v;
    }, get localSessionData() {
      return localSessionData;
    }, set localSessionData(v) {
      localSessionData = v;
    }, requiredRole, userData, isRootUser, message, handleNavigate, handleSubmit, validateInput, resetLoginStatus, setLoggedIn, handleError, revalidateUser, ref, onMounted, get useRouter() {
      return useRouter;
    }, get APIs() {
      return APIs;
    }, get messageCommon() {
      return messageCommon;
    }, get getSessionContext() {
      return getSessionContext;
    }, get fetchSessionData() {
      return fetchSessionData;
    }, get saveSessionData() {
      return saveSessionData;
    }, get clearSessionByContext() {
      return clearSessionByContext;
    }, get navigate() {
      return navigate;
    } };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createBlock(QCard, { class: "q-pa-md" }, {
    default: withCtx(() => [
      createVNode(QCardSection, null, {
        default: withCtx(() => _cache[5] || (_cache[5] = [
          createBaseVNode("div", { class: "text-center" }, "로그인", -1)
        ])),
        _: 1
      }),
      createVNode(QCardSection, null, {
        default: withCtx(() => [
          createVNode(QForm, { class: "q-gutter-md" }, {
            default: withCtx(() => [
              createVNode(QInput, {
                modelValue: $setup.userData.query,
                "onUpdate:modelValue": [
                  _cache[0] || (_cache[0] = ($event) => $setup.userData.query = $event),
                  $setup.revalidateUser
                ],
                label: "전화번호",
                hint: "전화번호 11자리",
                filled: "",
                type: "tel",
                maxlength: "11",
                minlength: "11"
              }, null, 8, ["modelValue"]),
              createVNode(QInput, {
                modelValue: $setup.userData.password,
                "onUpdate:modelValue": [
                  _cache[1] || (_cache[1] = ($event) => $setup.userData.password = $event),
                  $setup.revalidateUser
                ],
                label: "암호",
                type: "password",
                hint: "비밀번호를 입력하세요",
                filled: ""
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          })
        ]),
        _: 1
      }),
      createVNode(QBtn, {
        onClick: $setup.handleSubmit,
        type: "submit",
        label: "로그인",
        color: "primary"
      }),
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
      })) : createCommentVNode("", true),
      createVNode(QCardActions, { align: "around" }, {
        default: withCtx(() => [
          createVNode(QBtn, {
            label: "비밀번호 찾기",
            onClick: _cache[2] || (_cache[2] = ($event) => $setup.handleNavigate("changePassword", 1)),
            flat: "",
            color: "standard"
          }),
          createVNode(QBtn, {
            label: "비밀번호 변경",
            onClick: _cache[3] || (_cache[3] = ($event) => $setup.handleNavigate("changePassword", 2)),
            flat: ""
          }),
          !$setup.isRootUser ? (openBlock(), createBlock(QBtn, {
            key: 0,
            label: "회원가입",
            onClick: _cache[4] || (_cache[4] = ($event) => $setup.handleNavigate("registerUser")),
            flat: ""
          })) : createCommentVNode("", true)
        ]),
        _: 1
      })
    ]),
    _: 1
  });
}
const UserLogin = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-7dd5e442"], ["__file", "UserLogin.vue"]]);
export {
  UserLogin as default
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiVXNlckxvZ2luLUJkMk9zX1JfLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9Vc2VyTG9naW4udnVlIl0sInNvdXJjZXNDb250ZW50IjpbIjx0ZW1wbGF0ZT5cbiAgPHEtY2FyZCBjbGFzcz1cInEtcGEtbWRcIj5cbiAgICA8cS1jYXJkLXNlY3Rpb24+XG4gICAgICA8ZGl2IGNsYXNzPVwidGV4dC1jZW50ZXJcIj7roZzqt7jsnbg8L2Rpdj5cbiAgICA8L3EtY2FyZC1zZWN0aW9uPlxuXG4gICAgPHEtY2FyZC1zZWN0aW9uPlxuICAgICAgPHEtZm9ybSBjbGFzcz1cInEtZ3V0dGVyLW1kXCI+XG4gICAgICAgIDxxLWlucHV0XG4gICAgICAgICAgdi1tb2RlbD1cInVzZXJEYXRhLnF1ZXJ5XCJcbiAgICAgICAgICBsYWJlbD1cIuyghO2ZlOuyiO2YuFwiXG4gICAgICAgICAgaGludD1cIuyghO2ZlOuyiO2YuCAxMeyekOumrFwiXG4gICAgICAgICAgZmlsbGVkXG4gICAgICAgICAgdHlwZT1cInRlbFwiXG4gICAgICAgICAgbWF4bGVuZ3RoPVwiMTFcIlxuICAgICAgICAgIG1pbmxlbmd0aD1cIjExXCJcbiAgICAgICAgICBAdXBkYXRlOm1vZGVsLXZhbHVlPVwicmV2YWxpZGF0ZVVzZXJcIlxuICAgICAgICAvPlxuICAgICAgICA8cS1pbnB1dFxuICAgICAgICAgIHYtbW9kZWw9XCJ1c2VyRGF0YS5wYXNzd29yZFwiXG4gICAgICAgICAgbGFiZWw9XCLslZTtmLhcIlxuICAgICAgICAgIHR5cGU9XCJwYXNzd29yZFwiXG4gICAgICAgICAgaGludD1cIuu5hOuwgOuyiO2YuOulvCDsnoXroKXtlZjshLjsmpRcIlxuICAgICAgICAgIGZpbGxlZFxuICAgICAgICAgIEB1cGRhdGU6bW9kZWwtdmFsdWU9XCJyZXZhbGlkYXRlVXNlclwiXG4gICAgICAgIC8+XG4gICAgICA8L3EtZm9ybT5cbiAgICA8L3EtY2FyZC1zZWN0aW9uPlxuICAgIDxxLWJ0biBAY2xpY2s9XCJoYW5kbGVTdWJtaXRcIiB0eXBlPVwic3VibWl0XCIgbGFiZWw9XCLroZzqt7jsnbhcIiBjb2xvcj1cInByaW1hcnlcIiAvPlxuICAgIDxxLWNhcmQtc2VjdGlvbiB2LWlmPVwibWVzc2FnZVwiPlxuICAgICAgPHEtYmFubmVyIHR5cGU9XCJ3YXJuaW5nXCI+e3sgbWVzc2FnZSB9fTwvcS1iYW5uZXI+XG4gICAgPC9xLWNhcmQtc2VjdGlvbj5cblxuICAgIDxxLWNhcmQtYWN0aW9ucyBhbGlnbj1cImFyb3VuZFwiPlxuICAgICAgPHEtYnRuXG4gICAgICAgIGxhYmVsPVwi67mE67CA67KI7Zi4IOywvuq4sFwiXG4gICAgICAgIEBjbGljaz1cImhhbmRsZU5hdmlnYXRlKCdjaGFuZ2VQYXNzd29yZCcsIDEpXCJcbiAgICAgICAgZmxhdFxuICAgICAgICBjb2xvcj1cInN0YW5kYXJkXCJcbiAgICAgIC8+XG4gICAgICA8cS1idG4gbGFiZWw9XCLruYTrsIDrsojtmLgg67OA6rK9XCIgQGNsaWNrPVwiaGFuZGxlTmF2aWdhdGUoJ2NoYW5nZVBhc3N3b3JkJywgMilcIiBmbGF0IC8+XG4gICAgICA8cS1idG4gdi1pZj1cIiFpc1Jvb3RVc2VyXCIgbGFiZWw9XCLtmozsm5DqsIDsnoVcIiBAY2xpY2s9XCJoYW5kbGVOYXZpZ2F0ZSgncmVnaXN0ZXJVc2VyJylcIiBmbGF0IC8+XG4gICAgPC9xLWNhcmQtYWN0aW9ucz5cbiAgPC9xLWNhcmQ+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwPlxuaW1wb3J0IHsgcmVmLCBvbk1vdW50ZWQsIGRlZmluZUVtaXRzIH0gZnJvbSAndnVlJ1xuaW1wb3J0IHsgdXNlUm91dGVyIH0gZnJvbSAndnVlLXJvdXRlcidcbmltcG9ydCB7IEFQSXMgfSBmcm9tICcuLi91dGlscy9BUElzJ1xuaW1wb3J0IHsgbWVzc2FnZUNvbW1vbiB9IGZyb20gJy4uL3V0aWxzL21lc3NhZ2VDb21tb24nXG5pbXBvcnQge1xuICBnZXRTZXNzaW9uQ29udGV4dCxcbiAgZmV0Y2hTZXNzaW9uRGF0YSxcbiAgc2F2ZVNlc3Npb25EYXRhLFxuICBjbGVhclNlc3Npb25CeUNvbnRleHQsXG59IGZyb20gJy4uL3V0aWxzL3Nlc3Npb25GdW5jdGlvbnMnXG5pbXBvcnQgeyBuYXZpZ2F0ZSB9IGZyb20gJy4uL3V0aWxzL25hdmlnYXRlJ1xuXG5jb25zdCByb3V0ZXIgPSB1c2VSb3V0ZXIoKVxuY29uc3QgZW1pdCA9IGRlZmluZUVtaXRzKFsndXBkYXRlLXN0YXR1cyddKVxuXG4vLyDshLjshZgg6rSA66CoIOuzgOyImCDshKDslrhcbmxldCBzZXNzaW9uQ29udGV4dCA9ICcnXG5sZXQgbG9jYWxTZXNzaW9uRGF0YSA9ICcnXG5cbi8vIOyeheugpSDrsI8g7IOB7YOcIOq0gOugqCDrs4DsiJhcbmNvbnN0IHJlcXVpcmVkUm9sZSA9ICdhZG1pbicgLy/tmITsnqwgcm9sZeydtCBhZG1pbuyduCDqsr3smrDsl5Drp4wg66Gc6re47J24IO2bhCDqsIHsooUg66mU64m0IOyCrOyaqe2VmOuPhOuhnS4uLlxuY29uc3QgdXNlckRhdGEgPSByZWYoeyBxdWVyeTogJycsIHBhc3N3b3JkOiAnJyB9KVxuY29uc3QgaXNSb290VXNlciA9IHJlZihmYWxzZSlcbmNvbnN0IG1lc3NhZ2UgPSByZWYoJycpXG5cbi8vIOuyhO2KvCDslaHshZgg7ZW465Ok65+sXG5jb25zdCBoYW5kbGVOYXZpZ2F0ZSA9IChhY3Rpb24sIHRhYikgPT4ge1xuICBuYXZpZ2F0ZShyb3V0ZXIsIHNlc3Npb25Db250ZXh0LCBhY3Rpb24sIHsgdGFiIH0pXG59XG5cbi8vIOuhnOq3uOyduCDsmpTssq0sIO2YhOyerCDsmpTqtazrkJjripQgcm9sZShyZXF1aXJlZFJvbGUp6rO8IOyCrOyaqeyekCBEQuydmCByb2xl6rO8IOu5hOq1kO2VmOyXrCDqtoztlZwg7LK07YGsLCDqtoztlZzsnbQg7J6I64qUIOqyveyasCBoZWFkZXLsl5DshJwg7Yag7YGwIOy2lOy2nO2VmOyXrCBsb2NhbOyXkCDsoIDsnqVcbmNvbnN0IGhhbmRsZVN1Ym1pdCA9IGFzeW5jICgpID0+IHtcbiAgaWYgKCF2YWxpZGF0ZUlucHV0KCkpIHtcbiAgICByZXR1cm5cbiAgfVxuICAvLyBmZXRjaOulvCDsgqzsmqntlZjsl6wgUE9TVCDsmpTssq3snYQg67O064K064qUIOy9lOuTnFxuICB0cnkge1xuICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2goQVBJcy5MT0dJTiwge1xuICAgICAgbWV0aG9kOiAnUE9TVCcsXG4gICAgICBoZWFkZXJzOiB7XG4gICAgICAgICdDb250ZW50LVR5cGUnOiAnYXBwbGljYXRpb24veC13d3ctZm9ybS11cmxlbmNvZGVkJywgLy8gbG9naW4sIHJlZ2lzdGVy64qUIHVybGVuY29kZWTroZwg67O064OEXG4gICAgICB9LFxuICAgICAgY3JlZGVudGlhbHM6ICdpbmNsdWRlJywgLy8g7L+g7YKk7JmAIO2VqOq7mCDsmpTssq1cbiAgICAgIGJvZHk6IG5ldyBVUkxTZWFyY2hQYXJhbXMoe1xuICAgICAgICAvLyBVUkxTZWFyY2hQYXJhbXProZwg642w7J207YSw66W8IHVybGVuY29kZWQg7ZiV7Iud7Jy866GcIOuzgO2ZmFxuICAgICAgICB1c2VybmFtZTogdXNlckRhdGEudmFsdWUucXVlcnksIC8vIHNwcmluZyBzZWN1cml0eeyaqSDsgqzsmqnsnpAg7J2066aEICjsgqzsmqnsnpAg7KCE7ZmU67KI7Zi4KVxuICAgICAgICBwYXNzd29yZDogdXNlckRhdGEudmFsdWUucGFzc3dvcmQsIC8vIHNwcmluZyBzZWN1cml0eeyaqSDruYTrsIDrsojtmLhcbiAgICAgIH0pLFxuICAgIH0pXG5cbiAgICBpZiAoIXJlc3BvbnNlLm9rKSB7XG4gICAgICBjb25zdCBlcnJvclJlc3BvbnNlID0gYXdhaXQgcmVzcG9uc2UuanNvbigpXG4gICAgICBoYW5kbGVFcnJvcih7IHJlc3BvbnNlOiB7IGRhdGE6IGVycm9yUmVzcG9uc2UgfSB9KVxuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgY29uc3QgcmVzcG9uc2VEYXRhID0gYXdhaXQgcmVzcG9uc2UuanNvbigpIC8vIOydkeuLtSDrjbDsnbTthLAg7LKY66asXG4gICAgY29uc3Qgcm9sZUluREIgPSByZXNwb25zZURhdGEucm9sZVxuICAgIGNvbnNvbGUubG9nKFxuICAgICAgYO2VhOyalO2VnCDqtoztlZzsnYAocmVxdWlyZWRSb2xlKSA6IGAgK1xuICAgICAgICByZXF1aXJlZFJvbGUgK1xuICAgICAgICAn7J6F64uI64ukLiDtmITsnqwg7IKs7Jqp7J6Q7J2YIOq2jO2VnOydgChSb2xlIGluIERCKSA6JyArXG4gICAgICAgIHJvbGVJbkRCICtcbiAgICAgICAgJ+yeheuLiOuLpC4nLFxuICAgIClcbiAgICBpZiAocmVxdWlyZWRSb2xlID09PSByb2xlSW5EQikge1xuICAgICAgLy8g7J2R64u17JeQ7IScIO2GoO2BsCDstpTstpwsIOy2lOy2nOyLnOyXkOuKlCDshozrrLjsnpDroZwg7LaU7Lac7ZWoXG4gICAgICBjb25zdCBuZXdBY2Nlc3MgPSByZXNwb25zZS5oZWFkZXJzLmdldCgnYXV0aG9yaXphdGlvbicpPy5yZXBsYWNlKCdCZWFyZXIgJywgJycpXG4gICAgICBpZiAobmV3QWNjZXNzKSB7XG4gICAgICAgIHNhdmVTZXNzaW9uRGF0YShzZXNzaW9uQ29udGV4dCwge1xuICAgICAgICAgIGF1dGhUb2tlbjogbmV3QWNjZXNzLFxuICAgICAgICAgIHRlbG5vOiByZXNwb25zZURhdGEudGVsbm8sXG4gICAgICAgICAgcm9sZTogcmVzcG9uc2VEYXRhLnJvbGUsXG4gICAgICAgICAgdXNlcm5hbWU6IHJlc3BvbnNlRGF0YS51c2VybmFtZSxcbiAgICAgICAgfSlcbiAgICAgICAgZW1pdCgndXBkYXRlLXN0YXR1cycsIHtcbiAgICAgICAgICBpc0xvZ2dlZEluOiB0cnVlLFxuICAgICAgICAgIGhhc1NlbGVjdGVkTWF0Y2g6IGZhbHNlLFxuICAgICAgICAgIHVzZXJuYW1lOiByZXNwb25zZURhdGEudXNlcm5hbWUsXG4gICAgICAgIH0pXG4gICAgICAgIGhhbmRsZU5hdmlnYXRlKCdzZWxlY3RWZW51ZScpXG4gICAgICB9IGVsc2Uge1xuICAgICAgICBtZXNzYWdlLnZhbHVlID0gJ+yYpOulmOqwgCDrsJzsg53tlZjsmIDsirXri4jri6QuIOq0gOumrOyekOyXkOqyjCDrrLjsnZjtlZjshLjsmpQuKO2GoO2BsCDrsJzquIkg7Jik66WYKSdcbiAgICAgICAgY2xlYXJTZXNzaW9uQnlDb250ZXh0KHNlc3Npb25Db250ZXh0KVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgbWVzc2FnZS52YWx1ZSA9IGDtmITsnqwg7Iuc7Iqk7YWc7JeQIOq2jO2VnOydtCDsl4bsirXri4jri6QuIGBcbiAgICAgIGNsZWFyU2Vzc2lvbkJ5Q29udGV4dChzZXNzaW9uQ29udGV4dClcbiAgICAgIHJlc2V0TG9naW5TdGF0dXMoKVxuICAgIH1cbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBoYW5kbGVFcnJvcihlcnJvcilcbiAgICByZXNldExvZ2luU3RhdHVzKClcbiAgfVxufVxuXG4vLyDsnoXroKUg6rCSIOycoO2aqOyEsSDqsoDsgqxcbmNvbnN0IHZhbGlkYXRlSW5wdXQgPSAoKSA9PiB7XG4gIGlmICghdXNlckRhdGEudmFsdWUucXVlcnkpIHtcbiAgICBhbGVydCgn7KCE7ZmU67KI7Zi466W8IOyeheugpe2VtCDso7zshLjsmpQuJylcbiAgICByZXR1cm4gZmFsc2VcbiAgfVxuICBpZiAoIXVzZXJEYXRhLnZhbHVlLnF1ZXJ5LnRyaW0oKSkge1xuICAgIGFsZXJ0KCfsoITtmZTrsojtmLjrpbwg7J6F66Cl7ZW0IOyjvOyEuOyalC4nKVxuICAgIHJldHVybiBmYWxzZVxuICB9XG4gIGlmICghdXNlckRhdGEudmFsdWUucGFzc3dvcmQudHJpbSgpKSB7XG4gICAgYWxlcnQoJ+u5hOuwgOuyiO2YuOulvCDsnoXroKXtlbQg7KO87IS47JqULicpXG4gICAgcmV0dXJuIGZhbHNlXG4gIH1cbiAgcmV0dXJuIHRydWVcbn1cblxuLy8g7IS47IWYIOyDge2DnCDstIjquLDtmZRcbmNvbnN0IHJlc2V0TG9naW5TdGF0dXMgPSAoKSA9PiB7XG4gIHVzZXJEYXRhLnZhbHVlLnF1ZXJ5ID0gbG9jYWxTZXNzaW9uRGF0YS50ZWxub1xuICB1c2VyRGF0YS52YWx1ZS5wYXNzd29yZCA9ICcuLi4nXG4gIGVtaXQoJ3VwZGF0ZS1zdGF0dXMnLCB7XG4gICAgaXNMb2dnZWRJbjogZmFsc2UsXG4gICAgaGFzU2VsZWN0ZWRNYXRjaDogZmFsc2UsXG4gICAgdXNlcm5hbWU6ICcgJyxcbiAgfSlcbn1cblxuLy8g66Gc6re47J24IOuQnCDsg4Htg5xcbmNvbnN0IHNldExvZ2dlZEluID0gKCkgPT4ge1xuICBlbWl0KCd1cGRhdGUtc3RhdHVzJywge1xuICAgIGlzTG9nZ2VkSW46IHRydWUsXG4gICAgaGFzU2VsZWN0ZWRNYXRjaDogZmFsc2UsXG4gICAgdXNlcm5hbWU6IGxvY2FsU2Vzc2lvbkRhdGEudXNlcm5hbWUsXG4gIH0pXG59XG5cbi8vIOyYpOulmCDrqZTsi5zsp4Ag7Lac66ClXG5jb25zdCBoYW5kbGVFcnJvciA9IChlcnJvcikgPT4ge1xuICBpZiAoZXJyb3IucmVzcG9uc2UpIHtcbiAgICBjb25zb2xlLmxvZygn7Jik66WYIOuwnOyDnSDrgrTsmqkgOicsIGVycm9yLnJlc3BvbnNlLmRhdGEpXG4gICAgbWVzc2FnZS52YWx1ZSA9IGVycm9yLnJlc3BvbnNlLmRhdGEubWVzc2FnZVxuICB9IGVsc2UgaWYgKGVycm9yLnJlcXVlc3QpIHtcbiAgICBtZXNzYWdlLnZhbHVlID0gbWVzc2FnZUNvbW1vbi5FUlJfTkVUV09SS1xuICB9IGVsc2UgaWYgKGVycm9yLm1lc3NhZ2UgPT09ICdGYWlsZWQgdG8gZmV0Y2gnKSB7XG4gICAgbWVzc2FnZS52YWx1ZSA9IG1lc3NhZ2VDb21tb24uRVJSX05FVFdPUktcbiAgfSBlbHNlIHtcbiAgICBtZXNzYWdlLnZhbHVlID0gbWVzc2FnZUNvbW1vbi5FUlJfRVRDXG4gIH1cbn1cblxuLy8g7J6F66ClIOuzgOqyvSDqsJDsp4BcbmNvbnN0IHJldmFsaWRhdGVVc2VyID0gKCkgPT4ge1xuICAvLyDshLjshZgg642w7J207YSw7JmAIOu5hOq1kOqwgCDtlYTsmpTtlZjrqbQg7Jes6riw7JeQ7IScIOyymOumrFxufVxuXG4vL+yEuOyFmCDrjbDsnbTthLDrpbwg7J296rOgIOuhnOq3uOyduCDsg4Htg5zrpbwg7YyQ64uoLlxub25Nb3VudGVkKGFzeW5jICgpID0+IHtcbiAgc2Vzc2lvbkNvbnRleHQgPSBnZXRTZXNzaW9uQ29udGV4dCgpXG4gIGxvY2FsU2Vzc2lvbkRhdGEgPSBmZXRjaFNlc3Npb25EYXRhKHNlc3Npb25Db250ZXh0LCBbJ2F1dGhUb2tlbicsICd0ZWxubycsICd1c2VybmFtZScsICd2ZW51ZUNkJ10pXG4gIGlmIChsb2NhbFNlc3Npb25EYXRhLnRlbG5vKSB7XG4gICAgdXNlckRhdGEudmFsdWUucXVlcnkgPSBsb2NhbFNlc3Npb25EYXRhLnRlbG5vXG4gICAgdXNlckRhdGEudmFsdWUucGFzc3dvcmQgPSAnJ1xuICAgIGlmIChsb2NhbFNlc3Npb25EYXRhLmF1dGhUb2tlbikge1xuICAgICAgbWVzc2FnZS52YWx1ZSA9IGAke2xvY2FsU2Vzc2lvbkRhdGEudXNlcm5hbWV964uY7J2AIOuhnOq3uOyduCDrkJjslrQg7J6I7Iq164uI64ukLmBcbiAgICAgIHNldExvZ2dlZEluKClcbiAgICB9IGVsc2Uge1xuICAgICAgcmVzZXRMb2dpblN0YXR1cygpXG4gICAgICBtZXNzYWdlLnZhbHVlID0gYO2GoO2BsOydtCDsl4bsirXri4jri6QuIOuhnOq3uOyduCDtlbTso7zshLjsmpQuYFxuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBtZXNzYWdlLnZhbHVlID0gJ+uhnOq3uOyduO2VtCDso7zshLjsmpQuJ1xuICAgIHJlc2V0TG9naW5TdGF0dXMoKVxuICB9XG4gIGlzUm9vdFVzZXIudmFsdWUgPSBmYWxzZSAvL+uqqOuToCDsgqzsmqnsnpAg6re466O57J20IO2ajOybkOqwgOyehSDqsIDriqXtlZjrj4TroZ1cbiAgLy8gaXNSb290VXNlci52YWx1ZSA9IHNlc3Npb25Db250ZXh0ID09PSBcImFkbWluXCI7IC8vIGFkbWlu7J2AIO2ajOybkOqwgOyehSDrqZTribQgZGlhYmxl7ZWY6rOg7J6QIO2VoCDrlYxcbn0pXG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbi5xLXRvb2xiYXItdGl0bGUge1xuICBmbGV4LWdyb3c6IDE7XG59XG48L3N0eWxlPlxuIl0sIm5hbWVzIjpbIl9jcmVhdGVCbG9jayIsIl93aXRoQ3R4IiwiX2NyZWF0ZVZOb2RlIiwiX2NyZWF0ZUVsZW1lbnRWTm9kZSIsIl9vcGVuQmxvY2siLCJfY3JlYXRlVGV4dFZOb2RlIiwiX3RvRGlzcGxheVN0cmluZyIsIl9jcmVhdGVDb21tZW50Vk5vZGUiXSwibWFwcGluZ3MiOiI7OztBQW1FQSxNQUFNLGVBQWU7Ozs7OztBQVJyQixVQUFNLFNBQVMsVUFBUztBQUN4QixVQUFNLE9BQU87QUFHYixRQUFJLGlCQUFpQjtBQUNyQixRQUFJLG1CQUFtQjtBQUl2QixVQUFNLFdBQVcsSUFBSSxFQUFFLE9BQU8sSUFBSSxVQUFVLEdBQUksQ0FBQTtBQUNoRCxVQUFNLGFBQWEsSUFBSSxLQUFLO0FBQzVCLFVBQU0sVUFBVSxJQUFJLEVBQUU7QUFHdEIsVUFBTSxpQkFBaUIsQ0FBQyxRQUFRLFFBQVE7QUFDdEMsZUFBUyxRQUFRLGdCQUFnQixRQUFRLEVBQUUsSUFBSyxDQUFBO0FBQUEsSUFDbEQ7QUFHQSxVQUFNLGVBQWUsWUFBWTtBQUMvQixVQUFJLENBQUMsY0FBYSxHQUFJO0FBQ3BCO0FBQUEsTUFDSjtBQUVFLFVBQUk7QUFDRixjQUFNLFdBQVcsTUFBTSxNQUFNLEtBQUssT0FBTztBQUFBLFVBQ3ZDLFFBQVE7QUFBQSxVQUNSLFNBQVM7QUFBQSxZQUNQLGdCQUFnQjtBQUFBO0FBQUEsVUFDakI7QUFBQSxVQUNELGFBQWE7QUFBQTtBQUFBLFVBQ2IsTUFBTSxJQUFJLGdCQUFnQjtBQUFBO0FBQUEsWUFFeEIsVUFBVSxTQUFTLE1BQU07QUFBQTtBQUFBLFlBQ3pCLFVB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
