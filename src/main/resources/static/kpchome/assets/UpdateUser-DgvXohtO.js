import { _ as _export_sfc, Z as useRouter, r as ref, F as onMounted, X as openBlock, Y as createBlock, a1 as withCtx, ab as QCard, a2 as Dialog, a9 as createBaseVNode, a3 as createVNode, ac as QInput, a4 as QBtn, ae as withModifiers, a5 as createTextVNode, a7 as toDisplayString, a8 as createCommentVNode } from "./index-BDpuLcRE.js";
import { Q as QForm } from "./QForm-CULsIRXn.js";
import { g as getSessionContext, f as fetchSessionData, A as APIs, m as messageCommon, Q as QBanner } from "./messageCommon-D4ycVDy2.js";
import { v as validateEmail, Q as QSelect } from "./validateEmail-CJpw4psg.js";
import { c as customFetch } from "./customFetch-BI4XStSq.js";
import { n as navigate } from "./navigate-c_dnOBxK.js";
import "./selection-C-qCzYO_.js";
const _sfc_main = {
  __name: "UpdateUser",
  setup(__props, { expose: __expose }) {
    __expose();
    let sessionContext = getSessionContext();
    const localSessionData = fetchSessionData(sessionContext, ["telno"]);
    const router = useRouter();
    const searchQuery = ref("");
    const password = ref("");
    const updateMode = ref(false);
    const isValidEmail = ref(false);
    const userData = ref(null);
    const passwordMsg = ref("");
    const message = ref("");
    const roleOptions = [
      { label: "총괄 관리자", value: "admin" },
      { label: "대회 운영자", value: "adminm" },
      { label: "일반 사용자", value: "user" }
    ];
    const handleSearch = async () => {
      try {
        const response = await customFetch(APIs.GET_USER_WITH_PASSWORD, {
          method: "POST",
          body: JSON.stringify({
            query: searchQuery.value,
            password: password.value,
            queryType: "telno"
          })
        });
        userData.value = await response.json();
        const roleOption = roleOptions.find((option) => option.value === userData.value.role);
        userData.value.roleName = roleOption ? roleOption.label : " ";
        passwordMsg.value = "";
        updateMode.value = true;
        message.value = "사용자 정보가 조회되었습니다.";
      } catch (error) {
        handleError(error);
        return;
      }
    };
    const handleUpdate = async () => {
      const emailValidateionResult = await validateInput(userData);
      if (!emailValidateionResult) {
        return;
      }
      const bodyData = {
        ...userData.value,
        role: userData.value.roleName.value
      };
      console.log("Sending bodyData:", bodyData);
      try {
        const response = await customFetch(APIs.UPDATE_USER, {
          method: "POST",
          body: JSON.stringify(bodyData)
        });
        const responseData = await response.json();
        message.value = await responseData.message;
      } catch (error) {
        handleError(error);
        return;
      }
    };
    const handleEmailChange = async () => {
      isValidEmail.value = false;
    };
    const validateInput = async (userData2) => {
      const { username, email, postcode } = userData2.value;
      if (!username || username.trim() === "") {
        alert("사용자 이름을 입력해 주세요.");
        return false;
      }
      if (!email || email.trim() === "") {
        alert("이메일을 입력해 주세요.");
        return false;
      }
      const result = await validateEmail(userData2.value.email, userData2.value.telno);
      if (!result.success) {
        alert(result.message);
        return false;
      }
      if (postcode && postcode.trim() !== "") {
        const postcodePattern = /^\d{5}$/;
        if (!postcodePattern.test(postcode)) {
          alert("우편번호는 5자리 숫자여야 합니다.");
          return false;
        }
      }
      return true;
    };
    const handleError = (error) => {
      if (error.message === "네트워크 오류 발생") {
        message.value = messageCommon.ERR_NETWORK;
        return;
      }
      if (error.status === 403 || error.status === 401) {
        Dialog.create({
          title: "오류",
          message: "세션이 만료되었거나 권한이 없습니다. \n다시 로그인해 주세요.",
          ok: {
            label: "확인",
            color: "primary"
          },
          persistent: true
        });
        navigate(router, sessionContext, "login");
      } else {
        if (error.data) {
          message.value = error.data.message || messageCommon.ERR_ETC;
        } else {
          message.value = messageCommon.ERR_ETC;
        }
      }
    };
    const handleReset = () => {
      updateMode.value = false;
      message.value = "";
    };
    onMounted(async () => {
      if (localSessionData.telno) {
        searchQuery.value = localSessionData.telno;
      }
      password.value = "   ";
      message.value = "정보 수정을 위해 비밀번호를 다시한번 입력해주세요.";
    });
    const __returned__ = { get sessionContext() {
      return sessionContext;
    }, set sessionContext(v) {
      sessionContext = v;
    }, localSessionData, router, searchQuery, password, updateMode, isValidEmail, userData, passwordMsg, message, roleOptions, handleSearch, handleUpdate, handleEmailChange, validateInput, handleError, handleReset, ref, onMounted, get useRouter() {
      return useRouter;
    }, get customFetch() {
      return customFetch;
    }, get Dialog() {
      return Dialog;
    }, get getSessionContext() {
      return getSessionContext;
    }, get fetchSessionData() {
      return fetchSessionData;
    }, get APIs() {
      return APIs;
    }, get validateEmail() {
      return validateEmail;
    }, get messageCommon() {
      return messageCommon;
    }, get navigate() {
      return navigate;
    } };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createBlock(QCard, { class: "text-center" }, {
    default: withCtx(() => [
      _cache[10] || (_cache[10] = createBaseVNode("h6", null, "사용자 조회 및 수정", -1)),
      createVNode(QForm, {
        onSubmit: withModifiers($setup.handleSearch, ["prevent"])
      }, {
        default: withCtx(() => [
          createVNode(QInput, {
            modelValue: $setup.searchQuery,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.searchQuery = $event),
            label: "전화번호",
            outlined: "",
            readonly: "",
            class: "q-mb-md"
          }, null, 8, ["modelValue"]),
          createVNode(QInput, {
            modelValue: $setup.password,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.password = $event),
            label: "비밀번호",
            placeholder: "비밀번호 입력",
            type: "password",
            outlined: "",
            readonly: $setup.updateMode,
            class: "q-mb-md"
          }, null, 8, ["modelValue", "readonly"]),
          createVNode(QBtn, {
            type: "submit",
            label: "조회",
            color: "primary",
            class: "full-width"
          })
        ]),
        _: 1
      }),
      $setup.message ? (openBlock(), createBlock(QBanner, {
        key: 0,
        type: "info"
      }, {
        default: withCtx(() => [
          createTextVNode(toDisplayString($setup.message), 1)
        ]),
        _: 1
      })) : createCommentVNode("", true),
      _cache[11] || (_cache[11] = createBaseVNode("br", null, null, -1)),
      $setup.updateMode && $setup.userData ? (openBlock(), createBlock(QCard, {
        key: 1,
        class: "q-mt-lg"
      }, {
        default: withCtx(() => [
          createVNode(QForm, {
            onSubmit: withModifiers($setup.handleUpdate, ["prevent"])
          }, {
            default: withCtx(() => [
              createVNode(QInput, {
                modelValue: $setup.userData.username,
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.userData.username = $event),
                label: "사용자 이름",
                placeholder: "사용자 이름 수정",
                outlined: "",
                class: "q-mb-md"
              }, null, 8, ["modelValue"]),
              createVNode(QSelect, {
                modelValue: $setup.userData.roleName,
                "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.userData.roleName = $event),
                label: "사용자 타입",
                filled: "",
                outlined: "",
                options: $setup.roleOptions,
                hint: "사용자 타입을 선택하세요",
                class: "q-mt-md"
              }, null, 8, ["modelValue"]),
              createVNode(QInput, {
                modelValue: $setup.userData.email,
                "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.userData.email = $event),
                label: "이메일",
                placeholder: "이메일 수정",
                outlined: "",
                type: "email",
                class: "q-mb-md",
                onChange: $setup.handleEmailChange
              }, null, 8, ["modelValue"]),
              createVNode(QInput, {
                modelValue: $setup.userData.postcode,
                "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $setup.userData.postcode = $event),
                label: "우편번호",
                placeholder: "우편번호 수정",
                outlined: "",
                minlength: "5",
                maxlength: "5",
                class: "q-mb-md"
              }, null, 8, ["modelValue"]),
              createVNode(QInput, {
                modelValue: $setup.userData.addr1,
                "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => $setup.userData.addr1 = $event),
                label: "주소",
                placeholder: "주소 수정",
                outlined: "",
                class: "q-mb-md"
              }, null, 8, ["modelValue"]),
              createVNode(QInput, {
                modelValue: $setup.userData.addr2,
                "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => $setup.userData.addr2 = $event),
                label: "상세 주소",
                placeholder: "상세 주소 수정",
                outlined: "",
                class: "q-mb-md"
              }, null, 8, ["modelValue"]),
              _cache[8] || (_cache[8] = createBaseVNode("button", {
                push: "",
                color: "white",
                "text-color": "blue-grey-14",
                type: "submit"
              }, "수정 내용 제출", -1)),
              _cache[9] || (_cache[9] = createTextVNode("   ")),
              createBaseVNode("button", {
                type: "reset",
                onClick: $setup.handleReset
              }, "취소")
            ]),
            _: 1
          })
        ]),
        _: 1
      })) : createCommentVNode("", true)
    ]),
    _: 1
  });
}
const UpdateUser = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__file", "UpdateUser.vue"]]);
export {
  UpdateUser as default
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiVXBkYXRlVXNlci1EZ3ZYb2h0Ty5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvVXBkYXRlVXNlci52dWUiXSwic291cmNlc0NvbnRlbnQiOlsiPHRlbXBsYXRlPlxuICA8IS0tIDxxLXBhZ2UgY2xhc3M9XCJjb21tb24tY29udGFpbmVyIHEtcGEtbWRcIj4gLS0+XG4gIDxxLWNhcmQgY2xhc3M9XCJ0ZXh0LWNlbnRlclwiPlxuICAgIDxoNj7sgqzsmqnsnpAg7KGw7ZqMIOuwjyDsiJjsoJU8L2g2PlxuXG4gICAgPCEtLSDsgqzsmqnsnpAg7KGw7ZqMIO2PvCAtLT5cbiAgICA8cS1mb3JtIEBzdWJtaXQucHJldmVudD1cImhhbmRsZVNlYXJjaFwiPlxuICAgICAgPHEtaW5wdXQgdi1tb2RlbD1cInNlYXJjaFF1ZXJ5XCIgbGFiZWw9XCLsoITtmZTrsojtmLhcIiBvdXRsaW5lZCByZWFkb25seSBjbGFzcz1cInEtbWItbWRcIiAvPlxuXG4gICAgICA8cS1pbnB1dFxuICAgICAgICB2LW1vZGVsPVwicGFzc3dvcmRcIlxuICAgICAgICBsYWJlbD1cIuu5hOuwgOuyiO2YuFwiXG4gICAgICAgIHBsYWNlaG9sZGVyPVwi67mE67CA67KI7Zi4IOyeheugpVwiXG4gICAgICAgIHR5cGU9XCJwYXNzd29yZFwiXG4gICAgICAgIG91dGxpbmVkXG4gICAgICAgIDpyZWFkb25seT1cInVwZGF0ZU1vZGVcIlxuICAgICAgICBjbGFzcz1cInEtbWItbWRcIlxuICAgICAgLz5cblxuICAgICAgPHEtYnRuIHR5cGU9XCJzdWJtaXRcIiBsYWJlbD1cIuyhsO2ajFwiIGNvbG9yPVwicHJpbWFyeVwiIGNsYXNzPVwiZnVsbC13aWR0aFwiIC8+XG4gICAgPC9xLWZvcm0+XG4gICAgPHEtYmFubmVyIHYtaWY9XCJtZXNzYWdlXCIgdHlwZT1cImluZm9cIj57eyBtZXNzYWdlIH19PC9xLWJhbm5lcj5cbiAgICA8YnIgLz5cbiAgICA8IS0tIOyCrOyaqeyekCDsoJXrs7Qg7IiY7KCVIO2PvCAtLT5cbiAgICA8cS1jYXJkIHYtaWY9XCJ1cGRhdGVNb2RlICYmIHVzZXJEYXRhXCIgY2xhc3M9XCJxLW10LWxnXCI+XG4gICAgICA8cS1mb3JtIEBzdWJtaXQucHJldmVudD1cImhhbmRsZVVwZGF0ZVwiPlxuICAgICAgICA8cS1pbnB1dFxuICAgICAgICAgIHYtbW9kZWw9XCJ1c2VyRGF0YS51c2VybmFtZVwiXG4gICAgICAgICAgbGFiZWw9XCLsgqzsmqnsnpAg7J2066aEXCJcbiAgICAgICAgICBwbGFjZWhvbGRlcj1cIuyCrOyaqeyekCDsnbTrpoQg7IiY7KCVXCJcbiAgICAgICAgICBvdXRsaW5lZFxuICAgICAgICAgIGNsYXNzPVwicS1tYi1tZFwiXG4gICAgICAgIC8+XG4gICAgICAgIDxxLXNlbGVjdFxuICAgICAgICAgIHYtbW9kZWw9XCJ1c2VyRGF0YS5yb2xlTmFtZVwiXG4gICAgICAgICAgbGFiZWw9XCLsgqzsmqnsnpAg7YOA7J6FXCJcbiAgICAgICAgICBmaWxsZWRcbiAgICAgICAgICBvdXRsaW5lZFxuICAgICAgICAgIDpvcHRpb25zPVwicm9sZU9wdGlvbnNcIlxuICAgICAgICAgIGhpbnQ9XCLsgqzsmqnsnpAg7YOA7J6F7J2EIOyEoO2Dne2VmOyEuOyalFwiXG4gICAgICAgICAgY2xhc3M9XCJxLW10LW1kXCJcbiAgICAgICAgLz5cblxuICAgICAgICA8cS1pbnB1dFxuICAgICAgICAgIHYtbW9kZWw9XCJ1c2VyRGF0YS5lbWFpbFwiXG4gICAgICAgICAgbGFiZWw9XCLsnbTrqZTsnbxcIlxuICAgICAgICAgIHBsYWNlaG9sZGVyPVwi7J2066mU7J28IOyImOyglVwiXG4gICAgICAgICAgb3V0bGluZWRcbiAgICAgICAgICB0eXBlPVwiZW1haWxcIlxuICAgICAgICAgIGNsYXNzPVwicS1tYi1tZFwiXG4gICAgICAgICAgQGNoYW5nZT1cImhhbmRsZUVtYWlsQ2hhbmdlXCJcbiAgICAgICAgLz5cblxuICAgICAgICA8cS1pbnB1dFxuICAgICAgICAgIHYtbW9kZWw9XCJ1c2VyRGF0YS5wb3N0Y29kZVwiXG4gICAgICAgICAgbGFiZWw9XCLsmrDtjrjrsojtmLhcIlxuICAgICAgICAgIHBsYWNlaG9sZGVyPVwi7Jqw7Y6467KI7Zi4IOyImOyglVwiXG4gICAgICAgICAgb3V0bGluZWRcbiAgICAgICAgICBtaW5sZW5ndGg9XCI1XCJcbiAgICAgICAgICBtYXhsZW5ndGg9XCI1XCJcbiAgICAgICAgICBjbGFzcz1cInEtbWItbWRcIlxuICAgICAgICAvPlxuXG4gICAgICAgIDxxLWlucHV0XG4gICAgICAgICAgdi1tb2RlbD1cInVzZXJEYXRhLmFkZHIxXCJcbiAgICAgICAgICBsYWJlbD1cIuyjvOyGjFwiXG4gICAgICAgICAgcGxhY2Vob2xkZXI9XCLso7zshowg7IiY7KCVXCJcbiAgICAgICAgICBvdXRsaW5lZFxuICAgICAgICAgIGNsYXNzPVwicS1tYi1tZFwiXG4gICAgICAgIC8+XG5cbiAgICAgICAgPHEtaW5wdXRcbiAgICAgICAgICB2LW1vZGVsPVwidXNlckRhdGEuYWRkcjJcIlxuICAgICAgICAgIGxhYmVsPVwi7IOB7IS4IOyjvOyGjFwiXG4gICAgICAgICAgcGxhY2Vob2xkZXI9XCLsg4HshLgg7KO87IaMIOyImOyglVwiXG4gICAgICAgICAgb3V0bGluZWRcbiAgICAgICAgICBjbGFzcz1cInEtbWItbWRcIlxuICAgICAgICAvPlxuXG4gICAgICAgIDxidXR0b24gcHVzaCBjb2xvcj1cIndoaXRlXCIgdGV4dC1jb2xvcj1cImJsdWUtZ3JleS0xNFwiIHR5cGU9XCJzdWJtaXRcIj7siJjsoJUg64K07JqpIOygnOy2nDwvYnV0dG9uXG4gICAgICAgID4mbmJzcDsmbmJzcDtcbiAgICAgICAgPGJ1dHRvbiB0eXBlPVwicmVzZXRcIiBAY2xpY2s9XCJoYW5kbGVSZXNldFwiPuy3qOyGjDwvYnV0dG9uPlxuICAgICAgPC9xLWZvcm0+XG4gICAgPC9xLWNhcmQ+XG4gIDwvcS1jYXJkPlxuICA8IS0tIDwvcS1wYWdlPiAtLT5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXA+XG5pbXBvcnQgeyByZWYsIG9uTW91bnRlZCB9IGZyb20gJ3Z1ZSdcbmltcG9ydCB7IHVzZVJvdXRlciB9IGZyb20gJ3Z1ZS1yb3V0ZXInXG5pbXBvcnQgY3VzdG9tRmV0Y2ggZnJvbSAnLi4vdXRpbHMvY3VzdG9tRmV0Y2gnXG5pbXBvcnQgeyBEaWFsb2cgfSBmcm9tICdxdWFzYXInXG5pbXBvcnQgeyBnZXRTZXNzaW9uQ29udGV4dCwgZmV0Y2hTZXNzaW9uRGF0YSB9IGZyb20gJy4uL3V0aWxzL3Nlc3Npb25GdW5jdGlvbnMnXG5pbXBvcnQgeyBBUElzIH0gZnJvbSAnLi4vdXRpbHMvQVBJcydcbmltcG9ydCB7IHZhbGlkYXRlRW1haWwgfSBmcm9tICcuLi91dGlscy92YWxpZGF0ZUVtYWlsJ1xuaW1wb3J0IHsgbWVzc2FnZUNvbW1vbiB9IGZyb20gJy4uL3V0aWxzL21lc3NhZ2VDb21tb24nXG5pbXBvcnQgeyBuYXZpZ2F0ZSB9IGZyb20gJy4uL3V0aWxzL25hdmlnYXRlJ1xuXG4vLyDshLjshZgg6rSA66CoIOuzgOyImCDshKDslrhcbmxldCBzZXNzaW9uQ29udGV4dCA9IGdldFNlc3Npb25Db250ZXh0KClcbmNvbnN0IGxvY2FsU2Vzc2lvbkRhdGEgPSBmZXRjaFNlc3Npb25EYXRhKHNlc3Npb25Db250ZXh0LCBbJ3RlbG5vJ10pXG5cbi8vIOyeheugpSDrsI8g7IOB7YOcIOq0gOugqCDrs4DsiJhcbmNvbnN0IHJvdXRlciA9IHVzZVJvdXRlcigpXG5jb25zdCBzZWFyY2hRdWVyeSA9IHJlZignJykgLy8g6rKA7IOJ7Ja0ICjsgqzsmqnsnpAgSUQg65iQ64qUIOyghO2ZlOuyiO2YuClcbmNvbnN0IHBhc3N3b3JkID0gcmVmKCcnKSAvLyDruYTrsIDrsojtmLhcbmNvbnN0IHVwZGF0ZU1vZGUgPSByZWYoZmFsc2UpXG5jb25zdCBpc1ZhbGlkRW1haWwgPSByZWYoZmFsc2UpXG5jb25zdCB1c2VyRGF0YSA9IHJlZihudWxsKSAvLyDsobDtmozrkJwg7IKs7Jqp7J6QIOygleuztFxuY29uc3QgcGFzc3dvcmRNc2cgPSByZWYoJycpIC8vIOu5hOuwgOuyiO2YuCDqtIDroKgg66mU7Iuc7KeAXG5jb25zdCBtZXNzYWdlID0gcmVmKCcnKSAvLyDsg4Htg5wg66mU7Iuc7KeAXG5cbmNvbnN0IHJvbGVPcHRpb25zID0gW1xuICB7IGxhYmVsOiAn7LSd6rSEIOq0gOumrOyekCcsIHZhbHVlOiAnYWRtaW4nIH0sXG4gIHsgbGFiZWw6ICfrjIDtmowg7Jq07JiB7J6QJywgdmFsdWU6ICdhZG1pbm0nIH0sXG4gIHsgbGFiZWw6ICfsnbzrsJgg7IKs7Jqp7J6QJywgdmFsdWU6ICd1c2VyJyB9LFxuXVxuXG4vLyDsgqzsmqnsnpAg7KCV67O0IOyhsO2ajFxuY29uc3QgaGFuZGxlU2VhcmNoID0gYXN5bmMgKCkgPT4ge1xuICB0cnkge1xuICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgY3VzdG9tRmV0Y2goQVBJcy5HRVRfVVNFUl9XSVRIX1BBU1NXT1JELCB7XG4gICAgICBtZXRob2Q6ICdQT1NUJyxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgcXVlcnk6IHNlYXJjaFF1ZXJ5LnZhbHVlLFxuICAgICAgICBwYXNzd29yZDogcGFzc3dvcmQudmFsdWUsXG4gICAgICAgIHF1ZXJ5VHlwZTogJ3RlbG5vJyxcbiAgICAgIH0pLFxuICAgIH0pXG4gICAgdXNlckRhdGEudmFsdWUgPSBhd2FpdCByZXNwb25zZS5qc29uKClcbiAgICAvLyByb2xlIOqwkuyXkCDtlbTri7ntlZjripQgbGFiZWwg7ISk7KCVXG4gICAgY29uc3Qgcm9sZU9wdGlvbiA9IHJvbGVPcHRpb25zLmZpbmQoKG9wdGlvbikgPT4gb3B0aW9uLnZhbHVlID09PSB1c2VyRGF0YS52YWx1ZS5yb2xlKVxuICAgIHVzZXJEYXRhLnZhbHVlLnJvbGVOYW1lID0gcm9sZU9wdGlvbiA/IHJvbGVPcHRpb24ubGFiZWwgOiAnICdcbiAgICBwYXNzd29yZE1zZy52YWx1ZSA9ICcnXG4gICAgdXBkYXRlTW9kZS52YWx1ZSA9IHRydWVcbiAgICBtZXNzYWdlLnZhbHVlID0gJ+yCrOyaqeyekCDsoJXrs7TqsIAg7KGw7ZqM65CY7JeI7Iq164uI64ukLidcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBoYW5kbGVFcnJvcihlcnJvcilcbiAgICByZXR1cm5cbiAgfVxufVxuXG4vLyDsgqzsmqnsnpAg7KCV67O0IOyImOyglVxuY29uc3QgaGFuZGxlVXBkYXRlID0gYXN5bmMgKCkgPT4ge1xuICBjb25zdCBlbWFpbFZhbGlkYXRlaW9uUmVzdWx0ID0gYXdhaXQgdmFsaWRhdGVJbnB1dCh1c2VyRGF0YSlcbiAgaWYgKCFlbWFpbFZhbGlkYXRlaW9uUmVzdWx0KSB7XG4gICAgcmV0dXJuXG4gIH1cbiAgY29uc3QgYm9keURhdGEgPSB7XG4gICAgLi4udXNlckRhdGEudmFsdWUsXG4gICAgcm9sZTogdXNlckRhdGEudmFsdWUucm9sZU5hbWUudmFsdWUsXG4gIH1cblxuICBjb25zb2xlLmxvZygnU2VuZGluZyBib2R5RGF0YTonLCBib2R5RGF0YSlcblxuICB0cnkge1xuICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgY3VzdG9tRmV0Y2goQVBJcy5VUERBVEVfVVNFUiwge1xuICAgICAgbWV0aG9kOiAnUE9TVCcsXG4gICAgICBib2R5OiBKU09OLnN0cmluZ2lmeShib2R5RGF0YSksXG4gICAgfSlcbiAgICBjb25zdCByZXNwb25zZURhdGEgPSBhd2FpdCByZXNwb25zZS5qc29uKClcbiAgICBtZXNzYWdlLnZhbHVlID0gYXdhaXQgcmVzcG9uc2VEYXRhLm1lc3NhZ2UgLy8g7ISc67KEIOydkeuLtSDrqZTsi5zsp4Ag7ISk7KCVXG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgaGFuZGxlRXJyb3IoZXJyb3IpXG4gICAgcmV0dXJuXG4gIH1cbn1cblxuLy8g7J2066mU7J28IOycoO2aqCDtmZXsnbgg67CPIOyImOyglSDsspjrpqxcbmNvbnN0IGhhbmRsZUVtYWlsQ2hhbmdlID0gYXN5bmMgKCkgPT4ge1xuICBpc1ZhbGlkRW1haWwudmFsdWUgPSBmYWxzZVxufVxuXG4vLyDsnoXroKXqsJIg6rKA7KadXG5jb25zdCB2YWxpZGF0ZUlucHV0ID0gYXN5bmMgKHVzZXJEYXRhKSA9PiB7XG4gIGNvbnN0IHsgdXNlcm5hbWUsIGVtYWlsLCBwb3N0Y29kZSB9ID0gdXNlckRhdGEudmFsdWVcblxuICBpZiAoIXVzZXJuYW1lIHx8IHVzZXJuYW1lLnRyaW0oKSA9PT0gJycpIHtcbiAgICBhbGVydCgn7IKs7Jqp7J6QIOydtOumhOydhCDsnoXroKXtlbQg7KO87IS47JqULicpXG4gICAgcmV0dXJuIGZhbHNlXG4gIH1cblxuICBpZiAoIWVtYWlsIHx8IGVtYWlsLnRyaW0oKSA9PT0gJycpIHtcbiAgICBhbGVydCgn7J2066mU7J287J2EIOyeheugpe2VtCDso7zshLjsmpQuJylcbiAgICByZXR1cm4gZmFsc2VcbiAgfVxuXG4gIGNvbnN0IHJlc3VsdCA9IGF3YWl0IHZhbGlkYXRlRW1haWwodXNlckRhdGEudmFsdWUuZW1haWwsIHVzZXJEYXRhLnZhbHVlLnRlbG5vKVxuXG4gIGlmICghcmVzdWx0LnN1Y2Nlc3MpIHtcbiAgICBhbGVydChyZXN1bHQubWVzc2FnZSlcbiAgICByZXR1cm4gZmFsc2VcbiAgfVxuXG4gIGlmIChwb3N0Y29kZSAmJiBwb3N0Y29kZS50cmltKCkgIT09ICcnKSB7XG4gICAgY29uc3QgcG9zdGNvZGVQYXR0ZXJuID0gL15cXGR7NX0kL1xuICAgIGlmICghcG9zdGNvZGVQYXR0ZXJuLnRlc3QocG9zdGNvZGUpKSB7XG4gICAgICBhbGVydCgn7Jqw7Y6467KI7Zi464qUIDXsnpDrpqwg7Iir7J6Q7Jes7JW8IO2VqeuLiOuLpC4nKVxuICAgICAgcmV0dXJuIGZhbHNlXG4gICAgfVxuICB9XG4gIHJldHVybiB0cnVlXG59XG5cbi8v7Jik66WYIOuplOyLnOyngCDsspjrpqxcbmNvbnN0IGhhbmRsZUVycm9yID0gKGVycm9yKSA9PiB7XG4gIC8vIOuEpO2KuOybjO2BrCDsmKTrpZhcbiAgaWYgKGVycm9yLm1lc3NhZ2UgPT09ICfrhKTtirjsm4ztgawg7Jik66WYIOuwnOyDnScpIHtcbiAgICBtZXNzYWdlLnZhbHVlID0gbWVzc2FnZUNvbW1vbi5FUlJfTkVUV09SS1xuICAgIHJldHVyblxuICB9XG4gIC8vIOq2jO2VnCDsmKTrpZgg7LKY66asICg0MDEg65iQ64qUIDQwMylcbiAgaWYgKGVycm9yLnN0YXR1cyA9PT0gNDAzIHx8IGVycm9yLnN0YXR1cyA9PT0gNDAxKSB7XG4gICAgRGlhbG9nLmNyZWF0ZSh7XG4gICAgICB0aXRsZTogJ+yYpOulmCcsXG4gICAgICBtZXNzYWdlOiAn7IS47IWY7J20IOunjOujjOuQmOyXiOqxsOuCmCDqtoztlZzsnbQg7JeG7Iq164uI64ukLiBcXG7ri6Tsi5wg66Gc6re47J247ZW0IOyjvOyEuOyalC4nLFxuICAgICAgb2s6IHtcbiAgICAgICAgbGFiZWw6ICftmZXsnbgnLFxuICAgICAgICBjb2xvcjogJ3ByaW1hcnknLFxuICAgICAgfSxcbiAgICAgIHBlcnNpc3RlbnQ6IHRydWUsXG4gICAgfSlcbiAgICBuYXZpZ2F0ZShyb3V0ZXIsIHNlc3Npb25Db250ZXh0LCAnbG9naW4nKSAvLyDroZzqt7jsnbgg7ZmU66m07Jy866GcIOydtOuPmVxuICB9IGVsc2Uge1xuICAgIC8vIOyEnOuyhOyXkOyEnCDsnZHri7XtlZwg7Jik66WYIO2RnOyLnFxuICAgIGlmIChlcnJvci5kYXRhKSB7XG4gICAgICBtZXNzYWdlLnZhbHVlID0gZXJyb3IuZGF0YS5tZXNzYWdlIHx8IG1lc3NhZ2VDb21tb24uRVJSX0VUQyAvLyDshJzrsoQg66mU7Iuc7KeAIOyEpOyglSDsl4bripQg6rK97JqwIOydvOuwmCDsmKTrpZgg66mU7Iuc7KeAIOyEpOygleyglVxuICAgIH0gZWxzZSB7XG4gICAgICBtZXNzYWdlLnZhbHVlID0gbWVzc2FnZUNvbW1vbi5FUlJfRVRDIC8vIOydvOuwmCDsmKTrpZgg66mU7Iuc7KeAIOyEpOyglVxuICAgIH1cbiAgfVxufVxuXG4vLyBmbGFn7LSI6riw7ZmUIO2VqOyImFxuY29uc3QgaGFuZGxlUmVzZXQgPSAoKSA9PiB7XG4gIHVwZGF0ZU1vZGUudmFsdWUgPSBmYWxzZVxuICBtZXNzYWdlLnZhbHVlID0gJydcbn1cblxuLy8gbW91bnTsi5wg7IS47IWY642w7J207YSw66W8IOqwgOyguOyZgCDtmZTrqbQg7J6F66ClIOy0iOq4sOqwkuycvOuhnFxub25Nb3VudGVkKGFzeW5jICgpID0+IHtcbiAgaWYgKGxvY2FsU2Vzc2lvbkRhdGEudGVsbm8pIHtcbiAgICBzZWFyY2hRdWVyeS52YWx1ZSA9IGxvY2FsU2Vzc2lvbkRhdGEudGVsbm9cbiAgfVxuICBwYXNzd29yZC52YWx1ZSA9ICcgICAnXG4gIG1lc3NhZ2UudmFsdWUgPSAn7KCV67O0IOyImOygleydhCDsnITtlbQg67mE67CA67KI7Zi466W8IOuLpOyLnO2VnOuyiCDsnoXroKXtlbTso7zshLjsmpQuJ1xufSlcbjwvc2NyaXB0PlxuXG48c3R5bGUgc2NvcGVkPjwvc3R5bGU+XG4iXSwibmFtZXMiOlsidXNlckRhdGEiLCJfY3JlYXRlQmxvY2siLCJfd2l0aEN0eCIsIl9jcmVhdGVFbGVtZW50Vk5vZGUiLCJfY3JlYXRlVk5vZGUiLCJfd2l0aE1vZGlmaWVycyIsIl9jcmVhdGVUZXh0Vk5vZGUiLCJfdG9EaXNwbGF5U3RyaW5nIiwiX2NyZWF0ZUNvbW1lbnRWTm9kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7QUFvR0EsUUFBSSxpQkFBaUIsa0JBQWlCO0FBQ3RDLFVBQU0sbUJBQW1CLGlCQUFpQixnQkFBZ0IsQ0FBQyxPQUFPLENBQUM7QUFHbkUsVUFBTSxTQUFTLFVBQVM7QUFDeEIsVUFBTSxjQUFjLElBQUksRUFBRTtBQUMxQixVQUFNLFdBQVcsSUFBSSxFQUFFO0FBQ3ZCLFVBQU0sYUFBYSxJQUFJLEtBQUs7QUFDNUIsVUFBTSxlQUFlLElBQUksS0FBSztBQUM5QixVQUFNLFdBQVcsSUFBSSxJQUFJO0FBQ3pCLFVBQU0sY0FBYyxJQUFJLEVBQUU7QUFDMUIsVUFBTSxVQUFVLElBQUksRUFBRTtBQUV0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
