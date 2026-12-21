// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// Settles verified freight-leakage claims. Only hashes go on-chain.
contract RevRouteEscrow {
    enum Status { None, Open, Paid, Disputed, Cancelled }
    struct Claim { address carrier; address payer; uint256 amount; bytes32 evidence; Status status; }
    mapping(bytes32 => Claim) public claims;
    event ClaimChanged(bytes32 indexed key, Status status);

    function keyOf(address carrier, bytes32 caseId) public pure returns (bytes32) {
        return keccak256(abi.encode(carrier, caseId));
    }
    function open(bytes32 caseId, address payer, uint256 amount, bytes32 evidence) external {
        bytes32 k = keyOf(msg.sender, caseId);
        Status s = claims[k].status;
        require(s == Status.None || s == Status.Cancelled, "exists");
        require(payer != address(0) && amount > 0, "bad input");
        claims[k] = Claim(msg.sender, payer, amount, evidence, Status.Open);
        emit ClaimChanged(k, Status.Open);
    }
    function pay(bytes32 k) external payable {
        Claim storage c = claims[k];
        require(c.status == Status.Open && msg.sender == c.payer && msg.value == c.amount, "not payable");
        c.status = Status.Paid; // state before transfer (reentrancy)
        emit ClaimChanged(k, Status.Paid);
        (bool ok, ) = c.carrier.call{value: msg.value}("");
        require(ok, "transfer failed");
    }
    function dispute(bytes32 k) external {
        require(claims[k].status == Status.Open && msg.sender == claims[k].payer, "denied");
        claims[k].status = Status.Disputed;
        emit ClaimChanged(k, Status.Disputed);
    }
    function cancel(bytes32 k) external {
        Status s = claims[k].status;
        require(msg.sender == claims[k].carrier && (s == Status.Open || s == Status.Disputed), "denied");
        claims[k].status = Status.Cancelled;
        emit ClaimChanged(k, Status.Cancelled);
    }
}
