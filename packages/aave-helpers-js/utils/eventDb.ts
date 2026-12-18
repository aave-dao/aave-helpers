import type { AbiEvent } from 'viem';

export const eventDb: AbiEvent[] = [
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'previousOwner', type: 'address' },
      { indexed: true, internalType: 'address', name: 'newOwner', type: 'address' },
    ],
    name: 'OwnershipTransferred',
    type: 'event',
  },
  {
    type: 'event',
    name: 'RoleGranted',
    inputs: [
      {
        name: 'role',
        type: 'bytes32',
        indexed: true,
        internalType: 'bytes32',
      },
      {
        name: 'account',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'sender',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
    ],
  },
  {
    type: 'event',
    name: 'Approval',
    inputs: [
      {
        name: 'owner',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'spender',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'value',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
    ],
  },
  {
    type: 'event',
    name: 'Transfer',
    inputs: [
      {
        name: 'from',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'to',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'value',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
    ],
  },
  {
    type: 'event',
    name: 'RegistrationRequested',
    inputs: [
      {
        name: 'hash',
        type: 'bytes32',
        indexed: true,
        internalType: 'bytes32',
      },
      {
        name: 'name',
        type: 'string',
        indexed: false,
        internalType: 'string',
      },
      {
        name: 'encryptedEmail',
        type: 'bytes',
        indexed: false,
        internalType: 'bytes',
      },
      {
        name: 'upkeepContract',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'gasLimit',
        type: 'uint32',
        indexed: false,
        internalType: 'uint32',
      },
      {
        name: 'adminAddress',
        type: 'address',
        indexed: false,
        internalType: 'address',
      },
      {
        name: 'triggerType',
        type: 'uint8',
        indexed: false,
        internalType: 'uint8',
      },
      {
        name: 'triggerConfig',
        type: 'bytes',
        indexed: false,
        internalType: 'bytes',
      },
      {
        name: 'offchainConfig',
        type: 'bytes',
        indexed: false,
        internalType: 'bytes',
      },
      {
        name: 'checkData',
        type: 'bytes',
        indexed: false,
        internalType: 'bytes',
      },
      {
        name: 'amount',
        type: 'uint96',
        indexed: false,
        internalType: 'uint96',
      },
    ],
  },
  {
    type: 'event',
    name: 'UpkeepRegistered',
    inputs: [
      {
        name: 'id',
        type: 'uint256',
        indexed: true,
        internalType: 'uint256',
      },
      {
        name: 'performGas',
        type: 'uint32',
        indexed: false,
        internalType: 'uint32',
      },
      {
        name: 'admin',
        type: 'address',
        indexed: false,
        internalType: 'address',
      },
    ],
  },
  {
    type: 'event',
    name: 'UpkeepCheckDataSet',
    inputs: [
      {
        name: 'id',
        type: 'uint256',
        indexed: true,
        internalType: 'uint256',
      },
      {
        name: 'newCheckData',
        type: 'bytes',
        indexed: false,
        internalType: 'bytes',
      },
    ],
  },
  {
    type: 'event',
    name: 'UpkeepTriggerConfigSet',
    inputs: [
      {
        name: 'id',
        type: 'uint256',
        indexed: true,
        internalType: 'uint256',
      },
      {
        name: 'triggerConfig',
        type: 'bytes',
        indexed: false,
        internalType: 'bytes',
      },
    ],
  },
  {
    type: 'event',
    name: 'UpkeepOffchainConfigSet',
    inputs: [
      {
        name: 'id',
        type: 'uint256',
        indexed: true,
        internalType: 'uint256',
      },
      {
        name: 'offchainConfig',
        type: 'bytes',
        indexed: false,
        internalType: 'bytes',
      },
    ],
  },
  {
    type: 'event',
    name: 'Transfer',
    inputs: [
      {
        name: 'from',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'to',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'value',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'data',
        type: 'bytes',
        indexed: false,
        internalType: 'bytes',
      },
    ],
  },
  {
    type: 'event',
    name: 'FundsAdded',
    inputs: [
      {
        name: 'id',
        type: 'uint256',
        indexed: true,
        internalType: 'uint256',
      },
      {
        name: 'from',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'amount',
        type: 'uint96',
        indexed: false,
        internalType: 'uint96',
      },
    ],
  },
  {
    type: 'event',
    name: 'RegistrationApproved',
    inputs: [
      {
        name: 'hash',
        type: 'bytes32',
        indexed: true,
        internalType: 'bytes32',
      },
      {
        name: 'displayName',
        type: 'string',
        indexed: false,
        internalType: 'string',
      },
      {
        name: 'upkeepId',
        type: 'uint256',
        indexed: true,
        internalType: 'uint256',
      },
    ],
  },
  {
    type: 'event',
    name: 'KeeperRegistered',
    inputs: [
      {
        name: 'id',
        type: 'uint256',
        indexed: true,
        internalType: 'uint256',
      },
      {
        name: 'upkeep',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'amount',
        type: 'uint96',
        indexed: true,
        internalType: 'uint96',
      },
    ],
  },
  {
    type: 'event',
    name: 'ExecutedAction',
    inputs: [
      {
        name: 'target',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'value',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'signature',
        type: 'string',
        indexed: false,
        internalType: 'string',
      },
      {
        name: 'data',
        type: 'bytes',
        indexed: false,
        internalType: 'bytes',
      },
      {
        name: 'executionTime',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'withDelegatecall',
        type: 'bool',
        indexed: false,
        internalType: 'bool',
      },
      {
        name: 'resultData',
        type: 'bytes',
        indexed: false,
        internalType: 'bytes',
      },
    ],
  },
  {
    type: 'event',
    name: 'PayloadExecuted',
    inputs: [
      {
        name: 'payloadId',
        type: 'uint40',
        indexed: false,
        internalType: 'uint40',
      },
    ],
  },
  {
    type: 'event',
    name: 'Mint',
    inputs: [
      {
        name: 'caller',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'onBehalfOf',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'value',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'balanceIncrease',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'index',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
    ],
  },
  {
    type: 'event',
    name: 'BalanceTransfer',
    inputs: [
      {
        name: 'from',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'to',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'value',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'index',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
    ],
  },
  {
    type: 'event',
    name: 'CancelStream',
    inputs: [
      {
        name: 'streamId',
        type: 'uint256',
        indexed: true,
        internalType: 'uint256',
      },
      {
        name: 'sender',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'recipient',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'senderBalance',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'recipientBalance',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
    ],
  },
  {
    type: 'event',
    name: 'CreateStream',
    inputs: [
      {
        name: 'streamId',
        type: 'uint256',
        indexed: true,
        internalType: 'uint256',
      },
      {
        name: 'sender',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'recipient',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'deposit',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'tokenAddress',
        type: 'address',
        indexed: false,
        internalType: 'address',
      },
      {
        name: 'startTime',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'stopTime',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
    ],
  },
  {
    type: 'event',
    name: 'SupplyCapChanged',
    inputs: [
      {
        name: 'asset',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'oldSupplyCap',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'newSupplyCap',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
    ],
  },
  {
    type: 'event',
    name: 'BorrowCapChanged',
    inputs: [
      {
        name: 'asset',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'oldBorrowCap',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'newBorrowCap',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
    ],
  },
  {
    type: 'event',
    name: 'BridgeAdapterUpdated',
    inputs: [
      {
        name: 'destinationChainId',
        type: 'uint256',
        indexed: true,
        internalType: 'uint256',
      },
      {
        name: 'bridgeAdapter',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'destinationBridgeAdapter',
        type: 'address',
        indexed: false,
        internalType: 'address',
      },
      {
        name: 'allowed',
        type: 'bool',
        indexed: true,
        internalType: 'bool',
      },
    ],
  },
  {
    type: 'event',
    name: 'AssetSourceUpdated',
    inputs: [
      {
        name: 'asset',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'source',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
    ],
  },
  {
    type: 'event',
    name: 'Initialized',
    inputs: [
      {
        name: 'underlyingAsset',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'pool',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'treasury',
        type: 'address',
        indexed: false,
        internalType: 'address',
      },
      {
        name: 'incentivesController',
        type: 'address',
        indexed: false,
        internalType: 'address',
      },
      {
        name: 'aTokenDecimals',
        type: 'uint8',
        indexed: false,
        internalType: 'uint8',
      },
      {
        name: 'aTokenName',
        type: 'string',
        indexed: false,
        internalType: 'string',
      },
      {
        name: 'aTokenSymbol',
        type: 'string',
        indexed: false,
        internalType: 'string',
      },
      {
        name: 'params',
        type: 'bytes',
        indexed: false,
        internalType: 'bytes',
      },
    ],
  },
  {
    type: 'event',
    name: 'Initialized',
    inputs: [
      {
        name: 'underlyingAsset',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'pool',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'incentivesController',
        type: 'address',
        indexed: false,
        internalType: 'address',
      },
      {
        name: 'debtTokenDecimals',
        type: 'uint8',
        indexed: false,
        internalType: 'uint8',
      },
      {
        name: 'debtTokenName',
        type: 'string',
        indexed: false,
        internalType: 'string',
      },
      {
        name: 'debtTokenSymbol',
        type: 'string',
        indexed: false,
        internalType: 'string',
      },
      {
        name: 'params',
        type: 'bytes',
        indexed: false,
        internalType: 'bytes',
      },
    ],
  },
  {
    type: 'event',
    name: 'RateDataUpdate',
    inputs: [
      {
        name: 'reserve',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'optimalUsageRatio',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'baseVariableBorrowRate',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'variableRateSlope1',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'variableRateSlope2',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
    ],
  },
  {
    type: 'event',
    name: 'ReserveInitialized',
    inputs: [
      {
        name: 'asset',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'aToken',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'stableDebtToken',
        type: 'address',
        indexed: false,
        internalType: 'address',
      },
      {
        name: 'variableDebtToken',
        type: 'address',
        indexed: false,
        internalType: 'address',
      },
      {
        name: 'interestRateStrategyAddress',
        type: 'address',
        indexed: false,
        internalType: 'address',
      },
    ],
  },
  {
    type: 'event',
    name: 'ReserveInterestRateDataChanged',
    inputs: [
      {
        name: 'asset',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'strategy',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'data',
        type: 'bytes',
        indexed: false,
        internalType: 'bytes',
      },
    ],
  },
  {
    type: 'event',
    name: 'ReserveBorrowing',
    inputs: [
      {
        name: 'asset',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'enabled',
        type: 'bool',
        indexed: false,
        internalType: 'bool',
      },
    ],
  },
  {
    type: 'event',
    name: 'BorrowableInIsolationChanged',
    inputs: [
      {
        name: 'asset',
        type: 'address',
        indexed: false,
        internalType: 'address',
      },
      {
        name: 'borrowable',
        type: 'bool',
        indexed: false,
        internalType: 'bool',
      },
    ],
  },
  {
    type: 'event',
    name: 'SiloedBorrowingChanged',
    inputs: [
      {
        name: 'asset',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'oldState',
        type: 'bool',
        indexed: false,
        internalType: 'bool',
      },
      {
        name: 'newState',
        type: 'bool',
        indexed: false,
        internalType: 'bool',
      },
    ],
  },
  {
    type: 'event',
    name: 'ReserveFactorChanged',
    inputs: [
      {
        name: 'asset',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'oldReserveFactor',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'newReserveFactor',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
    ],
  },
  {
    type: 'event',
    name: 'ReserveDataUpdated',
    inputs: [
      {
        name: 'reserve',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'liquidityRate',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'stableBorrowRate',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'variableBorrowRate',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'liquidityIndex',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'variableBorrowIndex',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
    ],
  },
  {
    type: 'event',
    name: 'ReserveFlashLoaning',
    inputs: [
      {
        name: 'asset',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'enabled',
        type: 'bool',
        indexed: false,
        internalType: 'bool',
      },
    ],
  },
  {
    type: 'event',
    name: 'CollateralConfigurationChanged',
    inputs: [
      {
        name: 'asset',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'ltv',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'liquidationThreshold',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'liquidationBonus',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
    ],
  },
  {
    type: 'event',
    name: 'DebtCeilingChanged',
    inputs: [
      {
        name: 'asset',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'oldDebtCeiling',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'newDebtCeiling',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
    ],
  },
  {
    type: 'event',
    name: 'LiquidationProtocolFeeChanged',
    inputs: [
      {
        name: 'asset',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'oldFee',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'newFee',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
    ],
  },
  {
    type: 'event',
    name: 'EModeCategoryAdded',
    inputs: [
      {
        name: 'categoryId',
        type: 'uint8',
        indexed: true,
        internalType: 'uint8',
      },
      {
        name: 'ltv',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'liquidationThreshold',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'liquidationBonus',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'oracle',
        type: 'address',
        indexed: false,
        internalType: 'address',
      },
      {
        name: 'label',
        type: 'string',
        indexed: false,
        internalType: 'string',
      },
    ],
  },
  {
    type: 'event',
    name: 'AssetCollateralInEModeChanged',
    inputs: [
      {
        name: 'asset',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'categoryId',
        type: 'uint8',
        indexed: false,
        internalType: 'uint8',
      },
      {
        name: 'collateral',
        type: 'bool',
        indexed: false,
        internalType: 'bool',
      },
    ],
  },
  {
    type: 'event',
    name: 'AssetBorrowableInEModeChanged',
    inputs: [
      {
        name: 'asset',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'categoryId',
        type: 'uint8',
        indexed: false,
        internalType: 'uint8',
      },
      {
        name: 'borrowable',
        type: 'bool',
        indexed: false,
        internalType: 'bool',
      },
    ],
  },
  {
    type: 'event',
    name: 'Supply',
    inputs: [
      {
        name: 'reserve',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'user',
        type: 'address',
        indexed: false,
        internalType: 'address',
      },
      {
        name: 'onBehalfOf',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'amount',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'referralCode',
        type: 'uint16',
        indexed: true,
        internalType: 'uint16',
      },
    ],
  },
  {
    type: 'event',
    name: 'AgentRegistered',
    inputs: [
      { name: 'agentId', type: 'uint256', indexed: true, internalType: 'uint256' },
      { name: 'riskOracle', type: 'address', indexed: true, internalType: 'address' },
      { name: 'updateType', type: 'string', indexed: true, internalType: 'string' },
    ],
  },
  {
    type: 'event',
    name: 'AgentAdminSet',
    inputs: [
      { name: 'agentId', type: 'uint256', indexed: true, internalType: 'uint256' },
      { name: 'admin', type: 'address', indexed: true, internalType: 'address' },
    ],
  },
  {
    type: 'event',
    name: 'MaxBatchSizeSet',
    inputs: [{ name: 'maxBatchSize', type: 'uint256', indexed: true, internalType: 'uint256' }],
  },
  {
    type: 'event',
    name: 'AgentAddressSet',
    inputs: [
      { name: 'agentId', type: 'uint256', indexed: true, internalType: 'uint256' },
      { name: 'agentAddress', type: 'address', indexed: true, internalType: 'address' },
    ],
  },
  {
    type: 'event',
    name: 'AgentPermissionedStatusSet',
    inputs: [
      { name: 'agentId', type: 'uint256', indexed: true, internalType: 'uint256' },
      { name: 'isAgentPermissioned', type: 'bool', indexed: true, internalType: 'bool' },
    ],
  },
  {
    type: 'event',
    name: 'PermissionedSenderAdded',
    inputs: [
      { name: 'agentId', type: 'uint256', indexed: true, internalType: 'uint256' },
      { name: 'sender', type: 'address', indexed: true, internalType: 'address' },
    ],
  },
  {
    type: 'event',
    name: 'PermissionedSenderRemoved',
    inputs: [
      { name: 'agentId', type: 'uint256', indexed: true, internalType: 'uint256' },
      { name: 'sender', type: 'address', indexed: true, internalType: 'address' },
    ],
  },
  {
    type: 'event',
    name: 'AllowedMarketAdded',
    inputs: [
      { name: 'agentId', type: 'uint256', indexed: true, internalType: 'uint256' },
      { name: 'market', type: 'address', indexed: true, internalType: 'address' },
    ],
  },
  {
    type: 'event',
    name: 'AllowedMarketRemoved',
    inputs: [
      { name: 'agentId', type: 'uint256', indexed: true, internalType: 'uint256' },
      { name: 'market', type: 'address', indexed: true, internalType: 'address' },
    ],
  },
  {
    type: 'event',
    name: 'RestrictedMarketAdded',
    inputs: [
      { name: 'agentId', type: 'uint256', indexed: true, internalType: 'uint256' },
      { name: 'market', type: 'address', indexed: true, internalType: 'address' },
    ],
  },
  {
    type: 'event',
    name: 'RestrictedMarketRemoved',
    inputs: [
      { name: 'agentId', type: 'uint256', indexed: true, internalType: 'uint256' },
      { name: 'market', type: 'address', indexed: true, internalType: 'address' },
    ],
  },
  {
    type: 'event',
    name: 'ExpirationPeriodSet',
    inputs: [
      { name: 'agentId', type: 'uint256', indexed: true, internalType: 'uint256' },
      { name: 'expirationPeriod', type: 'uint256', indexed: true, internalType: 'uint256' },
    ],
  },
  {
    type: 'event',
    name: 'AgentEnabledSet',
    inputs: [
      { name: 'agentId', type: 'uint256', indexed: true, internalType: 'uint256' },
      { name: 'enable', type: 'bool', indexed: true, internalType: 'bool' },
    ],
  },
  {
    type: 'event',
    name: 'MinimumDelaySet',
    inputs: [
      { name: 'agentId', type: 'uint256', indexed: true, internalType: 'uint256' },
      { name: 'minimumDelay', type: 'uint256', indexed: true, internalType: 'uint256' },
    ],
  },
  {
    type: 'event',
    name: 'AgentContextSet',
    inputs: [
      { name: 'agentId', type: 'uint256', indexed: true, internalType: 'uint256' },
      { name: 'context', type: 'bytes', indexed: true, internalType: 'bytes' },
    ],
  },
  {
    type: 'event',
    name: 'MarketsFromAgentEnabled',
    inputs: [
      { name: 'agentId', type: 'uint256', indexed: true, internalType: 'uint256' },
      { name: 'enabled', type: 'bool', indexed: true, internalType: 'bool' },
    ],
  },
  {
    type: 'event',
    name: 'UpdateInjected',
    inputs: [
      { name: 'agentId', type: 'uint256', indexed: true, internalType: 'uint256' },
      { name: 'market', type: 'address', indexed: true, internalType: 'address' },
      { name: 'updateType', type: 'string', indexed: true, internalType: 'string' },
      { name: 'updateId', type: 'uint256', indexed: false, internalType: 'uint256' },
      { name: 'newValue', type: 'bytes', indexed: false, internalType: 'bytes' },
    ],
  },
  {
    type: 'event',
    name: 'EmissionAdminUpdated',
    inputs: [
      {
        name: 'reward',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'oldAdmin',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'newAdmin',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
    ],
  },
  {
    type: 'event',
    name: 'DefaultRangeConfigSet',
    inputs: [
      { name: 'agentHub', type: 'address', indexed: true, internalType: 'address' },
      { name: 'agentId', type: 'uint256', indexed: true, internalType: 'uint256' },
      { name: 'updateType', type: 'string', indexed: true, internalType: 'string' },
      {
        name: 'config',
        type: 'tuple',
        indexed: false,
        internalType: 'struct IRangeValidationModule.RangeConfig',
        components: [
          { name: 'maxIncrease', type: 'uint120', internalType: 'uint120' },
          { name: 'maxDecrease', type: 'uint120', internalType: 'uint120' },
          { name: 'isIncreaseRelative', type: 'bool', internalType: 'bool' },
          { name: 'isDecreaseRelative', type: 'bool', internalType: 'bool' },
        ],
      },
    ],
  },
  {
    type: 'event',
    name: 'MarketRangeConfigSet',
    inputs: [
      { name: 'agentHub', type: 'address', indexed: true, internalType: 'address' },
      { name: 'agentId', type: 'uint256', indexed: true, internalType: 'uint256' },
      { name: 'market', type: 'address', indexed: true, internalType: 'address' },
      { name: 'updateType', type: 'string', indexed: false, internalType: 'string' },
      {
        name: 'config',
        type: 'tuple',
        indexed: false,
        internalType: 'struct IRangeValidationModule.RangeConfig',
        components: [
          { name: 'maxIncrease', type: 'uint120', internalType: 'uint120' },
          { name: 'maxDecrease', type: 'uint120', internalType: 'uint120' },
          { name: 'isIncreaseRelative', type: 'bool', internalType: 'bool' },
          { name: 'isDecreaseRelative', type: 'bool', internalType: 'bool' },
        ],
      },
    ],
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'uint8', name: 'leafType', type: 'uint8' },
      { indexed: false, internalType: 'uint32', name: 'originNetwork', type: 'uint32' },
      { indexed: false, internalType: 'address', name: 'originAddress', type: 'address' },
      { indexed: false, internalType: 'uint32', name: 'destinationNetwork', type: 'uint32' },
      { indexed: false, internalType: 'address', name: 'destinationAddress', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
      { indexed: false, internalType: 'bytes', name: 'metadata', type: 'bytes' },
      { indexed: false, internalType: 'uint32', name: 'depositCount', type: 'uint32' },
    ],
    name: 'BridgeEvent',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'uint32', name: 'index', type: 'uint32' },
      { indexed: false, internalType: 'uint32', name: 'originNetwork', type: 'uint32' },
      { indexed: false, internalType: 'address', name: 'originAddress', type: 'address' },
      { indexed: false, internalType: 'address', name: 'destinationAddress', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'ClaimEvent',
    type: 'event',
  },
  { anonymous: false, inputs: [], name: 'EmergencyStateActivated', type: 'event' },
  { anonymous: false, inputs: [], name: 'EmergencyStateDeactivated', type: 'event' },
  {
    anonymous: false,
    inputs: [{ indexed: false, internalType: 'uint8', name: 'version', type: 'uint8' }],
    name: 'Initialized',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'uint32', name: 'originNetwork', type: 'uint32' },
      { indexed: false, internalType: 'address', name: 'originTokenAddress', type: 'address' },
      { indexed: false, internalType: 'address', name: 'wrappedTokenAddress', type: 'address' },
      { indexed: false, internalType: 'bytes', name: 'metadata', type: 'bytes' },
    ],
    name: 'NewWrappedToken',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'address', name: 'oldGuardian', type: 'address' },
      { indexed: false, internalType: 'address', name: 'newGuardian', type: 'address' },
    ],
    name: 'GuardianUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: false, internalType: 'address', name: 'currentOracle', type: 'address' },
      { indexed: false, internalType: 'address', name: 'svrOracle', type: 'address' },
    ],
    name: 'SvrOracleConfigChanged',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'address', name: 'previousAdmin', type: 'address' },
      { indexed: false, internalType: 'address', name: 'newAdmin', type: 'address' },
    ],
    name: 'AdminChanged',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: true, internalType: 'address', name: 'implementation', type: 'address' }],
    name: 'Upgraded',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: false, internalType: 'address', name: 'sender', type: 'address' }],
    name: 'AllowListAdd',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: false, internalType: 'address', name: 'sender', type: 'address' }],
    name: 'AllowListRemove',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'sender', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'Burned',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'uint64', name: 'remoteChainSelector', type: 'uint64' },
      { indexed: false, internalType: 'bytes', name: 'remoteToken', type: 'bytes' },
      {
        components: [
          { internalType: 'bool', name: 'isEnabled', type: 'bool' },
          { internalType: 'uint128', name: 'capacity', type: 'uint128' },
          { internalType: 'uint128', name: 'rate', type: 'uint128' },
        ],
        indexed: false,
        internalType: 'struct RateLimiter.Config',
        name: 'outboundRateLimiterConfig',
        type: 'tuple',
      },
      {
        components: [
          { internalType: 'bool', name: 'isEnabled', type: 'bool' },
          { internalType: 'uint128', name: 'capacity', type: 'uint128' },
          { internalType: 'uint128', name: 'rate', type: 'uint128' },
        ],
        indexed: false,
        internalType: 'struct RateLimiter.Config',
        name: 'inboundRateLimiterConfig',
        type: 'tuple',
      },
    ],
    name: 'ChainAdded',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'uint64', name: 'remoteChainSelector', type: 'uint64' },
      {
        components: [
          { internalType: 'bool', name: 'isEnabled', type: 'bool' },
          { internalType: 'uint128', name: 'capacity', type: 'uint128' },
          { internalType: 'uint128', name: 'rate', type: 'uint128' },
        ],
        indexed: false,
        internalType: 'struct RateLimiter.Config',
        name: 'outboundRateLimiterConfig',
        type: 'tuple',
      },
      {
        components: [
          { internalType: 'bool', name: 'isEnabled', type: 'bool' },
          { internalType: 'uint128', name: 'capacity', type: 'uint128' },
          { internalType: 'uint128', name: 'rate', type: 'uint128' },
        ],
        indexed: false,
        internalType: 'struct RateLimiter.Config',
        name: 'inboundRateLimiterConfig',
        type: 'tuple',
      },
    ],
    name: 'ChainConfigured',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'uint64', name: 'remoteChainSelector', type: 'uint64' },
    ],
    name: 'ChainRemoved',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      {
        components: [
          { internalType: 'bool', name: 'isEnabled', type: 'bool' },
          { internalType: 'uint128', name: 'capacity', type: 'uint128' },
          { internalType: 'uint128', name: 'rate', type: 'uint128' },
        ],
        indexed: false,
        internalType: 'struct RateLimiter.Config',
        name: 'config',
        type: 'tuple',
      },
    ],
    name: 'ConfigChanged',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'sender', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'Locked',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'sender', type: 'address' },
      { indexed: true, internalType: 'address', name: 'recipient', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'Minted',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'from', type: 'address' },
      { indexed: true, internalType: 'address', name: 'to', type: 'address' },
    ],
    name: 'OwnershipTransferRequested',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: false, internalType: 'address', name: 'rateLimitAdmin', type: 'address' }],
    name: 'RateLimitAdminSet',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'sender', type: 'address' },
      { indexed: true, internalType: 'address', name: 'recipient', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'Released',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint64', name: 'remoteChainSelector', type: 'uint64' },
      { indexed: false, internalType: 'bytes', name: 'remotePoolAddress', type: 'bytes' },
    ],
    name: 'RemotePoolAdded',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint64', name: 'remoteChainSelector', type: 'uint64' },
      { indexed: false, internalType: 'bytes', name: 'remotePoolAddress', type: 'bytes' },
    ],
    name: 'RemotePoolRemoved',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'address', name: 'oldRouter', type: 'address' },
      { indexed: false, internalType: 'address', name: 'newRouter', type: 'address' },
    ],
    name: 'RouterUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: false, internalType: 'uint256', name: 'tokens', type: 'uint256' }],
    name: 'TokensConsumed',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'emission', type: 'uint256' },
    ],
    name: 'AssetConfigUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'index', type: 'uint256' },
    ],
    name: 'AssetIndexUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'Cooldown',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: false, internalType: 'uint256', name: 'cooldownSeconds', type: 'uint256' }],
    name: 'CooldownSecondsChanged',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: false, internalType: 'uint256', name: 'endTimestamp', type: 'uint256' }],
    name: 'DistributionEndChanged',
    type: 'event',
  },
  { anonymous: false, inputs: [], name: 'EIP712DomainChanged', type: 'event' },
  {
    anonymous: false,
    inputs: [{ indexed: false, internalType: 'uint216', name: 'exchangeRate', type: 'uint216' }],
    name: 'ExchangeRateChanged',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' }],
    name: 'FundsReturned',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: false, internalType: 'uint64', name: 'version', type: 'uint64' }],
    name: 'Initialized',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: false, internalType: 'uint256', name: 'newPercentage', type: 'uint256' }],
    name: 'MaxSlashablePercentageChanged',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'newPendingAdmin', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'role', type: 'uint256' },
    ],
    name: 'PendingAdminChanged',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'from', type: 'address' },
      { indexed: true, internalType: 'address', name: 'to', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'assets', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'shares', type: 'uint256' },
    ],
    name: 'Redeem',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'address', name: 'user', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'RewardsAccrued',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'from', type: 'address' },
      { indexed: true, internalType: 'address', name: 'to', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'RewardsClaimed',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'newAdmin', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'role', type: 'uint256' },
    ],
    name: 'RoleClaimed',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'destination', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'Slashed',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: false, internalType: 'uint256', name: 'windowSeconds', type: 'uint256' }],
    name: 'SlashingExitWindowDurationChanged',
    type: 'event',
  },
  { anonymous: false, inputs: [], name: 'SlashingSettled', type: 'event' },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'from', type: 'address' },
      { indexed: true, internalType: 'address', name: 'to', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'assets', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'shares', type: 'uint256' },
    ],
    name: 'Staked',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'index', type: 'uint256' },
    ],
    name: 'UserIndexUpdated',
    type: 'event',
  },
  {
    constant: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'token', type: 'address' },
      { indexed: true, internalType: 'address', name: 'currentAdmin', type: 'address' },
      { indexed: true, internalType: 'address', name: 'newAdmin', type: 'address' },
    ],
    name: 'AdministratorTransferRequested',
    payable: false,
    type: 'event',
  },
  {
    constant: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'token', type: 'address' },
      { indexed: true, internalType: 'address', name: 'newAdmin', type: 'address' },
    ],
    name: 'AdministratorTransferred',
    payable: false,
    type: 'event',
  },
  {
    constant: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'token', type: 'address' },
      { indexed: true, internalType: 'address', name: 'previousPool', type: 'address' },
      { indexed: true, internalType: 'address', name: 'newPool', type: 'address' },
    ],
    name: 'PoolSet',
    payable: false,
    type: 'event',
  },
  {
    constant: false,
    inputs: [{ indexed: false, internalType: 'address', name: 'module', type: 'address' }],
    name: 'RegistryModuleAdded',
    payable: false,
    type: 'event',
  },
  {
    constant: false,
    inputs: [{ indexed: true, internalType: 'address', name: 'module', type: 'address' }],
    name: 'RegistryModuleRemoved',
    payable: false,
    type: 'event',
  },
  {
    constant: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'facilitatorAddress', type: 'address' },
      { indexed: true, internalType: 'bytes32', name: 'label', type: 'bytes32' },
      { indexed: false, internalType: 'uint256', name: 'bucketCapacity', type: 'uint256' },
    ],
    name: 'FacilitatorAdded',
    payable: false,
    type: 'event',
  },
  {
    constant: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'facilitatorAddress', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'oldCapacity', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'newCapacity', type: 'uint256' },
    ],
    name: 'FacilitatorBucketCapacityUpdated',
    payable: false,
    type: 'event',
  },
  {
    constant: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'facilitatorAddress', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'oldLevel', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'newLevel', type: 'uint256' },
    ],
    name: 'FacilitatorBucketLevelUpdated',
    payable: false,
    type: 'event',
  },
  {
    constant: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'facilitatorAddress', type: 'address' },
    ],
    name: 'FacilitatorRemoved',
    payable: false,
    type: 'event',
  },
  {
    constant: false,
    inputs: [
      { indexed: true, internalType: 'bytes32', name: 'role', type: 'bytes32' },
      { indexed: true, internalType: 'bytes32', name: 'previousAdminRole', type: 'bytes32' },
      { indexed: true, internalType: 'bytes32', name: 'newAdminRole', type: 'bytes32' },
    ],
    name: 'RoleAdminChanged',
    payable: false,
    type: 'event',
  },
  {
    constant: false,
    inputs: [
      { indexed: true, internalType: 'bytes32', name: 'role', type: 'bytes32' },
      { indexed: true, internalType: 'address', name: 'account', type: 'address' },
      { indexed: true, internalType: 'address', name: 'sender', type: 'address' },
    ],
    name: 'RoleRevoked',
    payable: false,
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'from', type: 'address' },
      { indexed: true, internalType: 'address', name: 'target', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'value', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'balanceIncrease', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'index', type: 'uint256' },
    ],
    name: 'Burn',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'reserve', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'newDeficitOffset', type: 'uint256' },
    ],
    name: 'DeficitOffsetChanged',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'reserve', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'DeficitOffsetCovered',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'caller', type: 'address' },
      { indexed: true, internalType: 'address', name: 'token', type: 'address' },
      { indexed: true, internalType: 'address', name: 'to', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'ERC20Rescued',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'caller', type: 'address' },
      { indexed: true, internalType: 'address', name: 'to', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'NativeTokensRescued',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'reserve', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'newPendingDeficit', type: 'uint256' },
    ],
    name: 'PendingDeficitChanged',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'reserve', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'PendingDeficitCovered',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'reserve', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'ReserveDeficitCovered',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'reserve', type: 'address' },
      { indexed: true, internalType: 'address', name: 'umbrellaStake', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'liquidationFee', type: 'uint256' },
      {
        indexed: false,
        internalType: 'address',
        name: 'umbrellaStakeUnderlyingOracle',
        type: 'address',
      },
    ],
    name: 'SlashingConfigurationChanged',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'reserve', type: 'address' },
      { indexed: true, internalType: 'address', name: 'umbrellaStake', type: 'address' },
    ],
    name: 'SlashingConfigurationRemoved',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'reserve', type: 'address' },
      { indexed: true, internalType: 'address', name: 'umbrellaStake', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'fee', type: 'uint256' },
    ],
    name: 'StakeTokenSlashed',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'umbrellaStake', type: 'address' },
      { indexed: true, internalType: 'address', name: 'underlying', type: 'address' },
      { indexed: false, internalType: 'string', name: 'name', type: 'string' },
      { indexed: false, internalType: 'string', name: 'symbol', type: 'string' },
    ],
    name: 'UmbrellaStakeTokenCreated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'reserve', type: 'address' },
      { indexed: false, internalType: 'address', name: 'user', type: 'address' },
      { indexed: true, internalType: 'address', name: 'onBehalfOf', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
      {
        indexed: false,
        internalType: 'enum DataTypes.InterestRateMode',
        name: 'interestRateMode',
        type: 'uint8',
      },
      { indexed: false, internalType: 'uint256', name: 'borrowRate', type: 'uint256' },
      { indexed: true, internalType: 'uint16', name: 'referralCode', type: 'uint16' },
    ],
    name: 'Borrow',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'reserve', type: 'address' },
      { indexed: false, internalType: 'address', name: 'caller', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amountCovered', type: 'uint256' },
    ],
    name: 'DeficitCovered',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      { indexed: true, internalType: 'address', name: 'debtAsset', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amountCreated', type: 'uint256' },
    ],
    name: 'DeficitCreated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'target', type: 'address' },
      { indexed: false, internalType: 'address', name: 'initiator', type: 'address' },
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
      {
        indexed: false,
        internalType: 'enum DataTypes.InterestRateMode',
        name: 'interestRateMode',
        type: 'uint8',
      },
      { indexed: false, internalType: 'uint256', name: 'premium', type: 'uint256' },
      { indexed: true, internalType: 'uint16', name: 'referralCode', type: 'uint16' },
    ],
    name: 'FlashLoan',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'totalDebt', type: 'uint256' },
    ],
    name: 'IsolationModeTotalDebtUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'collateralAsset', type: 'address' },
      { indexed: true, internalType: 'address', name: 'debtAsset', type: 'address' },
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'debtToCover', type: 'uint256' },
      {
        indexed: false,
        internalType: 'uint256',
        name: 'liquidatedCollateralAmount',
        type: 'uint256',
      },
      { indexed: false, internalType: 'address', name: 'liquidator', type: 'address' },
      { indexed: false, internalType: 'bool', name: 'receiveAToken', type: 'bool' },
    ],
    name: 'LiquidationCall',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'reserve', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amountMinted', type: 'uint256' },
    ],
    name: 'MintedToTreasury',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      { indexed: true, internalType: 'address', name: 'positionManager', type: 'address' },
    ],
    name: 'PositionManagerApproved',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      { indexed: true, internalType: 'address', name: 'positionManager', type: 'address' },
    ],
    name: 'PositionManagerRevoked',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'reserve', type: 'address' },
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      { indexed: true, internalType: 'address', name: 'repayer', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
      { indexed: false, internalType: 'bool', name: 'useATokens', type: 'bool' },
    ],
    name: 'Repay',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'reserve', type: 'address' },
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
    ],
    name: 'ReserveUsedAsCollateralDisabled',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'reserve', type: 'address' },
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
    ],
    name: 'ReserveUsedAsCollateralEnabled',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      { indexed: false, internalType: 'uint8', name: 'categoryId', type: 'uint8' },
    ],
    name: 'UserEModeSet',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'reserve', type: 'address' },
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      { indexed: true, internalType: 'address', name: 'to', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'Withdraw',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'caller', type: 'address' },
      { indexed: true, internalType: 'address', name: 'token', type: 'address' },
      { indexed: true, internalType: 'address', name: 'to', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'ERC20Rescued',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'address', name: 'oldAddress', type: 'address' },
      { indexed: false, internalType: 'address', name: 'newAddress', type: 'address' },
    ],
    name: 'LimitOrderPriceCheckerUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'fromToken', type: 'address' },
      { indexed: true, internalType: 'address', name: 'toToken', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'minAmountOut', type: 'uint256' },
    ],
    name: 'LimitSwapRequested',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'address', name: 'oldAddress', type: 'address' },
      { indexed: false, internalType: 'address', name: 'newAddress', type: 'address' },
    ],
    name: 'MilkmanAddressUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'caller', type: 'address' },
      { indexed: true, internalType: 'address', name: 'to', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'NativeTokensRescued',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'address', name: 'oldAddress', type: 'address' },
      { indexed: false, internalType: 'address', name: 'newAddress', type: 'address' },
    ],
    name: 'PriceCheckerUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'address', name: 'oldAddress', type: 'address' },
      { indexed: false, internalType: 'address', name: 'newAddress', type: 'address' },
    ],
    name: 'RelayerAddressUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'fromToken', type: 'address' },
      { indexed: true, internalType: 'address', name: 'toToken', type: 'address' },
      { indexed: false, internalType: 'bool', name: 'allowed', type: 'bool' },
    ],
    name: 'SetSwappablePair',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'token', type: 'address' },
      { indexed: true, internalType: 'address', name: 'oracle', type: 'address' },
    ],
    name: 'SetTokenOracle',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'fromToken', type: 'address' },
      { indexed: true, internalType: 'address', name: 'toToken', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'SwapCanceled',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'fromToken', type: 'address' },
      { indexed: true, internalType: 'address', name: 'toToken', type: 'address' },
      { indexed: false, internalType: 'address', name: 'fromOracle', type: 'address' },
      { indexed: false, internalType: 'address', name: 'toOracle', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'slippage', type: 'uint256' },
    ],
    name: 'SwapRequested',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'fromToken', type: 'address' },
      { indexed: true, internalType: 'address', name: 'toToken', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'totalAmount', type: 'uint256' },
    ],
    name: 'TWAPSwapCanceled',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'fromToken', type: 'address' },
      { indexed: true, internalType: 'address', name: 'toToken', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'totalAmount', type: 'uint256' },
    ],
    name: 'TWAPSwapRequested',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'token', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'budget', type: 'uint256' },
    ],
    name: 'UpdatedTokenBudget',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'address', name: 'token', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'Bridge',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: false, internalType: 'bytes', name: 'proof', type: 'bytes' }],
    name: 'Exit',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [],
    name: 'FailedToSendETH',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'address', name: 'token', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'WithdrawToCollector',
    type: 'event',
  },
  { anonymous: false, inputs: [], name: 'Closed', type: 'event' },
  {
    anonymous: false,
    inputs: [{ indexed: true, internalType: 'address', name: 'usr', type: 'address' }],
    name: 'Deny',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'l1Token', type: 'address' },
      { indexed: true, internalType: 'address', name: 'from', type: 'address' },
      { indexed: true, internalType: 'address', name: 'to', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'DepositFinalized',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: true, internalType: 'address', name: 'usr', type: 'address' }],
    name: 'Rely',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'from', type: 'address' },
      { indexed: true, internalType: 'address', name: 'to', type: 'address' },
      { indexed: true, internalType: 'uint256', name: 'id', type: 'uint256' },
      { indexed: false, internalType: 'bytes', name: 'data', type: 'bytes' },
    ],
    name: 'TxToL1',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'address', name: 'l1Token', type: 'address' },
      { indexed: true, internalType: 'address', name: 'from', type: 'address' },
      { indexed: true, internalType: 'address', name: 'to', type: 'address' },
      { indexed: true, internalType: 'uint256', name: 'l2ToL1Id', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'exitNum', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'WithdrawalInitiated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'address', name: 'l2sender', type: 'address' },
      { indexed: false, internalType: 'address', name: 'to', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'l2block', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'l1block', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'value', type: 'uint256' },
      { indexed: false, internalType: 'bytes', name: 'data', type: 'bytes' },
    ],
    name: 'Exit',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'token', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'Bridge',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'id', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'upkeep', type: 'address' },
      { indexed: true, internalType: 'uint32', name: 'gasLimit', type: 'uint32' },
    ],
    name: 'GasLimitSet',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'address', name: 'keeperRegistry', type: 'address' },
      { indexed: false, internalType: 'address', name: 'keeperRegistrar', type: 'address' },
      { indexed: false, internalType: 'address', name: 'linkWithdrawAddress', type: 'address' },
      { indexed: false, internalType: 'address', name: 'operatorOwner', type: 'address' },
      { indexed: false, internalType: 'address', name: 'operatorGuardian', type: 'address' },
    ],
    name: 'Initialized',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'id', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'upkeep', type: 'address' },
    ],
    name: 'KeeperCancelled',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: true, internalType: 'uint256', name: 'id', type: 'uint256' }],
    name: 'KeeperPaused',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'id', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'from', type: 'address' },
      { indexed: true, internalType: 'uint96', name: 'amount', type: 'uint96' },
    ],
    name: 'KeeperRefilled',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'newKeeperRegistrar', type: 'address' },
    ],
    name: 'KeeperRegistrarSet',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'newKeeperRegistry', type: 'address' },
    ],
    name: 'KeeperRegistrySet',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: true, internalType: 'uint256', name: 'id', type: 'uint256' }],
    name: 'KeeperUnpaused',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256[]', name: 'ids', type: 'uint256[]' },
      { indexed: true, internalType: 'address', name: 'newKeeperRegistry', type: 'address' },
      { indexed: true, internalType: 'address', name: 'newKeeperRegistrar', type: 'address' },
    ],
    name: 'KeepersMigrated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'id', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'upkeep', type: 'address' },
      { indexed: true, internalType: 'address', name: 'to', type: 'address' },
    ],
    name: 'LinkWithdrawn',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: true, internalType: 'uint256', name: 'id', type: 'uint256' }],
    name: 'TriggerConfigSet',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'newWithdrawAddress', type: 'address' },
    ],
    name: 'WithdrawAddressSet',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'bytes32', name: 'operationId', type: 'bytes32' },
      { indexed: true, internalType: 'uint32', name: 'nonce', type: 'uint32' },
    ],
    name: 'OperationCanceled',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'bytes32', name: 'operationId', type: 'bytes32' },
      { indexed: true, internalType: 'uint32', name: 'nonce', type: 'uint32' },
    ],
    name: 'OperationExecuted',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'bytes32', name: 'operationId', type: 'bytes32' },
      { indexed: true, internalType: 'uint32', name: 'nonce', type: 'uint32' },
      { indexed: false, internalType: 'uint48', name: 'schedule', type: 'uint48' },
      { indexed: false, internalType: 'address', name: 'caller', type: 'address' },
      { indexed: false, internalType: 'address', name: 'target', type: 'address' },
      { indexed: false, internalType: 'bytes', name: 'data', type: 'bytes' },
    ],
    name: 'OperationScheduled',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint64', name: 'roleId', type: 'uint64' },
      { indexed: true, internalType: 'uint64', name: 'admin', type: 'uint64' },
    ],
    name: 'RoleAdminChanged',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint64', name: 'roleId', type: 'uint64' },
      { indexed: false, internalType: 'uint32', name: 'delay', type: 'uint32' },
      { indexed: false, internalType: 'uint48', name: 'since', type: 'uint48' },
    ],
    name: 'RoleGrantDelayChanged',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint64', name: 'roleId', type: 'uint64' },
      { indexed: true, internalType: 'address', name: 'account', type: 'address' },
      { indexed: false, internalType: 'uint32', name: 'delay', type: 'uint32' },
      { indexed: false, internalType: 'uint48', name: 'since', type: 'uint48' },
      { indexed: false, internalType: 'bool', name: 'newMember', type: 'bool' },
    ],
    name: 'RoleGranted',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint64', name: 'roleId', type: 'uint64' },
      { indexed: true, internalType: 'uint64', name: 'guardian', type: 'uint64' },
    ],
    name: 'RoleGuardianChanged',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint64', name: 'roleId', type: 'uint64' },
      { indexed: false, internalType: 'string', name: 'label', type: 'string' },
    ],
    name: 'RoleLabel',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint64', name: 'roleId', type: 'uint64' },
      { indexed: true, internalType: 'address', name: 'account', type: 'address' },
    ],
    name: 'RoleRevoked',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'target', type: 'address' },
      { indexed: false, internalType: 'uint32', name: 'delay', type: 'uint32' },
      { indexed: false, internalType: 'uint48', name: 'since', type: 'uint48' },
    ],
    name: 'TargetAdminDelayUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'target', type: 'address' },
      { indexed: false, internalType: 'bool', name: 'closed', type: 'bool' },
    ],
    name: 'TargetClosed',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'target', type: 'address' },
      { indexed: false, internalType: 'bytes4', name: 'selector', type: 'bytes4' },
      { indexed: true, internalType: 'uint64', name: 'roleId', type: 'uint64' },
    ],
    name: 'TargetFunctionRoleUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: false, internalType: 'address', name: 'authority', type: 'address' }],
    name: 'AuthorityUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'assetId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'spoke', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'shares', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'Add',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'assetId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'underlying', type: 'address' },
      { indexed: false, internalType: 'uint8', name: 'decimals', type: 'uint8' },
    ],
    name: 'AddAsset',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'assetId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'spoke', type: 'address' },
    ],
    name: 'AddSpoke',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'assetId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'spoke', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'drawnShares', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'drawnAmount', type: 'uint256' },
    ],
    name: 'Draw',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'assetId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'callerSpoke', type: 'address' },
      { indexed: true, internalType: 'address', name: 'coveredSpoke', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'shares', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'deficitAmountRay', type: 'uint256' },
    ],
    name: 'EliminateDeficit',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'assetId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'feeReceiver', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'shares', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'assets', type: 'uint256' },
    ],
    name: 'MintFeeShares',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'assetId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'reinvestmentController', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'Reclaim',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'assetId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'spoke', type: 'address' },
      {
        components: [
          { internalType: 'int256', name: 'sharesDelta', type: 'int256' },
          { internalType: 'int256', name: 'offsetRayDelta', type: 'int256' },
          { internalType: 'uint256', name: 'restoredPremiumRay', type: 'uint256' },
        ],
        indexed: false,
        internalType: 'struct IHubBase.PremiumDelta',
        name: 'premiumDelta',
        type: 'tuple',
      },
    ],
    name: 'RefreshPremium',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'assetId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'spoke', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'shares', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'Remove',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'assetId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'spoke', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'drawnShares', type: 'uint256' },
      {
        components: [
          { internalType: 'int256', name: 'sharesDelta', type: 'int256' },
          { internalType: 'int256', name: 'offsetRayDelta', type: 'int256' },
          { internalType: 'uint256', name: 'restoredPremiumRay', type: 'uint256' },
        ],
        indexed: false,
        internalType: 'struct IHubBase.PremiumDelta',
        name: 'premiumDelta',
        type: 'tuple',
      },
      { indexed: false, internalType: 'uint256', name: 'deficitAmountRay', type: 'uint256' },
    ],
    name: 'ReportDeficit',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'assetId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'spoke', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'drawnShares', type: 'uint256' },
      {
        components: [
          { internalType: 'int256', name: 'sharesDelta', type: 'int256' },
          { internalType: 'int256', name: 'offsetRayDelta', type: 'int256' },
          { internalType: 'uint256', name: 'restoredPremiumRay', type: 'uint256' },
        ],
        indexed: false,
        internalType: 'struct IHubBase.PremiumDelta',
        name: 'premiumDelta',
        type: 'tuple',
      },
      { indexed: false, internalType: 'uint256', name: 'drawnAmount', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'premiumAmount', type: 'uint256' },
    ],
    name: 'Restore',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'assetId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'reinvestmentController', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'Sweep',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'assetId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'sender', type: 'address' },
      { indexed: true, internalType: 'address', name: 'receiver', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'shares', type: 'uint256' },
    ],
    name: 'TransferShares',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'assetId', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'drawnIndex', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'drawnRate', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'accruedFees', type: 'uint256' },
    ],
    name: 'UpdateAsset',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'assetId', type: 'uint256' },
      {
        components: [
          { internalType: 'address', name: 'feeReceiver', type: 'address' },
          { internalType: 'uint16', name: 'liquidityFee', type: 'uint16' },
          { internalType: 'address', name: 'irStrategy', type: 'address' },
          { internalType: 'address', name: 'reinvestmentController', type: 'address' },
        ],
        indexed: false,
        internalType: 'struct IHub.AssetConfig',
        name: 'config',
        type: 'tuple',
      },
    ],
    name: 'UpdateAssetConfig',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'assetId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'spoke', type: 'address' },
      {
        components: [
          { internalType: 'uint40', name: 'addCap', type: 'uint40' },
          { internalType: 'uint40', name: 'drawCap', type: 'uint40' },
          { internalType: 'uint24', name: 'riskPremiumThreshold', type: 'uint24' },
          { internalType: 'bool', name: 'active', type: 'bool' },
          { internalType: 'bool', name: 'halted', type: 'bool' },
        ],
        indexed: false,
        internalType: 'struct IHub.SpokeConfig',
        name: 'config',
        type: 'tuple',
      },
    ],
    name: 'UpdateSpokeConfig',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'reserveId', type: 'uint256' },
      { indexed: true, internalType: 'uint32', name: 'dynamicConfigKey', type: 'uint32' },
      {
        components: [
          { internalType: 'uint16', name: 'collateralFactor', type: 'uint16' },
          { internalType: 'uint32', name: 'maxLiquidationBonus', type: 'uint32' },
          { internalType: 'uint16', name: 'liquidationFee', type: 'uint16' },
        ],
        indexed: false,
        internalType: 'struct ISpoke.DynamicReserveConfig',
        name: 'config',
        type: 'tuple',
      },
    ],
    name: 'AddDynamicReserveConfig',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'reserveId', type: 'uint256' },
      { indexed: true, internalType: 'uint256', name: 'assetId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'hub', type: 'address' },
    ],
    name: 'AddReserve',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'reserveId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'caller', type: 'address' },
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'drawnShares', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'drawnAmount', type: 'uint256' },
    ],
    name: 'Borrow',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'collateralReserveId', type: 'uint256' },
      { indexed: true, internalType: 'uint256', name: 'debtReserveId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      { indexed: false, internalType: 'address', name: 'liquidator', type: 'address' },
      { indexed: false, internalType: 'bool', name: 'receiveShares', type: 'bool' },
      { indexed: false, internalType: 'uint256', name: 'debtAmountRestored', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'drawnSharesLiquidated', type: 'uint256' },
      {
        components: [
          { internalType: 'int256', name: 'sharesDelta', type: 'int256' },
          { internalType: 'int256', name: 'offsetRayDelta', type: 'int256' },
          { internalType: 'uint256', name: 'restoredPremiumRay', type: 'uint256' },
        ],
        indexed: false,
        internalType: 'struct IHubBase.PremiumDelta',
        name: 'premiumDelta',
        type: 'tuple',
      },
      { indexed: false, internalType: 'uint256', name: 'collateralAmountRemoved', type: 'uint256' },
      {
        indexed: false,
        internalType: 'uint256',
        name: 'collateralSharesLiquidated',
        type: 'uint256',
      },
      {
        indexed: false,
        internalType: 'uint256',
        name: 'collateralSharesToLiquidator',
        type: 'uint256',
      },
    ],
    name: 'LiquidationCall',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: true, internalType: 'address', name: 'user', type: 'address' }],
    name: 'RefreshAllUserDynamicConfig',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'reserveId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      {
        components: [
          { internalType: 'int256', name: 'sharesDelta', type: 'int256' },
          { internalType: 'int256', name: 'offsetRayDelta', type: 'int256' },
          { internalType: 'uint256', name: 'restoredPremiumRay', type: 'uint256' },
        ],
        indexed: false,
        internalType: 'struct IHubBase.PremiumDelta',
        name: 'premiumDelta',
        type: 'tuple',
      },
    ],
    name: 'RefreshPremiumDebt',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'reserveId', type: 'uint256' },
    ],
    name: 'RefreshSingleUserDynamicConfig',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'reserveId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'caller', type: 'address' },
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'drawnShares', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'totalAmountRepaid', type: 'uint256' },
      {
        components: [
          { internalType: 'int256', name: 'sharesDelta', type: 'int256' },
          { internalType: 'int256', name: 'offsetRayDelta', type: 'int256' },
          { internalType: 'uint256', name: 'restoredPremiumRay', type: 'uint256' },
        ],
        indexed: false,
        internalType: 'struct IHubBase.PremiumDelta',
        name: 'premiumDelta',
        type: 'tuple',
      },
    ],
    name: 'Repay',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'reserveId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'drawnShares', type: 'uint256' },
      {
        components: [
          { internalType: 'int256', name: 'sharesDelta', type: 'int256' },
          { internalType: 'int256', name: 'offsetRayDelta', type: 'int256' },
          { internalType: 'uint256', name: 'restoredPremiumRay', type: 'uint256' },
        ],
        indexed: false,
        internalType: 'struct IHubBase.PremiumDelta',
        name: 'premiumDelta',
        type: 'tuple',
      },
    ],
    name: 'ReportDeficit',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'oracle', type: 'address' },
      { indexed: false, internalType: 'uint16', name: 'maxUserReservesLimit', type: 'uint16' },
    ],
    name: 'SetSpokeImmutables',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      { indexed: true, internalType: 'address', name: 'positionManager', type: 'address' },
      { indexed: false, internalType: 'bool', name: 'approve', type: 'bool' },
    ],
    name: 'SetUserPositionManager',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'reserveId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'caller', type: 'address' },
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      { indexed: false, internalType: 'bool', name: 'usingAsCollateral', type: 'bool' },
    ],
    name: 'SetUsingAsCollateral',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'reserveId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'caller', type: 'address' },
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'suppliedShares', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'suppliedAmount', type: 'uint256' },
    ],
    name: 'Supply',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'reserveId', type: 'uint256' },
      { indexed: true, internalType: 'uint32', name: 'dynamicConfigKey', type: 'uint32' },
      {
        components: [
          { internalType: 'uint16', name: 'collateralFactor', type: 'uint16' },
          { internalType: 'uint32', name: 'maxLiquidationBonus', type: 'uint32' },
          { internalType: 'uint16', name: 'liquidationFee', type: 'uint16' },
        ],
        indexed: false,
        internalType: 'struct ISpoke.DynamicReserveConfig',
        name: 'config',
        type: 'tuple',
      },
    ],
    name: 'UpdateDynamicReserveConfig',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      {
        components: [
          { internalType: 'uint128', name: 'targetHealthFactor', type: 'uint128' },
          { internalType: 'uint64', name: 'healthFactorForMaxBonus', type: 'uint64' },
          { internalType: 'uint16', name: 'liquidationBonusFactor', type: 'uint16' },
        ],
        indexed: false,
        internalType: 'struct ISpoke.LiquidationConfig',
        name: 'config',
        type: 'tuple',
      },
    ],
    name: 'UpdateLiquidationConfig',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'positionManager', type: 'address' },
      { indexed: false, internalType: 'bool', name: 'active', type: 'bool' },
    ],
    name: 'UpdatePositionManager',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'reserveId', type: 'uint256' },
      {
        components: [
          { internalType: 'uint24', name: 'collateralRisk', type: 'uint24' },
          { internalType: 'bool', name: 'paused', type: 'bool' },
          { internalType: 'bool', name: 'frozen', type: 'bool' },
          { internalType: 'bool', name: 'borrowable', type: 'bool' },
          { internalType: 'bool', name: 'receiveSharesEnabled', type: 'bool' },
        ],
        indexed: false,
        internalType: 'struct ISpoke.ReserveConfig',
        name: 'config',
        type: 'tuple',
      },
    ],
    name: 'UpdateReserveConfig',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'reserveId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'priceSource', type: 'address' },
    ],
    name: 'UpdateReservePriceSource',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'riskPremium', type: 'uint256' },
    ],
    name: 'UpdateUserRiskPremium',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'reserveId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'caller', type: 'address' },
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'withdrawnShares', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'withdrawnAmount', type: 'uint256' },
    ],
    name: 'Withdraw',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'sender', type: 'address' },
      { indexed: true, internalType: 'address', name: 'owner', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'assets', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'shares', type: 'uint256' },
    ],
    name: 'Deposit',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'hub', type: 'address' },
      { indexed: true, internalType: 'uint256', name: 'assetId', type: 'uint256' },
    ],
    name: 'SetTokenizationSpokeImmutables',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'sender', type: 'address' },
      { indexed: true, internalType: 'address', name: 'receiver', type: 'address' },
      { indexed: true, internalType: 'address', name: 'owner', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'assets', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'shares', type: 'uint256' },
    ],
    name: 'Withdraw',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'previousOwner', type: 'address' },
      { indexed: true, internalType: 'address', name: 'newOwner', type: 'address' },
    ],
    name: 'OwnershipTransferStarted',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'spoke', type: 'address' },
      { indexed: false, internalType: 'bool', name: 'registered', type: 'bool' },
    ],
    name: 'RegisterSpoke',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'spoke', type: 'address' },
      { indexed: true, internalType: 'address', name: 'caller', type: 'address' },
      { indexed: true, internalType: 'address', name: 'onBehalfOf', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'reserveId', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'repaidShares', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'repaidAmount', type: 'uint256' },
    ],
    name: 'RepayOnBehalfOf',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'spoke', type: 'address' },
      { indexed: true, internalType: 'address', name: 'caller', type: 'address' },
      { indexed: true, internalType: 'address', name: 'onBehalfOf', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'reserveId', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'suppliedShares', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'suppliedAmount', type: 'uint256' },
    ],
    name: 'SupplyOnBehalfOf',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'spoke', type: 'address' },
      { indexed: true, internalType: 'uint256', name: 'reserveId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'owner', type: 'address' },
      { indexed: false, internalType: 'address', name: 'spender', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'BorrowApproval',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'spoke', type: 'address' },
      { indexed: true, internalType: 'address', name: 'caller', type: 'address' },
      { indexed: true, internalType: 'address', name: 'onBehalfOf', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'reserveId', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'drawnShares', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'drawnAmount', type: 'uint256' },
    ],
    name: 'BorrowOnBehalfOf',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'spoke', type: 'address' },
      { indexed: true, internalType: 'uint256', name: 'reserveId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'owner', type: 'address' },
      { indexed: false, internalType: 'address', name: 'spender', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'WithdrawApproval',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'spoke', type: 'address' },
      { indexed: true, internalType: 'address', name: 'caller', type: 'address' },
      { indexed: true, internalType: 'address', name: 'onBehalfOf', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'reserveId', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'withdrawnShares', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'withdrawnAmount', type: 'uint256' },
    ],
    name: 'WithdrawOnBehalfOf',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'spoke', type: 'address' },
      { indexed: true, internalType: 'address', name: 'caller', type: 'address' },
      { indexed: true, internalType: 'address', name: 'onBehalfOf', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'reserveId', type: 'uint256' },
      { indexed: false, internalType: 'bool', name: 'usingAsCollateral', type: 'bool' },
    ],
    name: 'SetUsingAsCollateralOnBehalfOf',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'spoke', type: 'address' },
      { indexed: true, internalType: 'address', name: 'delegator', type: 'address' },
      { indexed: true, internalType: 'address', name: 'delegatee', type: 'address' },
      { indexed: false, internalType: 'ConfigPermissions', name: 'oldPermissions', type: 'uint8' },
      { indexed: false, internalType: 'ConfigPermissions', name: 'newPermissions', type: 'uint8' },
    ],
    name: 'UpdateConfigPermissions',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'spoke', type: 'address' },
      { indexed: true, internalType: 'address', name: 'caller', type: 'address' },
      { indexed: true, internalType: 'address', name: 'onBehalfOf', type: 'address' },
    ],
    name: 'UpdateUserDynamicConfigOnBehalfOf',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'spoke', type: 'address' },
      { indexed: true, internalType: 'address', name: 'caller', type: 'address' },
      { indexed: true, internalType: 'address', name: 'onBehalfOf', type: 'address' },
    ],
    name: 'UpdateUserRiskPremiumOnBehalfOf',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: true, internalType: 'address', name: 'spoke', type: 'address' }],
    name: 'SetSpoke',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'reserveId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'source', type: 'address' },
    ],
    name: 'UpdateReserveSource',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'hub', type: 'address' },
      { indexed: true, internalType: 'uint256', name: 'assetId', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'optimalUsageRatio', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'baseDrawnRate', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'rateGrowthBeforeOptimal', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'rateGrowthAfterOptimal', type: 'uint256' },
    ],
    name: 'UpdateInterestRateData',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: true, internalType: 'address', name: 'asset', type: 'address' }],
    name: 'AssetInitialized',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      { indexed: true, internalType: 'address', name: 'claimer', type: 'address' },
      { indexed: true, internalType: 'address', name: 'caller', type: 'address' },
      { indexed: false, internalType: 'bool', name: 'flag', type: 'bool' },
    ],
    name: 'ClaimerSet',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'newTimestamp', type: 'uint256' },
    ],
    name: 'LastTimestampUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: true, internalType: 'address', name: 'reward', type: 'address' },
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      { indexed: false, internalType: 'address', name: 'receiver', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'RewardClaimed',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: true, internalType: 'address', name: 'reward', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'maxEmissionPerSecond', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'distributionEnd', type: 'uint256' },
      { indexed: false, internalType: 'address', name: 'rewardPayer', type: 'address' },
    ],
    name: 'RewardConfigUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: true, internalType: 'address', name: 'reward', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'newIndex', type: 'uint256' },
    ],
    name: 'RewardIndexUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: true, internalType: 'address', name: 'reward', type: 'address' },
    ],
    name: 'RewardInitialized',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'newTargetLiquidity', type: 'uint256' },
    ],
    name: 'TargetLiquidityUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: true, internalType: 'address', name: 'reward', type: 'address' },
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'newIndex', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'accruedFromLastUpdate', type: 'uint256' },
    ],
    name: 'UserDataUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'contractAddress', type: 'address' },
      { indexed: true, internalType: 'bool', name: 'isRestricted', type: 'bool' },
    ],
    name: 'AddressRestricted',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint8', name: 'eModeCategoryId', type: 'uint8' },
      { indexed: true, internalType: 'bool', name: 'isRestricted', type: 'bool' },
    ],
    name: 'EModeRestricted',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      {
        components: [
          {
            components: [
              {
                components: [
                  { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                  { internalType: 'uint256', name: 'maxPercentChange', type: 'uint256' },
                ],
                internalType: 'struct IRiskSteward.RiskParamConfig',
                name: 'ltv',
                type: 'tuple',
              },
              {
                components: [
                  { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                  { internalType: 'uint256', name: 'maxPercentChange', type: 'uint256' },
                ],
                internalType: 'struct IRiskSteward.RiskParamConfig',
                name: 'liquidationThreshold',
                type: 'tuple',
              },
              {
                components: [
                  { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                  { internalType: 'uint256', name: 'maxPercentChange', type: 'uint256' },
                ],
                internalType: 'struct IRiskSteward.RiskParamConfig',
                name: 'liquidationBonus',
                type: 'tuple',
              },
            ],
            internalType: 'struct IRiskSteward.CollateralConfig',
            name: 'collateralConfig',
            type: 'tuple',
          },
          {
            components: [
              {
                components: [
                  { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                  { internalType: 'uint256', name: 'maxPercentChange', type: 'uint256' },
                ],
                internalType: 'struct IRiskSteward.RiskParamConfig',
                name: 'ltv',
                type: 'tuple',
              },
              {
                components: [
                  { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                  { internalType: 'uint256', name: 'maxPercentChange', type: 'uint256' },
                ],
                internalType: 'struct IRiskSteward.RiskParamConfig',
                name: 'liquidationThreshold',
                type: 'tuple',
              },
              {
                components: [
                  { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                  { internalType: 'uint256', name: 'maxPercentChange', type: 'uint256' },
                ],
                internalType: 'struct IRiskSteward.RiskParamConfig',
                name: 'liquidationBonus',
                type: 'tuple',
              },
            ],
            internalType: 'struct IRiskSteward.EmodeConfig',
            name: 'eModeConfig',
            type: 'tuple',
          },
          {
            components: [
              {
                components: [
                  { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                  { internalType: 'uint256', name: 'maxPercentChange', type: 'uint256' },
                ],
                internalType: 'struct IRiskSteward.RiskParamConfig',
                name: 'baseVariableBorrowRate',
                type: 'tuple',
              },
              {
                components: [
                  { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                  { internalType: 'uint256', name: 'maxPercentChange', type: 'uint256' },
                ],
                internalType: 'struct IRiskSteward.RiskParamConfig',
                name: 'variableRateSlope1',
                type: 'tuple',
              },
              {
                components: [
                  { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                  { internalType: 'uint256', name: 'maxPercentChange', type: 'uint256' },
                ],
                internalType: 'struct IRiskSteward.RiskParamConfig',
                name: 'variableRateSlope2',
                type: 'tuple',
              },
              {
                components: [
                  { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                  { internalType: 'uint256', name: 'maxPercentChange', type: 'uint256' },
                ],
                internalType: 'struct IRiskSteward.RiskParamConfig',
                name: 'optimalUsageRatio',
                type: 'tuple',
              },
            ],
            internalType: 'struct IRiskSteward.RateConfig',
            name: 'rateConfig',
            type: 'tuple',
          },
          {
            components: [
              {
                components: [
                  { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                  { internalType: 'uint256', name: 'maxPercentChange', type: 'uint256' },
                ],
                internalType: 'struct IRiskSteward.RiskParamConfig',
                name: 'supplyCap',
                type: 'tuple',
              },
              {
                components: [
                  { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                  { internalType: 'uint256', name: 'maxPercentChange', type: 'uint256' },
                ],
                internalType: 'struct IRiskSteward.RiskParamConfig',
                name: 'borrowCap',
                type: 'tuple',
              },
            ],
            internalType: 'struct IRiskSteward.CapConfig',
            name: 'capConfig',
            type: 'tuple',
          },
          {
            components: [
              {
                components: [
                  { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                  { internalType: 'uint256', name: 'maxPercentChange', type: 'uint256' },
                ],
                internalType: 'struct IRiskSteward.RiskParamConfig',
                name: 'priceCapLst',
                type: 'tuple',
              },
              {
                components: [
                  { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                  { internalType: 'uint256', name: 'maxPercentChange', type: 'uint256' },
                ],
                internalType: 'struct IRiskSteward.RiskParamConfig',
                name: 'priceCapStable',
                type: 'tuple',
              },
              {
                components: [
                  { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                  { internalType: 'uint256', name: 'maxPercentChange', type: 'uint256' },
                ],
                internalType: 'struct IRiskSteward.RiskParamConfig',
                name: 'discountRatePendle',
                type: 'tuple',
              },
            ],
            internalType: 'struct IRiskSteward.PriceCapConfig',
            name: 'priceCapConfig',
            type: 'tuple',
          },
        ],
        indexed: true,
        internalType: 'struct IRiskSteward.Config',
        name: 'riskConfig',
        type: 'tuple',
      },
    ],
    name: 'RiskConfigSet',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: true, internalType: 'address', name: 'proxy', type: 'address' },
      { indexed: true, internalType: 'address', name: 'implementation', type: 'address' },
    ],
    name: 'ATokenUpgraded',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: false, internalType: 'uint8', name: 'categoryId', type: 'uint8' },
      { indexed: false, internalType: 'bool', name: 'ltvzero', type: 'bool' },
    ],
    name: 'AssetLtvzeroInEModeChanged',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint8', name: 'categoryId', type: 'uint8' },
      { indexed: false, internalType: 'bool', name: 'isolated', type: 'bool' },
    ],
    name: 'EModeCategoryIsolationChanged',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: false,
        internalType: 'uint128',
        name: 'oldFlashloanPremiumToProtocol',
        type: 'uint128',
      },
      {
        indexed: false,
        internalType: 'uint128',
        name: 'newFlashloanPremiumToProtocol',
        type: 'uint128',
      },
    ],
    name: 'FlashloanPremiumToProtocolUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: false,
        internalType: 'uint128',
        name: 'oldFlashloanPremiumTotal',
        type: 'uint128',
      },
      {
        indexed: false,
        internalType: 'uint128',
        name: 'newFlashloanPremiumTotal',
        type: 'uint128',
      },
    ],
    name: 'FlashloanPremiumTotalUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: false, internalType: 'uint40', name: 'gracePeriodUntil', type: 'uint40' },
    ],
    name: 'LiquidationGracePeriodChanged',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: true, internalType: 'address', name: 'asset', type: 'address' }],
    name: 'LiquidationGracePeriodDisabled',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'ltv', type: 'uint256' },
    ],
    name: 'PendingLtvChanged',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: false, internalType: 'bool', name: 'active', type: 'bool' },
    ],
    name: 'ReserveActive',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: false, internalType: 'bool', name: 'frozen', type: 'bool' },
    ],
    name: 'ReserveFrozen',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: false, internalType: 'address', name: 'oldStrategy', type: 'address' },
      { indexed: false, internalType: 'address', name: 'newStrategy', type: 'address' },
    ],
    name: 'ReserveInterestRateStrategyChanged',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: false, internalType: 'bool', name: 'paused', type: 'bool' },
    ],
    name: 'ReservePaused',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: true, internalType: 'address', name: 'proxy', type: 'address' },
      { indexed: true, internalType: 'address', name: 'implementation', type: 'address' },
    ],
    name: 'VariableDebtTokenUpgraded',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'backer', type: 'address' },
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'ghoAmount', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'remainingLoss', type: 'uint256' },
    ],
    name: 'BackingProvided',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'burner', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'ghoOutstanding', type: 'uint256' },
    ],
    name: 'BurnAfterSeize',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'originator', type: 'address' },
      { indexed: true, internalType: 'address', name: 'receiver', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'underlyingAmount', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'ghoAmount', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'fee', type: 'uint256' },
    ],
    name: 'BuyAsset',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'uint256', name: 'oldExposureCap', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'newExposureCap', type: 'uint256' },
    ],
    name: 'ExposureCapUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'oldFeeStrategy', type: 'address' },
      { indexed: true, internalType: 'address', name: 'newFeeStrategy', type: 'address' },
    ],
    name: 'FeeStrategyUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'ghoTreasury', type: 'address' },
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'FeesDistributedToTreasury',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'address', name: 'oldReserve', type: 'address' },
      { indexed: false, internalType: 'address', name: 'newReserve', type: 'address' },
    ],
    name: 'GhoReserveUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'oldGhoTreasury', type: 'address' },
      { indexed: true, internalType: 'address', name: 'newGhoTreasury', type: 'address' },
    ],
    name: 'GhoTreasuryUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'seizer', type: 'address' },
      { indexed: true, internalType: 'address', name: 'recipient', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'underlyingAmount', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'ghoOutstanding', type: 'uint256' },
    ],
    name: 'Seized',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'originator', type: 'address' },
      { indexed: true, internalType: 'address', name: 'receiver', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'underlyingAmount', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'ghoAmount', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'fee', type: 'uint256' },
    ],
    name: 'SellAsset',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'freezer', type: 'address' },
      { indexed: false, internalType: 'bool', name: 'enabled', type: 'bool' },
    ],
    name: 'SwapFreeze',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'tokenRescued', type: 'address' },
      { indexed: true, internalType: 'address', name: 'recipient', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amountRescued', type: 'uint256' },
    ],
    name: 'TokensRescued',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: true, internalType: 'address', name: 'entity', type: 'address' }],
    name: 'EntityAdded',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: true, internalType: 'address', name: 'entity', type: 'address' }],
    name: 'EntityRemoved',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'entity', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'limit', type: 'uint256' },
    ],
    name: 'GhoLimitUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'entity', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'GhoRestored',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'to', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'GhoTransferred',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'entity', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'GhoUsed',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: true, internalType: 'address', name: 'gsmAddress', type: 'address' }],
    name: 'GsmAdded',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: true, internalType: 'address', name: 'gsmAddress', type: 'address' }],
    name: 'GsmRemoved',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'addr', type: 'address' },
      { indexed: false, internalType: 'bool', name: 'isRestricted', type: 'bool' },
    ],
    name: 'AddressRestricted',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      {
        components: [
          {
            components: [
              { internalType: 'contract IHubConfigurator', name: 'configurator', type: 'address' },
              {
                components: [
                  {
                    components: [
                      { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                      { internalType: 'uint208', name: 'maxPercentChange', type: 'uint208' },
                      { internalType: 'bool', name: 'isChangeRelative', type: 'bool' },
                    ],
                    internalType: 'struct IRiskSteward.RiskParamConfig',
                    name: 'optimalUsageRatio',
                    type: 'tuple',
                  },
                  {
                    components: [
                      { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                      { internalType: 'uint208', name: 'maxPercentChange', type: 'uint208' },
                      { internalType: 'bool', name: 'isChangeRelative', type: 'bool' },
                    ],
                    internalType: 'struct IRiskSteward.RiskParamConfig',
                    name: 'baseDrawnRate',
                    type: 'tuple',
                  },
                  {
                    components: [
                      { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                      { internalType: 'uint208', name: 'maxPercentChange', type: 'uint208' },
                      { internalType: 'bool', name: 'isChangeRelative', type: 'bool' },
                    ],
                    internalType: 'struct IRiskSteward.RiskParamConfig',
                    name: 'rateGrowthBeforeOptimal',
                    type: 'tuple',
                  },
                  {
                    components: [
                      { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                      { internalType: 'uint208', name: 'maxPercentChange', type: 'uint208' },
                      { internalType: 'bool', name: 'isChangeRelative', type: 'bool' },
                    ],
                    internalType: 'struct IRiskSteward.RiskParamConfig',
                    name: 'rateGrowthAfterOptimal',
                    type: 'tuple',
                  },
                ],
                internalType: 'struct IRiskSteward.HubRateConfig',
                name: 'rate',
                type: 'tuple',
              },
              {
                components: [
                  {
                    components: [
                      { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                      { internalType: 'uint208', name: 'maxPercentChange', type: 'uint208' },
                      { internalType: 'bool', name: 'isChangeRelative', type: 'bool' },
                    ],
                    internalType: 'struct IRiskSteward.RiskParamConfig',
                    name: 'addCap',
                    type: 'tuple',
                  },
                  {
                    components: [
                      { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                      { internalType: 'uint208', name: 'maxPercentChange', type: 'uint208' },
                      { internalType: 'bool', name: 'isChangeRelative', type: 'bool' },
                    ],
                    internalType: 'struct IRiskSteward.RiskParamConfig',
                    name: 'drawCap',
                    type: 'tuple',
                  },
                ],
                internalType: 'struct IRiskSteward.HubCapConfig',
                name: 'cap',
                type: 'tuple',
              },
            ],
            internalType: 'struct IRiskSteward.HubConfig',
            name: 'hub',
            type: 'tuple',
          },
          {
            components: [
              {
                internalType: 'contract ISpokeConfigurator',
                name: 'configurator',
                type: 'address',
              },
              {
                components: [
                  { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                  { internalType: 'uint208', name: 'maxPercentChange', type: 'uint208' },
                  { internalType: 'bool', name: 'isChangeRelative', type: 'bool' },
                ],
                internalType: 'struct IRiskSteward.RiskParamConfig',
                name: 'collateralRisk',
                type: 'tuple',
              },
              {
                components: [
                  {
                    components: [
                      { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                      { internalType: 'uint208', name: 'maxPercentChange', type: 'uint208' },
                      { internalType: 'bool', name: 'isChangeRelative', type: 'bool' },
                    ],
                    internalType: 'struct IRiskSteward.RiskParamConfig',
                    name: 'collateralFactor',
                    type: 'tuple',
                  },
                  {
                    components: [
                      { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                      { internalType: 'uint208', name: 'maxPercentChange', type: 'uint208' },
                      { internalType: 'bool', name: 'isChangeRelative', type: 'bool' },
                    ],
                    internalType: 'struct IRiskSteward.RiskParamConfig',
                    name: 'maxLiquidationBonus',
                    type: 'tuple',
                  },
                ],
                internalType: 'struct IRiskSteward.SpokeDynamicConfig',
                name: 'dynamicUpdate',
                type: 'tuple',
              },
              {
                components: [
                  {
                    components: [
                      { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                      { internalType: 'uint208', name: 'maxPercentChange', type: 'uint208' },
                      { internalType: 'bool', name: 'isChangeRelative', type: 'bool' },
                    ],
                    internalType: 'struct IRiskSteward.RiskParamConfig',
                    name: 'collateralFactor',
                    type: 'tuple',
                  },
                  {
                    components: [
                      { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                      { internalType: 'uint208', name: 'maxPercentChange', type: 'uint208' },
                      { internalType: 'bool', name: 'isChangeRelative', type: 'bool' },
                    ],
                    internalType: 'struct IRiskSteward.RiskParamConfig',
                    name: 'maxLiquidationBonus',
                    type: 'tuple',
                  },
                ],
                internalType: 'struct IRiskSteward.SpokeDynamicConfig',
                name: 'dynamicAdd',
                type: 'tuple',
              },
              {
                components: [
                  {
                    components: [
                      { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                      { internalType: 'uint208', name: 'maxPercentChange', type: 'uint208' },
                      { internalType: 'bool', name: 'isChangeRelative', type: 'bool' },
                    ],
                    internalType: 'struct IRiskSteward.RiskParamConfig',
                    name: 'targetHealthFactor',
                    type: 'tuple',
                  },
                  {
                    components: [
                      { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                      { internalType: 'uint208', name: 'maxPercentChange', type: 'uint208' },
                      { internalType: 'bool', name: 'isChangeRelative', type: 'bool' },
                    ],
                    internalType: 'struct IRiskSteward.RiskParamConfig',
                    name: 'healthFactorForMaxBonus',
                    type: 'tuple',
                  },
                  {
                    components: [
                      { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                      { internalType: 'uint208', name: 'maxPercentChange', type: 'uint208' },
                      { internalType: 'bool', name: 'isChangeRelative', type: 'bool' },
                    ],
                    internalType: 'struct IRiskSteward.RiskParamConfig',
                    name: 'liquidationBonusFactor',
                    type: 'tuple',
                  },
                ],
                internalType: 'struct IRiskSteward.SpokeLiquidationConfig',
                name: 'liquidation',
                type: 'tuple',
              },
            ],
            internalType: 'struct IRiskSteward.SpokeConfig',
            name: 'spoke',
            type: 'tuple',
          },
          {
            components: [
              {
                components: [
                  { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                  { internalType: 'uint208', name: 'maxPercentChange', type: 'uint208' },
                  { internalType: 'bool', name: 'isChangeRelative', type: 'bool' },
                ],
                internalType: 'struct IRiskSteward.RiskParamConfig',
                name: 'priceCapLst',
                type: 'tuple',
              },
              {
                components: [
                  { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                  { internalType: 'uint208', name: 'maxPercentChange', type: 'uint208' },
                  { internalType: 'bool', name: 'isChangeRelative', type: 'bool' },
                ],
                internalType: 'struct IRiskSteward.RiskParamConfig',
                name: 'priceCapStable',
                type: 'tuple',
              },
              {
                components: [
                  { internalType: 'uint40', name: 'minDelay', type: 'uint40' },
                  { internalType: 'uint208', name: 'maxPercentChange', type: 'uint208' },
                  { internalType: 'bool', name: 'isChangeRelative', type: 'bool' },
                ],
                internalType: 'struct IRiskSteward.RiskParamConfig',
                name: 'discountRatePendle',
                type: 'tuple',
              },
            ],
            internalType: 'struct IRiskSteward.OracleConfig',
            name: 'oracle',
            type: 'tuple',
          },
        ],
        indexed: false,
        internalType: 'struct IRiskSteward.Config',
        name: 'config',
        type: 'tuple',
      },
    ],
    name: 'ConfigSet',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: false, internalType: 'address', name: 'account', type: 'address' }],
    name: 'Paused',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'user', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'StkGhoMigrated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: false, internalType: 'address', name: 'account', type: 'address' }],
    name: 'Unpaused',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'oldAddress', type: 'address' },
      { indexed: true, internalType: 'address', name: 'newAddress', type: 'address' },
    ],
    name: 'ACLAdminUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'oldAddress', type: 'address' },
      { indexed: true, internalType: 'address', name: 'newAddress', type: 'address' },
    ],
    name: 'ACLManagerUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'bytes32', name: 'id', type: 'bytes32' },
      { indexed: true, internalType: 'address', name: 'oldAddress', type: 'address' },
      { indexed: true, internalType: 'address', name: 'newAddress', type: 'address' },
    ],
    name: 'AddressSet',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'bytes32', name: 'id', type: 'bytes32' },
      { indexed: true, internalType: 'address', name: 'proxyAddress', type: 'address' },
      {
        indexed: false,
        internalType: 'address',
        name: 'oldImplementationAddress',
        type: 'address',
      },
      { indexed: true, internalType: 'address', name: 'newImplementationAddress', type: 'address' },
    ],
    name: 'AddressSetAsProxy',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'string', name: 'oldMarketId', type: 'string' },
      { indexed: true, internalType: 'string', name: 'newMarketId', type: 'string' },
    ],
    name: 'MarketIdSet',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'oldAddress', type: 'address' },
      { indexed: true, internalType: 'address', name: 'newAddress', type: 'address' },
    ],
    name: 'PoolConfiguratorUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'oldAddress', type: 'address' },
      { indexed: true, internalType: 'address', name: 'newAddress', type: 'address' },
    ],
    name: 'PoolDataProviderUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'oldAddress', type: 'address' },
      { indexed: true, internalType: 'address', name: 'newAddress', type: 'address' },
    ],
    name: 'PoolUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'oldAddress', type: 'address' },
      { indexed: true, internalType: 'address', name: 'newAddress', type: 'address' },
    ],
    name: 'PriceOracleSentinelUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'oldAddress', type: 'address' },
      { indexed: true, internalType: 'address', name: 'newAddress', type: 'address' },
    ],
    name: 'PriceOracleUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'bytes32', name: 'id', type: 'bytes32' },
      { indexed: true, internalType: 'address', name: 'proxyAddress', type: 'address' },
      { indexed: true, internalType: 'address', name: 'implementationAddress', type: 'address' },
    ],
    name: 'ProxyCreated',
    type: 'event',
  },
  {
    type: 'event',
    name: 'BridgeLimitAdminUpdated',
    inputs: [
      { name: 'oldAdmin', type: 'address', indexed: true, internalType: 'address' },
      { name: 'newAdmin', type: 'address', indexed: true, internalType: 'address' },
    ],
    anonymous: false,
  },
  {
    type: 'event',
    name: 'BridgeLimitUpdated',
    inputs: [
      { name: 'oldBridgeLimit', type: 'uint256', indexed: false, internalType: 'uint256' },
      { name: 'newBridgeLimit', type: 'uint256', indexed: false, internalType: 'uint256' },
    ],
    anonymous: false,
  },
  {
    type: 'event',
    name: 'LiquidityAdded',
    inputs: [
      { name: 'provider', type: 'address', indexed: true, internalType: 'address' },
      { name: 'amount', type: 'uint256', indexed: true, internalType: 'uint256' },
    ],
    anonymous: false,
  },
  {
    type: 'event',
    name: 'LiquidityRemoved',
    inputs: [
      { name: 'provider', type: 'address', indexed: true, internalType: 'address' },
      { name: 'amount', type: 'uint256', indexed: true, internalType: 'uint256' },
    ],
    anonymous: false,
  },
  {
    type: 'event',
    name: 'LiquidityTransferred',
    inputs: [
      { name: 'from', type: 'address', indexed: true, internalType: 'address' },
      { name: 'amount', type: 'uint256', indexed: false, internalType: 'uint256' },
    ],
    anonymous: false,
  },
  {
    type: 'event',
    name: 'BridgeMessageFailed',
    inputs: [
      { name: 'messageId', type: 'bytes32', indexed: true, internalType: 'bytes32' },
      { name: 'err', type: 'bytes', indexed: false, internalType: 'bytes' },
    ],
    anonymous: false,
  },
  {
    type: 'event',
    name: 'BridgeMessageFinalized',
    inputs: [
      { name: 'messageId', type: 'bytes32', indexed: true, internalType: 'bytes32' },
      { name: 'to', type: 'address', indexed: true, internalType: 'address' },
      { name: 'amount', type: 'uint256', indexed: false, internalType: 'uint256' },
    ],
    anonymous: false,
  },
  {
    type: 'event',
    name: 'BridgeMessageInitiated',
    inputs: [
      { name: 'messageId', type: 'bytes32', indexed: true, internalType: 'bytes32' },
      { name: 'destinationChainSelector', type: 'uint64', indexed: true, internalType: 'uint64' },
      { name: 'from', type: 'address', indexed: true, internalType: 'address' },
      { name: 'amount', type: 'uint256', indexed: false, internalType: 'uint256' },
    ],
    anonymous: false,
  },
  {
    type: 'event',
    name: 'BridgeMessageRecovered',
    inputs: [{ name: 'messageId', type: 'bytes32', indexed: true, internalType: 'bytes32' }],
    anonymous: false,
  },
  {
    type: 'event',
    name: 'DestinationChainSet',
    inputs: [
      { name: 'chainSelector', type: 'uint64', indexed: true, internalType: 'uint64' },
      { name: 'destination', type: 'bytes', indexed: false, internalType: 'bytes' },
      { name: 'gasLimit', type: 'uint32', indexed: false, internalType: 'uint32' },
      { name: 'extraArgs', type: 'bytes', indexed: false, internalType: 'bytes' },
    ],
    anonymous: false,
  },
  {
    type: 'event',
    name: 'ConfigSet',
    inputs: [
      {
        name: 'staticConfig',
        type: 'tuple',
        indexed: false,
        internalType: 'struct OnRamp.StaticConfig',
        components: [
          { name: 'chainSelector', type: 'uint64', internalType: 'uint64' },
          { name: 'rmnRemote', type: 'address', internalType: 'contract IRMNRemote' },
          { name: 'maxUSDCentsPerMessage', type: 'uint32', internalType: 'uint32' },
          { name: 'tokenAdminRegistry', type: 'address', internalType: 'address' },
        ],
      },
      {
        name: 'dynamicConfig',
        type: 'tuple',
        indexed: false,
        internalType: 'struct OnRamp.DynamicConfig',
        components: [
          { name: 'feeQuoter', type: 'address', internalType: 'address' },
          { name: 'reentrancyGuardEntered', type: 'bool', internalType: 'bool' },
          { name: 'feeAggregator', type: 'address', internalType: 'address' },
        ],
      },
    ],
    anonymous: false,
  },
  {
    type: 'event',
    name: 'DestChainConfigSet',
    inputs: [
      { name: 'destChainSelector', type: 'uint64', indexed: true, internalType: 'uint64' },
      { name: 'messageNumber', type: 'uint64', indexed: false, internalType: 'uint64' },
      {
        name: 'config',
        type: 'tuple',
        indexed: false,
        internalType: 'struct OnRamp.DestChainConfigArgs',
        components: [
          { name: 'destChainSelector', type: 'uint64', internalType: 'uint64' },
          { name: 'router', type: 'address', internalType: 'contract IRouter' },
          { name: 'addressBytesLength', type: 'uint8', internalType: 'uint8' },
          { name: 'tokenReceiverAllowed', type: 'bool', internalType: 'bool' },
          { name: 'messageNetworkFeeUSDCents', type: 'uint16', internalType: 'uint16' },
          { name: 'tokenNetworkFeeUSDCents', type: 'uint16', internalType: 'uint16' },
          { name: 'baseExecutionGasCost', type: 'uint32', internalType: 'uint32' },
          { name: 'defaultCCVs', type: 'address[]', internalType: 'address[]' },
          { name: 'laneMandatedCCVs', type: 'address[]', internalType: 'address[]' },
          { name: 'defaultExecutor', type: 'address', internalType: 'address' },
          { name: 'offRamp', type: 'bytes', internalType: 'bytes' },
        ],
      },
    ],
    anonymous: false,
  },
  {
    type: 'event',
    name: 'CCIPMessageSent',
    inputs: [
      { name: 'destChainSelector', type: 'uint64', indexed: true, internalType: 'uint64' },
      { name: 'sender', type: 'address', indexed: true, internalType: 'address' },
      { name: 'messageId', type: 'bytes32', indexed: true, internalType: 'bytes32' },
      { name: 'feeToken', type: 'address', indexed: false, internalType: 'address' },
      {
        name: 'tokenAmountBeforeTokenPoolFees',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      { name: 'encodedMessage', type: 'bytes', indexed: false, internalType: 'bytes' },
      {
        name: 'receipts',
        type: 'tuple[]',
        indexed: false,
        internalType: 'struct OnRamp.Receipt[]',
        components: [
          { name: 'issuer', type: 'address', internalType: 'address' },
          { name: 'destGasLimit', type: 'uint32', internalType: 'uint32' },
          { name: 'destBytesOverhead', type: 'uint32', internalType: 'uint32' },
          { name: 'feeTokenAmount', type: 'uint256', internalType: 'uint256' },
          { name: 'extraArgs', type: 'bytes', internalType: 'bytes' },
        ],
      },
      { name: 'verifierBlobs', type: 'bytes[]', indexed: false, internalType: 'bytes[]' },
    ],
    anonymous: false,
  },
  {
    type: 'event',
    name: 'AgentSet',
    inputs: [
      { name: 'agentId', type: 'uint256', indexed: true, internalType: 'uint256' },
      {
        name: 'direction',
        type: 'uint8',
        indexed: false,
        internalType: 'enum ICapsRangeValidationModule.Direction',
      },
      {
        name: 'kind',
        type: 'uint8',
        indexed: false,
        internalType: 'enum ICapsRangeValidationModule.CapKind',
      },
    ],
    anonymous: false,
  },
  {
    type: 'event',
    name: 'BoundsSet',
    inputs: [
      {
        name: 'kind',
        type: 'uint8',
        indexed: true,
        internalType: 'enum ICapsRangeValidationModule.CapKind',
      },
      {
        name: 'bounds',
        type: 'tuple',
        indexed: false,
        internalType: 'struct ICapsRangeValidationModule.Bounds',
        components: [
          { name: 'alphaBpsLimit', type: 'uint16', internalType: 'uint16' },
          { name: 'cutBandBpsLimit', type: 'uint16', internalType: 'uint16' },
          { name: 'maxIncreaseBps', type: 'uint16', internalType: 'uint16' },
          { name: 'cooldown', type: 'uint40', internalType: 'uint40' },
        ],
      },
    ],
    anonymous: false,
  },
  {
    type: 'event',
    name: 'RateLimitConfigSet',
    inputs: [
      { name: 'asset', type: 'address', indexed: true, internalType: 'address' },
      {
        name: 'kind',
        type: 'uint8',
        indexed: true,
        internalType: 'enum ICapsRangeValidationModule.CapKind',
      },
      {
        name: 'rateLimitConfig',
        type: 'tuple',
        indexed: false,
        internalType: 'struct ICapsRangeValidationModule.RateLimitConfig',
        components: [
          { name: 'maxCap', type: 'uint64', internalType: 'uint64' },
          { name: 'maxHeadroom', type: 'uint64', internalType: 'uint64' },
          { name: 'alphaBps', type: 'uint16', internalType: 'uint16' },
          { name: 'cutBandBps', type: 'uint16', internalType: 'uint16' },
        ],
      },
      { name: 'caller', type: 'address', indexed: false, internalType: 'address' },
    ],
    anonymous: false,
  },
  {
    type: 'event',
    name: 'RiskCouncilChanged',
    inputs: [
      { name: 'previousRiskCouncil', type: 'address', indexed: true, internalType: 'address' },
      { name: 'newRiskCouncil', type: 'address', indexed: true, internalType: 'address' },
    ],
    anonymous: false,
  },
  {
    type: 'event',
    name: 'CapParametersUpdated',
    inputs: [
      { name: 'snapshotRatio', type: 'uint256', indexed: false, internalType: 'uint256' },
      { name: 'snapshotTimestamp', type: 'uint256', indexed: false, internalType: 'uint256' },
      { name: 'maxRatioGrowthPerSecond', type: 'uint256', indexed: false, internalType: 'uint256' },
      {
        name: 'maxYearlyRatioGrowthPercent',
        type: 'uint16',
        indexed: false,
        internalType: 'uint16',
      },
    ],
    anonymous: false,
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'dst', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'wad', type: 'uint256' },
    ],
    name: 'Deposit',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'src', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'wad', type: 'uint256' },
    ],
    name: 'Withdrawal',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'nonce', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'sender', type: 'address' },
      { indexed: true, internalType: 'address', name: 'target', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'value', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'gasLimit', type: 'uint256' },
      { indexed: false, internalType: 'bytes', name: 'data', type: 'bytes' },
      { indexed: false, internalType: 'bytes32', name: 'withdrawalHash', type: 'bytes32' },
    ],
    name: 'MessagePassed',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: true, internalType: 'uint256', name: 'amount', type: 'uint256' }],
    name: 'WithdrawerBalanceBurnt',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'l1Token', type: 'address' },
      { indexed: true, internalType: 'address', name: 'l2Token', type: 'address' },
      { indexed: true, internalType: 'address', name: 'from', type: 'address' },
      { indexed: false, internalType: 'address', name: 'to', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
      { indexed: false, internalType: 'bytes', name: 'extraData', type: 'bytes' },
    ],
    name: 'DepositFinalized',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'localToken', type: 'address' },
      { indexed: true, internalType: 'address', name: 'remoteToken', type: 'address' },
      { indexed: true, internalType: 'address', name: 'from', type: 'address' },
      { indexed: false, internalType: 'address', name: 'to', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
      { indexed: false, internalType: 'bytes', name: 'extraData', type: 'bytes' },
    ],
    name: 'ERC20BridgeFinalized',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'localToken', type: 'address' },
      { indexed: true, internalType: 'address', name: 'remoteToken', type: 'address' },
      { indexed: true, internalType: 'address', name: 'from', type: 'address' },
      { indexed: false, internalType: 'address', name: 'to', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
      { indexed: false, internalType: 'bytes', name: 'extraData', type: 'bytes' },
    ],
    name: 'ERC20BridgeInitiated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'from', type: 'address' },
      { indexed: true, internalType: 'address', name: 'to', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
      { indexed: false, internalType: 'bytes', name: 'extraData', type: 'bytes' },
    ],
    name: 'ETHBridgeFinalized',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'from', type: 'address' },
      { indexed: true, internalType: 'address', name: 'to', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
      { indexed: false, internalType: 'bytes', name: 'extraData', type: 'bytes' },
    ],
    name: 'ETHBridgeInitiated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'l1Token', type: 'address' },
      { indexed: true, internalType: 'address', name: 'l2Token', type: 'address' },
      { indexed: true, internalType: 'address', name: 'from', type: 'address' },
      { indexed: false, internalType: 'address', name: 'to', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' },
      { indexed: false, internalType: 'bytes', name: 'extraData', type: 'bytes' },
    ],
    name: 'WithdrawalInitiated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: true, internalType: 'bytes32', name: 'msgHash', type: 'bytes32' }],
    name: 'FailedRelayedMessage',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: true, internalType: 'bytes32', name: 'msgHash', type: 'bytes32' }],
    name: 'RelayedMessage',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'target', type: 'address' },
      { indexed: false, internalType: 'address', name: 'sender', type: 'address' },
      { indexed: false, internalType: 'bytes', name: 'message', type: 'bytes' },
      { indexed: false, internalType: 'uint256', name: 'messageNonce', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'gasLimit', type: 'uint256' },
    ],
    name: 'SentMessage',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'sender', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'value', type: 'uint256' },
    ],
    name: 'SentMessageExtension1',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: '_account', type: 'address' },
      { indexed: false, internalType: 'uint256', name: '_amount', type: 'uint256' },
    ],
    name: 'Burn',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: '_account', type: 'address' },
      { indexed: false, internalType: 'uint256', name: '_amount', type: 'uint256' },
    ],
    name: 'Mint',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      {
        indexed: true,
        internalType: 'enum ICapsRangeValidationModule.CapKind',
        name: 'kind',
        type: 'uint8',
      },
      { indexed: false, internalType: 'uint40', name: 'until', type: 'uint40' },
    ],
    name: 'HoldSet',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'asset', type: 'address' },
      {
        indexed: true,
        internalType: 'enum ICapsRangeValidationModule.CapKind',
        name: 'kind',
        type: 'uint8',
      },
      { indexed: false, internalType: 'uint40', name: 'until', type: 'uint40' },
      { indexed: false, internalType: 'uint64', name: 'listingCap', type: 'uint64' },
    ],
    name: 'OnboardingSet',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'chainlinkEmergencyOracle', type: 'address' },
    ],
    name: 'CLEmergencyOracleUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'uint8', name: 'newConfirmations', type: 'uint8' },
      { indexed: true, internalType: 'uint256', name: 'chainId', type: 'uint256' },
    ],
    name: 'ConfirmationsUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: false, internalType: 'uint256', name: 'emergencyCount', type: 'uint256' }],
    name: 'EmergencySolved',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'bytes32', name: 'envelopeId', type: 'bytes32' },
      {
        components: [
          { internalType: 'uint256', name: 'nonce', type: 'uint256' },
          { internalType: 'address', name: 'origin', type: 'address' },
          { internalType: 'address', name: 'destination', type: 'address' },
          { internalType: 'uint256', name: 'originChainId', type: 'uint256' },
          { internalType: 'uint256', name: 'destinationChainId', type: 'uint256' },
          { internalType: 'bytes', name: 'message', type: 'bytes' },
        ],
        indexed: false,
        internalType: 'struct Envelope',
        name: 'envelope',
        type: 'tuple',
      },
      { indexed: false, internalType: 'bool', name: 'isDelivered', type: 'bool' },
    ],
    name: 'EnvelopeDeliveryAttempted',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'bytes32', name: 'envelopeId', type: 'bytes32' },
      {
        components: [
          { internalType: 'uint256', name: 'nonce', type: 'uint256' },
          { internalType: 'address', name: 'origin', type: 'address' },
          { internalType: 'address', name: 'destination', type: 'address' },
          { internalType: 'uint256', name: 'originChainId', type: 'uint256' },
          { internalType: 'uint256', name: 'destinationChainId', type: 'uint256' },
          { internalType: 'bytes', name: 'message', type: 'bytes' },
        ],
        indexed: false,
        internalType: 'struct Envelope',
        name: 'envelope',
        type: 'tuple',
      },
    ],
    name: 'EnvelopeRegistered',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'uint256', name: 'invalidTimestamp', type: 'uint256' },
      { indexed: true, internalType: 'uint256', name: 'chainId', type: 'uint256' },
    ],
    name: 'NewInvalidation',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'chainId', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'optimalBandwidth', type: 'uint256' },
    ],
    name: 'OptimalBandwidthUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'bridgeAdapter', type: 'address' },
      { indexed: true, internalType: 'bool', name: 'allowed', type: 'bool' },
      { indexed: true, internalType: 'uint256', name: 'chainId', type: 'uint256' },
    ],
    name: 'ReceiverBridgeAdaptersUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'sender', type: 'address' },
      { indexed: true, internalType: 'bool', name: 'isApproved', type: 'bool' },
    ],
    name: 'SenderUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'bytes32', name: 'transactionId', type: 'bytes32' },
      { indexed: true, internalType: 'bytes32', name: 'envelopeId', type: 'bytes32' },
      { indexed: false, internalType: 'bytes', name: 'encodedTransaction', type: 'bytes' },
      { indexed: false, internalType: 'uint256', name: 'destinationChainId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'bridgeAdapter', type: 'address' },
      {
        indexed: false,
        internalType: 'address',
        name: 'destinationBridgeAdapter',
        type: 'address',
      },
      { indexed: true, internalType: 'bool', name: 'adapterSuccessful', type: 'bool' },
      { indexed: false, internalType: 'bytes', name: 'returnData', type: 'bytes' },
    ],
    name: 'TransactionForwardingAttempted',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'bytes32', name: 'transactionId', type: 'bytes32' },
      { indexed: true, internalType: 'bytes32', name: 'envelopeId', type: 'bytes32' },
      { indexed: true, internalType: 'uint256', name: 'originChainId', type: 'uint256' },
      {
        components: [
          { internalType: 'uint256', name: 'nonce', type: 'uint256' },
          { internalType: 'bytes', name: 'encodedEnvelope', type: 'bytes' },
        ],
        indexed: false,
        internalType: 'struct Transaction',
        name: 'transaction',
        type: 'tuple',
      },
      { indexed: true, internalType: 'address', name: 'bridgeAdapter', type: 'address' },
      { indexed: false, internalType: 'uint8', name: 'confirmations', type: 'uint8' },
    ],
    name: 'TransactionReceived',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: true, internalType: 'uint256', name: 'gasLimit', type: 'uint256' }],
    name: 'GasLimitUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'uint256', name: 'timestamp', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'currentRate', type: 'uint256' },
    ],
    name: 'ExchangeRateUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: false, internalType: 'uint256', name: 'newSupplyCap', type: 'uint256' }],
    name: 'SupplyCapUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: false, internalType: 'uint256', name: 'newRate', type: 'uint256' }],
    name: 'TargetRateUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'uint256', name: 'rate', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'effectiveAt', type: 'uint256' },
    ],
    name: 'PendingTargetRateCancelled',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'uint256', name: 'newRate', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'effectiveAt', type: 'uint256' },
    ],
    name: 'TargetRateScheduled',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'uint256', name: 'yieldIndex', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'targetRate', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'timestamp', type: 'uint256' },
    ],
    name: 'YieldUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'caller', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'maxFundingAmount', type: 'uint256' },
    ],
    name: 'MaxFundingAmountUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'caller', type: 'address' },
      { indexed: true, internalType: 'address', name: 'source', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'ghoAmount', type: 'uint256' },
    ],
    name: 'SGhoFunded',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'caller', type: 'address' },
      { indexed: false, internalType: 'uint256', name: 'supplyCap', type: 'uint256' },
    ],
    name: 'SupplyCapUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: true, internalType: 'address', name: 'caller', type: 'address' }],
    name: 'TargetRateCancelled',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'address', name: 'caller', type: 'address' },
      { indexed: false, internalType: 'uint16', name: 'targetRate', type: 'uint16' },
      { indexed: false, internalType: 'uint40', name: 'effectiveAt', type: 'uint40' },
    ],
    name: 'TargetRateScheduled',
    type: 'event',
  },
];
