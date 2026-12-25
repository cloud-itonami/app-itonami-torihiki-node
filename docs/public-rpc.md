# Public RPC methods of the node

`POST /rpc` with a JSON-RPC 2.0 request, or an array of requests. It only reads. These are all the methods; the table is
the list in the code (`rpc-methods` in `src/torihiki_node/standalone.cljk`), and `test/torihiki_node/rpc_methods_test.cljk`
fails when the two differ or when the node answers another method.

| Method | Answer |
|---|---|
| `eth_chainId` | The chain number as a hex quantity. |
| `net_version` | The chain number as decimal text. |
| `eth_blockNumber` | The height of the last final block. There is no block that is not final. |
| `eth_getCode` | The contract code at an address, `0x` when there is none. Always for the last final block; a block parameter is not read. |
| `eth_call` | Runs a read against the exchange precompile or a contract and changes nothing. Reads `to` and `data` only. An unknown question is error 3, `execution reverted`. |
| `eth_getBalance` | Always `0x0`. The chain has no wei; collateral is read with `eth_call` from the precompile. |

Any other method answers error `-32601`, `method not found`. A body that is not JSON answers HTTP 400. Transactions do not go through
`/rpc`: there is no `eth_sendRawTransaction`.

## Chain number

A local node answers `1337`, a number that many local chains share. The numbers of the public chain and its testnet are
in `ontology/otehon/chain-numbers.mts` of `network-awai/network-awai-apex`. No public chain runs, and there is no public address for `/rpc`.
