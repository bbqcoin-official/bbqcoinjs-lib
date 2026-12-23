![bbqcoinjs-lib](assets/bbqcoin-wallet-desktop-app-banner.png)

# bbqcoinjs-lib: TypeScript library for building BBQCoin transactions

Keys, addresses and transaction assembly for node.js and browser applications.

<p align="center"><a href="https://github.com/bbqcoin-official/BBQCoin-wallet/blob/HEAD/LICENSE"><img src="assets/badge-license.svg" alt="License"></a> <a href="https://github.com/bbqcoin-official/BBQCoin-wallet/releases/latest"><img src="assets/badge-release.svg" alt="Release"></a></p>

## Downloads - v0.10.4.1

<p align="center"><a href="https://github.com/bbqcoin-official/BBQCoin-wallet/releases/latest/download/BBQCoin-wallet-v0.10.4.1-windows.exe"><img src="assets/download-windows.svg" alt="Download Windows"></a> <a href="https://github.com/bbqcoin-official/BBQCoin-wallet/releases/latest/download/BBQCoin-wallet-v0.10.4.1-macos.dmg"><img src="assets/download-macos.svg" alt="Download macOS"></a> <a href="https://github.com/bbqcoin-official/BBQCoin-wallet/releases/latest/download/BBQCoin-wallet-v0.10.4.1-linux.zip"><img src="assets/download-linux.svg" alt="Download Linux"></a></p>

| Platform | Requirements | File |
| --- | --- | --- |
| <img src="assets/platform-windows.svg" alt="platform Windows"> | Windows 10 (1909) or later, 64-bit | [`BBQCoin-wallet-v0.10.4.1-windows.exe`](https://github.com/bbqcoin-official/BBQCoin-wallet/releases/latest/download/BBQCoin-wallet-v0.10.4.1-windows.exe) |
| <img src="assets/platform-macos.svg" alt="platform macOS"> | macOS 12 or later | [`BBQCoin-wallet-v0.10.4.1-macos.dmg`](https://github.com/bbqcoin-official/BBQCoin-wallet/releases/latest/download/BBQCoin-wallet-v0.10.4.1-macos.dmg) |
| <img src="assets/platform-linux.svg" alt="platform Linux"> | x64, Ubuntu 20.04 or later, or equivalent | [`BBQCoin-wallet-v0.10.4.1-linux.zip`](https://github.com/bbqcoin-official/BBQCoin-wallet/releases/latest/download/BBQCoin-wallet-v0.10.4.1-linux.zip) |


> This repository is a developer library. The downloads above are the companion BBQCoin Wallet desktop app for Windows, macOS and Linux.

## What this repository does

bbqcoinjs-lib is a TypeScript library for building BBQCoin transactions and applications. It gives JavaScript and TypeScript projects the building blocks for BQC payments: key pairs, addresses, transaction inputs and outputs, and the code that turns them into a signed transaction that a node can accept.

The library follows the bitcoinjs-lib structure that many JavaScript wallet developers already know. It ships TypeScript sources in `ts_src` and built output in `src`, so a project can import the compiled files directly and read the typed source when it needs to check how a function works. The package manifest lists the entry points and dependencies. The library works in node.js and in browsers, which lets one codebase serve a backend service and a web tool.

The library handles transaction construction and signing with keys you supply. It does not store keys, does not keep a wallet file and does not ask for a 12-word recovery phrase. The keys you pass in are yours to protect, and any transaction you build is final once it reaches the network.

## Who uses it

JavaScript and TypeScript teams building on the BBQCoin network use this library. Wallet developers use it to assemble and sign BQC transactions. Services use it to build payouts, batch payments and sweep tools. Web tools use it to prepare a transaction in the browser and hand it to a signer.

The library pairs with the other tools on this account. [rust-bbqcoincore-rpc](https://github.com/bbqcoin-official/rust-bbqcoincore-rpc) gives Rust services access to a node over JSON-RPC, and [bbqcoin-ord-utils](https://github.com/bbqcoin-official/bbqcoin-ord-utils) supplies ordinal and inscription helpers for TypeScript projects. A team that runs a node and a JavaScript service can combine the libraries and keep the signing step in its own code.

## Setup

The library needs a Node.js environment, or a browser build step, plus a package manager.

1. Install a current Node.js release for backend work, or set up your bundler for browser work.
2. Add the library to your project from its repository address on the bbqcoin-official account.
3. Install dependencies using the manifest in the repository root.
4. Import the classes and helpers you need from the package entry point in your TypeScript or JavaScript code.
5. Build the package when you change the TypeScript sources, so the compiled output matches `ts_src`.

Test on small amounts before you move real BQC. Check every address twice before you sign, because a confirmed transaction cannot be reversed. Read the source for the functions you call when a payment matters, and keep private keys out of browser storage and out of logs.

## How a payment gets built

A BQC payment in JavaScript moves through a clear path. The code loads or derives a key pair, turns the public key into the address formats the network uses, and selects the unspent outputs that will fund the payment. Then it creates a transaction with those inputs, adds the recipient outputs and a change output back to your own address, and signs each input with the right key. The signed transaction is serialized as raw hex and sent to a node or a broadcast service.

bbqcoinjs-lib supplies the pieces for each step after the selection of coins: key and address helpers, transaction assembly and the signing code that ties an input to its key. The library does not pick coins for you and does not broadcast. A wallet project decides which outputs to spend, how much fee to pay and where change goes; the library turns those decisions into a well-formed transaction.

That separation is why the library works in both node.js and a browser. A backend service can hold keys and build payouts in a worker, while a web tool can assemble a transaction, show the details to the user and let a separate signer finish the job. The compiled files in `src` run in either place, and the TypeScript sources in `ts_src` document every helper.

Read the fee and change logic in your own code before you sign, then check the transaction ID on a block explorer after broadcast.

## Contents

| Path | Purpose |
| --- | --- |
| package.json | Package manifest with name, entry points, scripts and dependencies |
| ts_src | TypeScript source files for keys, addresses and transactions |
| src | Compiled JavaScript output for node.js and browser builds |
| LICENSE | MIT license text |
| README.md | Short introduction in the repository root |

## Documentation and license

The companion desktop wallet and its release files live in the [BBQCoin-wallet](https://github.com/bbqcoin-official/BBQCoin-wallet) repository. For help with the wallet, see [bbqcoin-wallet-guides](https://github.com/bbqcoin-official/bbqcoin-wallet-guides); for the built-in swap, see [bbqcoin-swap-guides](https://github.com/bbqcoin-official/bbqcoin-swap-guides); for safety and project facts, see [bbqcoin-security-guides](https://github.com/bbqcoin-official/bbqcoin-security-guides).

The repository carries the MIT license. The newest desktop wallet files for people who want to hold and send BQC sit on the release page at https://github.com/bbqcoin-official/BBQCoin-wallet/releases/latest.
