# RevRoute Chain (DeFy'27, DeFi track)

## Idea (draft for Round 1)
**Problem:** Logistics carriers lose money to unbilled detention, weight and fuel charges. Even when found, recovery means slow disputes over records either side could edit.
**Solution:** AI extracts documents, rules compute the leakage, a manager verifies it, then a smart contract records a hash of the claim and lets the customer pay or dispute it on-chain.
**Why Web3:** neither party controls the record; payment and claim status update in one transaction; changes to the claim after filing are detectable.
**Privacy:** no invoices or names on-chain, only hashes, addresses and amounts.
**Built before the hackathon:** the audit platform. **Added for it:** escrow contract and wallet settlement.
**Next:** stablecoin payments, neutral arbitrator for disputes, invoice financing against accepted claims.

## Run the demo
1. In remix.ethereum.org, compile `contracts/RevRouteEscrow.sol` and deploy to Sepolia with MetaMask (free faucet ETH).
2. `cd frontend && npm i ethers`
3. In `frontend/.env`: `VITE_ESCROW_ADDRESS=<contract>` and `VITE_CARRIER_ADDRESS=<deployer wallet>`
4. `npm run dev`, open Action Cases. Raise the claim with the carrier wallet, pay it from a second wallet.

## Checklist (deadline 24 Dec 2026, 11:59 PM IST)
- [ ] Team of 4–6, all joined on Unstop
- [ ] Every member signed up at https://checkin.daocommunity.in/
- [ ] Round 1 answers submitted on Unstop (registering alone is not enough)
- [ ] Final: 9–10 January 2027, VIT Chennai, in person
