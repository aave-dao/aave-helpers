// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import {ISpoke, IHub, ITokenizationSpoke, ISpokeConfigurator, PositionManagers} from 'aave-address-book/AaveV4.sol';
import {AaveV4Tempo, AaveV4TempoGetters} from 'aave-address-book/AaveV4Tempo.sol';
import {ProtocolV4TestBase} from 'src/ProtocolV4TestBase.sol';

/// @title ProtocolV4TestBaseTempo
/// @notice Tempo binding of the chain-agnostic ProtocolV4TestBase, sourcing every
///         network entity from the aave-address-book getters.
contract ProtocolV4TestBaseTempo is ProtocolV4TestBase {
  function _getHubs() internal view virtual override returns (IHub[] memory) {
    return AaveV4TempoGetters.getAllHubs();
  }

  function _getSpokes() internal view virtual override returns (ISpoke[] memory) {
    return AaveV4TempoGetters.getAllSpokes();
  }

  function _getTokenizationSpokes()
    internal
    view
    virtual
    override
    returns (ITokenizationSpoke[] memory)
  {
    return AaveV4TempoGetters.getAllTokenizationSpokes();
  }

  function _getPositionManagers() internal view virtual override returns (PositionManagers memory) {
    return AaveV4TempoGetters.getPositionManagers();
  }

  function _accessManager() internal view virtual override returns (address) {
    return address(AaveV4Tempo.ACCESS_MANAGER);
  }

  function _spokeConfigurator() internal view virtual override returns (ISpokeConfigurator) {
    return AaveV4Tempo.SPOKE_CONFIGURATOR;
  }
}
