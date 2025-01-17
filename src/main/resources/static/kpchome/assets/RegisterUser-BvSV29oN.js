import { _ as _export_sfc, r as ref, X as openBlock, Y as createBlock, a1 as withCtx, ab as QCard, a3 as createVNode, a9 as createBaseVNode, ac as QInput, a4 as QBtn, a5 as createTextVNode, a6 as createElementBlock, a8 as createCommentVNode, aa as QCardSection, a7 as toDisplayString } from "./index-BDpuLcRE.js";
import { A as APIs, m as messageCommon, Q as QBanner } from "./messageCommon-D4ycVDy2.js";
import { v as validateEmail, Q as QSelect } from "./validateEmail-CJpw4psg.js";
import { c as customFetch } from "./customFetch-BI4XStSq.js";
import "./selection-C-qCzYO_.js";
const validateNewPassword = (value) => {
  if (!value || value.length < 6) {
    return {
      isValid: false,
      message: "비밀번호는 6자리 이상이어야 합니다."
    };
  }
  const hasLetter = /[A-Za-z]/.test(value);
  if (!hasLetter) {
    return {
      isValid: false,
      message: "비밀번호에는 최소 하나 이상의 영문자가 포함되어야 합니다."
    };
  }
  const hasNumber = /\d/.test(value);
  if (!hasNumber) {
    return {
      isValid: false,
      message: "비밀번호에는 최소 하나 이상의 숫자가 포함되어야 합니다."
    };
  }
  return {
    isValid: true,
    message: "비밀번호가 유효합니다."
  };
};
const validateTelno = async (telno) => {
  const validateTelnoFormat = () => {
    const telnoPattern = /^\d{10,11}$/;
    if (!telnoPattern.test(telno)) {
      return {
        success: false,
        message: "유효하지 않은 전화번호 형식입니다. 확인해 주세요."
      };
    }
    return { success: true, message: "" };
  };
  const checkDuplicateTelno = async () => {
    try {
      const response = await customFetch(APIs.GET_TELNO_COUNT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
          // JSON 형식의 요청
        },
        body: JSON.stringify({
          telno
        })
      });
      const responseData = await response.json();
      const telnoCount = responseData.telno_count;
      if (telnoCount > 0) {
        return {
          success: false,
          message: "중복된 전화번호가 있습니다. 다시 입력해주세요."
        };
      } else {
        return {
          success: true,
          message: "사용 가능한 전화번호입니다."
        };
      }
    } catch (error) {
      console.error("telno dup check error:", error);
      return {
        success: false,
        message: "전화번호 확인 중 오류가 발생했습니다."
      };
    }
  };
  const formatResult = validateTelnoFormat();
  if (!formatResult.success) {
    return formatResult;
  }
  const duplicateResult = await checkDuplicateTelno();
  return duplicateResult;
};
const _sfc_main = {
  __name: "RegisterUser",
  setup(__props, { expose: __expose }) {
    __expose();
    const userData = ref({
      userid: "",
      password: "",
      password2: "",
      username: "",
      email: "",
      telno: "",
      postcode: "",
      addr1: "",
      addr2: "",
      role: ""
    });
    const roleOptions = [
      { label: "총괄 관리자", value: "admin" },
      { label: "대회 운영자", value: "adminm" },
      { label: "일반 사용자", value: "user" }
    ];
    const isValidTelno = ref(false);
    const authCodeInputMode = ref(false);
    const message = ref("");
    const handleValidateTelno = async () => {
      const result = await validateTelno(userData.value.telno);
      if (!result.success) {
        alert(result.message);
        message.value = "";
        return;
      }
      userData.value.authNumber = "";
      authCodeInputMode.value = true;
      try {
        const response = await fetch(APIs.SEND_ONE_SMS, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
            // JSON 형식의 요청 데이터
          },
          body: JSON.stringify(userData.value)
          // userData.value를 JSON으로 직렬화
        });
        if (!response.ok) {
          const errorResponse = await response.json();
          message.value = errorResponse.message;
          return;
        } else {
          const responseData = await response.json();
          message.value = responseData.message;
        }
      } catch (error) {
        handleError(error);
      }
    };
    const resetTelnoStatus = () => {
      message.value = "전화번호가 변경되었습니다. 인증번호 발송을 눌러주세요.";
      isValidTelno.value = false;
    };
    const checkAuthNumber = () => {
      if (userData.value.authNumber.length === 6) compareAuthNumber();
    };
    const compareAuthNumber = async () => {
      try {
        const response = await fetch(APIs.VERIFY_CODE, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
            // JSON 형식의 요청 데이터
          },
          body: JSON.stringify(userData.value)
          // userData.value를 JSON으로 직렬화
        });
        if (!response.ok) {
          const errorResponse = await response.json();
          message.value = errorResponse.message;
          return;
        } else {
          message.value = "인증번호가 확인되었습니다.";
          isValidTelno.value = true;
          authCodeInputMode.value = false;
          userData.value.authNumber = "";
          resetUserData();
        }
      } catch (error) {
        handleError(error);
      }
    };
    const cancelSubmit = async () => {
      isValidTelno.value = false;
      message.value = "";
    };
    const handleSubmit = async () => {
      if (!validateInput()) return;
      const passwordResult = validateNewPassword(userData.value.password);
      if (!passwordResult.isValid) {
        alert(passwordResult.message);
        return;
      }
      const emailResult = await validateEmail(userData.value.email, userData.value.telno);
      if (!emailResult.success) {
        alert(emailResult.message);
        return;
      }
      const bodyData = new URLSearchParams({
        ...userData.value,
        // userData.value의 모든 값 포함
        role: userData.value.role.value
        // role 값만 roleValue로 교체
      }).toString();
      try {
        const response = await fetch(APIs.REGISTER_USER, {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
            // 요청 데이터 형식 지정
          },
          body: bodyData
        });
        if (!response.ok) {
          const errorResponse = response;
          message.value = errorResponse.message;
          return;
        } else {
          message.value = "사용자가 성공적으로 등록되었습니다.";
          isValidTelno.value = false;
        }
      } catch (error) {
        handleError(error);
      }
    };
    const validateInput = () => {
      const { password, password2, username } = userData.value;
      if (!password) {
        message.value = "비밀번호를 입력해 주세요. (영문과 숫자로 구성된 6자리 이상)";
        return false;
      }
      if (!password2) {
        message.value = "확인 비밀번호를 입력해 주세요.";
        return false;
      }
      if (password !== password2) {
        message.value = "비밀번호가 일치하지 않습니다.";
        return false;
      }
      if (!username) return alert("사용자 이름을 입력해 주세요.") && false;
      return true;
    };
    function resetUserData() {
      const telno = userData.value.telno;
      userData.value = {
        telno,
        // 기존 전화번호 유지
        password: "",
        password2: "",
        username: "",
        email: "",
        postcode: "",
        addr1: "",
        addr2: "",
        role: ""
      };
    }
    const handleError = (error) => {
      if (error.message === "Failed to fetch") {
        message.value = messageCommon.ERR_NETWORK;
      } else {
        message.value = messageCommon.ERR_ETC;
        console.error("An error occurred:", error.message);
      }
    };
    const __returned__ = { userData, roleOptions, isValidTelno, authCodeInputMode, message, handleValidateTelno, resetTelnoStatus, checkAuthNumber, compareAuthNumber, cancelSubmit, handleSubmit, validateInput, resetUserData, handleError, ref, get validateNewPassword() {
      return validateNewPassword;
    }, get validateEmail() {
      return validateEmail;
    }, get validateTelno() {
      return validateTelno;
    }, get APIs() {
      return APIs;
    }, get messageCommon() {
      return messageCommon;
    } };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
};
const _hoisted_1 = {
  key: 0,
  class: "q-mt-md"
};
const _hoisted_2 = {
  key: 1,
  class: "q-mt-md"
};
const _hoisted_3 = { class: "q-mt-lg" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createBlock(QCard, null, {
    default: withCtx(() => [
      createVNode(QCardSection, null, {
        default: withCtx(() => [
          _cache[12] || (_cache[12] = createBaseVNode("h6", { class: "text-center" }, "새로운 사용자 등록", -1)),
          createVNode(QInput, {
            modelValue: $setup.userData.telno,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.userData.telno = $event),
            label: "전화번호",
            filled: "",
            outlined: "",
            hint: "전화번호를 입력하세요 (10~11자리)",
            maxlength: "11",
            minlength: "10",
            disable: $setup.isValidTelno,
            onInput: $setup.resetTelnoStatus
          }, null, 8, ["modelValue", "disable"]),
          createVNode(QBtn, {
            onClick: $setup.handleValidateTelno,
            type: "button",
            color: "primary",
            class: "q-mt-md",
            disable: $setup.isValidTelno
          }, {
            default: withCtx(() => _cache[10] || (_cache[10] = [
              createTextVNode(" 인증번호 발송 ")
            ])),
            _: 1
          }, 8, ["disable"]),
          $setup.authCodeInputMode ? (openBlock(), createElementBlock("div", _hoisted_1, [
            createVNode(QInput, {
              modelValue: $setup.userData.authNumber,
              "onUpdate:modelValue": [
                _cache[1] || (_cache[1] = ($event) => $setup.userData.authNumber = $event),
                $setup.checkAuthNumber
              ],
              label: "인증번호",
              filled: "",
              outlined: "",
              hint: "6자리 인증번호를 입력하세요",
              maxlength: "6",
              minlength: "6"
            }, null, 8, ["modelValue"]),
            createVNode(QBtn, {
              onClick: $setup.handleValidateTelno,
              type: "button",
              color: "primary",
              outline: "",
              class: "q-mt-sm"
            }, {
              default: withCtx(() => _cache[11] || (_cache[11] = [
                createTextVNode(" 재발송 ")
              ])),
              _: 1
            })
          ])) : createCommentVNode("", true)
        ]),
        _: 1
      }),
      createVNode(QCardSection, null, {
        default: withCtx(() => [
          $setup.message ? (openBlock(), createBlock(QBanner, {
            key: 0,
            class: "q-mt-md",
            type: "warning"
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString($setup.message), 1)
            ]),
            _: 1
          })) : createCommentVNode("", true),
          $setup.isValidTelno ? (openBlock(), createElementBlock("div", _hoisted_2, [
            createVNode(QInput, {
              modelValue: $setup.userData.password,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.userData.password = $event),
              type: "password",
              label: "비밀번호",
              filled: "",
              outlined: "",
              hint: "영문 숫자 6자리 이상 입력",
              autocomplete: "new-password"
            }, null, 8, ["modelValue"]),
            createVNode(QInput, {
              modelValue: $setup.userData.password2,
              "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.userData.password2 = $event),
              type: "password",
              label: "비밀번호 확인",
              filled: "",
              outlined: "",
              hint: "비밀번호를 다시 입력하세요",
              autocomplete: "new-password",
              class: "q-mt-sm"
            }, null, 8, ["modelValue"]),
            createVNode(QSelect, {
              modelValue: $setup.userData.role,
              "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.userData.role = $event),
              label: "사용자 타입",
              filled: "",
              outlined: "",
              options: $setup.roleOptions,
              hint: "사용자 타입을 선택하세요",
              class: "q-mt-md"
            }, null, 8, ["modelValue"]),
            createVNode(QInput, {
              modelValue: $setup.userData.username,
              "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $setup.userData.username = $event),
              label: "사용자 이름",
              filled: "",
              outlined: "",
              hint: "이름을 입력하세요",
              autocomplete: "name",
              class: "q-mt-sm"
            }, null, 8, ["modelValue"]),
            createVNode(QInput, {
              modelValue: $setup.userData.email,
              "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => $setup.userData.email = $event),
              type: "email",
              label: "이메일",
              filled: "",
              outlined: "",
              hint: "이메일을 입력하세요",
              autocomplete: "email",
              class: "q-mt-sm"
            }, null, 8, ["modelValue"]),
            createVNode(QInput, {
              modelValue: $setup.userData.postcode,
              "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => $setup.userData.postcode = $event),
              type: "number",
              label: "우편번호",
              filled: "",
              outlined: "",
              hint: "우편번호를 입력하세요 (5자리)",
              min: "10000",
              max: "99999",
              autocomplete: "postal-code",
              class: "q-mt-sm"
            }, null, 8, ["modelValue"]),
            createVNode(QInput, {
              modelValue: $setup.userData.addr1,
              "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => $setup.userData.addr1 = $event),
              label: "주소 1",
              filled: "",
              outlined: "",
              hint: "주소를 입력하세요",
              autocomplete: "address-line1",
              class: "q-mt-sm"
            }, null, 8, ["modelValue"]),
            createVNode(QInput, {
              modelValue: $setup.userData.addr2,
              "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => $setup.userData.addr2 = $event),
              label: "주소 2",
              filled: "",
              outlined: "",
              hint: "세부 주소를 입력하세요",
              autocomplete: "address-line2",
              class: "q-mt-sm"
            }, null, 8, ["modelValue"]),
            createBaseVNode("div", _hoisted_3, [
              createVNode(QBtn, {
                onClick: $setup.handleSubmit,
                color: "primary"
              }, {
                default: withCtx(() => _cache[13] || (_cache[13] = [
                  createTextVNode("입력 내용 제출")
                ])),
                _: 1
              }),
              createVNode(QBtn, {
                onClick: $setup.cancelSubmit,
                color: "secondary",
                flat: "",
                class: "q-ml-sm"
              }, {
                default: withCtx(() => _cache[14] || (_cache[14] = [
                  createTextVNode(" 작업 취소 ")
                ])),
                _: 1
              })
            ])
          ])) : createCommentVNode("", true)
        ]),
        _: 1
      })
    ]),
    _: 1
  });
}
const RegisterUser = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-2d35d9aa"], ["__file", "RegisterUser.vue"]]);
export {
  RegisterUser as default
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiUmVnaXN0ZXJVc2VyLUJ2U1YyOW9OLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9zcmMvdXRpbHMvdmFsaWRhdGVOZXdQYXNzd29yZC5qcyIsIi4uLy4uLy4uL3NyYy91dGlscy92YWxpZGF0ZVRlbG5vLmpzIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvUmVnaXN0ZXJVc2VyLnZ1ZSJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyDruYTrsIDrsojtmLgg6rKA7KadIO2VqOyImFxuZXhwb3J0IGNvbnN0IHZhbGlkYXRlTmV3UGFzc3dvcmQgPSAodmFsdWUpID0+IHtcbiAgLy8g7LWc7IaMIDbsnpDrpqzsnbjsp4Ag7ZmV7J24XG4gIGlmICghdmFsdWUgfHwgdmFsdWUubGVuZ3RoIDwgNikge1xuICAgIHJldHVybiB7XG4gICAgICBpc1ZhbGlkOiBmYWxzZSxcbiAgICAgIG1lc3NhZ2U6IFwi67mE67CA67KI7Zi464qUIDbsnpDrpqwg7J207IOB7J207Ja07JW8IO2VqeuLiOuLpC5cIixcbiAgICB9O1xuICB9XG5cbiAgLy8g7JiB66y47J6QIO2PrO2VqCDsl6zrtoAg7ZmV7J24XG4gIGNvbnN0IGhhc0xldHRlciA9IC9bQS1aYS16XS8udGVzdCh2YWx1ZSk7XG4gIGlmICghaGFzTGV0dGVyKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIGlzVmFsaWQ6IGZhbHNlLFxuICAgICAgbWVzc2FnZTogXCLruYTrsIDrsojtmLjsl5DripQg7LWc7IaMIO2VmOuCmCDsnbTsg4HsnZgg7JiB66y47J6Q6rCAIO2PrO2VqOuQmOyWtOyVvCDtlanri4jri6QuXCIsXG4gICAgfTtcbiAgfVxuXG4gIC8vIOyIq+yekCDtj6ztlagg7Jes67aAIO2ZleyduFxuICBjb25zdCBoYXNOdW1iZXIgPSAvXFxkLy50ZXN0KHZhbHVlKTtcbiAgaWYgKCFoYXNOdW1iZXIpIHtcbiAgICByZXR1cm4ge1xuICAgICAgaXNWYWxpZDogZmFsc2UsXG4gICAgICBtZXNzYWdlOiBcIuu5hOuwgOuyiO2YuOyXkOuKlCDstZzshowg7ZWY64KYIOydtOyDgeydmCDsiKvsnpDqsIAg7Y+s7ZWo65CY7Ja07JW8IO2VqeuLiOuLpC5cIixcbiAgICB9O1xuICB9XG5cbiAgLy8g66qo65OgIOyhsOqxtCDrp4zsobFcbiAgcmV0dXJuIHtcbiAgICBpc1ZhbGlkOiB0cnVlLFxuICAgIG1lc3NhZ2U6IFwi67mE67CA67KI7Zi46rCAIOycoO2aqO2VqeuLiOuLpC5cIixcbiAgfTtcbn07XG4iLCJpbXBvcnQgY3VzdG9tRmV0Y2ggZnJvbSAnLi9jdXN0b21GZXRjaCdcbmltcG9ydCB7IEFQSXMgfSBmcm9tICcuL0FQSXMnXG5cbi8vIOyghO2ZlOuyiO2YuCDspJHrs7Ug7ZmV7J24IOuwjyDsnKDtmqjshLEg6rKA7IKs66W8IOyImO2Wie2VmOuKlCDtlajsiJhcbmV4cG9ydCBjb25zdCB2YWxpZGF0ZVRlbG5vID0gYXN5bmMgKHRlbG5vKSA9PiB7XG4gIC8vIOyghO2ZlOuyiO2YuCDtmJXsi53snYQg7ZmV7J247ZWY64qUIO2VqOyImFxuICBjb25zdCB2YWxpZGF0ZVRlbG5vRm9ybWF0ID0gKCkgPT4ge1xuICAgIGNvbnN0IHRlbG5vUGF0dGVybiA9IC9eXFxkezEwLDExfSQvIC8vIOyghO2ZlOuyiO2YuOuKlCAxMH4xMeyekOumrCDsiKvsnpBcbiAgICBpZiAoIXRlbG5vUGF0dGVybi50ZXN0KHRlbG5vKSkge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgc3VjY2VzczogZmFsc2UsXG4gICAgICAgIG1lc3NhZ2U6ICfsnKDtmqjtlZjsp4Ag7JWK7J2AIOyghO2ZlOuyiO2YuCDtmJXsi53snoXri4jri6QuIO2ZleyduO2VtCDso7zshLjsmpQuJyxcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHsgc3VjY2VzczogdHJ1ZSwgbWVzc2FnZTogJycgfVxuICB9XG5cbiAgLy8g7KCE7ZmU67KI7Zi4IOykkeuztSDsl6zrtoDrpbwg7ZmV7J247ZWY64qUIO2VqOyImFxuICBjb25zdCBjaGVja0R1cGxpY2F0ZVRlbG5vID0gYXN5bmMgKCkgPT4ge1xuICAgIHRyeSB7XG4gICAgICAvLyDshJzrsoTroZwg7JqU7LKtXG4gICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGN1c3RvbUZldGNoKEFQSXMuR0VUX1RFTE5PX0NPVU5ULCB7XG4gICAgICAgIG1ldGhvZDogJ1BPU1QnLFxuICAgICAgICBoZWFkZXJzOiB7XG4gICAgICAgICAgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJywgLy8gSlNPTiDtmJXsi53snZgg7JqU7LKtXG4gICAgICAgIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgICB0ZWxubzogdGVsbm8sXG4gICAgICAgIH0pLFxuICAgICAgfSlcblxuICAgICAgLy8g7J2R64u1IOyymOumrFxuICAgICAgY29uc3QgcmVzcG9uc2VEYXRhID0gYXdhaXQgcmVzcG9uc2UuanNvbigpXG4gICAgICBjb25zdCB0ZWxub0NvdW50ID0gcmVzcG9uc2VEYXRhLnRlbG5vX2NvdW50IC8vIOyEnOuyhCDsnZHri7Xsl5DshJwg7KCE7ZmU67KI7Zi4IOy5tOyatO2KuCDstpTstpxcblxuICAgICAgaWYgKHRlbG5vQ291bnQgPiAwKSB7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgc3VjY2VzczogZmFsc2UsXG4gICAgICAgICAgbWVzc2FnZTogJ+ykkeuzteuQnCDsoITtmZTrsojtmLjqsIAg7J6I7Iq164uI64ukLiDri6Tsi5wg7J6F66Cl7ZW07KO87IS47JqULicsXG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgc3VjY2VzczogdHJ1ZSxcbiAgICAgICAgICBtZXNzYWdlOiAn7IKs7JqpIOqwgOuKpe2VnCDsoITtmZTrsojtmLjsnoXri4jri6QuJyxcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCd0ZWxubyBkdXAgY2hlY2sgZXJyb3I6JywgZXJyb3IpXG4gICAgICByZXR1cm4ge1xuICAgICAgICBzdWNjZXNzOiBmYWxzZSxcbiAgICAgICAgbWVzc2FnZTogJ+yghO2ZlOuyiO2YuCDtmZXsnbgg7KSRIOyYpOulmOqwgCDrsJzsg53tlojsirXri4jri6QuJyxcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICAvLyDsoITtmZTrsojtmLgg7ZiV7IudIOqygOyCrOulvCDsi6TtlolcbiAgY29uc3QgZm9ybWF0UmVzdWx0ID0gdmFsaWRhdGVUZWxub0Zvcm1hdCgpXG4gIGlmICghZm9ybWF0UmVzdWx0LnN1Y2Nlc3MpIHtcbiAgICByZXR1cm4gZm9ybWF0UmVzdWx0IC8vIO2YleyLneydtCDsnpjrqrvrkJwg6rK97JqwIOymieyLnCDrsJjtmZhcbiAgfVxuXG4gIC8vIOyghO2ZlOuyiO2YuCDspJHrs7Ug7Jes67aA66W8IO2ZleyduFxuICBjb25zdCBkdXBsaWNhdGVSZXN1bHQgPSBhd2FpdCBjaGVja0R1cGxpY2F0ZVRlbG5vKClcbiAgcmV0dXJuIGR1cGxpY2F0ZVJlc3VsdFxufVxuIiwiPHRlbXBsYXRlPlxuICA8cS1jYXJkPlxuICAgIDxxLWNhcmQtc2VjdGlvbj5cbiAgICAgIDxoNiBjbGFzcz1cInRleHQtY2VudGVyXCI+7IOI66Gc7Jq0IOyCrOyaqeyekCDrk7HroZ08L2g2PlxuICAgICAgPCEtLSDsoITtmZTrsojtmLgg7J6F66ClIC0tPlxuICAgICAgPHEtaW5wdXRcbiAgICAgICAgdi1tb2RlbD1cInVzZXJEYXRhLnRlbG5vXCJcbiAgICAgICAgbGFiZWw9XCLsoITtmZTrsojtmLhcIlxuICAgICAgICBmaWxsZWRcbiAgICAgICAgb3V0bGluZWRcbiAgICAgICAgaGludD1cIuyghO2ZlOuyiO2YuOulvCDsnoXroKXtlZjshLjsmpQgKDEwfjEx7J6Q66asKVwiXG4gICAgICAgIG1heGxlbmd0aD1cIjExXCJcbiAgICAgICAgbWlubGVuZ3RoPVwiMTBcIlxuICAgICAgICA6ZGlzYWJsZT1cImlzVmFsaWRUZWxub1wiXG4gICAgICAgIEBpbnB1dD1cInJlc2V0VGVsbm9TdGF0dXNcIlxuICAgICAgLz5cbiAgICAgIDxxLWJ0blxuICAgICAgICBAY2xpY2s9XCJoYW5kbGVWYWxpZGF0ZVRlbG5vXCJcbiAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgIGNvbG9yPVwicHJpbWFyeVwiXG4gICAgICAgIGNsYXNzPVwicS1tdC1tZFwiXG4gICAgICAgIDpkaXNhYmxlPVwiaXNWYWxpZFRlbG5vXCJcbiAgICAgID5cbiAgICAgICAg7J247Kad67KI7Zi4IOuwnOyGoVxuICAgICAgPC9xLWJ0bj5cblxuICAgICAgPCEtLSDsnbjspp3rsojtmLgg7J6F66ClIC0tPlxuICAgICAgPGRpdiB2LWlmPVwiYXV0aENvZGVJbnB1dE1vZGVcIiBjbGFzcz1cInEtbXQtbWRcIj5cbiAgICAgICAgPHEtaW5wdXRcbiAgICAgICAgICB2LW1vZGVsPVwidXNlckRhdGEuYXV0aE51bWJlclwiXG4gICAgICAgICAgbGFiZWw9XCLsnbjspp3rsojtmLhcIlxuICAgICAgICAgIGZpbGxlZFxuICAgICAgICAgIG91dGxpbmVkXG4gICAgICAgICAgaGludD1cIjbsnpDrpqwg7J247Kad67KI7Zi466W8IOyeheugpe2VmOyEuOyalFwiXG4gICAgICAgICAgbWF4bGVuZ3RoPVwiNlwiXG4gICAgICAgICAgbWlubGVuZ3RoPVwiNlwiXG4gICAgICAgICAgQHVwZGF0ZTptb2RlbC12YWx1ZT1cImNoZWNrQXV0aE51bWJlclwiXG4gICAgICAgIC8+XG4gICAgICAgIDxxLWJ0biBAY2xpY2s9XCJoYW5kbGVWYWxpZGF0ZVRlbG5vXCIgdHlwZT1cImJ1dHRvblwiIGNvbG9yPVwicHJpbWFyeVwiIG91dGxpbmUgY2xhc3M9XCJxLW10LXNtXCI+XG4gICAgICAgICAg7J6s67Cc7IahXG4gICAgICAgIDwvcS1idG4+XG4gICAgICA8L2Rpdj5cbiAgICA8L3EtY2FyZC1zZWN0aW9uPlxuICAgIDxxLWNhcmQtc2VjdGlvbj5cbiAgICAgIDwhLS0g66mU7Iuc7KeAIOuwleyKpCAtLT5cbiAgICAgIDxxLWJhbm5lciB2LWlmPVwibWVzc2FnZVwiIGNsYXNzPVwicS1tdC1tZFwiIHR5cGU9XCJ3YXJuaW5nXCI+XG4gICAgICAgIHt7IG1lc3NhZ2UgfX1cbiAgICAgIDwvcS1iYW5uZXI+XG5cbiAgICAgIDwhLS0g7IKs7Jqp7J6QIOygleuztCDsnoXroKUgLS0+XG4gICAgICA8ZGl2IHYtaWY9XCJpc1ZhbGlkVGVsbm9cIiBjbGFzcz1cInEtbXQtbWRcIj5cbiAgICAgICAgPHEtaW5wdXRcbiAgICAgICAgICB2LW1vZGVsPVwidXNlckRhdGEucGFzc3dvcmRcIlxuICAgICAgICAgIHR5cGU9XCJwYXNzd29yZFwiXG4gICAgICAgICAgbGFiZWw9XCLruYTrsIDrsojtmLhcIlxuICAgICAgICAgIGZpbGxlZFxuICAgICAgICAgIG91dGxpbmVkXG4gICAgICAgICAgaGludD1cIuyYgeusuCDsiKvsnpAgNuyekOumrCDsnbTsg4Eg7J6F66ClXCJcbiAgICAgICAgICBhdXRvY29tcGxldGU9XCJuZXctcGFzc3dvcmRcIlxuICAgICAgICAvPlxuICAgICAgICA8cS1pbnB1dFxuICAgICAgICAgIHYtbW9kZWw9XCJ1c2VyRGF0YS5wYXNzd29yZDJcIlxuICAgICAgICAgIHR5cGU9XCJwYXNzd29yZFwiXG4gICAgICAgICAgbGFiZWw9XCLruYTrsIDrsojtmLgg7ZmV7J24XCJcbiAgICAgICAgICBmaWxsZWRcbiAgICAgICAgICBvdXRsaW5lZFxuICAgICAgICAgIGhpbnQ9XCLruYTrsIDrsojtmLjrpbwg64uk7IucIOyeheugpe2VmOyEuOyalFwiXG4gICAgICAgICAgYXV0b2NvbXBsZXRlPVwibmV3LXBhc3N3b3JkXCJcbiAgICAgICAgICBjbGFzcz1cInEtbXQtc21cIlxuICAgICAgICAvPlxuICAgICAgICA8cS1zZWxlY3RcbiAgICAgICAgICB2LW1vZGVsPVwidXNlckRhdGEucm9sZVwiXG4gICAgICAgICAgbGFiZWw9XCLsgqzsmqnsnpAg7YOA7J6FXCJcbiAgICAgICAgICBmaWxsZWRcbiAgICAgICAgICBvdXRsaW5lZFxuICAgICAgICAgIDpvcHRpb25zPVwicm9sZU9wdGlvbnNcIlxuICAgICAgICAgIGhpbnQ9XCLsgqzsmqnsnpAg7YOA7J6F7J2EIOyEoO2Dne2VmOyEuOyalFwiXG4gICAgICAgICAgY2xhc3M9XCJxLW10LW1kXCJcbiAgICAgICAgLz5cblxuICAgICAgICA8cS1pbnB1dFxuICAgICAgICAgIHYtbW9kZWw9XCJ1c2VyRGF0YS51c2VybmFtZVwiXG4gICAgICAgICAgbGFiZWw9XCLsgqzsmqnsnpAg7J2066aEXCJcbiAgICAgICAgICBmaWxsZWRcbiAgICAgICAgICBvdXRsaW5lZFxuICAgICAgICAgIGhpbnQ9XCLsnbTrpoTsnYQg7J6F66Cl7ZWY7IS47JqUXCJcbiAgICAgICAgICBhdXRvY29tcGxldGU9XCJuYW1lXCJcbiAgICAgICAgICBjbGFzcz1cInEtbXQtc21cIlxuICAgICAgICAvPlxuICAgICAgICA8cS1pbnB1dFxuICAgICAgICAgIHYtbW9kZWw9XCJ1c2VyRGF0YS5lbWFpbFwiXG4gICAgICAgICAgdHlwZT1cImVtYWlsXCJcbiAgICAgICAgICBsYWJlbD1cIuydtOuplOydvFwiXG4gICAgICAgICAgZmlsbGVkXG4gICAgICAgICAgb3V0bGluZWRcbiAgICAgICAgICBoaW50PVwi7J2066mU7J287J2EIOyeheugpe2VmOyEuOyalFwiXG4gICAgICAgICAgYXV0b2NvbXBsZXRlPVwiZW1haWxcIlxuICAgICAgICAgIGNsYXNzPVwicS1tdC1zbVwiXG4gICAgICAgIC8+XG4gICAgICAgIDxxLWlucHV0XG4gICAgICAgICAgdi1tb2RlbD1cInVzZXJEYXRhLnBvc3Rjb2RlXCJcbiAgICAgICAgICB0eXBlPVwibnVtYmVyXCJcbiAgICAgICAgICBsYWJlbD1cIuyasO2OuOuyiO2YuFwiXG4gICAgICAgICAgZmlsbGVkXG4gICAgICAgICAgb3V0bGluZWRcbiAgICAgICAgICBoaW50PVwi7Jqw7Y6467KI7Zi466W8IOyeheugpe2VmOyEuOyalCAoNeyekOumrClcIlxuICAgICAgICAgIG1pbj1cIjEwMDAwXCJcbiAgICAgICAgICBtYXg9XCI5OTk5OVwiXG4gICAgICAgICAgYXV0b2NvbXBsZXRlPVwicG9zdGFsLWNvZGVcIlxuICAgICAgICAgIGNsYXNzPVwicS1tdC1zbVwiXG4gICAgICAgIC8+XG4gICAgICAgIDxxLWlucHV0XG4gICAgICAgICAgdi1tb2RlbD1cInVzZXJEYXRhLmFkZHIxXCJcbiAgICAgICAgICBsYWJlbD1cIuyjvOyGjCAxXCJcbiAgICAgICAgICBmaWxsZWRcbiAgICAgICAgICBvdXRsaW5lZFxuICAgICAgICAgIGhpbnQ9XCLso7zshozrpbwg7J6F66Cl7ZWY7IS47JqUXCJcbiAgICAgICAgICBhdXRvY29tcGxldGU9XCJhZGRyZXNzLWxpbmUxXCJcbiAgICAgICAgICBjbGFzcz1cInEtbXQtc21cIlxuICAgICAgICAvPlxuICAgICAgICA8cS1pbnB1dFxuICAgICAgICAgIHYtbW9kZWw9XCJ1c2VyRGF0YS5hZGRyMlwiXG4gICAgICAgICAgbGFiZWw9XCLso7zshowgMlwiXG4gICAgICAgICAgZmlsbGVkXG4gICAgICAgICAgb3V0bGluZWRcbiAgICAgICAgICBoaW50PVwi7IS467aAIOyjvOyGjOulvCDsnoXroKXtlZjshLjsmpRcIlxuICAgICAgICAgIGF1dG9jb21wbGV0ZT1cImFkZHJlc3MtbGluZTJcIlxuICAgICAgICAgIGNsYXNzPVwicS1tdC1zbVwiXG4gICAgICAgIC8+XG5cbiAgICAgICAgPCEtLSDsoJzstpwg67CPIOy3qOyGjCDrsoTtirwgLS0+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJxLW10LWxnXCI+XG4gICAgICAgICAgPHEtYnRuIEBjbGljaz1cImhhbmRsZVN1Ym1pdFwiIGNvbG9yPVwicHJpbWFyeVwiPuyeheugpSDrgrTsmqkg7KCc7LacPC9xLWJ0bj5cbiAgICAgICAgICA8cS1idG4gQGNsaWNrPVwiY2FuY2VsU3VibWl0XCIgY29sb3I9XCJzZWNvbmRhcnlcIiBmbGF0IGNsYXNzPVwicS1tbC1zbVwiPiDsnpHsl4Ug7Leo7IaMIDwvcS1idG4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgPC9xLWNhcmQtc2VjdGlvbj5cbiAgPC9xLWNhcmQ+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwPlxuaW1wb3J0IHsgcmVmIH0gZnJvbSAndnVlJ1xuaW1wb3J0IHsgdmFsaWRhdGVOZXdQYXNzd29yZCB9IGZyb20gJy4uL3V0aWxzL3ZhbGlkYXRlTmV3UGFzc3dvcmQnXG5pbXBvcnQgeyB2YWxpZGF0ZUVtYWlsIH0gZnJvbSAnLi4vdXRpbHMvdmFsaWRhdGVFbWFpbCdcbmltcG9ydCB7IHZhbGlkYXRlVGVsbm8gfSBmcm9tICcuLi91dGlscy92YWxpZGF0ZVRlbG5vJ1xuaW1wb3J0IHsgQVBJcyB9IGZyb20gJy4uL3V0aWxzL0FQSXMnXG5pbXBvcnQgeyBtZXNzYWdlQ29tbW9uIH0gZnJvbSAnLi4vdXRpbHMvbWVzc2FnZUNvbW1vbidcblxuLy8g7IKs7Jqp7J6QIOuNsOydtO2EsCDstIjquLDtmZRcbmNvbnN0IHVzZXJEYXRhID0gcmVmKHtcbiAgdXNlcmlkOiAnJyxcbiAgcGFzc3dvcmQ6ICcnLFxuICBwYXNzd29yZDI6ICcnLFxuICB1c2VybmFtZTogJycsXG4gIGVtYWlsOiAnJyxcbiAgdGVsbm86ICcnLFxuICBwb3N0Y29kZTogJycsXG4gIGFkZHIxOiAnJyxcbiAgYWRkcjI6ICcnLFxuICByb2xlOiAnJyxcbn0pXG5cbi8vIOyCrOyaqeyekCDsl63tlaAg7Ji17IWYIOygleydmCAo67Cw7Je066GcIOyEoOyWuClcbmNvbnN0IHJvbGVPcHRpb25zID0gW1xuICB7IGxhYmVsOiAn7LSd6rSEIOq0gOumrOyekCcsIHZhbHVlOiAnYWRtaW4nIH0sXG4gIHsgbGFiZWw6ICfrjIDtmowg7Jq07JiB7J6QJywgdmFsdWU6ICdhZG1pbm0nIH0sXG4gIHsgbGFiZWw6ICfsnbzrsJgg7IKs7Jqp7J6QJywgdmFsdWU6ICd1c2VyJyB9LFxuXVxuY29uc3QgaXNWYWxpZFRlbG5vID0gcmVmKGZhbHNlKVxuY29uc3QgYXV0aENvZGVJbnB1dE1vZGUgPSByZWYoZmFsc2UpXG5jb25zdCBtZXNzYWdlID0gcmVmKCcnKVxuXG4vLyDsoITtmZTrsojtmLgg7KSR67O17J2EIO2ZleyduO2VmOqzoCDsnbjspp0g67KI7Zi466W8IOuztOuDhC5cbmNvbnN0IGhhbmRsZVZhbGlkYXRlVGVsbm8gPSBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IHJlc3VsdCA9IGF3YWl0IHZhbGlkYXRlVGVsbm8odXNlckRhdGEudmFsdWUudGVsbm8pXG4gIGlmICghcmVzdWx0LnN1Y2Nlc3MpIHtcbiAgICBhbGVydChyZXN1bHQubWVzc2FnZSkgLy8g6rKA7KadIOyLpO2MqCDrqZTsi5zsp4Ag7Lac66ClXG4gICAgbWVzc2FnZS52YWx1ZSA9ICcnXG4gICAgcmV0dXJuXG4gIH1cblxuICB1c2VyRGF0YS52YWx1ZS5hdXRoTnVtYmVyID0gJydcbiAgYXV0aENvZGVJbnB1dE1vZGUudmFsdWUgPSB0cnVlXG5cbiAgdHJ5IHtcbiAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGZldGNoKEFQSXMuU0VORF9PTkVfU01TLCB7XG4gICAgICBtZXRob2Q6ICdQT1NUJyxcbiAgICAgIGhlYWRlcnM6IHtcbiAgICAgICAgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJywgLy8gSlNPTiDtmJXsi53snZgg7JqU7LKtIOuNsOydtO2EsFxuICAgICAgfSxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHVzZXJEYXRhLnZhbHVlKSwgLy8gdXNlckRhdGEudmFsdWXrpbwgSlNPTuycvOuhnCDsp4HroKztmZRcbiAgICB9KVxuXG4gICAgaWYgKCFyZXNwb25zZS5vaykge1xuICAgICAgY29uc3QgZXJyb3JSZXNwb25zZSA9IGF3YWl0IHJlc3BvbnNlLmpzb24oKVxuICAgICAgbWVzc2FnZS52YWx1ZSA9IGVycm9yUmVzcG9uc2UubWVzc2FnZVxuICAgICAgcmV0dXJuXG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHJlc3BvbnNlRGF0YSA9IGF3YWl0IHJlc3BvbnNlLmpzb24oKSAvLyDsnZHri7Ug642w7J207YSw66W8IEpTT07snLzroZwg67OA7ZmYXG4gICAgICBtZXNzYWdlLnZhbHVlID0gcmVzcG9uc2VEYXRhLm1lc3NhZ2UgLy8g66mU7Iuc7KeAIOyEpOyglVxuICAgIH1cbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBoYW5kbGVFcnJvcihlcnJvcikgLy8g7JeQ65+sIOyymOumrCDtlajsiJgg7Zi47LacXG4gIH1cbn1cblxuLy/soITtmZTrsojtmLjrpbwg67OA6rK97ZWcIOqyveyasFxuY29uc3QgcmVzZXRUZWxub1N0YXR1cyA9ICgpID0+IHtcbiAgbWVzc2FnZS52YWx1ZSA9ICfsoITtmZTrsojtmLjqsIAg67OA6rK965CY7JeI7Iq164uI64ukLiDsnbjspp3rsojtmLgg67Cc7Iah7J2EIOuIjOufrOyjvOyEuOyalC4nXG4gIGlzVmFsaWRUZWxuby52YWx1ZSA9IGZhbHNlXG59XG5cbi8v7J247Kad67KI7Zi46rCAIOyeheugpeuQnCDqsr3smrBcbmNvbnN0IGNoZWNrQXV0aE51bWJlciA9ICgpID0+IHtcbiAgaWYgKHVzZXJEYXRhLnZhbHVlLmF1dGhOdW1iZXIubGVuZ3RoID09PSA2KSBjb21wYXJlQXV0aE51bWJlcigpXG59XG5cbi8v7J6F66Cl65CcIOyduOymneuyiO2YuOulvCDshJzrsoTsl5Ag7JqU7LKt7ZWY7JesIOu5hOq1kFxuY29uc3QgY29tcGFyZUF1dGhOdW1iZXIgPSBhc3luYyAoKSA9PiB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaChBUElzLlZFUklGWV9DT0RFLCB7XG4gICAgICBtZXRob2Q6ICdQT1NUJyxcbiAgICAgIGhlYWRlcnM6IHtcbiAgICAgICAgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJywgLy8gSlNPTiDtmJXsi53snZgg7JqU7LKtIOuNsOydtO2EsFxuICAgICAgfSxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHVzZXJEYXRhLnZhbHVlKSwgLy8gdXNlckRhdGEudmFsdWXrpbwgSlNPTuycvOuhnCDsp4HroKztmZRcbiAgICB9KVxuXG4gICAgaWYgKCFyZXNwb25zZS5vaykge1xuICAgICAgLy8g7J2R64u1IOyDge2DnOqwgCDsmKTrpZjsnbwg6rK97JqwXG4gICAgICBjb25zdCBlcnJvclJlc3BvbnNlID0gYXdhaXQgcmVzcG9uc2UuanNvbigpIC8vIOyXkOufrCDsnZHri7Ug642w7J207YSw66W8IEpTT07snLzroZwg67OA7ZmYXG4gICAgICBtZXNzYWdlLnZhbHVlID0gZXJyb3JSZXNwb25zZS5tZXNzYWdlIC8vIOyXkOufrCDrqZTsi5zsp4Ag7ISk7KCVXG4gICAgICByZXR1cm4gLy8g7ZWo7IiYIOyiheujjFxuICAgIH0gZWxzZSB7XG4gICAgICAvLyDsnZHri7Ug7IOB7YOc6rCAIOyEseqzteydvCDqsr3smrBcbiAgICAgIG1lc3NhZ2UudmFsdWUgPSAn7J247Kad67KI7Zi46rCAIO2ZleyduOuQmOyXiOyKteuLiOuLpC4nIC8vIOyEseqztSDrqZTsi5zsp4Ag7ISk7KCVXG4gICAgICBpc1ZhbGlkVGVsbm8udmFsdWUgPSB0cnVlIC8vIOycoO2aqO2VnCDsoITtmZTrsojtmLjroZwg7IOB7YOcIOuzgOqyvVxuICAgICAgYXV0aENvZGVJbnB1dE1vZGUudmFsdWUgPSBmYWxzZSAvLyDsnbjspp0g7L2U65OcIOyeheugpSDrqqjrk5wg67mE7Zmc7ISx7ZmUXG4gICAgICB1c2VyRGF0YS52YWx1ZS5hdXRoTnVtYmVyID0gJycgLy8g7J247KadIOuyiO2YuCDstIjquLDtmZRcbiAgICAgIHJlc2V0VXNlckRhdGEoKSAvLyDsgqzsmqnsnpAg642w7J207YSwIOy0iOq4sO2ZlFxuICAgIH1cbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBoYW5kbGVFcnJvcihlcnJvcikgLy8g7JeQ65+sIOyymOumrCDtlajsiJgg7Zi47LacXG4gIH1cbn1cblxuLy/snpHsl4Ug7Leo7IaMXG5jb25zdCBjYW5jZWxTdWJtaXQgPSBhc3luYyAoKSA9PiB7XG4gIGlzVmFsaWRUZWxuby52YWx1ZSA9IGZhbHNlXG4gIG1lc3NhZ2UudmFsdWUgPSAnJ1xufVxuXG4vLyDsoJzstpwg7ZWo7IiYXG5jb25zdCBoYW5kbGVTdWJtaXQgPSBhc3luYyAoKSA9PiB7XG4gIGlmICghdmFsaWRhdGVJbnB1dCgpKSByZXR1cm5cblxuICAvLyDruYTrsIDrsojtmLgg6rKA7KadXG4gIGNvbnN0IHBhc3N3b3JkUmVzdWx0ID0gdmFsaWRhdGVOZXdQYXNzd29yZCh1c2VyRGF0YS52YWx1ZS5wYXNzd29yZClcbiAgaWYgKCFwYXNzd29yZFJlc3VsdC5pc1ZhbGlkKSB7XG4gICAgYWxlcnQocGFzc3dvcmRSZXN1bHQubWVzc2FnZSkgLy8g6rKA7KadIOyLpO2MqCDrqZTsi5zsp4Ag7Lac66ClXG4gICAgcmV0dXJuXG4gIH1cblxuICAvLyDsnbTrqZTsnbwg6rKA7KadXG4gIGNvbnN0IGVtYWlsUmVzdWx0ID0gYXdhaXQgdmFsaWRhdGVFbWFpbCh1c2VyRGF0YS52YWx1ZS5lbWFpbCwgdXNlckRhdGEudmFsdWUudGVsbm8pXG4gIGlmICghZW1haWxSZXN1bHQuc3VjY2Vzcykge1xuICAgIGFsZXJ0KGVtYWlsUmVzdWx0Lm1lc3NhZ2UpIC8vIOqygOymnSDsi6TtjKgg66mU7Iuc7KeAIOy2nOugpVxuICAgIHJldHVyblxuICB9XG4gIGNvbnN0IGJvZHlEYXRhID0gbmV3IFVSTFNlYXJjaFBhcmFtcyh7XG4gICAgLi4udXNlckRhdGEudmFsdWUsIC8vIHVzZXJEYXRhLnZhbHVl7J2YIOuqqOuToCDqsJIg7Y+s7ZWoXG4gICAgcm9sZTogdXNlckRhdGEudmFsdWUucm9sZS52YWx1ZSwgLy8gcm9sZSDqsJLrp4wgcm9sZVZhbHVl66GcIOq1kOyytFxuICB9KS50b1N0cmluZygpXG5cbiAgdHJ5IHtcbiAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGZldGNoKEFQSXMuUkVHSVNURVJfVVNFUiwge1xuICAgICAgbWV0aG9kOiAnUE9TVCcsXG4gICAgICBoZWFkZXJzOiB7XG4gICAgICAgICdDb250ZW50LVR5cGUnOiAnYXBwbGljYXRpb24veC13d3ctZm9ybS11cmxlbmNvZGVkJywgLy8g7JqU7LKtIOuNsOydtO2EsCDtmJXsi50g7KeA7KCVXG4gICAgICB9LFxuICAgICAgYm9keTogYm9keURhdGEsXG4gICAgfSlcblxuICAgIGlmICghcmVzcG9uc2Uub2spIHtcbiAgICAgIC8vIOydkeuLtSDsg4Htg5zqsIAg7Jik66WY7J28IOqyveyasFxuICAgICAgLy8gY29uc3QgZXJyb3JSZXNwb25zZSA9IGF3YWl0IHJlc3BvbnNlLmpzb24oKVxuICAgICAgY29uc3QgZXJyb3JSZXNwb25zZSA9IHJlc3BvbnNlXG4gICAgICBtZXNzYWdlLnZhbHVlID0gZXJyb3JSZXNwb25zZS5tZXNzYWdlIC8vIOyXkOufrCDrqZTsi5zsp4Ag7ISk7KCVXG4gICAgICByZXR1cm4gLy8g7ZWo7IiYIOyiheujjFxuICAgIH0gZWxzZSB7XG4gICAgICAvLyDsnZHri7Ug7IOB7YOc6rCAIOyEseqzteydvCDqsr3smrBcbiAgICAgIG1lc3NhZ2UudmFsdWUgPSAn7IKs7Jqp7J6Q6rCAIOyEseqzteyggeycvOuhnCDrk7HroZ3rkJjsl4jsirXri4jri6QuJyAvLyDshLHqs7Ug66mU7Iuc7KeAIOyEpOyglVxuICAgICAgaXNWYWxpZFRlbG5vLnZhbHVlID0gZmFsc2UgLy8g7KCE7ZmU67KI7Zi4IOycoO2aqCDsg4Htg5wg7LSI6riw7ZmUXG4gICAgfVxuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGhhbmRsZUVycm9yKGVycm9yKSAvLyDsl5Drn6wg7LKY66asIO2VqOyImCDtmLjstpxcbiAgfVxufVxuXG4vLyDsnoXroKXqsJIg6rKA7KadXG5jb25zdCB2YWxpZGF0ZUlucHV0ID0gKCkgPT4ge1xuICBjb25zdCB7IHBhc3N3b3JkLCBwYXNzd29yZDIsIHVzZXJuYW1lIH0gPSB1c2VyRGF0YS52YWx1ZVxuICBpZiAoIXBhc3N3b3JkKSB7XG4gICAgbWVzc2FnZS52YWx1ZSA9ICfruYTrsIDrsojtmLjrpbwg7J6F66Cl7ZW0IOyjvOyEuOyalC4gKOyYgeusuOqzvCDsiKvsnpDroZwg6rWs7ISx65CcIDbsnpDrpqwg7J207IOBKSdcbiAgICByZXR1cm4gZmFsc2VcbiAgfVxuICBpZiAoIXBhc3N3b3JkMikge1xuICAgIG1lc3NhZ2UudmFsdWUgPSAn7ZmV7J24IOu5hOuwgOuyiO2YuOulvCDsnoXroKXtlbQg7KO87IS47JqULidcbiAgICByZXR1cm4gZmFsc2VcbiAgfVxuICBpZiAocGFzc3dvcmQgIT09IHBhc3N3b3JkMikge1xuICAgIG1lc3NhZ2UudmFsdWUgPSAn67mE67CA67KI7Zi46rCAIOydvOy5mO2VmOyngCDslYrsirXri4jri6QuJ1xuICAgIHJldHVybiBmYWxzZVxuICB9XG4gIGlmICghdXNlcm5hbWUpIHJldHVybiBhbGVydCgn7IKs7Jqp7J6QIOydtOumhOydhCDsnoXroKXtlbQg7KO87IS47JqULicpICYmIGZhbHNlXG4gIHJldHVybiB0cnVlXG59XG5cbi8vIOyeheugpSDtlYTrk5wg66as7IWLXG5mdW5jdGlvbiByZXNldFVzZXJEYXRhKCkge1xuICBjb25zdCB0ZWxubyA9IHVzZXJEYXRhLnZhbHVlLnRlbG5vIC8vIOq4sOyhtCDsoITtmZTrsojtmLgg6rCSIOyggOyepVxuICB1c2VyRGF0YS52YWx1ZSA9IHtcbiAgICB0ZWxubywgLy8g6riw7KG0IOyghO2ZlOuyiO2YuCDsnKDsp4BcbiAgICBwYXNzd29yZDogJycsXG4gICAgcGFzc3dvcmQyOiAnJyxcbiAgICB1c2VybmFtZTogJycsXG4gICAgZW1haWw6ICcnLFxuICAgIHBvc3Rjb2RlOiAnJyxcbiAgICBhZGRyMTogJycsXG4gICAgYWRkcjI6ICcnLFxuICAgIHJvbGU6ICcnLFxuICB9XG59XG5cbi8vIOyYpOulmCDrqZTsi5zsp4Ag7Lac66ClXG5jb25zdCBoYW5kbGVFcnJvciA9IChlcnJvcikgPT4ge1xuICBpZiAoZXJyb3IubWVzc2FnZSA9PT0gJ0ZhaWxlZCB0byBmZXRjaCcpIHtcbiAgICBtZXNzYWdlLnZhbHVlID0gbWVzc2FnZUNvbW1vbi5FUlJfTkVUV09SS1xuICB9IGVsc2Uge1xuICAgIG1lc3NhZ2UudmFsdWUgPSBtZXNzYWdlQ29tbW9uLkVSUl9FVENcbiAgICBjb25zb2xlLmVycm9yKCdBbiBlcnJvciBvY2N1cnJlZDonLCBlcnJvci5tZXNzYWdlKVxuICB9XG59XG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbi8qIO2ZlOuptCDrp6gg7IOB64uo7JeQIOychOy5mO2VmOuPhOuhnSDsl6zrsLEg7KCc6rGwICovXG4ubm8tcGFkZGluZyB7XG4gIG1hcmdpbjogMDtcbiAgcGFkZGluZzogMDtcbn1cbi5mdWxsLXdpZHRoIHtcbiAgd2lkdGg6IDEwMCU7XG59XG4uY29tbW9uLWNvbnRhaW5lciB7XG4gIHBhZGRpbmc6IDIwcHg7XG59XG4ubWVzc2FnZS1ib3gge1xuICBtYXJnaW4tdG9wOiAxMHB4O1xuICBjb2xvcjogcmVkO1xufVxuLmlucHV0LWJveCBsYWJlbCB7XG4gIGRpc3BsYXk6IGJsb2NrO1xuICBtYXJnaW46IDEwcHggMDtcbn1cbjwvc3R5bGU+XG4iXSwibmFtZXMiOlsiX2NyZWF0ZUJsb2NrIiwiX3dpdGhDdHgiLCJfY3JlYXRlVk5vZGUiLCJfY3JlYXRlRWxlbWVudFZOb2RlIiwiX2NyZWF0ZVRleHRWTm9kZSIsIl9vcGVuQmxvY2siLCJfY3JlYXRlRWxlbWVudEJsb2NrIiwiX2NyZWF0ZUNvbW1lbnRWTm9kZSIsIl90b0Rpc3BsYXlTdHJpbmciXSwibWFwcGluZ3MiOiI7Ozs7O0FBQ08sTUFBTSxzQkFBc0IsQ0FBQyxVQUFVO0FBRTVDLE1BQUksQ0FBQyxTQUFTLE1BQU0sU0FBUyxHQUFHO0FBQzlCLFdBQU87QUFBQSxNQUNMLFNBQVM7QUFBQSxNQUNULFNBQVM7QUFBQSxJQUNWO0FBQUEsRUFDTDtBQUdFLFFBQU0sWUFBWSxXQUFXLEtBQUssS0FBSztBQUN2QyxNQUFJLENBQUMsV0FBVztBQUNkLFdBQU87QUFBQSxNQUNMLFNBQVM7QUFBQSxNQUNULFNBQVM7QUFBQSxJQUNWO0FBQUEsRUFDTDtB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
