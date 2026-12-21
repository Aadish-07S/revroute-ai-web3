import React, { useState } from 'react';
import { BrowserProvider, Contract, ZeroAddress, id, AbiCoder, keccak256 } from 'ethers';

const ESCROW = import.meta.env.VITE_ESCROW_ADDRESS;
const CARRIER = import.meta.env.VITE_CARRIER_ADDRESS;
const ABI = [
  'function claims(bytes32) view returns (address carrier,address payer,uint256 amount,bytes32 evidence,uint8 status)',
  'function open(bytes32,address,uint256,bytes32)',
  'function pay(bytes32) payable',
  'function dispute(bytes32)',
  'function cancel(bytes32)',
];
const STATUS = ['Not on-chain', 'Open', 'Paid', 'Disputed', 'Cancelled'];
const WEI_PER_INR = 1000000000n; // demo scale for test ETH, not a real exchange rate

const evidenceOf = (c) => id(JSON.stringify([c.case_id, c.alert_id, c.action_type, c.verified_amount]));

export default function OnChainSettle({ c }) {
  const [claim, setClaim] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const caseId = id(c.case_id);

  const run = async (action) => {
    setBusy(true); setError('');
    try {
      if (!window.ethereum) throw new Error('Install MetaMask');
      if (!ESCROW || !CARRIER) throw new Error('Set the VITE_ addresses in .env');
      await window.ethereum.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: '0xaa36a7' }] });
      const signer = await new BrowserProvider(window.ethereum).getSigner();
      const escrow = new Contract(ESCROW, ABI, signer);
      const key = keccak256(AbiCoder.defaultAbiCoder().encode(['address', 'bytes32'], [CARRIER, caseId]));
      const tx = action ? await action(escrow, key) : null;
      if (tx) await tx.wait();
      setClaim(await escrow.claims(key));
    } catch (e) {
      setError(e.shortMessage || e.message);
    } finally {
      setBusy(false);
    }
  };

  const open = () => {
    const payer = window.prompt('Customer wallet address');
    if (!payer || payer === ZeroAddress) return;
    run((escrow) => escrow.open(caseId, payer, BigInt(Math.round(c.verified_amount)) * WEI_PER_INR, evidenceOf(c)));
  };

  const status = claim ? Number(claim.status) : null;
  const btn = 'px-2 py-1 rounded border border-slate-300 text-xs font-semibold disabled:opacity-50';

  return (
    <div className="flex flex-col gap-1 min-w-40">
      {status === null ? (
        <button className={btn} disabled={busy} onClick={() => run()}>Check chain</button>
      ) : (
        <>
          <span className="text-xs font-bold">{STATUS[status]}</span>
          {status > 0 && (
            <span className="text-xs">{claim.evidence === evidenceOf(c) ? 'Evidence matches' : 'Record changed since claim'}</span>
          )}
          {(status === 0 || status === 4) && <button className={btn} disabled={busy} onClick={open}>Raise claim</button>}
          {status === 1 && (
            <>
              <button className={btn} disabled={busy} onClick={() => run((e, k) => e.pay(k, { value: claim.amount }))}>Pay (customer)</button>
              <button className={btn} disabled={busy} onClick={() => run((e, k) => e.dispute(k))}>Dispute (customer)</button>
            </>
          )}
          {(status === 1 || status === 3) && <button className={btn} disabled={busy} onClick={() => run((e, k) => e.cancel(k))}>Cancel (carrier)</button>}
        </>
      )}
      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
  );
}
