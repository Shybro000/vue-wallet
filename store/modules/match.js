const state = {
  matchMessage: [],
};

const mutations = {
  SET_MATCH_DATA:(state, currentTab)=>{
    state.matchMessage = currentTab
  },
};

const actions = {};

export default {
  namespaced: true,
  state,
  mutations,
  actions,
};
