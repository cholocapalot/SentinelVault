// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract MyFirstContract {
    string public greeting;

    struct Signal {
        uint id;
        address creator;
        string category;
        string message;
        uint timestamp;
    }

    Signal[] public signals;

    constructor() {
        greeting = "Hello, Akhi!";
    }

    function setGreeting(string memory _greeting) public {
        greeting = _greeting;
    }

    function createSignal(string memory _category, string memory _message) public {
        signals.push(Signal(signals.length, msg.sender, _category, _message, block.timestamp));
    }

    function getSignal(uint _id) public view returns (Signal memory) {
        return signals[_id];
    }

    function totalSignals() public view returns (uint) {
        return signals.length;
    }
}
