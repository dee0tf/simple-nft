// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import "forge-std/Script.sol";
import {YourCollectible} from "../contracts/YourCollectible.sol";

contract DeployYourContract is Script {
  function setUp() public {}

  function run() public {
    vm.startBroadcast();
    new YourCollectible();
    vm.stopBroadcast();
  }
}
