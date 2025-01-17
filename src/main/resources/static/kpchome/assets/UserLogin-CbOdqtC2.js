import { _ as _export_sfc, Z as useRouter, r as ref, F as onMounted, X as openBlock, Y as createBlock, a1 as withCtx, ab as QCard, a3 as createVNode, a9 as createBaseVNode, aa as QCardSection, ac as QInput, a4 as QBtn, a5 as createTextVNode, a7 as toDisplayString, a8 as createCommentVNode, ad as QCardActions } from "./index-BDpuLcRE.js";
import { Q as QForm } from "./QForm-CULsIRXn.js";
import { g as getSessionContext, f as fetchSessionData, A as APIs, m as messageCommon, a as saveSessionData, c as clearSessionByContext, Q as QBanner } from "./messageCommon-D4ycVDy2.js";
import { n as navigate } from "./navigate-c_dnOBxK.js";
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
        const refresh = responseData.refreshToken;
        console.log("현재 사용자의 권한은 :" + roleInDB + "입니다.");
        message.value = `${responseData.username}님은 로그인 상태입니다.`;
        const newAccess = response.headers.get("authorization")?.replace("Bearer ", "");
        if (newAccess) {
          saveSessionData(sessionContext, {
            authToken: newAccess,
            telno: responseData.telno,
            role: responseData.role,
            username: responseData.username,
            refresh
          });
          emit("update-status", {
            isLoggedIn: true,
            username: responseData.username
          });
        } else {
          message.value = "오류가 발생하였습니다. 관리자에게 문의하세요.(토큰 발급 오류)";
          clearSessionByContext(sessionContext);
          return;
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
      localSessionData = fetchSessionData(sessionContext, ["authToken", "telno", "username"]);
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
    }, userData, isRootUser, message, handleNavigate, handleSubmit, validateInput, resetLoginStatus, setLoggedIn, handleError, revalidateUser, ref, onMounted, get useRouter() {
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
      _cache[6] || (_cache[6] = createTextVNode("   ")),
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
const UserLogin = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-e4b49cc8"], ["__file", "UserLogin.vue"]]);
export {
  UserLogin as default
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiVXNlckxvZ2luLUNiT2RxdEMyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9Vc2VyTG9naW4udnVlIl0sInNvdXJjZXNDb250ZW50IjpbIjx0ZW1wbGF0ZT5cbiAgPCEtLSDroZzqt7jsnbgg7Lm065OcIOy7tO2PrOuEjO2KuCAtLT5cbiAgPHEtY2FyZCBjbGFzcz1cInEtcGEtbWRcIj5cbiAgICA8IS0tIOygnOuqqSDshLnshZggLS0+XG4gICAgPHEtY2FyZC1zZWN0aW9uPlxuICAgICAgPGRpdiBjbGFzcz1cInRleHQtY2VudGVyXCI+66Gc6re47J24PC9kaXY+XG4gICAgPC9xLWNhcmQtc2VjdGlvbj5cblxuICAgIDwhLS0g7J6F66ClIO2PvCDshLnshZggLS0+XG4gICAgPHEtY2FyZC1zZWN0aW9uPlxuICAgICAgPHEtZm9ybSBjbGFzcz1cInEtZ3V0dGVyLW1kXCI+XG4gICAgICAgIDwhLS0g7KCE7ZmU67KI7Zi4IOyeheugpSDtlYTrk5wgLS0+XG4gICAgICAgIDxxLWlucHV0XG4gICAgICAgICAgdi1tb2RlbD1cInVzZXJEYXRhLnF1ZXJ5XCJcbiAgICAgICAgICBsYWJlbD1cIuyghO2ZlOuyiO2YuFwiXG4gICAgICAgICAgaGludD1cIuyghO2ZlOuyiO2YuCAxMeyekOumrFwiXG4gICAgICAgICAgZmlsbGVkXG4gICAgICAgICAgdHlwZT1cInRlbFwiXG4gICAgICAgICAgbWF4bGVuZ3RoPVwiMTFcIlxuICAgICAgICAgIG1pbmxlbmd0aD1cIjExXCJcbiAgICAgICAgICBAdXBkYXRlOm1vZGVsLXZhbHVlPVwicmV2YWxpZGF0ZVVzZXJcIlxuICAgICAgICAvPlxuICAgICAgICA8IS0tIOyVlO2YuCDsnoXroKUg7ZWE65OcIC0tPlxuICAgICAgICA8cS1pbnB1dFxuICAgICAgICAgIHYtbW9kZWw9XCJ1c2VyRGF0YS5wYXNzd29yZFwiXG4gICAgICAgICAgbGFiZWw9XCLslZTtmLhcIlxuICAgICAgICAgIHR5cGU9XCJwYXNzd29yZFwiXG4gICAgICAgICAgaGludD1cIuu5hOuwgOuyiO2YuOulvCDsnoXroKXtlZjshLjsmpRcIlxuICAgICAgICAgIGZpbGxlZFxuICAgICAgICAgIEB1cGRhdGU6bW9kZWwtdmFsdWU9XCJyZXZhbGlkYXRlVXNlclwiXG4gICAgICAgIC8+XG4gICAgICA8L3EtZm9ybT5cbiAgICA8L3EtY2FyZC1zZWN0aW9uPlxuXG4gICAgPCEtLSDroZzqt7jsnbgg67KE7Yq8IC0tPlxuICAgIDxxLWJ0biBAY2xpY2s9XCJoYW5kbGVTdWJtaXRcIiB0eXBlPVwic3VibWl0XCIgbGFiZWw9XCLroZzqt7jsnbhcIiBjb2xvcj1cInByaW1hcnlcIiAvPiZuYnNwOyZuYnNwO1xuXG4gICAgPCEtLSDrqZTsi5zsp4Ag7ZGc7IucIOyEueyFmCAtLT5cbiAgICA8cS1jYXJkLXNlY3Rpb24gdi1pZj1cIm1lc3NhZ2VcIj5cbiAgICAgIDxxLWJhbm5lciB0eXBlPVwid2FybmluZ1wiPnt7IG1lc3NhZ2UgfX08L3EtYmFubmVyPlxuICAgIDwvcS1jYXJkLXNlY3Rpb24+XG5cbiAgICA8IS0tIOy2lOqwgCDslaHshZgg67KE7Yq8IOyEueyFmCAtLT5cbiAgICA8cS1jYXJkLWFjdGlvbnMgYWxpZ249XCJhcm91bmRcIj5cbiAgICAgIDwhLS0g67mE67CA67KI7Zi4IOywvuq4sCDrsoTtirwgLS0+XG4gICAgICA8cS1idG5cbiAgICAgICAgbGFiZWw9XCLruYTrsIDrsojtmLgg7LC+6riwXCJcbiAgICAgICAgQGNsaWNrPVwiaGFuZGxlTmF2aWdhdGUoJ2NoYW5nZVBhc3N3b3JkJywgMSlcIlxuICAgICAgICBmbGF0XG4gICAgICAgIGNvbG9yPVwic3RhbmRhcmRcIlxuICAgICAgLz5cbiAgICAgIDwhLS0g67mE67CA67KI7Zi4IOuzgOqyvSDrsoTtirwgLS0+XG4gICAgICA8cS1idG4gbGFiZWw9XCLruYTrsIDrsojtmLgg67OA6rK9XCIgQGNsaWNrPVwiaGFuZGxlTmF2aWdhdGUoJ2NoYW5nZVBhc3N3b3JkJywgMilcIiBmbGF0IC8+XG4gICAgICA8IS0tIO2ajOybkOqwgOyehSDrsoTtirwgLS0+XG4gICAgICA8cS1idG4gdi1pZj1cIiFpc1Jvb3RVc2VyXCIgbGFiZWw9XCLtmozsm5DqsIDsnoVcIiBAY2xpY2s9XCJoYW5kbGVOYXZpZ2F0ZSgncmVnaXN0ZXJVc2VyJylcIiBmbGF0IC8+XG4gICAgPC9xLWNhcmQtYWN0aW9ucz5cbiAgPC9xLWNhcmQ+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwPlxuaW1wb3J0IHsgcmVmLCBvbk1vdW50ZWQsIGRlZmluZUVtaXRzIH0gZnJvbSAndnVlJ1xuaW1wb3J0IHsgdXNlUm91dGVyIH0gZnJvbSAndnVlLXJvdXRlcidcbmltcG9ydCB7IEFQSXMgfSBmcm9tICcuLi91dGlscy9BUElzJ1xuaW1wb3J0IHsgbWVzc2FnZUNvbW1vbiB9IGZyb20gJy4uL3V0aWxzL21lc3NhZ2VDb21tb24nXG5pbXBvcnQge1xuICBnZXRTZXNzaW9uQ29udGV4dCxcbiAgZmV0Y2hTZXNzaW9uRGF0YSxcbiAgc2F2ZVNlc3Npb25EYXRhLFxuICBjbGVhclNlc3Npb25CeUNvbnRleHQsXG59IGZyb20gJy4uL3V0aWxzL3Nlc3Npb25GdW5jdGlvbnMnXG5pbXBvcnQgeyBuYXZpZ2F0ZSB9IGZyb20gJy4uL3V0aWxzL25hdmlnYXRlJ1xuXG5jb25zdCByb3V0ZXIgPSB1c2VSb3V0ZXIoKVxuY29uc3QgZW1pdCA9IGRlZmluZUVtaXRzKFsndXBkYXRlLXN0YXR1cyddKVxuXG4vLyDshLjshZgg6rSA66CoIOuzgOyImCDshKDslrhcbmxldCBzZXNzaW9uQ29udGV4dCA9ICcnXG5sZXQgbG9jYWxTZXNzaW9uRGF0YSA9ICcnXG5cbi8vIOyeheugpSDrsI8g7IOB7YOcIOq0gOugqCDrs4DsiJhcbi8vIGNvbnN0IHJlcXVpcmVkUm9sZSA9ICdhZG1pbicgLy/tmITsnqwgcm9sZeydtCBhZG1pbuyduCDqsr3smrDsl5Drp4wg66Gc6re47J24IO2bhCDqsIHsooUg66mU64m0IOyCrOyaqe2VmOuPhOuhnS4uLlxuY29uc3QgdXNlckRhdGEgPSByZWYoeyBxdWVyeTogJycsIHBhc3N3b3JkOiAnJyB9KVxuY29uc3QgaXNSb290VXNlciA9IHJlZihmYWxzZSlcbmNvbnN0IG1lc3NhZ2UgPSByZWYoJycpXG5cbi8vIOuyhO2KvCDslaHshZgg7ZW465Ok65+sXG5jb25zdCBoYW5kbGVOYXZpZ2F0ZSA9IChhY3Rpb24sIHRhYikgPT4ge1xuICBuYXZpZ2F0ZShyb3V0ZXIsIHNlc3Npb25Db250ZXh0LCBhY3Rpb24sIHsgdGFiIH0pXG59XG5cbi8vIOuhnOq3uOyduCDsmpTssq0sIO2YhOyerCDsmpTqtazrkJjripQgcm9sZShyZXF1aXJlZFJvbGUp6rO8IOyCrOyaqeyekCBEQuydmCByb2xl6rO8IOu5hOq1kO2VmOyXrCDqtoztlZwg7LK07YGsLCDqtoztlZzsnbQg7J6I64qUIOqyveyasCBoZWFkZXLsl5DshJwg7Yag7YGwIOy2lOy2nO2VmOyXrCBsb2NhbOyXkCDsoIDsnqVcbmNvbnN0IGhhbmRsZVN1Ym1pdCA9IGFzeW5jICgpID0+IHtcbiAgaWYgKCF2YWxpZGF0ZUlucHV0KCkpIHtcbiAgICByZXR1cm5cbiAgfVxuICAvLyBmZXRjaOulvCDsgqzsmqntlZjsl6wgUE9TVCDsmpTssq3snYQg67O064K064qUIOy9lOuTnFxuICB0cnkge1xuICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2goQVBJcy5MT0dJTiwge1xuICAgICAgbWV0aG9kOiAnUE9TVCcsXG4gICAgICBoZWFkZXJzOiB7XG4gICAgICAgICdDb250ZW50LVR5cGUnOiAnYXBwbGljYXRpb24veC13d3ctZm9ybS11cmxlbmNvZGVkJywgLy8gbG9naW4sIHJlZ2lzdGVy64qUIHVybGVuY29kZWTroZwg67O064OEXG4gICAgICB9LFxuICAgICAgY3JlZGVudGlhbHM6ICdpbmNsdWRlJywgLy8g7L+g7YKk7JmAIO2VqOq7mCDsmpTssq1cbiAgICAgIGJvZHk6IG5ldyBVUkxTZWFyY2hQYXJhbXMoe1xuICAgICAgICAvLyBVUkxTZWFyY2hQYXJhbXProZwg642w7J207YSw66W8IHVybGVuY29kZWQg7ZiV7Iud7Jy866GcIOuzgO2ZmFxuICAgICAgICB1c2VybmFtZTogdXNlckRhdGEudmFsdWUucXVlcnksIC8vIHNwcmluZyBzZWN1cml0eeyaqSDsgqzsmqnsnpAg7J2066aEICjsgqzsmqnsnpAg7KCE7ZmU67KI7Zi4KVxuICAgICAgICBwYXNzd29yZDogdXNlckRhdGEudmFsdWUucGFzc3dvcmQsIC8vIHNwcmluZyBzZWN1cml0eeyaqSDruYTrsIDrsojtmLhcbiAgICAgIH0pLFxuICAgIH0pXG5cbiAgICBpZiAoIXJlc3BvbnNlLm9rKSB7XG4gICAgICBjb25zdCBlcnJvclJlc3BvbnNlID0gYXdhaXQgcmVzcG9uc2UuanNvbigpXG4gICAgICBoYW5kbGVFcnJvcih7IHJlc3BvbnNlOiB7IGRhdGE6IGVycm9yUmVzcG9uc2UgfSB9KVxuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgY29uc3QgcmVzcG9uc2VEYXRhID0gYXdhaXQgcmVzcG9uc2UuanNvbigpIC8vIOydkeuLtSDrjbDsnbTthLAg7LKY66asXG4gICAgY29uc3Qgcm9sZUluREIgPSByZXNwb25zZURhdGEucm9sZVxuICAgIGNvbnN0IHJlZnJlc2ggPSByZXNwb25zZURhdGEucmVmcmVzaFRva2VuXG4gICAgY29uc29sZS5sb2coJ+2YhOyerCDsgqzsmqnsnpDsnZgg6raM7ZWc7J2AIDonICsgcm9sZUluREIgKyAn7J6F64uI64ukLicpXG4gICAgbWVzc2FnZS52YWx1ZSA9IGAke3Jlc3BvbnNlRGF0YS51c2VybmFtZX3ri5jsnYAg66Gc6re47J24IOyDge2DnOyeheuLiOuLpC5gXG4gICAgLy8g7J2R64u17JeQ7IScIO2GoO2BsCDstpTstpwsIOy2lOy2nOyLnOyXkOuKlCDshozrrLjsnpDroZwg7LaU7Lac7ZWoXG4gICAgY29uc3QgbmV3QWNjZXNzID0gcmVzcG9uc2UuaGVhZGVycy5nZXQoJ2F1dGhvcml6YXRpb24nKT8ucmVwbGFjZSgnQmVhcmVyICcsICcnKVxuICAgIGlmIChuZXdBY2Nlc3MpIHtcbiAgICAgIHNhdmVTZXNzaW9uRGF0YShzZXNzaW9uQ29udGV4dCwge1xuICAgICAgICBhdXRoVG9rZW46IG5ld0FjY2VzcyxcbiAgICAgICAgdGVsbm86IHJlc3BvbnNlRGF0YS50ZWxubyxcbiAgICAgICAgcm9sZTogcmVzcG9uc2VEYXRhLnJvbGUsXG4gICAgICAgIHVzZXJuYW1lOiByZXNwb25zZURhdGEudXNlcm5hbWUsXG4gICAgICAgIHJlZnJlc2g6IHJlZnJlc2gsXG4gICAgICB9KVxuICAgICAgZW1pdCgndXBkYXRlLXN0YXR1cycsIHtcbiAgICAgICAgaXNMb2dnZWRJbjogdHJ1ZSxcbiAgICAgICAgdXNlcm5hbWU6IHJlc3BvbnNlRGF0YS51c2VybmFtZSxcbiAgICAgIH0pXG4gICAgfSBlbHNlIHtcbiAgICAgIG1lc3NhZ2UudmFsdWUgPSAn7Jik66WY6rCAIOuwnOyDne2VmOyYgOyKteuLiOuLpC4g6rSA66as7J6Q7JeQ6rKMIOusuOydmO2VmOyEuOyalC4o7Yag7YGwIOuwnOq4iSDsmKTrpZgpJ1xuICAgICAgY2xlYXJTZXNzaW9uQnlDb250ZXh0KHNlc3Npb25Db250ZXh0KVxuICAgICAgcmV0dXJuXG4gICAgfVxuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGhhbmRsZUVycm9yKGVycm9yKVxuICAgIHJlc2V0TG9naW5TdGF0dXMoKVxuICB9XG59XG5cbi8vIOyeheugpSDqsJIg7Jyg7Zqo7ISxIOqygOyCrFxuY29uc3QgdmFsaWRhdGVJbnB1dCA9ICgpID0+IHtcbiAgaWYgKCF1c2VyRGF0YS52YWx1ZS5xdWVyeSkge1xuICAgIGFsZXJ0KCfsoITtmZTrsojtmLjrpbwg7J6F66Cl7ZW0IOyjvOyEuOyalC4nKVxuICAgIHJldHVybiBmYWxzZVxuICB9XG4gIGlmICghdXNlckRhdGEudmFsdWUucXVlcnkudHJpbSgpKSB7XG4gICAgYWxlcnQoJ+yghO2ZlOuyiO2YuOulvCDsnoXroKXtlbQg7KO87IS47JqULicpXG4gICAgcmV0dXJuIGZhbHNlXG4gIH1cbiAgaWYgKCF1c2VyRGF0YS52YWx1ZS5wYXNzd29yZC50cmltKCkpIHtcbiAgICBhbGVydCgn67mE67CA67KI7Zi466W8IOyeheugpe2VtCDso7zshLjsmpQuJylcbiAgICByZXR1cm4gZmFsc2VcbiAgfVxuICByZXR1cm4gdHJ1ZVxufVxuXG4vLyDshLjshZgg7IOB7YOcIOy0iOq4sO2ZlFxuY29uc3QgcmVzZXRMb2dpblN0YXR1cyA9ICgpID0+IHtcbiAgdXNlckRhdGEudmFsdWUucXVlcnkgPSBsb2NhbFNlc3Npb25EYXRhLnRlbG5vXG4gIHVzZXJEYXRhLnZhbHVlLnBhc3N3b3JkID0gJy4uLidcbiAgZW1pdCgndXBkYXRlLXN0YXR1cycsIHtcbiAgICBpc0xvZ2dlZEluOiBmYWxzZSxcbiAgICBoYXNTZWxlY3RlZE1hdGNoOiBmYWxzZSxcbiAgICB1c2VybmFtZTogJyAnLFxuICB9KVxufVxuXG4vLyDroZzqt7jsnbgg65CcIOyDge2DnFxuY29uc3Qgc2V0TG9nZ2VkSW4gPSAoKSA9PiB7XG4gIGVtaXQoJ3VwZGF0ZS1zdGF0dXMnLCB7XG4gICAgaXNMb2dnZWRJbjogdHJ1ZSxcbiAgICBoYXNTZWxlY3RlZE1hdGNoOiBmYWxzZSxcbiAgICB1c2VybmFtZTogbG9jYWxTZXNzaW9uRGF0YS51c2VybmFtZSxcbiAgfSlcbn1cblxuLy8g7Jik66WYIOuplOyLnOyngCDstpzroKVcbmNvbnN0IGhhbmRsZUVycm9yID0gKGVycm9yKSA9PiB7XG4gIGlmIChlcnJvci5yZXNwb25zZSkge1xuICAgIGNvbnNvbGUubG9nKCfsmKTrpZgg67Cc7IOdIOuCtOyaqSA6JywgZXJyb3IucmVzcG9uc2UuZGF0YSlcbiAgICBtZXNzYWdlLnZhbHVlID0gZXJyb3IucmVzcG9uc2UuZGF0YS5tZXNzYWdlXG4gIH0gZWxzZSBpZiAoZXJyb3IucmVxdWVzdCkge1xuICAgIG1lc3NhZ2UudmFsdWUgPSBtZXNzYWdlQ29tbW9uLkVSUl9ORVRXT1JLXG4gIH0gZWxzZSBpZiAoZXJyb3IubWVzc2FnZSA9PT0gJ0ZhaWxlZCB0byBmZXRjaCcpIHtcbiAgICBtZXNzYWdlLnZhbHVlID0gbWVzc2FnZUNvbW1vbi5FUlJfTkVUV09SS1xuICB9IGVsc2Uge1xuICAgIG1lc3NhZ2UudmFsdWUgPSBtZXNzYWdlQ29tbW9uLkVSUl9FVENcbiAgfVxufVxuXG4vLyDsnoXroKUg67OA6rK9IOqwkOyngFxuY29uc3QgcmV2YWxpZGF0ZVVzZXIgPSAoKSA9PiB7XG4gIC8vIOyEuOyFmCDrjbDsnbTthLDsmYAg67mE6rWQ6rCAIO2VhOyalO2VmOuptCDsl6zquLDsl5DshJwg7LKY66asXG59XG5cbi8v7IS47IWYIOuNsOydtO2EsOulvCDsnb3qs6Ag66Gc6re47J24IOyDge2DnOulvCDtjJDri6guXG5vbk1vdW50ZWQoYXN5bmMgKCkgPT4ge1xuICBzZXNzaW9uQ29udGV4dCA9IGdldFNlc3Npb25Db250ZXh0KClcbiAgbG9jYWxTZXNzaW9uRGF0YSA9IGZldGNoU2Vzc2lvbkRhdGEoc2Vzc2lvbkNvbnRleHQsIFsnYXV0aFRva2VuJywgJ3RlbG5vJywgJ3VzZXJuYW1lJ10pXG4gIGlmIChsb2NhbFNlc3Npb25EYXRhLnRlbG5vKSB7XG4gICAgdXNlckRhdGEudmFsdWUucXVlcnkgPSBsb2NhbFNlc3Npb25EYXRhLnRlbG5vXG4gICAgdXNlckRhdGEudmFsdWUucGFzc3dvcmQgPSAnJ1xuICAgIGlmIChsb2NhbFNlc3Npb25EYXRhLmF1dGhUb2tlbikge1xuICAgICAgbWVzc2FnZS52YWx1ZSA9IGAke2xvY2FsU2Vzc2lvbkRhdGEudXNlcm5hbWV964uY7J2AIOuhnOq3uOyduCDrkJjslrQg7J6I7Iq164uI64ukLmBcbiAgICAgIHNldExvZ2dlZEluKClcbiAgICB9IGVsc2Uge1xuICAgICAgcmVzZXRMb2dpblN0YXR1cygpXG4gICAgICBtZXNzYWdlLnZhbHVlID0gYO2GoO2BsOydtCDsl4bsirXri4jri6QuIOuhnOq3uOyduCDtlbTso7zshLjsmpQuYFxuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBtZXNzYWdlLnZhbHVlID0gJ+uhnOq3uOyduO2VtCDso7zshLjsmpQuJ1xuICAgIHJlc2V0TG9naW5TdGF0dXMoKVxuICB9XG4gIGlzUm9vdFVzZXIudmFsdWUgPSBmYWxzZSAvL+uqqOuToCDsgqzsmqnsnpAg6re466O57J20IO2ajOybkOqwgOyehSDqsIDriqXtlZjrj4TroZ1cbiAgLy8gaXNSb290VXNlci52YWx1ZSA9IHNlc3Npb25Db250ZXh0ID09PSBcImFkbWluXCI7IC8vIGFkbWlu7J2AIO2ajOybkOqwgOyehSDrqZTribQgZGlhYmxl7ZWY6rOg7J6QIO2VoCDrlYxcbn0pXG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbi5xLXRvb2xiYXItdGl0bGUge1xuICBmbGV4LWdyb3c6IDE7XG59XG48L3N0eWxlPlxuIl0sIm5hbWVzIjpbIl9jcmVhdGVCbG9jayIsIl93aXRoQ3R4IiwiX2NyZWF0ZVZOb2RlIiwiX2NyZWF0ZUVsZW1lbnRWTm9kZSIsIl9jcmVhdGVUZXh0Vk5vZGUiLCJfb3BlbkJsb2NrIiwiX3RvRGlzcGxheVN0cmluZyIsIl9jcmVhdGVDb21tZW50Vk5vZGUiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7OztBQXdFQSxVQUFNLFNBQVMsVUFBUztBQUN4QixVQUFNLE9BQU87QUFHYixRQUFJLGlCQUFpQjtBQUNyQixRQUFJLG1CQUFtQjtBQUl2QixVQUFNLFdBQVcsSUFBSSxFQUFFLE9BQU8sSUFBSSxVQUFVLEdBQUksQ0FBQTtBQUNoRCxVQUFNLGFBQWEsSUFBSSxLQUFLO0FBQzVCLFVBQU0sVUFBVSxJQUFJLEVBQUU7QUFHdEIsVUFBTSxpQkFBaUIsQ0FBQyxRQUFRLFFBQVE7QUFDdEMsZUFBUyxRQUFRLGdCQUFnQixRQUFRLEVBQUUsSUFBSyxDQUFBO0FBQUEsSUFDbEQ7QUFHQSxVQUFNLGVBQWUsWUFBWTtBQUMvQixVQUFJLENBQUMsY0FBYSxHQUFJO0FBQ3BCO0FBQUEsTUFDSjtBQUVFLFVBQUk7QUFDRixjQUFNLFdBQVcsTUFBTSxNQUFNLEtBQUssT0FBTztBQUFBLFVBQ3ZDLFFBQVE7QUFBQSxVQUNSLFNBQVM7QUFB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
