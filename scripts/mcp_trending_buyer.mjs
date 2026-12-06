// Recorded self-buy through the hms-mcp wrapper: hmt_trending ($0.03 cap).
// Pattern: tools/call -> 402 challenge in result -> settle -> re-call with x402_payment.
import { privateKeyToAccount } from 'viem/accounts';
import { x402Client } from '@x402/core/client';
import { x402HTTPClient } from '@x402/core/http';
import { registerExactEvmScheme } from '@x402/evm/exact/client';
import { readFileSync } from 'node:fs';

const MCP = 'https://hms-mcp.ares-hms.workers.dev/mcp';
const MAX_AMOUNT_ATOMIC = 30_000; // $0.03 hard cap (hmt_trending)
const env = {};
for (const line of readFileSync('/Users/ares.hmsgmail.com/projects/re-refinery/mcp-server/.env', 'utf8').split('\n')) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].trim().replace(/^["']|["']$/g, '');
}
const pk = env.EVM_PRIVATE_KEY.startsWith('0x') ? env.EVM_PRIVATE_KEY : '0x' + env.EVM_PRIVATE_KEY;
const acct = privateKeyToAccount(pk);
console.log('signer:', acct.address.slice(0, 10) + '…');

async function rpc(id, method, params) {
  const r = await fetch(MCP, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
  });
  return r.json();
}

const c1 = await rpc(1, 'tools/call', { name: 'hmt_trending', arguments: { limit: 5 } });
const text = JSON.stringify(c1);
if (!c1.result) throw new Error('no result: ' + text.slice(0, 200));
const raw = c1.result.content?.[0]?.text ?? text;
let challenge;
try { challenge = JSON.parse(raw); } catch { throw new Error('challenge parse: ' + raw.slice(0, 300)); }
const pidRaw = challenge.payment_required
  || challenge['payment-required']
  || (challenge.x402 && challenge.x402.payment_required)
  || challenge.paymentRequired
  || (typeof raw === 'string' && raw.match(/payment_required/) ? challenge.payment_required : challenge);
console.log('challenge keys:', Object.keys(challenge));
let pr = challenge.challenge_v2;
const amount = Number(pr.accepts?.[0]?.amount ?? pr.amount ?? pr.maxAmountRequired ?? 0);
console.log('challenge version:', pr.x402Version ?? '?', '| amount atomic:', amount);
if (!amount || amount > MAX_AMOUNT_ATOMIC) throw new Error(`amount ${amount} outside cap — refusing`);
const payloadCheck = JSON.stringify(pr.accepts?.[0] || pr);
const client = new x402Client();
registerExactEvmScheme(client, { signer: acct });
const http = new x402HTTPClient(client);
const payload = await http.createPaymentPayload(pr);
const headers = http.encodePaymentSignatureHeader(payload);
const payHdr = Object.entries(headers).find(([k]) => k.toLowerCase() === 'x-payment' || k.toLowerCase() === 'payment-signature');
console.log('payment hdr key:', payHdr?.[0]);

const c2 = await rpc(2, 'tools/call', { name: 'hmt_trending', arguments: { limit: 5, x402_payment: payHdr[1] } });
const t2 = JSON.stringify(c2);
console.log('settled result status:', c2.result?.isError ? 'ERROR' : 'OK');
console.log('settled body head:', t2.slice(0, 260));
if (c2.result?.isError) throw new Error('settle via wrapper failed');
console.log('✅ WRAPPER SETTLED — recorded self-buy via hmt_trending');
