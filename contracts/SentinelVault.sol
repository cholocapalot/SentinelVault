// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface AggregatorV3Interface {
    function latestRoundData()
        external
        view
        returns (
            uint80,
            int256,
            uint256,
            uint256,
            uint80
        );
}

contract SentinelVault {
    AggregatorV3Interface public priceFeed;
    address public owner;

    mapping(address => uint256) public balances;
        
    mapping(address => int256) public stopLossPrice;     

    uint256 public constant MIN_USD = 50 * 10**18;

    constructor(address _priceFeed) {
        priceFeed = AggregatorV3Interface(_priceFeed);
        owner = msg.sender;
    }

    // 🔹 Get ETH Price
    function getLatestPrice() public view returns (int256) {
        (, int256 price, , , ) = priceFeed.latestRoundData();
        return price;
    }

    // 🔹 Convert ETH to USD (18 decimals)
    function getConversionRate(uint256 ethAmount) public view returns (uint256) {
        int256 price = getLatestPrice();
        uint256 ethPrice = uint256(price) * 10**10; // adjust 8 decimals to 18
        uint256 ethAmountInUsd = (ethPrice * ethAmount) / 10**18;
        return ethAmountInUsd;
    }

    // 🔹 Deposit ETH (minimum $50)
    function deposit() public payable {
        require(
            getConversionRate(msg.value) >= MIN_USD,
            "Minimum deposit is $50"
        );

        balances[msg.sender] += msg.value;
    }

    // 🔹 Withdraw your funds
    function withdraw() public {
        uint256 amount = balances[msg.sender];
        require(amount > 0, "No funds");

        balances[msg.sender] = 0;

        (bool success, ) = payable(msg.sender).call{value: amount}("");
        require(success, "Transfer failed");
    }

    // 🔹 Owner emergency withdraw
    function emergencyWithdraw() public {
        require(msg.sender == owner, "Not owner");

        (bool success, ) = payable(owner).call{
            value: address(this).balance
        }("");
        require(success, "Transfer failed");


   }

function setStopLossPrice(int256 _price) public {
    require(balances[msg.sender] > 0, "No deposit");
    stopLossPrice[msg.sender] = _price;
}

function checkAndProtect() public {
    int256 currentPrice = getLatestPrice();
    int256 triggerPrice = stopLossPrice[msg.sender];

    require(triggerPrice > 0, "No stop price set");
    require(currentPrice <= triggerPrice, "Price above stop level");

    uint256 amount = balances[msg.sender];
    require(amount > 0, "No funds");

    balances[msg.sender] = 0;
    stopLossPrice[msg.sender] = 0;

    (bool success, ) = payable(msg.sender).call{value: amount}("");
    require(success, "Transfer failed");
}

}
