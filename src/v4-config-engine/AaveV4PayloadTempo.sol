// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import {AaveV4Tempo} from 'aave-address-book/AaveV4Tempo.sol';
import {AaveV4Payload} from 'aave-v4/config-engine/AaveV4Payload.sol';

/**
 * @dev Base smart contract for an Aave V4 governance payload on Tempo.
 * @author Aave Labs
 */
abstract contract AaveV4PayloadTempo is AaveV4Payload(AaveV4Tempo.CONFIG_ENGINE) {}
