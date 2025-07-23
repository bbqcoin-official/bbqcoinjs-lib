'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.bbqcoin = void 0;
exports.bbqcoin = {
  messagePrefix: '\u0018BBQcoin Signed Message:\n',
  bech32: 'bbq',
  bip32: {
    public: 0x0488b21e,
    private: 0x0488ade4,
  },
  pubKeyHash: 85,
  scriptHash: 6,
  wif: 213,
};
exports.testnet = {
  messagePrefix: '\u0018BBQcoin Signed Message:\n',
  bech32: 'tbq',
  bip32: {
    public: 0x0488b21e,
    private: 0x0488ade4,
  },
  pubKeyHash: 85,
  scriptHash: 6,
  wif: 213,
};
