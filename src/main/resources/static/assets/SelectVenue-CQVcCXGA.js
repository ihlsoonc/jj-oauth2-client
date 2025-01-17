import { g as getSessionContext, A as APIs, m as messageCommon, n as navigate, a as saveSessionData, Q as QBanner } from "./messageCommon-6WP6T-Yr.js";
import { _ as _export_sfc, Z as useRouter, r as ref, o as onMounted, X as openBlock, Y as createBlock, a1 as withCtx, a2 as Dialog, ab as QCard, a9 as createBaseVNode, a3 as createVNode, a5 as createTextVNode, a8 as createCommentVNode, a6 as createElementBlock, ae as renderList, af as Fragment, aa as QCardSection, a7 as toDisplayString } from "./index-D0Gb3Wb3.js";
import { Q as QList, a as QItem } from "./QList-C66xypmR.js";
import { Q as QPage } from "./QPage-BXCiIFW_.js";
import { c as customFetch } from "./customFetch-MFt8Bgez.js";
const __vite_glob_0_0 = "/assets/a1-mvsxoZNp.jpg";
const __vite_glob_0_1 = "/assets/a2-DhENVakD.jpg";
const __vite_glob_0_2 = "/assets/a3-DiDXHI4u.jpg";
const __vite_glob_0_3 = "/assets/a1-mvsxoZNp.jpg";
const __vite_glob_0_4 = "/assets/a1-mvsxoZNp.jpg";
const __vite_glob_0_5 = "/assets/a2-DhENVakD.jpg";
const _sfc_main = {
  __name: "SelectVenue",
  setup(__props, { expose: __expose }) {
    __expose();
    const router = useRouter();
    const sessionContext = getSessionContext();
    const venueArray = ref([]);
    const selectedVenueCd = ref("");
    const message = ref("");
    const fetchVenues = async () => {
      try {
        const response = await customFetch(APIs.GET_ALL_VENUES, {
          method: "GET"
        });
        venueArray.value = await response.json();
      } catch (error) {
        handleError(error);
        return;
      }
    };
    const getImageUrl = (fileName) => {
      const url = new URL((/* @__PURE__ */ Object.assign({ "../assets/images/venues/a1.jpg": __vite_glob_0_0, "../assets/images/venues/a2.jpg": __vite_glob_0_1, "../assets/images/venues/a3.jpg": __vite_glob_0_2, "../assets/images/venues/a4.jpg": __vite_glob_0_3, "../assets/images/venues/a5.jpg": __vite_glob_0_4, "../assets/images/venues/a6.jpg": __vite_glob_0_5 }))[`../assets/images/venues/${fileName}`], import.meta.url).href;
      return url;
    };
    const handleSelectVenue = (index) => {
      const venue = venueArray.value[index];
      selectedVenueCd.value = venue.venue_cd;
      saveSessionData(sessionContext, {
        venueCd: selectedVenueCd.value
      });
      navigate(router, sessionContext, "manageVenue");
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
    onMounted(async () => {
      fetchVenues();
    });
    const __returned__ = { router, sessionContext, venueArray, selectedVenueCd, message, fetchVenues, getImageUrl, handleSelectVenue, handleError, ref, onMounted, get useRouter() {
      return useRouter;
    }, get customFetch() {
      return customFetch;
    }, get navigate() {
      return navigate;
    }, get getSessionContext() {
      return getSessionContext;
    }, get saveSessionData() {
      return saveSessionData;
    }, get Dialog() {
      return Dialog;
    }, get APIs() {
      return APIs;
    }, get messageCommon() {
      return messageCommon;
    } };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
};
const _hoisted_1 = { class: "text-h6" };
const _hoisted_2 = ["src", "alt", "onClick"];
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createBlock(QPage, null, {
    default: withCtx(() => [
      !$setup.venueArray || $setup.venueArray.length === 0 ? (openBlock(), createBlock(QCard, { key: 0 }, {
        default: withCtx(() => [
          _cache[1] || (_cache[1] = createBaseVNode("br", null, null, -1)),
          _cache[2] || (_cache[2] = createBaseVNode("br", null, null, -1)),
          createVNode(QBanner, null, {
            default: withCtx(() => _cache[0] || (_cache[0] = [
              createTextVNode("현재 경기장 정보가 없습니다.")
            ])),
            _: 1
          }),
          _cache[3] || (_cache[3] = createBaseVNode("br", null, null, -1)),
          _cache[4] || (_cache[4] = createBaseVNode("br", null, null, -1))
        ]),
        _: 1
      })) : createCommentVNode("", true),
      $setup.venueArray && $setup.venueArray.length > 0 ? (openBlock(), createBlock(QCard, {
        key: 1,
        class: "columnflex-container"
      }, {
        default: withCtx(() => [
          _cache[5] || (_cache[5] = createBaseVNode("h6", null, "경기장을 선택하세요.", -1)),
          createVNode(QList, null, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList($setup.venueArray, (venue, index) => {
                return openBlock(), createBlock(QItem, {
                  key: venue.venue_cd,
                  class: "q-mb-md"
                }, {
                  default: withCtx(() => [
                    createVNode(QCard, {
                      onClick: ($event) => $setup.handleSelectVenue(index),
                      class: "full-width"
                    }, {
                      default: withCtx(() => [
                        createVNode(QCardSection, null, {
                          default: withCtx(() => [
                            createBaseVNode("div", _hoisted_1, toDisplayString(venue.venue_name), 1)
                          ]),
                          _: 2
                        }, 1024),
                        createBaseVNode("img", {
                          src: $setup.getImageUrl(venue.venue_img_file),
                          alt: venue.venue_name,
                          class: "venue-image",
                          onClick: ($event) => $setup.handleSelectVenue(index),
                          ratio: "16/9"
                        }, null, 8, _hoisted_2)
                      ]),
                      _: 2
                    }, 1032, ["onClick"])
                  ]),
                  _: 2
                }, 1024);
              }), 128))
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
const SelectVenue = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-a474613e"], ["__file", "SelectVenue.vue"]]);
export {
  SelectVenue as default
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiU2VsZWN0VmVudWUtQ1FWY0NYR0EuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL3NyYy9hc3NldHMvaW1hZ2VzL3ZlbnVlcy9hMS5qcGc/dXJsIiwiLi4vLi4vLi4vc3JjL2Fzc2V0cy9pbWFnZXMvdmVudWVzL2EyLmpwZz91cmwiLCIuLi8uLi8uLi9zcmMvYXNzZXRzL2ltYWdlcy92ZW51ZXMvYTMuanBnP3VybCIsIi4uLy4uLy4uL3NyYy9hc3NldHMvaW1hZ2VzL3ZlbnVlcy9hNC5qcGc/dXJsIiwiLi4vLi4vLi4vc3JjL2Fzc2V0cy9pbWFnZXMvdmVudWVzL2E1LmpwZz91cmwiLCIuLi8uLi8uLi9zcmMvYXNzZXRzL2ltYWdlcy92ZW51ZXMvYTYuanBnP3VybCIsIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL1NlbGVjdFZlbnVlLnZ1ZSJdLCJzb3VyY2VzQ29udGVudCI6WyJleHBvcnQgZGVmYXVsdCBcIl9fVklURV9BU1NFVF9fRFFkdTZ2VnFfX1wiIiwiZXhwb3J0IGRlZmF1bHQgXCJfX1ZJVEVfQVNTRVRfX0I3b3k3cWVMX19cIiIsImV4cG9ydCBkZWZhdWx0IFwiX19WSVRFX0FTU0VUX19DalBoSjFrYV9fXCIiLCJleHBvcnQgZGVmYXVsdCBcIl9fVklURV9BU1NFVF9fREJ4WU0yZEpfX1wiIiwiZXhwb3J0IGRlZmF1bHQgXCJfX1ZJVEVfQVNTRVRfX0NGdG0zS3l3X19cIiIsImV4cG9ydCBkZWZhdWx0IFwiX19WSVRFX0FTU0VUX19EbGQ2dFFVVF9fXCIiLCI8dGVtcGxhdGU+XG4gIDxxLXBhZ2U+XG4gICAgPHEtY2FyZCB2LWlmPVwiIXZlbnVlQXJyYXkgfHwgdmVudWVBcnJheS5sZW5ndGggPT09IDBcIj5cbiAgICAgIDxiciAvPlxuICAgICAgPGJyIC8+XG4gICAgICA8cS1iYW5uZXI+7ZiE7J6sIOqyveq4sOyepSDsoJXrs7TqsIAg7JeG7Iq164uI64ukLjwvcS1iYW5uZXI+XG4gICAgICA8YnIgLz5cbiAgICAgIDxiciAvPlxuICAgIDwvcS1jYXJkPlxuXG4gICAgPHEtY2FyZCB2LWlmPVwidmVudWVBcnJheSAmJiB2ZW51ZUFycmF5Lmxlbmd0aCA+IDBcIiBjbGFzcz1cImNvbHVtbmZsZXgtY29udGFpbmVyXCI+XG4gICAgICA8aDY+6rK96riw7J6l7J2EIOyEoO2Dne2VmOyEuOyalC48L2g2PlxuICAgICAgPHEtbGlzdD5cbiAgICAgICAgPHEtaXRlbSB2LWZvcj1cIih2ZW51ZSwgaW5kZXgpIGluIHZlbnVlQXJyYXlcIiA6a2V5PVwidmVudWUudmVudWVfY2RcIiBjbGFzcz1cInEtbWItbWRcIj5cbiAgICAgICAgICA8cS1jYXJkIEBjbGljaz1cImhhbmRsZVNlbGVjdFZlbnVlKGluZGV4KVwiIGNsYXNzPVwiZnVsbC13aWR0aFwiPlxuICAgICAgICAgICAgPHEtY2FyZC1zZWN0aW9uPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwidGV4dC1oNlwiPnt7IHZlbnVlLnZlbnVlX25hbWUgfX08L2Rpdj5cbiAgICAgICAgICAgIDwvcS1jYXJkLXNlY3Rpb24+XG4gICAgICAgICAgICA8IS0tIHEtaW1n7IKs7Jqp7IucIOydtOuvuOyngOqwgCDslYjrlqAgIGltZyB0YWfsgqzsmqkgLS0+XG4gICAgICAgICAgICA8aW1nXG4gICAgICAgICAgICAgIDpzcmM9XCJnZXRJbWFnZVVybCh2ZW51ZS52ZW51ZV9pbWdfZmlsZSlcIlxuICAgICAgICAgICAgICA6YWx0PVwidmVudWUudmVudWVfbmFtZVwiXG4gICAgICAgICAgICAgIGNsYXNzPVwidmVudWUtaW1hZ2VcIlxuICAgICAgICAgICAgICBAY2xpY2s9XCJoYW5kbGVTZWxlY3RWZW51ZShpbmRleClcIlxuICAgICAgICAgICAgICByYXRpbz1cIjE2LzlcIlxuICAgICAgICAgICAgLz5cbiAgICAgICAgICA8L3EtY2FyZD5cbiAgICAgICAgPC9xLWl0ZW0+XG4gICAgICA8L3EtbGlzdD5cbiAgICA8L3EtY2FyZD5cbiAgPC9xLXBhZ2U+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwPlxuaW1wb3J0IHsgcmVmLCBvbk1vdW50ZWQgfSBmcm9tICd2dWUnXG5pbXBvcnQgeyB1c2VSb3V0ZXIgfSBmcm9tICd2dWUtcm91dGVyJ1xuaW1wb3J0IGN1c3RvbUZldGNoIGZyb20gJy4uL3V0aWxzL2N1c3RvbUZldGNoJ1xuaW1wb3J0IHsgbmF2aWdhdGUgfSBmcm9tICcuLi91dGlscy9uYXZpZ2F0ZSdcbmltcG9ydCB7IGdldFNlc3Npb25Db250ZXh0LCBzYXZlU2Vzc2lvbkRhdGEgfSBmcm9tICcuLi91dGlscy9zZXNzaW9uRnVuY3Rpb25zJ1xuaW1wb3J0IHsgRGlhbG9nIH0gZnJvbSAncXVhc2FyJ1xuaW1wb3J0IHsgQVBJcyB9IGZyb20gJy4uL3V0aWxzL0FQSXMnXG5pbXBvcnQgeyBtZXNzYWdlQ29tbW9uIH0gZnJvbSAnLi4vdXRpbHMvbWVzc2FnZUNvbW1vbidcblxuY29uc3Qgcm91dGVyID0gdXNlUm91dGVyKClcblxuLy8g7IS47IWYIOq0gOugqCDrs4DsiJhcbmNvbnN0IHNlc3Npb25Db250ZXh0ID0gZ2V0U2Vzc2lvbkNvbnRleHQoKVxuXG4vLyDsnoXroKUg67CPIOyDge2DnCDqtIDroKgg67OA7IiYXG5jb25zdCB2ZW51ZUFycmF5ID0gcmVmKFtdKVxuY29uc3Qgc2VsZWN0ZWRWZW51ZUNkID0gcmVmKCcnKVxuY29uc3QgbWVzc2FnZSA9IHJlZignJylcblxuLy8g7ISc67KE7JeQ7IScIOqyveq4sOyepSDrjbDsnbTthLDrpbwg6rCA7KC47Jik64qUIO2VqOyImFxuY29uc3QgZmV0Y2hWZW51ZXMgPSBhc3luYyAoKSA9PiB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBjdXN0b21GZXRjaChBUElzLkdFVF9BTExfVkVOVUVTLCB7XG4gICAgICBtZXRob2Q6ICdHRVQnLFxuICAgIH0pXG4gICAgdmVudWVBcnJheS52YWx1ZSA9IGF3YWl0IHJlc3BvbnNlLmpzb24oKVxuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGhhbmRsZUVycm9yKGVycm9yKVxuICAgIHJldHVyblxuICB9XG59XG5cbi8vIOydtOuvuOyngCBVUkwg7IOd7ISxIO2VqOyImFxuY29uc3QgZ2V0SW1hZ2VVcmwgPSAoZmlsZU5hbWUpID0+IHtcbiAgY29uc3QgdXJsID0gbmV3IFVSTChgLi4vYXNzZXRzL2ltYWdlcy92ZW51ZXMvJHtmaWxlTmFtZX1gLCBpbXBvcnQubWV0YS51cmwpLmhyZWZcbiAgcmV0dXJuIHVybFxufVxuXG4vLyDqsr3quLDsnqUg7ISg7YOdIOyymOumrFxuY29uc3QgaGFuZGxlU2VsZWN0VmVudWUgPSAoaW5kZXgpID0+IHtcbiAgY29uc3QgdmVudWUgPSB2ZW51ZUFycmF5LnZhbHVlW2luZGV4XVxuICBzZWxlY3RlZFZlbnVlQ2QudmFsdWUgPSB2ZW51ZS52ZW51ZV9jZFxuICBzYXZlU2Vzc2lvbkRhdGEoc2Vzc2lvbkNvbnRleHQsIHtcbiAgICB2ZW51ZUNkOiBzZWxlY3RlZFZlbnVlQ2QudmFsdWUsXG4gIH0pXG4gIG5hdmlnYXRlKHJvdXRlciwgc2Vzc2lvbkNvbnRleHQsICdtYW5hZ2VWZW51ZScpXG59XG5cbmNvbnN0IGhhbmRsZUVycm9yID0gKGVycm9yKSA9PiB7XG4gIC8vIOuEpO2KuOybjO2BrCDsmKTrpZhcbiAgaWYgKGVycm9yLm1lc3NhZ2UgPT09ICfrhKTtirjsm4ztgawg7Jik66WYIOuwnOyDnScpIHtcbiAgICBtZXNzYWdlLnZhbHVlID0gbWVzc2FnZUNvbW1vbi5FUlJfTkVUV09SS1xuICAgIHJldHVyblxuICB9XG4gIC8vIOq2jO2VnCDsmKTrpZgg7LKY66asICg0MDEg65iQ64qUIDQwMylcbiAgaWYgKGVycm9yLnN0YXR1cyA9PT0gNDAzIHx8IGVycm9yLnN0YXR1cyA9PT0gNDAxKSB7XG4gICAgRGlhbG9nLmNyZWF0ZSh7XG4gICAgICB0aXRsZTogJ+yYpOulmCcsXG4gICAgICBtZXNzYWdlOiAn7IS47IWY7J20IOunjOujjOuQmOyXiOqxsOuCmCDqtoztlZzsnbQg7JeG7Iq164uI64ukLiBcXG7ri6Tsi5wg66Gc6re47J247ZW0IOyjvOyEuOyalC4nLFxuICAgICAgb2s6IHtcbiAgICAgICAgbGFiZWw6ICftmZXsnbgnLFxuICAgICAgICBjb2xvcjogJ3ByaW1hcnknLFxuICAgICAgfSxcbiAgICAgIHBlcnNpc3RlbnQ6IHRydWUsXG4gICAgfSlcbiAgICBuYXZpZ2F0ZShyb3V0ZXIsIHNlc3Npb25Db250ZXh0LCAnbG9naW4nKSAvLyDroZzqt7jsnbgg7ZmU66m07Jy866GcIOydtOuPmVxuICB9IGVsc2Uge1xuICAgIC8vIOyEnOuyhOyXkOyEnCDsnZHri7XtlZwg7Jik66WYIO2RnOyLnFxuICAgIGlmIChlcnJvci5kYXRhKSB7XG4gICAgICBtZXNzYWdlLnZhbHVlID0gZXJyb3IuZGF0YS5tZXNzYWdlIHx8IG1lc3NhZ2VDb21tb24uRVJSX0VUQyAvLyDshJzrsoQg66mU7Iuc7KeAIOyEpOyglSDsl4bripQg6rK97JqwIOydvOuwmCDsmKTrpZgg66mU7Iuc7KeAIOyEpOygleyglVxuICAgIH0gZWxzZSB7XG4gICAgICBtZXNzYWdlLnZhbHVlID0gbWVzc2FnZUNvbW1vbi5FUlJfRVRDIC8vIOydvOuwmCDsmKTrpZgg66mU7Iuc7KeAIOyEpOyglVxuICAgIH1cbiAgfVxufVxuXG4vLyDsu7Ttj6zrhIztirjqsIAg66eI7Jq07Yq465CgIOuVjCDsi6Ttlolcbm9uTW91bnRlZChhc3luYyAoKSA9PiB7XG4gIGZldGNoVmVudWVzKClcbn0pXG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbi52ZW51ZS1pbWFnZSB7XG4gIGRpc3BsYXk6IGJsb2NrO1xuICB3aWR0aDogMTAwJTtcbiAgaGVpZ2h0OiBhdXRvO1xufVxuPC9zdHlsZT5cbiJdLCJuYW1lcyI6WyJfY3JlYXRlQmxvY2siLCJfd2l0aEN0eCIsIl9vcGVuQmxvY2siLCJfY3JlYXRlRWxlbWVudFZOb2RlIiwiX2NyZWF0ZVZOb2RlIiwiX2NyZWF0ZVRleHRWTm9kZSIsIl9jcmVhdGVDb21tZW50Vk5vZGUiLCJfY3JlYXRlRWxlbWVudEJsb2NrIiwiX0ZyYWdtZW50IiwiX3JlbmRlckxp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
