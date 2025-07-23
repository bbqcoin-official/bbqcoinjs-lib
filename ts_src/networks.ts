// https://en.bitcoin.it/wiki/List_of_address_prefixes
// Dogecoin BIP32 is a proposed standard: https://bitcointalk.org/index.php?topic=409731
export interface Network {
  messagePrefix: string;
  bech32: string;
  bip32: Bip32;
  pubKeyHash: number;
  scriptHash: number;
  wif: number;
}

interface Bip32 {
  public: number;
  private: number;
}

export const bbqcoin: Network = {
  messagePrefix: '\u0018BBQcoin Signed Message:\n',
  bech32: 'bbq', // Not activated before V3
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
