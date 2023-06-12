const state = {
  coinList: [],
  currentChargeCoin: {},
};

const mutations = {
  SET_COIN_LIST: (state, coinList) => {
    state.coinList = coinList;
  },
  SET_CURRENT_COIN: (state, coin) => {
    state.currentChargeCoin = coin;
  },
};

const actions = {};

export default {
  namespaced: true,
  state,
  mutations,
  actions,
};
