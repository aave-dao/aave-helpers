import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { diffSnapshots } from '../protocol-diff';
import { diff, isChange, hasChanges } from '../diff';
import { formatValue, type FormatterContext } from '../formatters';
import { renderLogsSection } from '../sections/logs';
import { CHAIN_ID } from '../snapshot-types';

const before = JSON.parse(
  readFileSync(resolve(__dirname, '../../../reports/default_before.json'), 'utf-8')
);
const after = JSON.parse(
  readFileSync(resolve(__dirname, '../../../reports/default_after.json'), 'utf-8')
);

const megaethBefore = JSON.parse(
  readFileSync(resolve(__dirname, '../../../reports/megaeth_before.json'), 'utf-8')
);
const megaethAfter = JSON.parse(
  readFileSync(resolve(__dirname, '../../../reports/megaeth_after.json'), 'utf-8')
);

describe('diff utility', () => {
  it('detects no changes for identical objects', () => {
    const result = diff({ a: 1, b: 'hello' }, { a: 1, b: 'hello' }, true);
    expect(Object.keys(result)).toHaveLength(0);
  });

  it('detects changed primitives', () => {
    const result = diff({ a: 1 }, { a: 2 });
    expect(isChange(result.a)).toBe(true);
    expect(result.a).toEqual({ from: 1, to: 2 });
  });

  it('detects added keys', () => {
    const result = diff({}, { a: 1 });
    expect(result.a).toEqual({ from: null, to: 1 });
  });

  it('detects removed keys', () => {
    const result = diff({ a: 1 }, {});
    expect(result.a).toEqual({ from: 1, to: null });
  });

  it('recurses into nested objects', () => {
    const result = diff({ nested: { a: 1 } }, { nested: { a: 2 } });
    expect(result.nested.a).toEqual({ from: 1, to: 2 });
  });

  it('hasChanges returns true when there are changes', () => {
    const result = diff({ a: 1 }, { a: 2 });
    expect(hasChanges(result)).toBe(true);
  });

  it('hasChanges returns false for identical objects', () => {
    const result = diff({ a: 1 }, { a: 1 });
    expect(hasChanges(result)).toBe(false);
  });
});

describe('formatters', () => {
  const ctx: FormatterContext = {
    chainId: 1,
    reserve: {
      id: 0,
      symbol: 'WETH',
      underlying: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
      decimals: 18,
      isActive: true,
      isFrozen: false,
      isPaused: false,
      isSiloed: false,
      isFlashloanable: true,
      isBorrowableInIsolation: false,
      borrowingEnabled: true,
      usageAsCollateralEnabled: true,
      ltv: 8250,
      liquidationThreshold: 8600,
      liquidationBonus: 10500,
      liquidationProtocolFee: 1000,
      reserveFactor: 1500,
      supplyCap: 2000000,
      borrowCap: 1400000,
      debtCeiling: 0,
      oracle: '0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419',
      oracleDecimals: 8,
      oracleDescription: 'ETH / USD',
      oracleLatestAnswer: '250000000000',
      interestRateStrategy: '0x9ec6F08190DeA04A54f8Afc53Db96134e5E3FdFB',
      aToken: '0x4d5F47FA6A74757f35C14fD3a6Ef8E3C9BC514E8',
      aTokenName: 'Aave Ethereum WETH',
      aTokenSymbol: 'aEthWETH',
      aTokenUnderlyingBalance: '1000000000000000000000',
      variableDebtToken: '0xeA51d7853EEFb32b6ee06b1C12E6dcCA88Be0fFE',
      variableDebtTokenName: 'Aave Ethereum Variable Debt WETH',
      variableDebtTokenSymbol: 'variableDebtEthWETH',
      virtualBalance: '1000000000000000000000',
    },
  };

  it('formats ltv as percentage', () => {
    expect(formatValue('reserve', 'ltv', 8250, ctx)).toContain('82.5 %');
  });

  it('formats liquidationBonus with 10000 offset', () => {
    expect(formatValue('reserve', 'liquidationBonus', 10500, ctx)).toBe('5 % [10500]');
  });

  it('formats supplyCap with symbol', () => {
    expect(formatValue('reserve', 'supplyCap', 2000000, ctx)).toContain('WETH');
  });

  it('formats oracleLatestAnswer with decimals', () => {
    expect(formatValue('reserve', 'oracleLatestAnswer', '250000000000', ctx)).toBe('2500 $');
  });

  it('formats strategy rate as percentage', () => {
    const result = formatValue('strategy', 'baseVariableBorrowRate', '10000000000000000000000000', {
      chainId: 1,
    });
    expect(result).toContain('1');
    expect(result).toContain('%');
  });

  it('formats emode ltv as percentage', () => {
    expect(formatValue('emode', 'ltv', 9300, { chainId: 1 })).toBe('93 %');
  });

  it('formats emode liquidationBonus', () => {
    expect(formatValue('emode', 'liquidationBonus', 10100, { chainId: 1 })).toBe('1 % [10100]');
  });
});

describe('diffSnapshots', () => {
  it('produces a markdown report', async () => {
    const result = await diffSnapshots(before, after);
    expect(result).toMatchInlineSnapshot(`
      "## Event logs

      #### 0x5300A1a15135EA4dc7aD5a167152C01EFc9b192A (AaveV2Ethereum.POOL_ADMIN, AaveV2EthereumAMM.POOL_ADMIN, AaveV3Ethereum.ACL_ADMIN, AaveV3EthereumEtherFi.ACL_ADMIN, AaveV3EthereumHorizon.ACL_ADMIN, AaveV3EthereumLido.ACL_ADMIN, GovernanceV3Ethereum.EXECUTOR_LVL_1)

      | index | event |
      | --- | --- |
      | 0 | topics: \`0x24ec1d3ff24c2f6ff210738839dbc339cd45a5294d85c79361016243157aae7b\`, data: \`0x\` |
      | 1 | ExecutedAction(target: 0x5615dEB798BB3E4dFa0139dFa1b3D433Cc23b72f, value: 0, signature: execute(), data: 0x, executionTime: 1773490691, withDelegatecall: true, resultData: 0x) |

      #### 0xdAbad81aF85554E9ae636395611C58F7eC1aAEc5 (GovernanceV3Ethereum.PAYLOADS_CONTROLLER)

      | index | event |
      | --- | --- |
      | 2 | PayloadExecuted(payloadId: 414) |

      ## Raw storage changes

      ### 0xdabad81af85554e9ae636395611c58f7ec1aaec5 (GovernanceV3Ethereum.PAYLOADS_CONTROLLER)

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0xeca4505ea32ae1a4ee824c5255e38a00422c023b789b59b6ce92c6731bc69891 | 0x0069b55202000000000002000000000000000000000000000000000000000000 | 0x0069b55202000000000003000000000000000000000000000000000000000000 |
      | 0xeca4505ea32ae1a4ee824c5255e38a00422c023b789b59b6ce92c6731bc69892 | 0x000000000000000000093a8000000000000069e3768300000000000000000000 | 0x000000000000000000093a8000000000000069e3768300000000000069b55203 |


      ## Raw diff

      \`\`\`json
      {}
      \`\`\`
      "
    `);
  });

  it('contains expected sections', async () => {
    const result = await diffSnapshots(before, after);
    expect(result).toContain('## Raw storage changes');
    expect(result).toContain('## Event logs');
    expect(result).toContain('## Raw diff');
  });

  it('renders reserve changes when reserves differ', async () => {
    const modifiedAfter = JSON.parse(JSON.stringify(after));
    // Change the LTV of the first reserve
    const firstKey = Object.keys(modifiedAfter.reserves)[0];
    modifiedAfter.reserves[firstKey].ltv = 6000;
    const result = await diffSnapshots(before, modifiedAfter);
    expect(result).toContain('## Reserve changes');
    expect(result).toContain('### Reserves altered');
    expect(result).toContain('value before');
    expect(result).toContain('value after');
  });

  it('renders added reserves', async () => {
    const modifiedAfter = JSON.parse(JSON.stringify(after));
    modifiedAfter.reserves['0x0000000000000000000000000000000000000001'] = {
      ...modifiedAfter.reserves[Object.keys(modifiedAfter.reserves)[0]],
      symbol: 'NEW_TOKEN',
      underlying: '0x0000000000000000000000000000000000000001',
    };
    const result = await diffSnapshots(before, modifiedAfter);
    expect(result).toContain('### Reserves added');
    expect(result).toContain('NEW_TOKEN');
  });

  it('megaeth new pool deployment', async () => {
    const result = await diffSnapshots(megaethBefore, megaethAfter);
    expect(result).toMatchInlineSnapshot(`
      "## Reserve changes

      ### Reserves added

      #### ezETH ([0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57](https://mega.etherscan.io/address/0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57))

      | description | value |
      | --- | --- |
      | id | 6 |
      | decimals | 18 |
      | isActive | :white_check_mark: |
      | isFrozen | :x: |
      | isPaused | :x: |
      | supplyCap | 20 ezETH |
      | borrowCap | 1 ezETH |
      | isFlashloanable | :white_check_mark: |
      | oracle | [0xd7Da71D3acf07C604A925799B0b48E2Ec607584D](https://mega.etherscan.io/address/0xd7Da71D3acf07C604A925799B0b48E2Ec607584D) |
      | oracleDecimals | 8 |
      | oracleDescription | Capped ezETH / ETH / USD |
      | oracleLatestAnswer | 2282.74433677 $ |
      | usageAsCollateralEnabled | :x: |
      | ltv | 0 % [0] |
      | liquidationThreshold | 0 % [0] |
      | liquidationBonus | 0 % |
      | liquidationProtocolFee | 10 % [1000] |
      | reserveFactor | 20 % [2000] |
      | aToken | [0x03C99Cce547b1c2E74442b73E6f588A66D19597e](https://mega.etherscan.io/address/0x03C99Cce547b1c2E74442b73E6f588A66D19597e) |
      | aTokenName | Aave MegaEth ezETH |
      | aTokenSymbol | aMegezETH |
      | variableDebtToken | [0x1505f48Bd4db0fF8B28817D2C0Fb95Abcb8eEbbc](https://mega.etherscan.io/address/0x1505f48Bd4db0fF8B28817D2C0Fb95Abcb8eEbbc) |
      | variableDebtTokenName | Aave MegaEth Variable Debt ezETH |
      | variableDebtTokenSymbol | variableDebtMegezETH |
      | borrowingEnabled | :x: |
      | interestRateStrategy | [0x5cC4f782cFe249286476A7eFfD9D7bd215768194](https://mega.etherscan.io/address/0x5cC4f782cFe249286476A7eFfD9D7bd215768194) |
      | aTokenUnderlyingBalance | 0.0025 ezETH [2500000000000000] |
      | virtualBalance | 0.0025 ezETH [2500000000000000] |
      | optimalUsageRatio | 90 % |
      | maxVariableBorrowRate | 25 % |
      | baseVariableBorrowRate | 0 % |
      | variableRateSlope1 | 5 % |
      | variableRateSlope2 | 20 % |
      | interestRate | <pre lang="mermaid">xychart-beta&#13;title "Interest Rate Model"&#13;x-axis "Utilization (%)" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]&#13;y-axis "Rate (%)"&#13;line [0, 0.2777777777777778, 0.5555555555555556, 0.8333333333333334, 1.1111111111111112, 1.3888888888888888, 1.6666666666666667, 1.9444444444444444, 2.2222222222222223, 2.5, 2.7777777777777777, 3.0555555555555554, 3.3333333333333335, 3.611111111111111, 3.888888888888889, 4.166666666666667, 4.444444444444445, 4.722222222222222, 5, 15, 25]&#13;</pre> |


      #### WETH ([0x4200000000000000000000000000000000000006](https://mega.etherscan.io/address/0x4200000000000000000000000000000000000006))

      | description | value |
      | --- | --- |
      | id | 0 |
      | decimals | 18 |
      | isActive | :white_check_mark: |
      | isFrozen | :x: |
      | isPaused | :x: |
      | supplyCap | 20 WETH |
      | borrowCap | 10 WETH |
      | isFlashloanable | :white_check_mark: |
      | oracle | [0xcA4e254D95637DE95E2a2F79244b03380d697feD](https://mega.etherscan.io/address/0xcA4e254D95637DE95E2a2F79244b03380d697feD) |
      | oracleDecimals | 8 |
      | oracleDescription | ETH / USD |
      | oracleLatestAnswer | 2130.504188 $ |
      | usageAsCollateralEnabled | :x: |
      | ltv | 0 % [0] |
      | liquidationThreshold | 0 % [0] |
      | liquidationBonus | 0 % |
      | liquidationProtocolFee | 10 % [1000] |
      | reserveFactor | 15 % [1500] |
      | aToken | [0xa31E6b433382062e8A1dA41485f7b234D97c3f4d](https://mega.etherscan.io/address/0xa31E6b433382062e8A1dA41485f7b234D97c3f4d) |
      | aTokenName | Aave MegaEth WETH |
      | aTokenSymbol | aMegWETH |
      | variableDebtToken | [0x09ADCCC7AF2aBD356c18A4CadF2e5cC250f300E9](https://mega.etherscan.io/address/0x09ADCCC7AF2aBD356c18A4CadF2e5cC250f300E9) |
      | variableDebtTokenName | Aave MegaEth Variable Debt WETH |
      | variableDebtTokenSymbol | variableDebtMegWETH |
      | borrowingEnabled | :x: |
      | interestRateStrategy | [0x5cC4f782cFe249286476A7eFfD9D7bd215768194](https://mega.etherscan.io/address/0x5cC4f782cFe249286476A7eFfD9D7bd215768194) |
      | aTokenUnderlyingBalance | 0.0025 WETH [2500000000000000] |
      | virtualBalance | 0.0025 WETH [2500000000000000] |
      | optimalUsageRatio | 90 % |
      | maxVariableBorrowRate | 10.5 % |
      | baseVariableBorrowRate | 0 % |
      | variableRateSlope1 | 2.5 % |
      | variableRateSlope2 | 8 % |
      | interestRate | <pre lang="mermaid">xychart-beta&#13;title "Interest Rate Model"&#13;x-axis "Utilization (%)" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]&#13;y-axis "Rate (%)"&#13;line [0, 0.1388888888888889, 0.2777777777777778, 0.4166666666666667, 0.5555555555555556, 0.6944444444444444, 0.8333333333333334, 0.9722222222222222, 1.1111111111111112, 1.25, 1.3888888888888888, 1.5277777777777777, 1.6666666666666667, 1.8055555555555556, 1.9444444444444444, 2.0833333333333335, 2.2222222222222223, 2.361111111111111, 2.5, 6.5, 10.5]&#13;</pre> |


      #### wrsETH ([0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F](https://mega.etherscan.io/address/0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F))

      | description | value |
      | --- | --- |
      | id | 5 |
      | decimals | 18 |
      | isActive | :white_check_mark: |
      | isFrozen | :x: |
      | isPaused | :x: |
      | supplyCap | 20 wrsETH |
      | borrowCap | 1 wrsETH |
      | isFlashloanable | :white_check_mark: |
      | oracle | [0x6356b92Bc636CCe722e0F53DDc24a86baE64216E](https://mega.etherscan.io/address/0x6356b92Bc636CCe722e0F53DDc24a86baE64216E) |
      | oracleDecimals | 8 |
      | oracleDescription | Capped wrsETH / ETH / USD |
      | oracleLatestAnswer | 2268.21838195 $ |
      | usageAsCollateralEnabled | :x: |
      | ltv | 0 % [0] |
      | liquidationThreshold | 0 % [0] |
      | liquidationBonus | 0 % |
      | liquidationProtocolFee | 10 % [1000] |
      | reserveFactor | 20 % [2000] |
      | aToken | [0xb8578af311353b44B14bb4480EBB4DE608EC7e1B](https://mega.etherscan.io/address/0xb8578af311353b44B14bb4480EBB4DE608EC7e1B) |
      | aTokenName | Aave MegaEth wrsETH |
      | aTokenSymbol | aMegwrsETH |
      | variableDebtToken | [0xd7B71D855bBAcd3f11F623400bc870AB3448AfF7](https://mega.etherscan.io/address/0xd7B71D855bBAcd3f11F623400bc870AB3448AfF7) |
      | variableDebtTokenName | Aave MegaEth Variable Debt wrsETH |
      | variableDebtTokenSymbol | variableDebtMegwrsETH |
      | borrowingEnabled | :x: |
      | interestRateStrategy | [0x5cC4f782cFe249286476A7eFfD9D7bd215768194](https://mega.etherscan.io/address/0x5cC4f782cFe249286476A7eFfD9D7bd215768194) |
      | aTokenUnderlyingBalance | 0.0025 wrsETH [2500000000000000] |
      | virtualBalance | 0.0025 wrsETH [2500000000000000] |
      | optimalUsageRatio | 90 % |
      | maxVariableBorrowRate | 25 % |
      | baseVariableBorrowRate | 0 % |
      | variableRateSlope1 | 5 % |
      | variableRateSlope2 | 20 % |
      | interestRate | <pre lang="mermaid">xychart-beta&#13;title "Interest Rate Model"&#13;x-axis "Utilization (%)" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]&#13;y-axis "Rate (%)"&#13;line [0, 0.2777777777777778, 0.5555555555555556, 0.8333333333333334, 1.1111111111111112, 1.3888888888888888, 1.6666666666666667, 1.9444444444444444, 2.2222222222222223, 2.5, 2.7777777777777777, 3.0555555555555554, 3.3333333333333335, 3.611111111111111, 3.888888888888889, 4.166666666666667, 4.444444444444445, 4.722222222222222, 5, 15, 25]&#13;</pre> |


      #### wstETH ([0x601aC63637933D88285A025C685AC4e9a92a98dA](https://mega.etherscan.io/address/0x601aC63637933D88285A025C685AC4e9a92a98dA))

      | description | value |
      | --- | --- |
      | id | 4 |
      | decimals | 18 |
      | isActive | :white_check_mark: |
      | isFrozen | :x: |
      | isPaused | :x: |
      | supplyCap | 20 wstETH |
      | borrowCap | 1 wstETH |
      | isFlashloanable | :white_check_mark: |
      | oracle | [0x376397e34eA968e79DC6F629E6210ba25311a3ce](https://mega.etherscan.io/address/0x376397e34eA968e79DC6F629E6210ba25311a3ce) |
      | oracleDecimals | 8 |
      | oracleDescription | Capped wstETH / stETH(ETH) / USD |
      | oracleLatestAnswer | 2613.17687457 $ |
      | usageAsCollateralEnabled | :x: |
      | ltv | 0 % [0] |
      | liquidationThreshold | 0 % [0] |
      | liquidationBonus | 0 % |
      | liquidationProtocolFee | 10 % [1000] |
      | reserveFactor | 20 % [2000] |
      | aToken | [0xaD2de503b5c723371d6B38A5224A2E12E103DfB8](https://mega.etherscan.io/address/0xaD2de503b5c723371d6B38A5224A2E12E103DfB8) |
      | aTokenName | Aave MegaEth wstETH |
      | aTokenSymbol | aMegwstETH |
      | variableDebtToken | [0x259A9Cd7628f6D15ef384887dd90bb7A0283fEf9](https://mega.etherscan.io/address/0x259A9Cd7628f6D15ef384887dd90bb7A0283fEf9) |
      | variableDebtTokenName | Aave MegaEth Variable Debt wstETH |
      | variableDebtTokenSymbol | variableDebtMegwstETH |
      | borrowingEnabled | :x: |
      | interestRateStrategy | [0x5cC4f782cFe249286476A7eFfD9D7bd215768194](https://mega.etherscan.io/address/0x5cC4f782cFe249286476A7eFfD9D7bd215768194) |
      | aTokenUnderlyingBalance | 0.0025 wstETH [2500000000000000] |
      | virtualBalance | 0.0025 wstETH [2500000000000000] |
      | optimalUsageRatio | 90 % |
      | maxVariableBorrowRate | 25 % |
      | baseVariableBorrowRate | 0 % |
      | variableRateSlope1 | 5 % |
      | variableRateSlope2 | 20 % |
      | interestRate | <pre lang="mermaid">xychart-beta&#13;title "Interest Rate Model"&#13;x-axis "Utilization (%)" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]&#13;y-axis "Rate (%)"&#13;line [0, 0.2777777777777778, 0.5555555555555556, 0.8333333333333334, 1.1111111111111112, 1.3888888888888888, 1.6666666666666667, 1.9444444444444444, 2.2222222222222223, 2.5, 2.7777777777777777, 3.0555555555555554, 3.3333333333333335, 3.611111111111111, 3.888888888888889, 4.166666666666667, 4.444444444444445, 4.722222222222222, 5, 15, 25]&#13;</pre> |


      #### BTC.b ([0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072](https://mega.etherscan.io/address/0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072))

      | description | value |
      | --- | --- |
      | id | 1 |
      | decimals | 8 |
      | isActive | :white_check_mark: |
      | isFrozen | :x: |
      | isPaused | :x: |
      | supplyCap | 2 BTC.b |
      | borrowCap | 1 BTC.b |
      | isFlashloanable | :white_check_mark: |
      | oracle | [0xc6E3007B597f6F5a6330d43053D1EF73cCbbE721](https://mega.etherscan.io/address/0xc6E3007B597f6F5a6330d43053D1EF73cCbbE721) |
      | oracleDecimals | 8 |
      | oracleDescription | BTC / USD |
      | oracleLatestAnswer | 70815.89948 $ |
      | usageAsCollateralEnabled | :x: |
      | ltv | 0 % [0] |
      | liquidationThreshold | 0 % [0] |
      | liquidationBonus | 0 % |
      | liquidationProtocolFee | 10 % [1000] |
      | reserveFactor | 20 % [2000] |
      | aToken | [0x0889d59eA7178ee5B71DA01949a5cB42aaFBe337](https://mega.etherscan.io/address/0x0889d59eA7178ee5B71DA01949a5cB42aaFBe337) |
      | aTokenName | Aave MegaEth BTCb |
      | aTokenSymbol | aMegBTCb |
      | variableDebtToken | [0x15B550784928C5b1A93849CA5d6caA18B2545B6d](https://mega.etherscan.io/address/0x15B550784928C5b1A93849CA5d6caA18B2545B6d) |
      | variableDebtTokenName | Aave MegaEth Variable Debt BTCb |
      | variableDebtTokenSymbol | variableDebtMegBTCb |
      | borrowingEnabled | :x: |
      | interestRateStrategy | [0x5cC4f782cFe249286476A7eFfD9D7bd215768194](https://mega.etherscan.io/address/0x5cC4f782cFe249286476A7eFfD9D7bd215768194) |
      | aTokenUnderlyingBalance | 0.0005 BTC.b [50000] |
      | virtualBalance | 0.0005 BTC.b [50000] |
      | optimalUsageRatio | 90 % |
      | maxVariableBorrowRate | 25 % |
      | baseVariableBorrowRate | 0 % |
      | variableRateSlope1 | 5 % |
      | variableRateSlope2 | 20 % |
      | interestRate | <pre lang="mermaid">xychart-beta&#13;title "Interest Rate Model"&#13;x-axis "Utilization (%)" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]&#13;y-axis "Rate (%)"&#13;line [0, 0.2777777777777778, 0.5555555555555556, 0.8333333333333334, 1.1111111111111112, 1.3888888888888888, 1.6666666666666667, 1.9444444444444444, 2.2222222222222223, 2.5, 2.7777777777777777, 3.0555555555555554, 3.3333333333333335, 3.611111111111111, 3.888888888888889, 4.166666666666667, 4.444444444444445, 4.722222222222222, 5, 15, 25]&#13;</pre> |


      #### USDT0 ([0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb](https://mega.etherscan.io/address/0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb))

      | description | value |
      | --- | --- |
      | id | 2 |
      | decimals | 6 |
      | isActive | :white_check_mark: |
      | isFrozen | :x: |
      | isPaused | :x: |
      | supplyCap | 50,000 USDT0 |
      | borrowCap | 20,000 USDT0 |
      | isFlashloanable | :white_check_mark: |
      | oracle | [0xAe95ff42e16468AB1DfD405c9533C9b67d87d66A](https://mega.etherscan.io/address/0xAe95ff42e16468AB1DfD405c9533C9b67d87d66A) |
      | oracleDecimals | 8 |
      | oracleDescription | Capped USDT/USD |
      | oracleLatestAnswer | 0.99931 $ |
      | usageAsCollateralEnabled | :x: |
      | ltv | 0 % [0] |
      | liquidationThreshold | 0 % [0] |
      | liquidationBonus | 0 % |
      | liquidationProtocolFee | 10 % [1000] |
      | reserveFactor | 10 % [1000] |
      | aToken | [0xE2283E01a667b512c340f19B499d86fbc885D5Ef](https://mega.etherscan.io/address/0xE2283E01a667b512c340f19B499d86fbc885D5Ef) |
      | aTokenName | Aave MegaEth USDT0 |
      | aTokenSymbol | aMegUSDT0 |
      | variableDebtToken | [0xB951225133b5eed3D88645E4Bb1360136FF70D9a](https://mega.etherscan.io/address/0xB951225133b5eed3D88645E4Bb1360136FF70D9a) |
      | variableDebtTokenName | Aave MegaEth Variable Debt USDT0 |
      | variableDebtTokenSymbol | variableDebtMegUSDT0 |
      | borrowingEnabled | :white_check_mark: |
      | interestRateStrategy | [0x5cC4f782cFe249286476A7eFfD9D7bd215768194](https://mega.etherscan.io/address/0x5cC4f782cFe249286476A7eFfD9D7bd215768194) |
      | aTokenUnderlyingBalance | 10 USDT0 [10000000] |
      | virtualBalance | 10 USDT0 [10000000] |
      | optimalUsageRatio | 90 % |
      | maxVariableBorrowRate | 15 % |
      | baseVariableBorrowRate | 0 % |
      | variableRateSlope1 | 5 % |
      | variableRateSlope2 | 10 % |
      | interestRate | <pre lang="mermaid">xychart-beta&#13;title "Interest Rate Model"&#13;x-axis "Utilization (%)" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]&#13;y-axis "Rate (%)"&#13;line [0, 0.2777777777777778, 0.5555555555555556, 0.8333333333333334, 1.1111111111111112, 1.3888888888888888, 1.6666666666666667, 1.9444444444444444, 2.2222222222222223, 2.5, 2.7777777777777777, 3.0555555555555554, 3.3333333333333335, 3.611111111111111, 3.888888888888889, 4.166666666666667, 4.444444444444445, 4.722222222222222, 5, 10, 15]&#13;</pre> |


      #### USDm ([0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7](https://mega.etherscan.io/address/0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7))

      | description | value |
      | --- | --- |
      | id | 3 |
      | decimals | 18 |
      | isActive | :white_check_mark: |
      | isFrozen | :x: |
      | isPaused | :x: |
      | supplyCap | 50,000 USDm |
      | borrowCap | 20,000 USDm |
      | isFlashloanable | :white_check_mark: |
      | oracle | [0xe5448B8318493c6e3F72E21e8BDB8242d3299FB5](https://mega.etherscan.io/address/0xe5448B8318493c6e3F72E21e8BDB8242d3299FB5) |
      | oracleDecimals | 8 |
      | oracleDescription | ONE USD |
      | oracleLatestAnswer | 1 $ |
      | usageAsCollateralEnabled | :x: |
      | ltv | 0 % [0] |
      | liquidationThreshold | 0 % [0] |
      | liquidationBonus | 0 % |
      | liquidationProtocolFee | 10 % [1000] |
      | reserveFactor | 10 % [1000] |
      | aToken | [0x5dF82810CB4B8f3e0Da3c031cCc9208ee9cF9500](https://mega.etherscan.io/address/0x5dF82810CB4B8f3e0Da3c031cCc9208ee9cF9500) |
      | aTokenName | Aave MegaEth USDm |
      | aTokenSymbol | aMegUSDm |
      | variableDebtToken | [0x6B408d6c479C304794abC60a4693A3AD2D3c2D0D](https://mega.etherscan.io/address/0x6B408d6c479C304794abC60a4693A3AD2D3c2D0D) |
      | variableDebtTokenName | Aave MegaEth Variable Debt USDm |
      | variableDebtTokenSymbol | variableDebtMegUSDm |
      | borrowingEnabled | :white_check_mark: |
      | interestRateStrategy | [0x5cC4f782cFe249286476A7eFfD9D7bd215768194](https://mega.etherscan.io/address/0x5cC4f782cFe249286476A7eFfD9D7bd215768194) |
      | aTokenUnderlyingBalance | 10 USDm [10000000000000000000] |
      | virtualBalance | 10 USDm [10000000000000000000] |
      | optimalUsageRatio | 90 % |
      | maxVariableBorrowRate | 15 % |
      | baseVariableBorrowRate | 0 % |
      | variableRateSlope1 | 5 % |
      | variableRateSlope2 | 10 % |
      | interestRate | <pre lang="mermaid">xychart-beta&#13;title "Interest Rate Model"&#13;x-axis "Utilization (%)" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]&#13;y-axis "Rate (%)"&#13;line [0, 0.2777777777777778, 0.5555555555555556, 0.8333333333333334, 1.1111111111111112, 1.3888888888888888, 1.6666666666666667, 1.9444444444444444, 2.2222222222222223, 2.5, 2.7777777777777777, 3.0555555555555554, 3.3333333333333335, 3.611111111111111, 3.888888888888889, 4.166666666666667, 4.444444444444445, 4.722222222222222, 5, 10, 15]&#13;</pre> |


      ## EMode changes

      ### EMode: WETH Stablecoins (id: 1)

      | description | value before | value after |
      | --- | --- | --- |
      | label | - | WETH Stablecoins |
      | ltv | - | 80.5 % |
      | liquidationThreshold | - | 83 % |
      | liquidationBonus | - | 5.5 % [10550] |
      | borrowableBitmap | - | USDT0, USDm |
      | collateralBitmap | - | WETH |
      | isolated | - | :x: |


      ### EMode: BTCb Stablecoins (id: 2)

      | description | value before | value after |
      | --- | --- | --- |
      | label | - | BTCb Stablecoins |
      | ltv | - | 70 % |
      | liquidationThreshold | - | 75 % |
      | liquidationBonus | - | 6.5 % [10650] |
      | borrowableBitmap | - | USDT0, USDm |
      | collateralBitmap | - | BTC.b |
      | isolated | - | :x: |


      ### EMode: wstETH Stablecoins (id: 3)

      | description | value before | value after |
      | --- | --- | --- |
      | label | - | wstETH Stablecoins |
      | ltv | - | 75 % |
      | liquidationThreshold | - | 79 % |
      | liquidationBonus | - | 6.5 % [10650] |
      | borrowableBitmap | - | USDT0, USDm |
      | collateralBitmap | - | wstETH |
      | isolated | - | :x: |


      ### EMode: wstETH Correlated (id: 4)

      | description | value before | value after |
      | --- | --- | --- |
      | label | - | wstETH Correlated |
      | ltv | - | 94 % |
      | liquidationThreshold | - | 96 % |
      | liquidationBonus | - | 1 % [10100] |
      | borrowableBitmap | - | WETH |
      | collateralBitmap | - | wstETH |
      | isolated | - | :x: |


      ### EMode: wrsETH Correlated (id: 5)

      | description | value before | value after |
      | --- | --- | --- |
      | label | - | wrsETH Correlated |
      | ltv | - | 93 % |
      | liquidationThreshold | - | 95 % |
      | liquidationBonus | - | 1 % [10100] |
      | borrowableBitmap | - | WETH |
      | collateralBitmap | - | wrsETH |
      | isolated | - | :x: |


      ### EMode: ezETH Correlated (id: 6)

      | description | value before | value after |
      | --- | --- | --- |
      | label | - | ezETH Correlated |
      | ltv | - | 93 % |
      | liquidationThreshold | - | 95 % |
      | liquidationBonus | - | 1 % [10100] |
      | borrowableBitmap | - | WETH |
      | collateralBitmap | - | ezETH |
      | isolated | - | :x: |


      ## Event logs

      #### 0x421117D7319E96d831972b3F7e970bbfe29C4F21 (AaveV3MegaEth.ORACLE)

      | index | event |
      | --- | --- |
      | 0 | AssetSourceUpdated(asset: 0x4200000000000000000000000000000000000006 (symbol: WETH), source: 0xcA4e254D95637DE95E2a2F79244b03380d697feD) |
      | 1 | AssetSourceUpdated(asset: 0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072 (symbol: BTC.b), source: 0xc6E3007B597f6F5a6330d43053D1EF73cCbbE721) |
      | 2 | AssetSourceUpdated(asset: 0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb (symbol: USDT0), source: 0xAe95ff42e16468AB1DfD405c9533C9b67d87d66A) |
      | 3 | AssetSourceUpdated(asset: 0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7 (symbol: USDm), source: 0xe5448B8318493c6e3F72E21e8BDB8242d3299FB5) |
      | 4 | AssetSourceUpdated(asset: 0x601aC63637933D88285A025C685AC4e9a92a98dA (symbol: wstETH), source: 0x376397e34eA968e79DC6F629E6210ba25311a3ce) |
      | 5 | AssetSourceUpdated(asset: 0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F (symbol: wrsETH), source: 0x6356b92Bc636CCe722e0F53DDc24a86baE64216E) |
      | 6 | AssetSourceUpdated(asset: 0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57 (symbol: ezETH), source: 0xd7Da71D3acf07C604A925799B0b48E2Ec607584D) |

      #### 0xa31E6b433382062e8A1dA41485f7b234D97c3f4d (AaveV3MegaEth.ASSETS.WETH.A_TOKEN)

      | index | event |
      | --- | --- |
      | 7 | Initialized(underlyingAsset: 0x4200000000000000000000000000000000000006, pool: 0x7e324AbC5De01d112AfC03a584966ff199741C28, treasury: 0x7E195b3fc91fDd51A9CD5070cC044602212Ac983, incentivesController: 0x3691FF69e22c1353df9F8b2c0B1B16aA5fEEc389, aTokenDecimals: 18, aTokenName: Aave MegaEth WETH, aTokenSymbol: aMegWETH, params: 0x) |
      | 129 | Transfer(from: 0x0000000000000000000000000000000000000000, to: 0x8d1dac82259FdE48D8086CC42cAa98E825C5B643, value: 0.0025 [2500000000000000, 18 decimals]) |
      | 130 | Mint(caller: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, onBehalfOf: 0x8d1dac82259FdE48D8086CC42cAa98E825C5B643, value: 0.0025 [2500000000000000, 18 decimals], balanceIncrease: 0, index: 1 [1000000000000000000000000000, 27 decimals]) |

      #### 0x09ADCCC7AF2aBD356c18A4CadF2e5cC250f300E9 (AaveV3MegaEth.ASSETS.WETH.V_TOKEN)

      | index | event |
      | --- | --- |
      | 8 | Initialized(underlyingAsset: 0x4200000000000000000000000000000000000006, pool: 0x7e324AbC5De01d112AfC03a584966ff199741C28, incentivesController: 0x3691FF69e22c1353df9F8b2c0B1B16aA5fEEc389, debtTokenDecimals: 18, debtTokenName: Aave MegaEth Variable Debt WETH, debtTokenSymbol: variableDebtMegWETH, params: 0x) |

      #### 0x5cC4f782cFe249286476A7eFfD9D7bd215768194 (AaveV3MegaEth.ASSETS.WETH.INTEREST_RATE_STRATEGY, AaveV3MegaEth.ASSETS.BTCb.INTEREST_RATE_STRATEGY, AaveV3MegaEth.ASSETS.USDT0.INTEREST_RATE_STRATEGY, AaveV3MegaEth.ASSETS.USDm.INTEREST_RATE_STRATEGY, AaveV3MegaEth.ASSETS.wstETH.INTEREST_RATE_STRATEGY, AaveV3MegaEth.ASSETS.wrsETH.INTEREST_RATE_STRATEGY, AaveV3MegaEth.ASSETS.ezETH.INTEREST_RATE_STRATEGY, AaveV3MegaEth.ASSETS.USDe.INTEREST_RATE_STRATEGY, AaveV3MegaEth.ASSETS.stcUSD.INTEREST_RATE_STRATEGY)

      | index | event |
      | --- | --- |
      | 9 | RateDataUpdate(reserve: 0x4200000000000000000000000000000000000006 (symbol: WETH), optimalUsageRatio: 9000, baseVariableBorrowRate: 0, variableRateSlope1: 250, variableRateSlope2: 800) |
      | 14 | RateDataUpdate(reserve: 0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072 (symbol: BTC.b), optimalUsageRatio: 9000, baseVariableBorrowRate: 0, variableRateSlope1: 500, variableRateSlope2: 2000) |
      | 19 | RateDataUpdate(reserve: 0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb (symbol: USDT0), optimalUsageRatio: 9000, baseVariableBorrowRate: 0, variableRateSlope1: 500, variableRateSlope2: 1000) |
      | 24 | RateDataUpdate(reserve: 0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7 (symbol: USDm), optimalUsageRatio: 9000, baseVariableBorrowRate: 0, variableRateSlope1: 500, variableRateSlope2: 1000) |
      | 29 | RateDataUpdate(reserve: 0x601aC63637933D88285A025C685AC4e9a92a98dA (symbol: wstETH), optimalUsageRatio: 9000, baseVariableBorrowRate: 0, variableRateSlope1: 500, variableRateSlope2: 2000) |
      | 34 | RateDataUpdate(reserve: 0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F (symbol: wrsETH), optimalUsageRatio: 9000, baseVariableBorrowRate: 0, variableRateSlope1: 500, variableRateSlope2: 2000) |
      | 39 | RateDataUpdate(reserve: 0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57 (symbol: ezETH), optimalUsageRatio: 9000, baseVariableBorrowRate: 0, variableRateSlope1: 500, variableRateSlope2: 2000) |

      #### 0xF15D31Bc839A853C9068686043cEc6EC5995DAbB (AaveV3MegaEth.POOL_CONFIGURATOR)

      | index | event |
      | --- | --- |
      | 10 | ReserveInitialized(asset: 0x4200000000000000000000000000000000000006 (symbol: WETH), aToken: 0xa31E6b433382062e8A1dA41485f7b234D97c3f4d, stableDebtToken: 0x0000000000000000000000000000000000000000, variableDebtToken: 0x09ADCCC7AF2aBD356c18A4CadF2e5cC250f300E9, interestRateStrategyAddress: 0x5cC4f782cFe249286476A7eFfD9D7bd215768194) |
      | 11 | ReserveInterestRateDataChanged(asset: 0x4200000000000000000000000000000000000006 (symbol: WETH), strategy: 0x5cC4f782cFe249286476A7eFfD9D7bd215768194, data: 0x0000000000000000000000000000000000000000000000000000000000002328000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000fa0000000000000000000000000000000000000000000000000000000000000320) |
      | 15 | ReserveInitialized(asset: 0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072 (symbol: BTC.b), aToken: 0x0889d59eA7178ee5B71DA01949a5cB42aaFBe337, stableDebtToken: 0x0000000000000000000000000000000000000000, variableDebtToken: 0x15B550784928C5b1A93849CA5d6caA18B2545B6d, interestRateStrategyAddress: 0x5cC4f782cFe249286476A7eFfD9D7bd215768194) |
      | 16 | ReserveInterestRateDataChanged(asset: 0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072 (symbol: BTC.b), strategy: 0x5cC4f782cFe249286476A7eFfD9D7bd215768194, data: 0x0000000000000000000000000000000000000000000000000000000000002328000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001f400000000000000000000000000000000000000000000000000000000000007d0) |
      | 20 | ReserveInitialized(asset: 0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb (symbol: USDT0), aToken: 0xE2283E01a667b512c340f19B499d86fbc885D5Ef, stableDebtToken: 0x0000000000000000000000000000000000000000, variableDebtToken: 0xB951225133b5eed3D88645E4Bb1360136FF70D9a, interestRateStrategyAddress: 0x5cC4f782cFe249286476A7eFfD9D7bd215768194) |
      | 21 | ReserveInterestRateDataChanged(asset: 0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb (symbol: USDT0), strategy: 0x5cC4f782cFe249286476A7eFfD9D7bd215768194, data: 0x0000000000000000000000000000000000000000000000000000000000002328000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001f400000000000000000000000000000000000000000000000000000000000003e8) |
      | 25 | ReserveInitialized(asset: 0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7 (symbol: USDm), aToken: 0x5dF82810CB4B8f3e0Da3c031cCc9208ee9cF9500, stableDebtToken: 0x0000000000000000000000000000000000000000, variableDebtToken: 0x6B408d6c479C304794abC60a4693A3AD2D3c2D0D, interestRateStrategyAddress: 0x5cC4f782cFe249286476A7eFfD9D7bd215768194) |
      | 26 | ReserveInterestRateDataChanged(asset: 0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7 (symbol: USDm), strategy: 0x5cC4f782cFe249286476A7eFfD9D7bd215768194, data: 0x0000000000000000000000000000000000000000000000000000000000002328000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001f400000000000000000000000000000000000000000000000000000000000003e8) |
      | 30 | ReserveInitialized(asset: 0x601aC63637933D88285A025C685AC4e9a92a98dA (symbol: wstETH), aToken: 0xaD2de503b5c723371d6B38A5224A2E12E103DfB8, stableDebtToken: 0x0000000000000000000000000000000000000000, variableDebtToken: 0x259A9Cd7628f6D15ef384887dd90bb7A0283fEf9, interestRateStrategyAddress: 0x5cC4f782cFe249286476A7eFfD9D7bd215768194) |
      | 31 | ReserveInterestRateDataChanged(asset: 0x601aC63637933D88285A025C685AC4e9a92a98dA (symbol: wstETH), strategy: 0x5cC4f782cFe249286476A7eFfD9D7bd215768194, data: 0x0000000000000000000000000000000000000000000000000000000000002328000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001f400000000000000000000000000000000000000000000000000000000000007d0) |
      | 35 | ReserveInitialized(asset: 0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F (symbol: wrsETH), aToken: 0xb8578af311353b44B14bb4480EBB4DE608EC7e1B, stableDebtToken: 0x0000000000000000000000000000000000000000, variableDebtToken: 0xd7B71D855bBAcd3f11F623400bc870AB3448AfF7, interestRateStrategyAddress: 0x5cC4f782cFe249286476A7eFfD9D7bd215768194) |
      | 36 | ReserveInterestRateDataChanged(asset: 0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F (symbol: wrsETH), strategy: 0x5cC4f782cFe249286476A7eFfD9D7bd215768194, data: 0x0000000000000000000000000000000000000000000000000000000000002328000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001f400000000000000000000000000000000000000000000000000000000000007d0) |
      | 40 | ReserveInitialized(asset: 0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57 (symbol: ezETH), aToken: 0x03C99Cce547b1c2E74442b73E6f588A66D19597e, stableDebtToken: 0x0000000000000000000000000000000000000000, variableDebtToken: 0x1505f48Bd4db0fF8B28817D2C0Fb95Abcb8eEbbc, interestRateStrategyAddress: 0x5cC4f782cFe249286476A7eFfD9D7bd215768194) |
      | 41 | ReserveInterestRateDataChanged(asset: 0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57 (symbol: ezETH), strategy: 0x5cC4f782cFe249286476A7eFfD9D7bd215768194, data: 0x0000000000000000000000000000000000000000000000000000000000002328000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001f400000000000000000000000000000000000000000000000000000000000007d0) |
      | 42 | SupplyCapChanged(asset: 0x4200000000000000000000000000000000000006 (symbol: WETH), oldSupplyCap: 0, newSupplyCap: 20) |
      | 43 | BorrowCapChanged(asset: 0x4200000000000000000000000000000000000006 (symbol: WETH), oldBorrowCap: 0, newBorrowCap: 10) |
      | 44 | SupplyCapChanged(asset: 0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072 (symbol: BTC.b), oldSupplyCap: 0, newSupplyCap: 2) |
      | 45 | BorrowCapChanged(asset: 0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072 (symbol: BTC.b), oldBorrowCap: 0, newBorrowCap: 1) |
      | 46 | SupplyCapChanged(asset: 0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb (symbol: USDT0), oldSupplyCap: 0, newSupplyCap: 50000) |
      | 47 | BorrowCapChanged(asset: 0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb (symbol: USDT0), oldBorrowCap: 0, newBorrowCap: 20000) |
      | 48 | SupplyCapChanged(asset: 0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7 (symbol: USDm), oldSupplyCap: 0, newSupplyCap: 50000) |
      | 49 | BorrowCapChanged(asset: 0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7 (symbol: USDm), oldBorrowCap: 0, newBorrowCap: 20000) |
      | 50 | SupplyCapChanged(asset: 0x601aC63637933D88285A025C685AC4e9a92a98dA (symbol: wstETH), oldSupplyCap: 0, newSupplyCap: 20) |
      | 51 | BorrowCapChanged(asset: 0x601aC63637933D88285A025C685AC4e9a92a98dA (symbol: wstETH), oldBorrowCap: 0, newBorrowCap: 1) |
      | 52 | SupplyCapChanged(asset: 0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F (symbol: wrsETH), oldSupplyCap: 0, newSupplyCap: 20) |
      | 53 | BorrowCapChanged(asset: 0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F (symbol: wrsETH), oldBorrowCap: 0, newBorrowCap: 1) |
      | 54 | SupplyCapChanged(asset: 0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57 (symbol: ezETH), oldSupplyCap: 0, newSupplyCap: 20) |
      | 55 | BorrowCapChanged(asset: 0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57 (symbol: ezETH), oldBorrowCap: 0, newBorrowCap: 1) |
      | 56 | ReserveBorrowing(asset: 0x4200000000000000000000000000000000000006 (symbol: WETH), enabled: false) |
      | 57 | BorrowableInIsolationChanged(asset: 0x4200000000000000000000000000000000000006 (symbol: WETH), borrowable: false) |
      | 58 | SiloedBorrowingChanged(asset: 0x4200000000000000000000000000000000000006 (symbol: WETH), oldState: false, newState: false) |
      | 59 | ReserveFactorChanged(asset: 0x4200000000000000000000000000000000000006 (symbol: WETH), oldReserveFactor: 0, newReserveFactor: 1500) |
      | 61 | ReserveFlashLoaning(asset: 0x4200000000000000000000000000000000000006 (symbol: WETH), enabled: true) |
      | 62 | ReserveBorrowing(asset: 0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072 (symbol: BTC.b), enabled: false) |
      | 63 | BorrowableInIsolationChanged(asset: 0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072 (symbol: BTC.b), borrowable: false) |
      | 64 | SiloedBorrowingChanged(asset: 0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072 (symbol: BTC.b), oldState: false, newState: false) |
      | 65 | ReserveFactorChanged(asset: 0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072 (symbol: BTC.b), oldReserveFactor: 0, newReserveFactor: 2000) |
      | 67 | ReserveFlashLoaning(asset: 0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072 (symbol: BTC.b), enabled: true) |
      | 68 | ReserveBorrowing(asset: 0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb (symbol: USDT0), enabled: true) |
      | 69 | BorrowableInIsolationChanged(asset: 0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb (symbol: USDT0), borrowable: true) |
      | 70 | SiloedBorrowingChanged(asset: 0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb (symbol: USDT0), oldState: false, newState: false) |
      | 71 | ReserveFactorChanged(asset: 0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb (symbol: USDT0), oldReserveFactor: 0, newReserveFactor: 1000) |
      | 73 | ReserveFlashLoaning(asset: 0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb (symbol: USDT0), enabled: true) |
      | 74 | ReserveBorrowing(asset: 0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7 (symbol: USDm), enabled: true) |
      | 75 | BorrowableInIsolationChanged(asset: 0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7 (symbol: USDm), borrowable: true) |
      | 76 | SiloedBorrowingChanged(asset: 0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7 (symbol: USDm), oldState: false, newState: false) |
      | 77 | ReserveFactorChanged(asset: 0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7 (symbol: USDm), oldReserveFactor: 0, newReserveFactor: 1000) |
      | 79 | ReserveFlashLoaning(asset: 0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7 (symbol: USDm), enabled: true) |
      | 80 | ReserveBorrowing(asset: 0x601aC63637933D88285A025C685AC4e9a92a98dA (symbol: wstETH), enabled: false) |
      | 81 | BorrowableInIsolationChanged(asset: 0x601aC63637933D88285A025C685AC4e9a92a98dA (symbol: wstETH), borrowable: false) |
      | 82 | SiloedBorrowingChanged(asset: 0x601aC63637933D88285A025C685AC4e9a92a98dA (symbol: wstETH), oldState: false, newState: false) |
      | 83 | ReserveFactorChanged(asset: 0x601aC63637933D88285A025C685AC4e9a92a98dA (symbol: wstETH), oldReserveFactor: 0, newReserveFactor: 2000) |
      | 85 | ReserveFlashLoaning(asset: 0x601aC63637933D88285A025C685AC4e9a92a98dA (symbol: wstETH), enabled: true) |
      | 86 | ReserveBorrowing(asset: 0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F (symbol: wrsETH), enabled: false) |
      | 87 | BorrowableInIsolationChanged(asset: 0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F (symbol: wrsETH), borrowable: false) |
      | 88 | SiloedBorrowingChanged(asset: 0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F (symbol: wrsETH), oldState: false, newState: false) |
      | 89 | ReserveFactorChanged(asset: 0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F (symbol: wrsETH), oldReserveFactor: 0, newReserveFactor: 2000) |
      | 91 | ReserveFlashLoaning(asset: 0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F (symbol: wrsETH), enabled: true) |
      | 92 | ReserveBorrowing(asset: 0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57 (symbol: ezETH), enabled: false) |
      | 93 | BorrowableInIsolationChanged(asset: 0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57 (symbol: ezETH), borrowable: false) |
      | 94 | SiloedBorrowingChanged(asset: 0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57 (symbol: ezETH), oldState: false, newState: false) |
      | 95 | ReserveFactorChanged(asset: 0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57 (symbol: ezETH), oldReserveFactor: 0, newReserveFactor: 2000) |
      | 97 | ReserveFlashLoaning(asset: 0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57 (symbol: ezETH), enabled: true) |
      | 98 | LiquidationProtocolFeeChanged(asset: 0x4200000000000000000000000000000000000006 (symbol: WETH), oldFee: 0, newFee: 1000) |
      | 99 | LiquidationProtocolFeeChanged(asset: 0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072 (symbol: BTC.b), oldFee: 0, newFee: 1000) |
      | 100 | LiquidationProtocolFeeChanged(asset: 0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb (symbol: USDT0), oldFee: 0, newFee: 1000) |
      | 101 | LiquidationProtocolFeeChanged(asset: 0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7 (symbol: USDm), oldFee: 0, newFee: 1000) |
      | 102 | LiquidationProtocolFeeChanged(asset: 0x601aC63637933D88285A025C685AC4e9a92a98dA (symbol: wstETH), oldFee: 0, newFee: 1000) |
      | 103 | LiquidationProtocolFeeChanged(asset: 0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F (symbol: wrsETH), oldFee: 0, newFee: 1000) |
      | 104 | LiquidationProtocolFeeChanged(asset: 0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57 (symbol: ezETH), oldFee: 0, newFee: 1000) |
      | 105 | EModeCategoryAdded(categoryId: 1, ltv: 8050, liquidationThreshold: 8300, liquidationBonus: 10550, oracle: 0x0000000000000000000000000000000000000000, label: WETH Stablecoins) |
      | 106 | AssetCollateralInEModeChanged(asset: 0x4200000000000000000000000000000000000006 (symbol: WETH), categoryId: 1, collateral: true) |
      | 107 | AssetBorrowableInEModeChanged(asset: 0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb (symbol: USDT0), categoryId: 1, borrowable: true) |
      | 108 | AssetBorrowableInEModeChanged(asset: 0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7 (symbol: USDm), categoryId: 1, borrowable: true) |
      | 109 | EModeCategoryAdded(categoryId: 2, ltv: 7000, liquidationThreshold: 7500, liquidationBonus: 10650, oracle: 0x0000000000000000000000000000000000000000, label: BTCb Stablecoins) |
      | 110 | AssetCollateralInEModeChanged(asset: 0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072 (symbol: BTC.b), categoryId: 2, collateral: true) |
      | 111 | AssetBorrowableInEModeChanged(asset: 0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb (symbol: USDT0), categoryId: 2, borrowable: true) |
      | 112 | AssetBorrowableInEModeChanged(asset: 0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7 (symbol: USDm), categoryId: 2, borrowable: true) |
      | 113 | EModeCategoryAdded(categoryId: 3, ltv: 7500, liquidationThreshold: 7900, liquidationBonus: 10650, oracle: 0x0000000000000000000000000000000000000000, label: wstETH Stablecoins) |
      | 114 | AssetCollateralInEModeChanged(asset: 0x601aC63637933D88285A025C685AC4e9a92a98dA (symbol: wstETH), categoryId: 3, collateral: true) |
      | 115 | AssetBorrowableInEModeChanged(asset: 0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb (symbol: USDT0), categoryId: 3, borrowable: true) |
      | 116 | AssetBorrowableInEModeChanged(asset: 0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7 (symbol: USDm), categoryId: 3, borrowable: true) |
      | 117 | EModeCategoryAdded(categoryId: 4, ltv: 9400, liquidationThreshold: 9600, liquidationBonus: 10100, oracle: 0x0000000000000000000000000000000000000000, label: wstETH Correlated) |
      | 118 | AssetCollateralInEModeChanged(asset: 0x601aC63637933D88285A025C685AC4e9a92a98dA (symbol: wstETH), categoryId: 4, collateral: true) |
      | 119 | AssetBorrowableInEModeChanged(asset: 0x4200000000000000000000000000000000000006 (symbol: WETH), categoryId: 4, borrowable: true) |
      | 120 | EModeCategoryAdded(categoryId: 5, ltv: 9300, liquidationThreshold: 9500, liquidationBonus: 10100, oracle: 0x0000000000000000000000000000000000000000, label: wrsETH Correlated) |
      | 121 | AssetCollateralInEModeChanged(asset: 0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F (symbol: wrsETH), categoryId: 5, collateral: true) |
      | 122 | AssetBorrowableInEModeChanged(asset: 0x4200000000000000000000000000000000000006 (symbol: WETH), categoryId: 5, borrowable: true) |
      | 123 | EModeCategoryAdded(categoryId: 6, ltv: 9300, liquidationThreshold: 9500, liquidationBonus: 10100, oracle: 0x0000000000000000000000000000000000000000, label: ezETH Correlated) |
      | 124 | AssetCollateralInEModeChanged(asset: 0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57 (symbol: ezETH), categoryId: 6, collateral: true) |
      | 125 | AssetBorrowableInEModeChanged(asset: 0x4200000000000000000000000000000000000006 (symbol: WETH), categoryId: 6, borrowable: true) |

      #### 0x0889d59eA7178ee5B71DA01949a5cB42aaFBe337 (AaveV3MegaEth.ASSETS.BTCb.A_TOKEN)

      | index | event |
      | --- | --- |
      | 12 | Initialized(underlyingAsset: 0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072, pool: 0x7e324AbC5De01d112AfC03a584966ff199741C28, treasury: 0x7E195b3fc91fDd51A9CD5070cC044602212Ac983, incentivesController: 0x3691FF69e22c1353df9F8b2c0B1B16aA5fEEc389, aTokenDecimals: 8, aTokenName: Aave MegaEth BTCb, aTokenSymbol: aMegBTCb, params: 0x) |
      | 137 | Transfer(from: 0x0000000000000000000000000000000000000000, to: 0x8d1dac82259FdE48D8086CC42cAa98E825C5B643, value: 0.0005 [50000, 8 decimals]) |
      | 138 | Mint(caller: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, onBehalfOf: 0x8d1dac82259FdE48D8086CC42cAa98E825C5B643, value: 0.0005 [50000, 8 decimals], balanceIncrease: 0, index: 1 [1000000000000000000000000000, 27 decimals]) |

      #### 0x15B550784928C5b1A93849CA5d6caA18B2545B6d (AaveV3MegaEth.ASSETS.BTCb.V_TOKEN)

      | index | event |
      | --- | --- |
      | 13 | Initialized(underlyingAsset: 0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072, pool: 0x7e324AbC5De01d112AfC03a584966ff199741C28, incentivesController: 0x3691FF69e22c1353df9F8b2c0B1B16aA5fEEc389, debtTokenDecimals: 8, debtTokenName: Aave MegaEth Variable Debt BTCb, debtTokenSymbol: variableDebtMegBTCb, params: 0x) |

      #### 0xE2283E01a667b512c340f19B499d86fbc885D5Ef (AaveV3MegaEth.ASSETS.USDT0.A_TOKEN)

      | index | event |
      | --- | --- |
      | 17 | Initialized(underlyingAsset: 0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb, pool: 0x7e324AbC5De01d112AfC03a584966ff199741C28, treasury: 0x7E195b3fc91fDd51A9CD5070cC044602212Ac983, incentivesController: 0x3691FF69e22c1353df9F8b2c0B1B16aA5fEEc389, aTokenDecimals: 6, aTokenName: Aave MegaEth USDT0, aTokenSymbol: aMegUSDT0, params: 0x) |
      | 146 | Transfer(from: 0x0000000000000000000000000000000000000000, to: 0x8d1dac82259FdE48D8086CC42cAa98E825C5B643, value: 10 [10000000, 6 decimals]) |
      | 147 | Mint(caller: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, onBehalfOf: 0x8d1dac82259FdE48D8086CC42cAa98E825C5B643, value: 10 [10000000, 6 decimals], balanceIncrease: 0, index: 1 [1000000000000000000000000000, 27 decimals]) |

      #### 0xB951225133b5eed3D88645E4Bb1360136FF70D9a (AaveV3MegaEth.ASSETS.USDT0.V_TOKEN)

      | index | event |
      | --- | --- |
      | 18 | Initialized(underlyingAsset: 0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb, pool: 0x7e324AbC5De01d112AfC03a584966ff199741C28, incentivesController: 0x3691FF69e22c1353df9F8b2c0B1B16aA5fEEc389, debtTokenDecimals: 6, debtTokenName: Aave MegaEth Variable Debt USDT0, debtTokenSymbol: variableDebtMegUSDT0, params: 0x) |

      #### 0x5dF82810CB4B8f3e0Da3c031cCc9208ee9cF9500 (AaveV3MegaEth.ASSETS.USDm.A_TOKEN)

      | index | event |
      | --- | --- |
      | 22 | Initialized(underlyingAsset: 0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7, pool: 0x7e324AbC5De01d112AfC03a584966ff199741C28, treasury: 0x7E195b3fc91fDd51A9CD5070cC044602212Ac983, incentivesController: 0x3691FF69e22c1353df9F8b2c0B1B16aA5fEEc389, aTokenDecimals: 18, aTokenName: Aave MegaEth USDm, aTokenSymbol: aMegUSDm, params: 0x) |
      | 154 | Transfer(from: 0x0000000000000000000000000000000000000000, to: 0x8d1dac82259FdE48D8086CC42cAa98E825C5B643, value: 10 [10000000000000000000, 18 decimals]) |
      | 155 | Mint(caller: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, onBehalfOf: 0x8d1dac82259FdE48D8086CC42cAa98E825C5B643, value: 10 [10000000000000000000, 18 decimals], balanceIncrease: 0, index: 1 [1000000000000000000000000000, 27 decimals]) |

      #### 0x6B408d6c479C304794abC60a4693A3AD2D3c2D0D (AaveV3MegaEth.ASSETS.USDm.V_TOKEN)

      | index | event |
      | --- | --- |
      | 23 | Initialized(underlyingAsset: 0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7, pool: 0x7e324AbC5De01d112AfC03a584966ff199741C28, incentivesController: 0x3691FF69e22c1353df9F8b2c0B1B16aA5fEEc389, debtTokenDecimals: 18, debtTokenName: Aave MegaEth Variable Debt USDm, debtTokenSymbol: variableDebtMegUSDm, params: 0x) |

      #### 0xaD2de503b5c723371d6B38A5224A2E12E103DfB8 (AaveV3MegaEth.ASSETS.wstETH.A_TOKEN)

      | index | event |
      | --- | --- |
      | 27 | Initialized(underlyingAsset: 0x601aC63637933D88285A025C685AC4e9a92a98dA, pool: 0x7e324AbC5De01d112AfC03a584966ff199741C28, treasury: 0x7E195b3fc91fDd51A9CD5070cC044602212Ac983, incentivesController: 0x3691FF69e22c1353df9F8b2c0B1B16aA5fEEc389, aTokenDecimals: 18, aTokenName: Aave MegaEth wstETH, aTokenSymbol: aMegwstETH, params: 0x) |
      | 162 | Transfer(from: 0x0000000000000000000000000000000000000000, to: 0x8d1dac82259FdE48D8086CC42cAa98E825C5B643, value: 0.0025 [2500000000000000, 18 decimals]) |
      | 163 | Mint(caller: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, onBehalfOf: 0x8d1dac82259FdE48D8086CC42cAa98E825C5B643, value: 0.0025 [2500000000000000, 18 decimals], balanceIncrease: 0, index: 1 [1000000000000000000000000000, 27 decimals]) |

      #### 0x259A9Cd7628f6D15ef384887dd90bb7A0283fEf9 (AaveV3MegaEth.ASSETS.wstETH.V_TOKEN)

      | index | event |
      | --- | --- |
      | 28 | Initialized(underlyingAsset: 0x601aC63637933D88285A025C685AC4e9a92a98dA, pool: 0x7e324AbC5De01d112AfC03a584966ff199741C28, incentivesController: 0x3691FF69e22c1353df9F8b2c0B1B16aA5fEEc389, debtTokenDecimals: 18, debtTokenName: Aave MegaEth Variable Debt wstETH, debtTokenSymbol: variableDebtMegwstETH, params: 0x) |

      #### 0xb8578af311353b44B14bb4480EBB4DE608EC7e1B (AaveV3MegaEth.ASSETS.wrsETH.A_TOKEN)

      | index | event |
      | --- | --- |
      | 32 | Initialized(underlyingAsset: 0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F, pool: 0x7e324AbC5De01d112AfC03a584966ff199741C28, treasury: 0x7E195b3fc91fDd51A9CD5070cC044602212Ac983, incentivesController: 0x3691FF69e22c1353df9F8b2c0B1B16aA5fEEc389, aTokenDecimals: 18, aTokenName: Aave MegaEth wrsETH, aTokenSymbol: aMegwrsETH, params: 0x) |
      | 171 | Transfer(from: 0x0000000000000000000000000000000000000000, to: 0x8d1dac82259FdE48D8086CC42cAa98E825C5B643, value: 0.0025 [2500000000000000, 18 decimals]) |
      | 172 | Mint(caller: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, onBehalfOf: 0x8d1dac82259FdE48D8086CC42cAa98E825C5B643, value: 0.0025 [2500000000000000, 18 decimals], balanceIncrease: 0, index: 1 [1000000000000000000000000000, 27 decimals]) |

      #### 0xd7B71D855bBAcd3f11F623400bc870AB3448AfF7 (AaveV3MegaEth.ASSETS.wrsETH.V_TOKEN)

      | index | event |
      | --- | --- |
      | 33 | Initialized(underlyingAsset: 0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F, pool: 0x7e324AbC5De01d112AfC03a584966ff199741C28, incentivesController: 0x3691FF69e22c1353df9F8b2c0B1B16aA5fEEc389, debtTokenDecimals: 18, debtTokenName: Aave MegaEth Variable Debt wrsETH, debtTokenSymbol: variableDebtMegwrsETH, params: 0x) |

      #### 0x03C99Cce547b1c2E74442b73E6f588A66D19597e (AaveV3MegaEth.ASSETS.ezETH.A_TOKEN)

      | index | event |
      | --- | --- |
      | 37 | Initialized(underlyingAsset: 0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57, pool: 0x7e324AbC5De01d112AfC03a584966ff199741C28, treasury: 0x7E195b3fc91fDd51A9CD5070cC044602212Ac983, incentivesController: 0x3691FF69e22c1353df9F8b2c0B1B16aA5fEEc389, aTokenDecimals: 18, aTokenName: Aave MegaEth ezETH, aTokenSymbol: aMegezETH, params: 0x) |
      | 180 | Transfer(from: 0x0000000000000000000000000000000000000000, to: 0x8d1dac82259FdE48D8086CC42cAa98E825C5B643, value: 0.0025 [2500000000000000, 18 decimals]) |
      | 181 | Mint(caller: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, onBehalfOf: 0x8d1dac82259FdE48D8086CC42cAa98E825C5B643, value: 0.0025 [2500000000000000, 18 decimals], balanceIncrease: 0, index: 1 [1000000000000000000000000000, 27 decimals]) |

      #### 0x1505f48Bd4db0fF8B28817D2C0Fb95Abcb8eEbbc (AaveV3MegaEth.ASSETS.ezETH.V_TOKEN)

      | index | event |
      | --- | --- |
      | 38 | Initialized(underlyingAsset: 0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57, pool: 0x7e324AbC5De01d112AfC03a584966ff199741C28, incentivesController: 0x3691FF69e22c1353df9F8b2c0B1B16aA5fEEc389, debtTokenDecimals: 18, debtTokenName: Aave MegaEth Variable Debt ezETH, debtTokenSymbol: variableDebtMegezETH, params: 0x) |

      #### 0x7e324AbC5De01d112AfC03a584966ff199741C28 (AaveV3MegaEth.POOL)

      | index | event |
      | --- | --- |
      | 60 | ReserveDataUpdated(reserve: 0x4200000000000000000000000000000000000006 (symbol: WETH), liquidityRate: 0, stableBorrowRate: 0, variableBorrowRate: 0, liquidityIndex: 1 [1000000000000000000000000000, 27 decimals], variableBorrowIndex: 1 [1000000000000000000000000000, 27 decimals]) |
      | 66 | ReserveDataUpdated(reserve: 0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072 (symbol: BTC.b), liquidityRate: 0, stableBorrowRate: 0, variableBorrowRate: 0, liquidityIndex: 1 [1000000000000000000000000000, 27 decimals], variableBorrowIndex: 1 [1000000000000000000000000000, 27 decimals]) |
      | 72 | ReserveDataUpdated(reserve: 0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb (symbol: USDT0), liquidityRate: 0, stableBorrowRate: 0, variableBorrowRate: 0, liquidityIndex: 1 [1000000000000000000000000000, 27 decimals], variableBorrowIndex: 1 [1000000000000000000000000000, 27 decimals]) |
      | 78 | ReserveDataUpdated(reserve: 0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7 (symbol: USDm), liquidityRate: 0, stableBorrowRate: 0, variableBorrowRate: 0, liquidityIndex: 1 [1000000000000000000000000000, 27 decimals], variableBorrowIndex: 1 [1000000000000000000000000000, 27 decimals]) |
      | 84 | ReserveDataUpdated(reserve: 0x601aC63637933D88285A025C685AC4e9a92a98dA (symbol: wstETH), liquidityRate: 0, stableBorrowRate: 0, variableBorrowRate: 0, liquidityIndex: 1 [1000000000000000000000000000, 27 decimals], variableBorrowIndex: 1 [1000000000000000000000000000, 27 decimals]) |
      | 90 | ReserveDataUpdated(reserve: 0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F (symbol: wrsETH), liquidityRate: 0, stableBorrowRate: 0, variableBorrowRate: 0, liquidityIndex: 1 [1000000000000000000000000000, 27 decimals], variableBorrowIndex: 1 [1000000000000000000000000000, 27 decimals]) |
      | 96 | ReserveDataUpdated(reserve: 0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57 (symbol: ezETH), liquidityRate: 0, stableBorrowRate: 0, variableBorrowRate: 0, liquidityIndex: 1 [1000000000000000000000000000, 27 decimals], variableBorrowIndex: 1 [1000000000000000000000000000, 27 decimals]) |
      | 127 | ReserveDataUpdated(reserve: 0x4200000000000000000000000000000000000006 (symbol: WETH), liquidityRate: 0, stableBorrowRate: 0, variableBorrowRate: 0, liquidityIndex: 1 [1000000000000000000000000000, 27 decimals], variableBorrowIndex: 1 [1000000000000000000000000000, 27 decimals]) |
      | 131 | Supply(reserve: 0x4200000000000000000000000000000000000006 (symbol: WETH), onBehalfOf: 0x8d1dac82259FdE48D8086CC42cAa98E825C5B643, referralCode: 0, user: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, amount: 0.0025 [2500000000000000, 18 decimals]) |
      | 135 | ReserveDataUpdated(reserve: 0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072 (symbol: BTC.b), liquidityRate: 0, stableBorrowRate: 0, variableBorrowRate: 0, liquidityIndex: 1 [1000000000000000000000000000, 27 decimals], variableBorrowIndex: 1 [1000000000000000000000000000, 27 decimals]) |
      | 139 | Supply(reserve: 0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072 (symbol: BTC.b), onBehalfOf: 0x8d1dac82259FdE48D8086CC42cAa98E825C5B643, referralCode: 0, user: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, amount: 0.0005 [50000, 8 decimals]) |
      | 143 | ReserveDataUpdated(reserve: 0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb (symbol: USDT0), liquidityRate: 0, stableBorrowRate: 0, variableBorrowRate: 0, liquidityIndex: 1 [1000000000000000000000000000, 27 decimals], variableBorrowIndex: 1 [1000000000000000000000000000, 27 decimals]) |
      | 148 | Supply(reserve: 0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb (symbol: USDT0), onBehalfOf: 0x8d1dac82259FdE48D8086CC42cAa98E825C5B643, referralCode: 0, user: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, amount: 10 [10000000, 6 decimals]) |
      | 152 | ReserveDataUpdated(reserve: 0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7 (symbol: USDm), liquidityRate: 0, stableBorrowRate: 0, variableBorrowRate: 0, liquidityIndex: 1 [1000000000000000000000000000, 27 decimals], variableBorrowIndex: 1 [1000000000000000000000000000, 27 decimals]) |
      | 156 | Supply(reserve: 0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7 (symbol: USDm), onBehalfOf: 0x8d1dac82259FdE48D8086CC42cAa98E825C5B643, referralCode: 0, user: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, amount: 10 [10000000000000000000, 18 decimals]) |
      | 160 | ReserveDataUpdated(reserve: 0x601aC63637933D88285A025C685AC4e9a92a98dA (symbol: wstETH), liquidityRate: 0, stableBorrowRate: 0, variableBorrowRate: 0, liquidityIndex: 1 [1000000000000000000000000000, 27 decimals], variableBorrowIndex: 1 [1000000000000000000000000000, 27 decimals]) |
      | 164 | Supply(reserve: 0x601aC63637933D88285A025C685AC4e9a92a98dA (symbol: wstETH), onBehalfOf: 0x8d1dac82259FdE48D8086CC42cAa98E825C5B643, referralCode: 0, user: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, amount: 0.0025 [2500000000000000, 18 decimals]) |
      | 168 | ReserveDataUpdated(reserve: 0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F (symbol: wrsETH), liquidityRate: 0, stableBorrowRate: 0, variableBorrowRate: 0, liquidityIndex: 1 [1000000000000000000000000000, 27 decimals], variableBorrowIndex: 1 [1000000000000000000000000000, 27 decimals]) |
      | 173 | Supply(reserve: 0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F (symbol: wrsETH), onBehalfOf: 0x8d1dac82259FdE48D8086CC42cAa98E825C5B643, referralCode: 0, user: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, amount: 0.0025 [2500000000000000, 18 decimals]) |
      | 177 | ReserveDataUpdated(reserve: 0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57 (symbol: ezETH), liquidityRate: 0, stableBorrowRate: 0, variableBorrowRate: 0, liquidityIndex: 1 [1000000000000000000000000000, 27 decimals], variableBorrowIndex: 1 [1000000000000000000000000000, 27 decimals]) |
      | 182 | Supply(reserve: 0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57 (symbol: ezETH), onBehalfOf: 0x8d1dac82259FdE48D8086CC42cAa98E825C5B643, referralCode: 0, user: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, amount: 0.0025 [2500000000000000, 18 decimals]) |

      #### 0x4200000000000000000000000000000000000006 (AaveV3MegaEth.ASSETS.WETH.UNDERLYING)

      | index | event |
      | --- | --- |
      | 126 | Approval(owner: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, spender: 0x7e324AbC5De01d112AfC03a584966ff199741C28, value: 0.0025 [2500000000000000, 18 decimals]) |
      | 128 | Transfer(from: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, to: 0xa31E6b433382062e8A1dA41485f7b234D97c3f4d, value: 0.0025 [2500000000000000, 18 decimals]) |

      #### 0xCfC61568b91414DBf7Bb1a4344C633E1aB214bC9 (AaveV3MegaEth.EMISSION_MANAGER)

      | index | event |
      | --- | --- |
      | 132 | EmissionAdminUpdated(reward: 0x4200000000000000000000000000000000000006, oldAdmin: 0x0000000000000000000000000000000000000000, newAdmin: 0xac140648435d03f784879cd789130F22Ef588Fcd) |
      | 133 | EmissionAdminUpdated(reward: 0xa31E6b433382062e8A1dA41485f7b234D97c3f4d, oldAdmin: 0x0000000000000000000000000000000000000000, newAdmin: 0xac140648435d03f784879cd789130F22Ef588Fcd) |
      | 140 | EmissionAdminUpdated(reward: 0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072, oldAdmin: 0x0000000000000000000000000000000000000000, newAdmin: 0xac140648435d03f784879cd789130F22Ef588Fcd) |
      | 141 | EmissionAdminUpdated(reward: 0x0889d59eA7178ee5B71DA01949a5cB42aaFBe337, oldAdmin: 0x0000000000000000000000000000000000000000, newAdmin: 0xac140648435d03f784879cd789130F22Ef588Fcd) |
      | 149 | EmissionAdminUpdated(reward: 0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb, oldAdmin: 0x0000000000000000000000000000000000000000, newAdmin: 0xac140648435d03f784879cd789130F22Ef588Fcd) |
      | 150 | EmissionAdminUpdated(reward: 0xE2283E01a667b512c340f19B499d86fbc885D5Ef, oldAdmin: 0x0000000000000000000000000000000000000000, newAdmin: 0xac140648435d03f784879cd789130F22Ef588Fcd) |
      | 157 | EmissionAdminUpdated(reward: 0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7, oldAdmin: 0x0000000000000000000000000000000000000000, newAdmin: 0xac140648435d03f784879cd789130F22Ef588Fcd) |
      | 158 | EmissionAdminUpdated(reward: 0x5dF82810CB4B8f3e0Da3c031cCc9208ee9cF9500, oldAdmin: 0x0000000000000000000000000000000000000000, newAdmin: 0xac140648435d03f784879cd789130F22Ef588Fcd) |
      | 165 | EmissionAdminUpdated(reward: 0x601aC63637933D88285A025C685AC4e9a92a98dA, oldAdmin: 0x0000000000000000000000000000000000000000, newAdmin: 0xac140648435d03f784879cd789130F22Ef588Fcd) |
      | 166 | EmissionAdminUpdated(reward: 0xaD2de503b5c723371d6B38A5224A2E12E103DfB8, oldAdmin: 0x0000000000000000000000000000000000000000, newAdmin: 0xac140648435d03f784879cd789130F22Ef588Fcd) |
      | 174 | EmissionAdminUpdated(reward: 0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F, oldAdmin: 0x0000000000000000000000000000000000000000, newAdmin: 0xac140648435d03f784879cd789130F22Ef588Fcd) |
      | 175 | EmissionAdminUpdated(reward: 0xb8578af311353b44B14bb4480EBB4DE608EC7e1B, oldAdmin: 0x0000000000000000000000000000000000000000, newAdmin: 0xac140648435d03f784879cd789130F22Ef588Fcd) |
      | 183 | EmissionAdminUpdated(reward: 0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57, oldAdmin: 0x0000000000000000000000000000000000000000, newAdmin: 0xac140648435d03f784879cd789130F22Ef588Fcd) |
      | 184 | EmissionAdminUpdated(reward: 0x03C99Cce547b1c2E74442b73E6f588A66D19597e, oldAdmin: 0x0000000000000000000000000000000000000000, newAdmin: 0xac140648435d03f784879cd789130F22Ef588Fcd) |

      #### 0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072 (AaveV3MegaEth.ASSETS.BTCb.UNDERLYING)

      | index | event |
      | --- | --- |
      | 134 | Approval(owner: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, spender: 0x7e324AbC5De01d112AfC03a584966ff199741C28, value: 0.0005 [50000, 8 decimals]) |
      | 136 | Transfer(from: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, to: 0x0889d59eA7178ee5B71DA01949a5cB42aaFBe337, value: 0.0005 [50000, 8 decimals]) |

      #### 0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb (AaveV3MegaEth.ASSETS.USDT0.UNDERLYING)

      | index | event |
      | --- | --- |
      | 142 | Approval(owner: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, spender: 0x7e324AbC5De01d112AfC03a584966ff199741C28, value: 10 [10000000, 6 decimals]) |
      | 144 | Transfer(from: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, to: 0xE2283E01a667b512c340f19B499d86fbc885D5Ef, value: 10 [10000000, 6 decimals]) |
      | 145 | Approval(owner: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, spender: 0x7e324AbC5De01d112AfC03a584966ff199741C28, value: 0 [0, 6 decimals]) |

      #### 0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7 (AaveV3MegaEth.ASSETS.USDm.UNDERLYING)

      | index | event |
      | --- | --- |
      | 151 | Approval(owner: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, spender: 0x7e324AbC5De01d112AfC03a584966ff199741C28, value: 10 [10000000000000000000, 18 decimals]) |
      | 153 | Transfer(from: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, to: 0x5dF82810CB4B8f3e0Da3c031cCc9208ee9cF9500, value: 10 [10000000000000000000, 18 decimals]) |

      #### 0x601aC63637933D88285A025C685AC4e9a92a98dA (AaveV3MegaEth.ASSETS.wstETH.UNDERLYING)

      | index | event |
      | --- | --- |
      | 159 | Approval(owner: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, spender: 0x7e324AbC5De01d112AfC03a584966ff199741C28, value: 0.0025 [2500000000000000, 18 decimals]) |
      | 161 | Transfer(from: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, to: 0xaD2de503b5c723371d6B38A5224A2E12E103DfB8, value: 0.0025 [2500000000000000, 18 decimals]) |

      #### 0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F (AaveV3MegaEth.ASSETS.wrsETH.UNDERLYING)

      | index | event |
      | --- | --- |
      | 167 | Approval(owner: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, spender: 0x7e324AbC5De01d112AfC03a584966ff199741C28, value: 0.0025 [2500000000000000, 18 decimals]) |
      | 169 | Approval(owner: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, spender: 0x7e324AbC5De01d112AfC03a584966ff199741C28, value: 0 [0, 18 decimals]) |
      | 170 | Transfer(from: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, to: 0xb8578af311353b44B14bb4480EBB4DE608EC7e1B, value: 0.0025 [2500000000000000, 18 decimals]) |

      #### 0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57 (AaveV3MegaEth.ASSETS.ezETH.UNDERLYING)

      | index | event |
      | --- | --- |
      | 176 | Approval(owner: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, spender: 0x7e324AbC5De01d112AfC03a584966ff199741C28, value: 0.0025 [2500000000000000, 18 decimals]) |
      | 178 | Approval(owner: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, spender: 0x7e324AbC5De01d112AfC03a584966ff199741C28, value: 0 [0, 18 decimals]) |
      | 179 | Transfer(from: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19, to: 0x03C99Cce547b1c2E74442b73E6f588A66D19597e, value: 0.0025 [2500000000000000, 18 decimals]) |

      #### 0x390D369C3878F2C5205CFb6Ec7154FfA65491c3D (AaveV3MegaEth.ACL_MANAGER)

      | index | event |
      | --- | --- |
      | 185 | RoleGranted(role: 0x12ad05bde78c5ab75238ce885307f96ecd482bb402ef831f99e7018a0f169b7b, account: 0x8126eAd44383cb52Cf6A1bb70F1b4d7399DE34ef, sender: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19) |
      | 186 | RoleGranted(role: 0x8aa855a911518ecfbe5bc3088c8f3dda7badf130faaf8ace33fdc33828e18167, account: 0xbcC2Cf1fA3bE94B16061d51970628a87c7Cd5160, sender: 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19) |

      #### 0x46Dcd5F4600319b02649Fd76B55aA6c1035CA478 (AaveV3MegaEth.POOL_ADDRESSES_PROVIDER)

      | index | event |
      | --- | --- |
      | 187 | PriceOracleSentinelUpdated(oldAddress: 0x0000000000000000000000000000000000000000, newAddress: 0x98F756B77D6Fde14E08bb064b248ec7512F9f8ba) |

      #### 0xE2E8Badc5d50f8a6188577B89f50701cDE2D4e19 (AaveV3MegaEth.ACL_ADMIN, GovernanceV3MegaEth.EXECUTOR_LVL_1)

      | index | event |
      | --- | --- |
      | 188 | ExecutedAction(target: 0x3a0A755D940283cD96D69F88645BeaA2bAfBC0bb, value: 0, signature: execute(), data: 0x, executionTime: 1770659966, withDelegatecall: true, resultData: 0x) |

      #### 0x80e11cB895a23C901a990239E5534054C66476B5 (GovernanceV3MegaEth.PAYLOADS_CONTROLLER)

      | index | event |
      | --- | --- |
      | 189 | PayloadExecuted(payloadId: 1) |

      ## Raw storage changes

      ### 0x03c99cce547b1c2e74442b73e6f588a66d19597e (AaveV3MegaEth.ASSETS.ezETH.A_TOKEN)

      **Nonce diff**: 0 → 1

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000005 |
      | 0x0000000000000000000000000000000000000000000000000000000000000001 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0x0000000000000000000000000000000000000000000000000000000000000036 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000008e1bc9bf04000 |
      | 0x0000000000000000000000000000000000000000000000000000000000000037 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x41617665204d65676145746820657a4554480000000000000000000000000024 |
      | 0x0000000000000000000000000000000000000000000000000000000000000038 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x614d6567657a4554480000000000000000000000000000000000000000000012 |
      | 0x0000000000000000000000000000000000000000000000000000000000000039 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000012 |
      | 0x000000000000000000000000000000000000000000000000000000000000003b | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x13565618a57ffd83ab99592ef5e80d48c88d90de793f44d372be5602a9a4c4af |
      | 0x000000000000000000000000000000000000000000000000000000000000003d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000000000000009601a65e7de7bc8a19813d263dd9e98bfdc3c57 |
      | 0x00178004c8b5e6a4bdf613a65a4d1115faeef8496f92c9b852322c440ecd85b1 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000033b2e3c9fd0803ce800000000000000000000000008e1bc9bf04000 |
      | 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000000000000034ca0a24e0b7cbceb77088ae539f57ba0650fc05 |

      ### 0x0889d59ea7178ee5b71da01949a5cb42aafbe337 (AaveV3MegaEth.ASSETS.BTCb.A_TOKEN)

      **Nonce diff**: 0 → 1

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000005 |
      | 0x0000000000000000000000000000000000000000000000000000000000000001 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0x0000000000000000000000000000000000000000000000000000000000000036 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000000000000000000000000000000000000000c350 |
      | 0x0000000000000000000000000000000000000000000000000000000000000037 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x41617665204d6567614574682042544362000000000000000000000000000022 |
      | 0x0000000000000000000000000000000000000000000000000000000000000038 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x614d656742544362000000000000000000000000000000000000000000000010 |
      | 0x0000000000000000000000000000000000000000000000000000000000000039 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000008 |
      | 0x000000000000000000000000000000000000000000000000000000000000003b | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x24eaa197304464c49cde553f25a253519ae8b932ea10d284f49ccf5468102c46 |
      | 0x000000000000000000000000000000000000000000000000000000000000003d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000b0f70c0bd6fd87dbeb7c10dc692a2a6106817072 |
      | 0x00178004c8b5e6a4bdf613a65a4d1115faeef8496f92c9b852322c440ecd85b1 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000033b2e3c9fd0803ce80000000000000000000000000000000000c350 |
      | 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000000000000034ca0a24e0b7cbceb77088ae539f57ba0650fc05 |

      ### 0x09601a65e7de7bc8a19813d263dd9e98bfdc3c57 (AaveV3MegaEth.ASSETS.ezETH.UNDERLYING)

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x32e08ec388bd03cb8e0fb9e71795585b8d5c1d03896c545e523e36ce4e50debd | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0x36bfa44cf947ee302f4afd595aee5c8f16493d90642fea969179ba9ea55bca0c | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000008e1bc9bf04000 |
      | 0xce693b0befa09013aa348b2de6dfacddecacae2c838457c156fcf2d9e1b26771 | 0x0000000000000000000000000000000000000000000000000008e1bc9bf04000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |

      ### 0x09adccc7af2abd356c18a4cadf2e5cc250f300e9 (AaveV3MegaEth.ASSETS.WETH.V_TOKEN)

      **Nonce diff**: 0 → 1

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000005 |
      | 0x0000000000000000000000000000000000000000000000000000000000000001 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0x0000000000000000000000000000000000000000000000000000000000000035 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x9badf6634af23284dff0d25ea4236d5b9fff5f22cf00d092dd82a46c8c6a1b04 |
      | 0x0000000000000000000000000000000000000000000000000000000000000037 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000004200000000000000000000000000000000000006 |
      | 0x000000000000000000000000000000000000000000000000000000000000003b | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x41617665204d656761457468205661726961626c65204465627420574554483e |
      | 0x000000000000000000000000000000000000000000000000000000000000003c | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x7661726961626c65446562744d65675745544800000000000000000000000026 |
      | 0x000000000000000000000000000000000000000000000000000000000000003d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000012 |
      | 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ff01493c22208de3a89fe9cafbdae103acc72af8 |

      ### 0x1505f48bd4db0ff8b28817d2c0fb95abcb8eebbc (AaveV3MegaEth.ASSETS.ezETH.V_TOKEN)

      **Nonce diff**: 0 → 1

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000005 |
      | 0x0000000000000000000000000000000000000000000000000000000000000001 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0x0000000000000000000000000000000000000000000000000000000000000035 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x05e192f9d82dd91e9180f380e2b6fd47e8c7738b734022e264eef964bfc896f6 |
      | 0x0000000000000000000000000000000000000000000000000000000000000037 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000000000000009601a65e7de7bc8a19813d263dd9e98bfdc3c57 |
      | 0x000000000000000000000000000000000000000000000000000000000000003b | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000041 |
      | 0x000000000000000000000000000000000000000000000000000000000000003c | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x7661726961626c65446562744d6567657a455448000000000000000000000028 |
      | 0x000000000000000000000000000000000000000000000000000000000000003d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000012 |
      | 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ff01493c22208de3a89fe9cafbdae103acc72af8 |
      | 0xbbe3212124853f8b0084a66a2d057c2966e251e132af3691db153ab65f0d1a4d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x41617665204d656761457468205661726961626c65204465627420657a455448 |

      ### 0x15b550784928c5b1a93849ca5d6caa18b2545b6d (AaveV3MegaEth.ASSETS.BTCb.V_TOKEN)

      **Nonce diff**: 0 → 1

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000005 |
      | 0x0000000000000000000000000000000000000000000000000000000000000001 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0x0000000000000000000000000000000000000000000000000000000000000035 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0xb495d25c3a7439d697603cfc9a69e6ed5c9894e2c41c6d8537f1e8b34633bd41 |
      | 0x0000000000000000000000000000000000000000000000000000000000000037 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000b0f70c0bd6fd87dbeb7c10dc692a2a6106817072 |
      | 0x000000000000000000000000000000000000000000000000000000000000003b | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x41617665204d656761457468205661726961626c65204465627420425443623e |
      | 0x000000000000000000000000000000000000000000000000000000000000003c | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x7661726961626c65446562744d65674254436200000000000000000000000026 |
      | 0x000000000000000000000000000000000000000000000000000000000000003d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000008 |
      | 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ff01493c22208de3a89fe9cafbdae103acc72af8 |

      ### 0x186f45b6e33fcf531c1542509b199646eb7fa968

      **Nonce diff**: 1 → 15

      ### 0x259a9cd7628f6d15ef384887dd90bb7a0283fef9 (AaveV3MegaEth.ASSETS.wstETH.V_TOKEN)

      **Nonce diff**: 0 → 1

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000005 |
      | 0x0000000000000000000000000000000000000000000000000000000000000001 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0x0000000000000000000000000000000000000000000000000000000000000035 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0xbdaa76d0be1d866769579087a017f969e9063e39bc7bf8b32359cacc29a7747f |
      | 0x0000000000000000000000000000000000000000000000000000000000000037 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000601ac63637933d88285a025c685ac4e9a92a98da |
      | 0x000000000000000000000000000000000000000000000000000000000000003b | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000043 |
      | 0x000000000000000000000000000000000000000000000000000000000000003c | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x7661726961626c65446562744d6567777374455448000000000000000000002a |
      | 0x000000000000000000000000000000000000000000000000000000000000003d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000012 |
      | 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ff01493c22208de3a89fe9cafbdae103acc72af8 |
      | 0xbbe3212124853f8b0084a66a2d057c2966e251e132af3691db153ab65f0d1a4d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x41617665204d656761457468205661726961626c652044656274207773744554 |
      | 0xbbe3212124853f8b0084a66a2d057c2966e251e132af3691db153ab65f0d1a4e | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x4800000000000000000000000000000000000000000000000000000000000000 |

      ### 0x390d369c3878f2c5205cfb6ec7154ffa65491c3d (AaveV3MegaEth.ACL_MANAGER)

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x53663448c060bd36a5250c5239b57cf713dae04a12c7f2c9f938bfa5631a501a | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000001 |
      | 0xa03d6bf8018d7e48609bfb04c4ec836e309957a573d719d6849321188e2d281f | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000001 |

      ### 0x3effebdd435217a8b485dfaefdecf766f2a3c05b

      **Nonce diff**: 1 → 15

      ### 0x4200000000000000000000000000000000000006 (AaveV3MegaEth.ASSETS.WETH.UNDERLYING)

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x2bf78a04e7457c04e9a574860a3452a4ee2ec8e6f1b772904b0abe5ab77e1f4d | 0x0000000000000000000000000000000000000000000000000008e1bc9bf04000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0x5fb783b7747c87664bec596f5e4c5066b3716d6e713eac3a9f8c8f84ec33209f | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0xc4ec3b261f2aa304d6ce449323dfcc88b72da3305ec1e60aaac36458efe3ae7b | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000008e1bc9bf04000 |

      ### 0x421117d7319e96d831972b3f7e970bbfe29c4f21 (AaveV3MegaEth.ORACLE)

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x03ac9ad9578832deb4e17901d0a9cf2a6379415f798ad7f51cdc791d06e47898 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000e5448b8318493c6e3f72e21e8bdb8242d3299fb5 |
      | 0x1d0ff494ced46576a72766ecd949bf23dbe61baffa84edfd2f2fdb8eccde26dd | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ae95ff42e16468ab1dfd405c9533c9b67d87d66a |
      | 0x3a9da10cda77fa35e870f298bb599f076a0c09664ef0e2bef69036a8ce56bdf8 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000006356b92bc636cce722e0f53ddc24a86bae64216e |
      | 0x51a36a22faa811b90439043020fbe74f3a8614f1acab147fc297410181cd479e | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000c6e3007b597f6f5a6330d43053d1ef73ccbbe721 |
      | 0x793e2a7b75393aeeb185d0daee999bbb1ad2dd99da6740f844e8ca74abf6648e | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000376397e34ea968e79dc6f629e6210ba25311a3ce |
      | 0x8a77a10b79a4965383d78e05a40792574f44064054990505e6247afecfae2b1b | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000d7da71d3acf07c604a925799b0b48e2ec607584d |
      | 0xaa544f6996e1da4967517881576aedff824813d40fbf84798b92a9de03a071fe | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ca4e254d95637de95e2a2f79244b03380d697fed |

      ### 0x46dcd5f4600319b02649fd76b55aa6c1035ca478 (AaveV3MegaEth.POOL_ADDRESSES_PROVIDER)

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x0d2c1bcee56447b4f46248272f34207a580a5c40f666a31f4e2fbb470ea53ab8 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000000000000098f756b77d6fde14e08bb064b248ec7512f9f8ba |

      ### 0x4fc44be15e9b6e30c1e774e2c87a21d3e8b5403f (AaveV3MegaEth.ASSETS.wrsETH.UNDERLYING)

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x037acde50a689309ee9a8dbaed20047fbc7ede9f99e5ca3fd2798e835253d672 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000008e1bc9bf04000 |
      | 0x16ca11a1f6f7473ca0434162515ad20750ada68476513902cb0a61bdde8b39b0 | 0x0000000000000000000000000000000000000000000000000008e1bc9bf04000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0xa085589e50594358e6df87719528ac207c811c9816ac1f6fabe3cb3e82ebbf1f | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |

      ### 0x5cc4f782cfe249286476a7effd9d7bd215768194 (AaveV3MegaEth.ASSETS.WETH.INTEREST_RATE_STRATEGY, AaveV3MegaEth.ASSETS.BTCb.INTEREST_RATE_STRATEGY, AaveV3MegaEth.ASSETS.USDT0.INTEREST_RATE_STRATEGY, AaveV3MegaEth.ASSETS.USDm.INTEREST_RATE_STRATEGY, AaveV3MegaEth.ASSETS.wstETH.INTEREST_RATE_STRATEGY, AaveV3MegaEth.ASSETS.wrsETH.INTEREST_RATE_STRATEGY, AaveV3MegaEth.ASSETS.ezETH.INTEREST_RATE_STRATEGY, AaveV3MegaEth.ASSETS.USDe.INTEREST_RATE_STRATEGY, AaveV3MegaEth.ASSETS.stcUSD.INTEREST_RATE_STRATEGY)

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x03ac9ad9578832deb4e17901d0a9cf2a6379415f798ad7f51cdc791d06e47898 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000000000000000000003e8000001f4000000002328 |
      | 0x1d0ff494ced46576a72766ecd949bf23dbe61baffa84edfd2f2fdb8eccde26dd | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000000000000000000003e8000001f4000000002328 |
      | 0x3a9da10cda77fa35e870f298bb599f076a0c09664ef0e2bef69036a8ce56bdf8 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000000000000000000007d0000001f4000000002328 |
      | 0x51a36a22faa811b90439043020fbe74f3a8614f1acab147fc297410181cd479e | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000000000000000000007d0000001f4000000002328 |
      | 0x793e2a7b75393aeeb185d0daee999bbb1ad2dd99da6740f844e8ca74abf6648e | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000000000000000000007d0000001f4000000002328 |
      | 0x8a77a10b79a4965383d78e05a40792574f44064054990505e6247afecfae2b1b | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000000000000000000007d0000001f4000000002328 |
      | 0xaa544f6996e1da4967517881576aedff824813d40fbf84798b92a9de03a071fe | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000000000000000000000000000000320000000fa000000002328 |

      ### 0x5df82810cb4b8f3e0da3c031ccc9208ee9cf9500 (AaveV3MegaEth.ASSETS.USDm.A_TOKEN)

      **Nonce diff**: 0 → 1

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000005 |
      | 0x0000000000000000000000000000000000000000000000000000000000000001 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0x0000000000000000000000000000000000000000000000000000000000000036 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000008ac7230489e80000 |
      | 0x0000000000000000000000000000000000000000000000000000000000000037 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x41617665204d656761457468205553446d000000000000000000000000000022 |
      | 0x0000000000000000000000000000000000000000000000000000000000000038 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x614d65675553446d000000000000000000000000000000000000000000000010 |
      | 0x0000000000000000000000000000000000000000000000000000000000000039 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000012 |
      | 0x000000000000000000000000000000000000000000000000000000000000003b | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x2270488a78a7ff0e4d693a70a157850e0a2665f34e392a841fea757ea3523b4f |
      | 0x000000000000000000000000000000000000000000000000000000000000003d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000fafddbb3fc7688494971a79cc65dca3ef82079e7 |
      | 0x00178004c8b5e6a4bdf613a65a4d1115faeef8496f92c9b852322c440ecd85b1 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000033b2e3c9fd0803ce800000000000000000000008ac7230489e80000 |
      | 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000000000000034ca0a24e0b7cbceb77088ae539f57ba0650fc05 |

      ### 0x601ac63637933d88285a025c685ac4e9a92a98da (AaveV3MegaEth.ASSETS.wstETH.UNDERLYING)

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x428cfd5e8d7cebba8a0c306412105762a84304b4167a9f33d00eb7b630efa30e | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000008e1bc9bf04000 |
      | 0x4ad958461d38e50759ecd2d67cb1a2afbffab25bae32fd33026cf7bbf0f0da07 | 0x0000000000000000000000000000000000000000000000000008e1bc9bf04000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0x5d6747c86b1c081bb00df65b4be0a48ac12eb92eacca7bc2f5ba6afdb3b971d8 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |

      ### 0x6b408d6c479c304794abc60a4693a3ad2d3c2d0d (AaveV3MegaEth.ASSETS.USDm.V_TOKEN)

      **Nonce diff**: 0 → 1

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000005 |
      | 0x0000000000000000000000000000000000000000000000000000000000000001 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0x0000000000000000000000000000000000000000000000000000000000000035 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x772b118aa1ee532d161218687221075d88e5af9380878ecf61c6cba9b4478d6b |
      | 0x0000000000000000000000000000000000000000000000000000000000000037 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000fafddbb3fc7688494971a79cc65dca3ef82079e7 |
      | 0x000000000000000000000000000000000000000000000000000000000000003b | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x41617665204d656761457468205661726961626c652044656274205553446d3e |
      | 0x000000000000000000000000000000000000000000000000000000000000003c | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x7661726961626c65446562744d65675553446d00000000000000000000000026 |
      | 0x000000000000000000000000000000000000000000000000000000000000003d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000012 |
      | 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ff01493c22208de3a89fe9cafbdae103acc72af8 |

      ### 0x7e324abc5de01d112afc03a584966ff199741c28 (AaveV3MegaEth.POOL)

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x000000000000000000000000000000000000000000000000000000000000003b | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000070000000000000000 |
      | 0x01290583d43e205f46f8d824d1236df318521e471f570a5b36fa1844856e40d6 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000000000000000000000000000000000000000402774251c2454 |
      | 0x01290583d43e205f46f8d824d1236df318521e471f570a5b36fa1844856e40d7 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x657a45544820436f7272656c6174656400000000000000000000000000000020 |
      | 0x01290583d43e205f46f8d824d1236df318521e471f570a5b36fa1844856e40d8 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000001 |
      | 0x426fb85b9ffd4afdf007eb9b61285b9cbd06153f94ac272e73c9e2c3e978fe97 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000004fc44be15e9b6e30c1e774e2c87a21d3e8b5403f |
      | 0x4480713a5820391a4815a640728dab70c3847e45854ef9e8117382da26ce9105 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000000000000009601a65e7de7bc8a19813d263dd9e98bfdc3c57 |
      | 0x4853baaf8dbe8a1046261c0b8387595b5dac8597867ac12c5138507a4775d92c | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x100000000000000000000003e800000001400000000107d08112000000000000 |
      | 0x4853baaf8dbe8a1046261c0b8387595b5dac8597867ac12c5138507a4775d92d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000033b2e3c9fd0803ce8000000 |
      | 0x4853baaf8dbe8a1046261c0b8387595b5dac8597867ac12c5138507a4775d92e | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000033b2e3c9fd0803ce8000000 |
      | 0x4853baaf8dbe8a1046261c0b8387595b5dac8597867ac12c5138507a4775d92f | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000400698a207e00000000000000000000000000000000 |
      | 0x4853baaf8dbe8a1046261c0b8387595b5dac8597867ac12c5138507a4775d930 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ad2de503b5c723371d6b38a5224a2e12e103dfb8 |
      | 0x4853baaf8dbe8a1046261c0b8387595b5dac8597867ac12c5138507a4775d932 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000259a9cd7628f6d15ef384887dd90bb7a0283fef9 |
      | 0x4853baaf8dbe8a1046261c0b8387595b5dac8597867ac12c5138507a4775d934 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000000008e1bc9bf0400000000000000000000000000000000000 |
      | 0x49d58ea9a5daf69ab79ed6bff1f0de709220367fa3b259710db785f85d2077eb | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000b8ce59fc3717ada4c02eadf9682a9e934f625ebb |
      | 0x4c0bd942d17410ca1f6d3278a62feef7078602605466e37de958808f1454efbd | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000601ac63637933d88285a025c685ac4e9a92a98da |
      | 0x4cb2b152c1b54ce671907a93c300fd5aa72383a9d4ec19a81e3333632ae92e00 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000004200000000000000000000000000000000000006 |
      | 0x50039cf134a124858bd88bbc9225ec3c537b89a0e9237ce39fe1813e6edf8257 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000000000000000000000000000000000000000202774251c2454 |
      | 0x50039cf134a124858bd88bbc9225ec3c537b89a0e9237ce39fe1813e6edf8258 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x77727345544820436f7272656c61746564000000000000000000000000000022 |
      | 0x50039cf134a124858bd88bbc9225ec3c537b89a0e9237ce39fe1813e6edf8259 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000001 |
      | 0x533efb5c9f032d0e72b35f5d59b231dc7a9fb94625f73b3c45c394126326354c | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000000000000000000000000000000000000000102774258024b8 |
      | 0x533efb5c9f032d0e72b35f5d59b231dc7a9fb94625f73b3c45c394126326354d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x77737445544820436f7272656c61746564000000000000000000000000000022 |
      | 0x533efb5c9f032d0e72b35f5d59b231dc7a9fb94625f73b3c45c394126326354e | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000001 |
      | 0x67dcc86da9aaaf40a183002157e56801115aa6057705e43279b4c1c90942d6b2 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000002299a1d4c1b58 |
      | 0x67dcc86da9aaaf40a183002157e56801115aa6057705e43279b4c1c90942d6b3 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x4254436220537461626c65636f696e7300000000000000000000000000000020 |
      | 0x67dcc86da9aaaf40a183002157e56801115aa6057705e43279b4c1c90942d6b4 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000000000000000000000000000000000000000000c |
      | 0x7a18f972cb3c30997624be86bf2fd31e3cd44e3df901d4f88e0579aa778bb37b | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x100000000000000000000003e800000000200000000107d08108000000000000 |
      | 0x7a18f972cb3c30997624be86bf2fd31e3cd44e3df901d4f88e0579aa778bb37c | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000033b2e3c9fd0803ce8000000 |
      | 0x7a18f972cb3c30997624be86bf2fd31e3cd44e3df901d4f88e0579aa778bb37d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000033b2e3c9fd0803ce8000000 |
      | 0x7a18f972cb3c30997624be86bf2fd31e3cd44e3df901d4f88e0579aa778bb37e | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000100698a207e00000000000000000000000000000000 |
      | 0x7a18f972cb3c30997624be86bf2fd31e3cd44e3df901d4f88e0579aa778bb37f | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000889d59ea7178ee5b71da01949a5cb42aafbe337 |
      | 0x7a18f972cb3c30997624be86bf2fd31e3cd44e3df901d4f88e0579aa778bb381 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000000000000015b550784928c5b1a93849ca5d6caa18b2545b6d |
      | 0x7a18f972cb3c30997624be86bf2fd31e3cd44e3df901d4f88e0579aa778bb383 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000c35000000000000000000000000000000000 |
      | 0x80432f665e0bdbfe261b656dbe8c35e7f08625c01f0327d4e88f6aaee03aeced | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x100000000000000000000003e800000001400000000107d08112000000000000 |
      | 0x80432f665e0bdbfe261b656dbe8c35e7f08625c01f0327d4e88f6aaee03aecee | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000033b2e3c9fd0803ce8000000 |
      | 0x80432f665e0bdbfe261b656dbe8c35e7f08625c01f0327d4e88f6aaee03aecef | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000033b2e3c9fd0803ce8000000 |
      | 0x80432f665e0bdbfe261b656dbe8c35e7f08625c01f0327d4e88f6aaee03aecf0 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000600698a207e00000000000000000000000000000000 |
      | 0x80432f665e0bdbfe261b656dbe8c35e7f08625c01f0327d4e88f6aaee03aecf1 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000000000000003c99cce547b1c2e74442b73e6f588a66d19597e |
      | 0x80432f665e0bdbfe261b656dbe8c35e7f08625c01f0327d4e88f6aaee03aecf3 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000001505f48bd4db0ff8b28817d2c0fb95abcb8eebbc |
      | 0x80432f665e0bdbfe261b656dbe8c35e7f08625c01f0327d4e88f6aaee03aecf5 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000000008e1bc9bf0400000000000000000000000000000000000 |
      | 0x81d0999fde243adcc41b7fa1be5cea14f789e3a6065b815ac58f4bc0838c3155 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000010299a1edc1d4c |
      | 0x81d0999fde243adcc41b7fa1be5cea14f789e3a6065b815ac58f4bc0838c3156 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x77737445544820537461626c65636f696e730000000000000000000000000024 |
      | 0x81d0999fde243adcc41b7fa1be5cea14f789e3a6065b815ac58f4bc0838c3157 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000000000000000000000000000000000000000000c |
      | 0x8868a55b276168fe4e9b1d77859b72352206ee587e0f77d39380f4763c63338c | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x100000000000000000000003e800000001400000000107d08112000000000000 |
      | 0x8868a55b276168fe4e9b1d77859b72352206ee587e0f77d39380f4763c63338d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000033b2e3c9fd0803ce8000000 |
      | 0x8868a55b276168fe4e9b1d77859b72352206ee587e0f77d39380f4763c63338e | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000033b2e3c9fd0803ce8000000 |
      | 0x8868a55b276168fe4e9b1d77859b72352206ee587e0f77d39380f4763c63338f | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000500698a207e00000000000000000000000000000000 |
      | 0x8868a55b276168fe4e9b1d77859b72352206ee587e0f77d39380f4763c633390 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000b8578af311353b44b14bb4480ebb4de608ec7e1b |
      | 0x8868a55b276168fe4e9b1d77859b72352206ee587e0f77d39380f4763c633392 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000d7b71d855bbacd3f11f623400bc870ab3448aff7 |
      | 0x8868a55b276168fe4e9b1d77859b72352206ee587e0f77d39380f4763c633394 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000000008e1bc9bf0400000000000000000000000000000000000 |
      | 0x8e0cc0f1f0504b4cb44a23b328568106915b169e79003737a7b094503cdbeeb0 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000000000000000000000000000000000000000012936206c1f72 |
      | 0x8e0cc0f1f0504b4cb44a23b328568106915b169e79003737a7b094503cdbeeb1 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x5745544820537461626c65636f696e7300000000000000000000000000000020 |
      | 0x8e0cc0f1f0504b4cb44a23b328568106915b169e79003737a7b094503cdbeeb2 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000000000000000000000000000000000000000000c |
      | 0x9f34118313d08abcbe5d630066a42015e9c14ddd958820a505759421525c3ade | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x100000000000000000000003e800000001400000000a05dc8112000000000000 |
      | 0x9f34118313d08abcbe5d630066a42015e9c14ddd958820a505759421525c3adf | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000033b2e3c9fd0803ce8000000 |
      | 0x9f34118313d08abcbe5d630066a42015e9c14ddd958820a505759421525c3ae0 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000033b2e3c9fd0803ce8000000 |
      | 0x9f34118313d08abcbe5d630066a42015e9c14ddd958820a505759421525c3ae1 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000698a207e00000000000000000000000000000000 |
      | 0x9f34118313d08abcbe5d630066a42015e9c14ddd958820a505759421525c3ae2 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000a31e6b433382062e8a1da41485f7b234d97c3f4d |
      | 0x9f34118313d08abcbe5d630066a42015e9c14ddd958820a505759421525c3ae4 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000000000000009adccc7af2abd356c18a4cadf2e5cc250f300e9 |
      | 0x9f34118313d08abcbe5d630066a42015e9c14ddd958820a505759421525c3ae6 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000000008e1bc9bf0400000000000000000000000000000000000 |
      | 0x9ff805b90c1892cbb0a31579cc27c582558b288e0e349f90918280cb67cda6c3 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x100000000000000000000003e800000c350000004e2003e8a512000000000000 |
      | 0x9ff805b90c1892cbb0a31579cc27c582558b288e0e349f90918280cb67cda6c4 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000033b2e3c9fd0803ce8000000 |
      | 0x9ff805b90c1892cbb0a31579cc27c582558b288e0e349f90918280cb67cda6c5 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000033b2e3c9fd0803ce8000000 |
      | 0x9ff805b90c1892cbb0a31579cc27c582558b288e0e349f90918280cb67cda6c6 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000300698a207e00000000000000000000000000000000 |
      | 0x9ff805b90c1892cbb0a31579cc27c582558b288e0e349f90918280cb67cda6c7 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000005df82810cb4b8f3e0da3c031ccc9208ee9cf9500 |
      | 0x9ff805b90c1892cbb0a31579cc27c582558b288e0e349f90918280cb67cda6c9 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000006b408d6c479c304794abc60a4693a3ad2d3c2d0d |
      | 0x9ff805b90c1892cbb0a31579cc27c582558b288e0e349f90918280cb67cda6cb | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000008ac7230489e8000000000000000000000000000000000000 |
      | 0xace1738bd21dfb38ab702aadd1277b4df729315c49e6743bfbebb5a89576504a | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x100000000000000000000003e800000c350000004e2003e8a506000000000000 |
      | 0xace1738bd21dfb38ab702aadd1277b4df729315c49e6743bfbebb5a89576504b | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000033b2e3c9fd0803ce8000000 |
      | 0xace1738bd21dfb38ab702aadd1277b4df729315c49e6743bfbebb5a89576504c | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000033b2e3c9fd0803ce8000000 |
      | 0xace1738bd21dfb38ab702aadd1277b4df729315c49e6743bfbebb5a89576504d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000200698a207e00000000000000000000000000000000 |
      | 0xace1738bd21dfb38ab702aadd1277b4df729315c49e6743bfbebb5a89576504e | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000e2283e01a667b512c340f19b499d86fbc885d5ef |
      | 0xace1738bd21dfb38ab702aadd1277b4df729315c49e6743bfbebb5a895765050 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000b951225133b5eed3d88645e4bb1360136ff70d9a |
      | 0xace1738bd21dfb38ab702aadd1277b4df729315c49e6743bfbebb5a895765052 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000098968000000000000000000000000000000000 |
      | 0xbc2f57311c21670184a5dbcdfc5939827a8f57c97f69166be8694e2ce000cebc | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000fafddbb3fc7688494971a79cc65dca3ef82079e7 |
      | 0xc082cfcdc2bfeeffb970c9772df3384f481b69fbc495624ec92a9254cc4b32f0 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000b0f70c0bd6fd87dbeb7c10dc692a2a6106817072 |

      ### 0x80e11cb895a23c901a990239e5534054c66476b5 (GovernanceV3MegaEth.PAYLOADS_CONTROLLER)

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0xa15bc60c955c405d20d9149c709e2460f1c2d9a497496a7f46004d1772c3054c | 0x00698a207d000000000002000000000000000000000000000000000000000000 | 0x00698a207d000000000003000000000000000000000000000000000000000000 |
      | 0xa15bc60c955c405d20d9149c709e2460f1c2d9a497496a7f46004d1772c3054d | 0x000000000000000000093a8000000000000069b844fe00000000000000000000 | 0x000000000000000000093a8000000000000069b844fe000000000000698a207e |

      ### 0xa31e6b433382062e8a1da41485f7b234d97c3f4d (AaveV3MegaEth.ASSETS.WETH.A_TOKEN)

      **Nonce diff**: 0 → 1

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000005 |
      | 0x0000000000000000000000000000000000000000000000000000000000000001 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0x0000000000000000000000000000000000000000000000000000000000000036 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000008e1bc9bf04000 |
      | 0x0000000000000000000000000000000000000000000000000000000000000037 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x41617665204d6567614574682057455448000000000000000000000000000022 |
      | 0x0000000000000000000000000000000000000000000000000000000000000038 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x614d656757455448000000000000000000000000000000000000000000000010 |
      | 0x0000000000000000000000000000000000000000000000000000000000000039 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000012 |
      | 0x000000000000000000000000000000000000000000000000000000000000003b | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0xe06ffb5ae9c342ea15be81d4f0109a4c670edd9ff6709b05ecdf6b1aec6b18da |
      | 0x000000000000000000000000000000000000000000000000000000000000003d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000004200000000000000000000000000000000000006 |
      | 0x00178004c8b5e6a4bdf613a65a4d1115faeef8496f92c9b852322c440ecd85b1 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000033b2e3c9fd0803ce800000000000000000000000008e1bc9bf04000 |
      | 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000000000000034ca0a24e0b7cbceb77088ae539f57ba0650fc05 |

      ### 0xad2de503b5c723371d6b38a5224a2e12e103dfb8 (AaveV3MegaEth.ASSETS.wstETH.A_TOKEN)

      **Nonce diff**: 0 → 1

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000005 |
      | 0x0000000000000000000000000000000000000000000000000000000000000001 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0x0000000000000000000000000000000000000000000000000000000000000036 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000008e1bc9bf04000 |
      | 0x0000000000000000000000000000000000000000000000000000000000000037 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x41617665204d6567614574682077737445544800000000000000000000000026 |
      | 0x0000000000000000000000000000000000000000000000000000000000000038 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x614d656777737445544800000000000000000000000000000000000000000014 |
      | 0x0000000000000000000000000000000000000000000000000000000000000039 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000012 |
      | 0x000000000000000000000000000000000000000000000000000000000000003b | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x729b2f6bdb04ae9127148d2e1c0d903f3000fd9d9024ad5d3cda0b904a5b97ee |
      | 0x000000000000000000000000000000000000000000000000000000000000003d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000601ac63637933d88285a025c685ac4e9a92a98da |
      | 0x00178004c8b5e6a4bdf613a65a4d1115faeef8496f92c9b852322c440ecd85b1 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000033b2e3c9fd0803ce800000000000000000000000008e1bc9bf04000 |
      | 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000000000000034ca0a24e0b7cbceb77088ae539f57ba0650fc05 |

      ### 0xb0f70c0bd6fd87dbeb7c10dc692a2a6106817072 (AaveV3MegaEth.ASSETS.BTCb.UNDERLYING)

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x4ad958461d38e50759ecd2d67cb1a2afbffab25bae32fd33026cf7bbf0f0da07 | 0x000000000000000000000000000000000000000000000000000000000000c350 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0x5d6747c86b1c081bb00df65b4be0a48ac12eb92eacca7bc2f5ba6afdb3b971d8 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0xb4b547208411cd7bf42e5baa224c56ba18cc430f78a68ec4195db75e9d4ab83e | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000000000000000000000000000000000000000c350 |

      ### 0xb8578af311353b44b14bb4480ebb4de608ec7e1b (AaveV3MegaEth.ASSETS.wrsETH.A_TOKEN)

      **Nonce diff**: 0 → 1

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000005 |
      | 0x0000000000000000000000000000000000000000000000000000000000000001 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0x0000000000000000000000000000000000000000000000000000000000000036 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000008e1bc9bf04000 |
      | 0x0000000000000000000000000000000000000000000000000000000000000037 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x41617665204d6567614574682077727345544800000000000000000000000026 |
      | 0x0000000000000000000000000000000000000000000000000000000000000038 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x614d656777727345544800000000000000000000000000000000000000000014 |
      | 0x0000000000000000000000000000000000000000000000000000000000000039 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000012 |
      | 0x000000000000000000000000000000000000000000000000000000000000003b | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0xa6bb8b8aa8c594122e9790d3fc797d162c20f39cf3df3fa29a5c58498277da62 |
      | 0x000000000000000000000000000000000000000000000000000000000000003d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000004fc44be15e9b6e30c1e774e2c87a21d3e8b5403f |
      | 0x00178004c8b5e6a4bdf613a65a4d1115faeef8496f92c9b852322c440ecd85b1 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000033b2e3c9fd0803ce800000000000000000000000008e1bc9bf04000 |
      | 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000000000000034ca0a24e0b7cbceb77088ae539f57ba0650fc05 |

      ### 0xb8ce59fc3717ada4c02eadf9682a9e934f625ebb (AaveV3MegaEth.ASSETS.USDT0.UNDERLYING)

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x32e08ec388bd03cb8e0fb9e71795585b8d5c1d03896c545e523e36ce4e50debd | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0xa5e17f7c4ac04daf02066e2ede19bc9b5191ba392924be2761dc2d5b9f92a203 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000989680 |
      | 0xce693b0befa09013aa348b2de6dfacddecacae2c838457c156fcf2d9e1b26771 | 0x0000000000000000000000000000000000000000000000000000000000989680 | 0x0000000000000000000000000000000000000000000000000000000000000000 |

      ### 0xb951225133b5eed3d88645e4bb1360136ff70d9a (AaveV3MegaEth.ASSETS.USDT0.V_TOKEN)

      **Nonce diff**: 0 → 1

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000005 |
      | 0x0000000000000000000000000000000000000000000000000000000000000001 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0x0000000000000000000000000000000000000000000000000000000000000035 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x75c73e22a7e9e273e671a3b0075a003558700829edae3d3df81a9fa309d2eff7 |
      | 0x0000000000000000000000000000000000000000000000000000000000000037 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000b8ce59fc3717ada4c02eadf9682a9e934f625ebb |
      | 0x000000000000000000000000000000000000000000000000000000000000003b | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000041 |
      | 0x000000000000000000000000000000000000000000000000000000000000003c | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x7661726961626c65446562744d65675553445430000000000000000000000028 |
      | 0x000000000000000000000000000000000000000000000000000000000000003d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000006 |
      | 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ff01493c22208de3a89fe9cafbdae103acc72af8 |
      | 0xbbe3212124853f8b0084a66a2d057c2966e251e132af3691db153ab65f0d1a4d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x41617665204d656761457468205661726961626c652044656274205553445430 |

      ### 0xcfc61568b91414dbf7bb1a4344c633e1ab214bc9 (AaveV3MegaEth.EMISSION_MANAGER)

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x05646d600895f9405b64cdfed29ca24d3bd29abd3062806028e8f1e75be4f147 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ac140648435d03f784879cd789130f22ef588fcd |
      | 0x0bbf805957ec48a0e680a47cd4bd7beebbcbdfb036cbe5f35a7fa9ab6fe191fa | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ac140648435d03f784879cd789130f22ef588fcd |
      | 0x154cdbb7de72e0cdbee7c196a8a50568aec4afa004286ba993d78ad915b7b842 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ac140648435d03f784879cd789130f22ef588fcd |
      | 0x273f16a71a04931653b755df37eb67b5f4614ddb14d0481764b83ebe0a9a5b81 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ac140648435d03f784879cd789130f22ef588fcd |
      | 0x39fca1986e805eba3eb484c683d38bb3b07ef9562c90ae148d9a6dbce4752ea7 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ac140648435d03f784879cd789130f22ef588fcd |
      | 0x4300a6fd716c5e6b8977560a481651e5f3aa4bb226d25e1a437043f381f5020d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ac140648435d03f784879cd789130f22ef588fcd |
      | 0x5259c47931d56d1b126a6deead2c72a9d4f2fb2984cb200d5c8c1e15198b5cb9 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ac140648435d03f784879cd789130f22ef588fcd |
      | 0x6dbba495d6cb19dbc8b749805f9afcc1821fb4f2b173623a9ae8f58f66975d4a | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ac140648435d03f784879cd789130f22ef588fcd |
      | 0xa5eb4c36c859c44cfebee6c21c783e1757bb8fd486f07b1823522dc4d1891bc1 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ac140648435d03f784879cd789130f22ef588fcd |
      | 0xad59d8b039d0a49adcf8b040c0a328357753589ae2102d254712da0d90d17318 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ac140648435d03f784879cd789130f22ef588fcd |
      | 0xb2bd4b661a40c9ccb6f5941be95deb37a4b0677572e7c460d620ba1aa7e821bf | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ac140648435d03f784879cd789130f22ef588fcd |
      | 0xce728f4767e95b5dd1ff5e19bb2d89e13a71991ed8d9f98b24edfa4741c87ceb | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ac140648435d03f784879cd789130f22ef588fcd |
      | 0xd1b7595d12b8038d6433c29d38b7d3ee22f9f1b0dbfb3a6680ed4cc0f8e9665e | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ac140648435d03f784879cd789130f22ef588fcd |
      | 0xe1ad0b1ed5dc2c7bd3c9fbb23c7d5b32b233953cbe1b27174b7f53e78b9a9877 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ac140648435d03f784879cd789130f22ef588fcd |

      ### 0xd7b71d855bbacd3f11f623400bc870ab3448aff7 (AaveV3MegaEth.ASSETS.wrsETH.V_TOKEN)

      **Nonce diff**: 0 → 1

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000005 |
      | 0x0000000000000000000000000000000000000000000000000000000000000001 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0x0000000000000000000000000000000000000000000000000000000000000035 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x2780bc7ac7dec26aab6c8e2fcfd8879e30b4d5c12b6d85249f7fcde7f43ac9ca |
      | 0x0000000000000000000000000000000000000000000000000000000000000037 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000004fc44be15e9b6e30c1e774e2c87a21d3e8b5403f |
      | 0x000000000000000000000000000000000000000000000000000000000000003b | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000043 |
      | 0x000000000000000000000000000000000000000000000000000000000000003c | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x7661726961626c65446562744d6567777273455448000000000000000000002a |
      | 0x000000000000000000000000000000000000000000000000000000000000003d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000012 |
      | 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000ff01493c22208de3a89fe9cafbdae103acc72af8 |
      | 0xbbe3212124853f8b0084a66a2d057c2966e251e132af3691db153ab65f0d1a4d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x41617665204d656761457468205661726961626c652044656274207772734554 |
      | 0xbbe3212124853f8b0084a66a2d057c2966e251e132af3691db153ab65f0d1a4e | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x4800000000000000000000000000000000000000000000000000000000000000 |

      ### 0xe2283e01a667b512c340f19b499d86fbc885d5ef (AaveV3MegaEth.ASSETS.USDT0.A_TOKEN)

      **Nonce diff**: 0 → 1

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000005 |
      | 0x0000000000000000000000000000000000000000000000000000000000000001 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0x0000000000000000000000000000000000000000000000000000000000000036 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000989680 |
      | 0x0000000000000000000000000000000000000000000000000000000000000037 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x41617665204d6567614574682055534454300000000000000000000000000024 |
      | 0x0000000000000000000000000000000000000000000000000000000000000038 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x614d656755534454300000000000000000000000000000000000000000000012 |
      | 0x0000000000000000000000000000000000000000000000000000000000000039 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000006 |
      | 0x000000000000000000000000000000000000000000000000000000000000003b | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0xca3d8725269fe463497f33ccd077c42fb66ca9482b28b8c69d0fe96d070d5021 |
      | 0x000000000000000000000000000000000000000000000000000000000000003d | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x000000000000000000000000b8ce59fc3717ada4c02eadf9682a9e934f625ebb |
      | 0x00178004c8b5e6a4bdf613a65a4d1115faeef8496f92c9b852322c440ecd85b1 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000033b2e3c9fd0803ce800000000000000000000000000000000989680 |
      | 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x00000000000000000000000034ca0a24e0b7cbceb77088ae539f57ba0650fc05 |

      ### 0xf15d31bc839a853c9068686043cec6ec5995dabb (AaveV3MegaEth.POOL_CONFIGURATOR)

      **Nonce diff**: 1 → 15

      ### 0xfafddbb3fc7688494971a79cc65dca3ef82079e7 (AaveV3MegaEth.ASSETS.USDm.UNDERLYING)

      | slot | previous value | new value |
      | --- | --- | --- |
      | 0x4ad958461d38e50759ecd2d67cb1a2afbffab25bae32fd33026cf7bbf0f0da07 | 0x0000000000000000000000000000000000000000000000008ac7230489e80000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0x5d6747c86b1c081bb00df65b4be0a48ac12eb92eacca7bc2f5ba6afdb3b971d8 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000000000000000000000 |
      | 0xc03b2437653423c049b75df3021c2d05cb14ca872ccc99833e9937382f78b9b0 | 0x0000000000000000000000000000000000000000000000000000000000000000 | 0x0000000000000000000000000000000000000000000000008ac7230489e80000 |


      ## Raw diff

      \`\`\`json
      {
        "reserves": {
          "0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57": {
            "from": null,
            "to": {
              "aToken": "0x03C99Cce547b1c2E74442b73E6f588A66D19597e",
              "aTokenName": "Aave MegaEth ezETH",
              "aTokenSymbol": "aMegezETH",
              "aTokenUnderlyingBalance": "2500000000000000",
              "borrowCap": 1,
              "borrowingEnabled": false,
              "decimals": 18,
              "id": 6,
              "interestRateStrategy": "0x5cC4f782cFe249286476A7eFfD9D7bd215768194",
              "isActive": true,
              "isFlashloanable": true,
              "isFrozen": false,
              "isPaused": false,
              "liquidationBonus": 0,
              "liquidationProtocolFee": 1000,
              "liquidationThreshold": 0,
              "ltv": 0,
              "oracle": "0xd7Da71D3acf07C604A925799B0b48E2Ec607584D",
              "oracleDecimals": 8,
              "oracleDescription": "Capped ezETH / ETH / USD",
              "oracleLatestAnswer": "228274433677",
              "reserveFactor": 2000,
              "supplyCap": 20,
              "symbol": "ezETH",
              "underlying": "0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57",
              "usageAsCollateralEnabled": false,
              "variableDebtToken": "0x1505f48Bd4db0fF8B28817D2C0Fb95Abcb8eEbbc",
              "variableDebtTokenName": "Aave MegaEth Variable Debt ezETH",
              "variableDebtTokenSymbol": "variableDebtMegezETH",
              "virtualBalance": "2500000000000000"
            }
          },
          "0x4200000000000000000000000000000000000006": {
            "from": null,
            "to": {
              "aToken": "0xa31E6b433382062e8A1dA41485f7b234D97c3f4d",
              "aTokenName": "Aave MegaEth WETH",
              "aTokenSymbol": "aMegWETH",
              "aTokenUnderlyingBalance": "2500000000000000",
              "borrowCap": 10,
              "borrowingEnabled": false,
              "decimals": 18,
              "id": 0,
              "interestRateStrategy": "0x5cC4f782cFe249286476A7eFfD9D7bd215768194",
              "isActive": true,
              "isFlashloanable": true,
              "isFrozen": false,
              "isPaused": false,
              "liquidationBonus": 0,
              "liquidationProtocolFee": 1000,
              "liquidationThreshold": 0,
              "ltv": 0,
              "oracle": "0xcA4e254D95637DE95E2a2F79244b03380d697feD",
              "oracleDecimals": 8,
              "oracleDescription": "ETH / USD",
              "oracleLatestAnswer": "213050418800",
              "reserveFactor": 1500,
              "supplyCap": 20,
              "symbol": "WETH",
              "underlying": "0x4200000000000000000000000000000000000006",
              "usageAsCollateralEnabled": false,
              "variableDebtToken": "0x09ADCCC7AF2aBD356c18A4CadF2e5cC250f300E9",
              "variableDebtTokenName": "Aave MegaEth Variable Debt WETH",
              "variableDebtTokenSymbol": "variableDebtMegWETH",
              "virtualBalance": "2500000000000000"
            }
          },
          "0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F": {
            "from": null,
            "to": {
              "aToken": "0xb8578af311353b44B14bb4480EBB4DE608EC7e1B",
              "aTokenName": "Aave MegaEth wrsETH",
              "aTokenSymbol": "aMegwrsETH",
              "aTokenUnderlyingBalance": "2500000000000000",
              "borrowCap": 1,
              "borrowingEnabled": false,
              "decimals": 18,
              "id": 5,
              "interestRateStrategy": "0x5cC4f782cFe249286476A7eFfD9D7bd215768194",
              "isActive": true,
              "isFlashloanable": true,
              "isFrozen": false,
              "isPaused": false,
              "liquidationBonus": 0,
              "liquidationProtocolFee": 1000,
              "liquidationThreshold": 0,
              "ltv": 0,
              "oracle": "0x6356b92Bc636CCe722e0F53DDc24a86baE64216E",
              "oracleDecimals": 8,
              "oracleDescription": "Capped wrsETH / ETH / USD",
              "oracleLatestAnswer": "226821838195",
              "reserveFactor": 2000,
              "supplyCap": 20,
              "symbol": "wrsETH",
              "underlying": "0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F",
              "usageAsCollateralEnabled": false,
              "variableDebtToken": "0xd7B71D855bBAcd3f11F623400bc870AB3448AfF7",
              "variableDebtTokenName": "Aave MegaEth Variable Debt wrsETH",
              "variableDebtTokenSymbol": "variableDebtMegwrsETH",
              "virtualBalance": "2500000000000000"
            }
          },
          "0x601aC63637933D88285A025C685AC4e9a92a98dA": {
            "from": null,
            "to": {
              "aToken": "0xaD2de503b5c723371d6B38A5224A2E12E103DfB8",
              "aTokenName": "Aave MegaEth wstETH",
              "aTokenSymbol": "aMegwstETH",
              "aTokenUnderlyingBalance": "2500000000000000",
              "borrowCap": 1,
              "borrowingEnabled": false,
              "decimals": 18,
              "id": 4,
              "interestRateStrategy": "0x5cC4f782cFe249286476A7eFfD9D7bd215768194",
              "isActive": true,
              "isFlashloanable": true,
              "isFrozen": false,
              "isPaused": false,
              "liquidationBonus": 0,
              "liquidationProtocolFee": 1000,
              "liquidationThreshold": 0,
              "ltv": 0,
              "oracle": "0x376397e34eA968e79DC6F629E6210ba25311a3ce",
              "oracleDecimals": 8,
              "oracleDescription": "Capped wstETH / stETH(ETH) / USD",
              "oracleLatestAnswer": "261317687457",
              "reserveFactor": 2000,
              "supplyCap": 20,
              "symbol": "wstETH",
              "underlying": "0x601aC63637933D88285A025C685AC4e9a92a98dA",
              "usageAsCollateralEnabled": false,
              "variableDebtToken": "0x259A9Cd7628f6D15ef384887dd90bb7A0283fEf9",
              "variableDebtTokenName": "Aave MegaEth Variable Debt wstETH",
              "variableDebtTokenSymbol": "variableDebtMegwstETH",
              "virtualBalance": "2500000000000000"
            }
          },
          "0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072": {
            "from": null,
            "to": {
              "aToken": "0x0889d59eA7178ee5B71DA01949a5cB42aaFBe337",
              "aTokenName": "Aave MegaEth BTCb",
              "aTokenSymbol": "aMegBTCb",
              "aTokenUnderlyingBalance": "50000",
              "borrowCap": 1,
              "borrowingEnabled": false,
              "decimals": 8,
              "id": 1,
              "interestRateStrategy": "0x5cC4f782cFe249286476A7eFfD9D7bd215768194",
              "isActive": true,
              "isFlashloanable": true,
              "isFrozen": false,
              "isPaused": false,
              "liquidationBonus": 0,
              "liquidationProtocolFee": 1000,
              "liquidationThreshold": 0,
              "ltv": 0,
              "oracle": "0xc6E3007B597f6F5a6330d43053D1EF73cCbbE721",
              "oracleDecimals": 8,
              "oracleDescription": "BTC / USD",
              "oracleLatestAnswer": "7081589948000",
              "reserveFactor": 2000,
              "supplyCap": 2,
              "symbol": "BTC.b",
              "underlying": "0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072",
              "usageAsCollateralEnabled": false,
              "variableDebtToken": "0x15B550784928C5b1A93849CA5d6caA18B2545B6d",
              "variableDebtTokenName": "Aave MegaEth Variable Debt BTCb",
              "variableDebtTokenSymbol": "variableDebtMegBTCb",
              "virtualBalance": "50000"
            }
          },
          "0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb": {
            "from": null,
            "to": {
              "aToken": "0xE2283E01a667b512c340f19B499d86fbc885D5Ef",
              "aTokenName": "Aave MegaEth USDT0",
              "aTokenSymbol": "aMegUSDT0",
              "aTokenUnderlyingBalance": "10000000",
              "borrowCap": 20000,
              "borrowingEnabled": true,
              "decimals": 6,
              "id": 2,
              "interestRateStrategy": "0x5cC4f782cFe249286476A7eFfD9D7bd215768194",
              "isActive": true,
              "isFlashloanable": true,
              "isFrozen": false,
              "isPaused": false,
              "liquidationBonus": 0,
              "liquidationProtocolFee": 1000,
              "liquidationThreshold": 0,
              "ltv": 0,
              "oracle": "0xAe95ff42e16468AB1DfD405c9533C9b67d87d66A",
              "oracleDecimals": 8,
              "oracleDescription": "Capped USDT/USD",
              "oracleLatestAnswer": "99931000",
              "reserveFactor": 1000,
              "supplyCap": 50000,
              "symbol": "USDT0",
              "underlying": "0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb",
              "usageAsCollateralEnabled": false,
              "variableDebtToken": "0xB951225133b5eed3D88645E4Bb1360136FF70D9a",
              "variableDebtTokenName": "Aave MegaEth Variable Debt USDT0",
              "variableDebtTokenSymbol": "variableDebtMegUSDT0",
              "virtualBalance": "10000000"
            }
          },
          "0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7": {
            "from": null,
            "to": {
              "aToken": "0x5dF82810CB4B8f3e0Da3c031cCc9208ee9cF9500",
              "aTokenName": "Aave MegaEth USDm",
              "aTokenSymbol": "aMegUSDm",
              "aTokenUnderlyingBalance": "10000000000000000000",
              "borrowCap": 20000,
              "borrowingEnabled": true,
              "decimals": 18,
              "id": 3,
              "interestRateStrategy": "0x5cC4f782cFe249286476A7eFfD9D7bd215768194",
              "isActive": true,
              "isFlashloanable": true,
              "isFrozen": false,
              "isPaused": false,
              "liquidationBonus": 0,
              "liquidationProtocolFee": 1000,
              "liquidationThreshold": 0,
              "ltv": 0,
              "oracle": "0xe5448B8318493c6e3F72E21e8BDB8242d3299FB5",
              "oracleDecimals": 8,
              "oracleDescription": "ONE USD",
              "oracleLatestAnswer": "100000000",
              "reserveFactor": 1000,
              "supplyCap": 50000,
              "symbol": "USDm",
              "underlying": "0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7",
              "usageAsCollateralEnabled": false,
              "variableDebtToken": "0x6B408d6c479C304794abC60a4693A3AD2D3c2D0D",
              "variableDebtTokenName": "Aave MegaEth Variable Debt USDm",
              "variableDebtTokenSymbol": "variableDebtMegUSDm",
              "virtualBalance": "10000000000000000000"
            }
          }
        },
        "strategies": {
          "0x09601A65e7de7BC8A19813D263dD9E98bFdC3c57": {
            "from": null,
            "to": {
              "address": "0x5cC4f782cFe249286476A7eFfD9D7bd215768194",
              "baseVariableBorrowRate": "0",
              "maxVariableBorrowRate": "250000000000000000000000000",
              "optimalUsageRatio": "900000000000000000000000000",
              "variableRateSlope1": "50000000000000000000000000",
              "variableRateSlope2": "200000000000000000000000000"
            }
          },
          "0x4200000000000000000000000000000000000006": {
            "from": null,
            "to": {
              "address": "0x5cC4f782cFe249286476A7eFfD9D7bd215768194",
              "baseVariableBorrowRate": "0",
              "maxVariableBorrowRate": "105000000000000000000000000",
              "optimalUsageRatio": "900000000000000000000000000",
              "variableRateSlope1": "25000000000000000000000000",
              "variableRateSlope2": "80000000000000000000000000"
            }
          },
          "0x4Fc44BE15e9B6E30C1E774E2C87A21D3E8b5403F": {
            "from": null,
            "to": {
              "address": "0x5cC4f782cFe249286476A7eFfD9D7bd215768194",
              "baseVariableBorrowRate": "0",
              "maxVariableBorrowRate": "250000000000000000000000000",
              "optimalUsageRatio": "900000000000000000000000000",
              "variableRateSlope1": "50000000000000000000000000",
              "variableRateSlope2": "200000000000000000000000000"
            }
          },
          "0x601aC63637933D88285A025C685AC4e9a92a98dA": {
            "from": null,
            "to": {
              "address": "0x5cC4f782cFe249286476A7eFfD9D7bd215768194",
              "baseVariableBorrowRate": "0",
              "maxVariableBorrowRate": "250000000000000000000000000",
              "optimalUsageRatio": "900000000000000000000000000",
              "variableRateSlope1": "50000000000000000000000000",
              "variableRateSlope2": "200000000000000000000000000"
            }
          },
          "0xB0F70C0bD6FD87dbEb7C10dC692a2a6106817072": {
            "from": null,
            "to": {
              "address": "0x5cC4f782cFe249286476A7eFfD9D7bd215768194",
              "baseVariableBorrowRate": "0",
              "maxVariableBorrowRate": "250000000000000000000000000",
              "optimalUsageRatio": "900000000000000000000000000",
              "variableRateSlope1": "50000000000000000000000000",
              "variableRateSlope2": "200000000000000000000000000"
            }
          },
          "0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb": {
            "from": null,
            "to": {
              "address": "0x5cC4f782cFe249286476A7eFfD9D7bd215768194",
              "baseVariableBorrowRate": "0",
              "maxVariableBorrowRate": "150000000000000000000000000",
              "optimalUsageRatio": "900000000000000000000000000",
              "variableRateSlope1": "50000000000000000000000000",
              "variableRateSlope2": "100000000000000000000000000"
            }
          },
          "0xFAfDdbb3FC7688494971a79cc65DCa3EF82079E7": {
            "from": null,
            "to": {
              "address": "0x5cC4f782cFe249286476A7eFfD9D7bd215768194",
              "baseVariableBorrowRate": "0",
              "maxVariableBorrowRate": "150000000000000000000000000",
              "optimalUsageRatio": "900000000000000000000000000",
              "variableRateSlope1": "50000000000000000000000000",
              "variableRateSlope2": "100000000000000000000000000"
            }
          }
        },
        "eModes": {
          "1": {
            "from": null,
            "to": {
              "borrowableBitmap": "12",
              "collateralBitmap": "1",
              "eModeCategory": 1,
              "isolated": false,
              "label": "WETH Stablecoins",
              "liquidationBonus": 10550,
              "liquidationThreshold": 8300,
              "ltv": 8050
            }
          },
          "2": {
            "from": null,
            "to": {
              "borrowableBitmap": "12",
              "collateralBitmap": "2",
              "eModeCategory": 2,
              "isolated": false,
              "label": "BTCb Stablecoins",
              "liquidationBonus": 10650,
              "liquidationThreshold": 7500,
              "ltv": 7000
            }
          },
          "3": {
            "from": null,
            "to": {
              "borrowableBitmap": "12",
              "collateralBitmap": "16",
              "eModeCategory": 3,
              "isolated": false,
              "label": "wstETH Stablecoins",
              "liquidationBonus": 10650,
              "liquidationThreshold": 7900,
              "ltv": 7500
            }
          },
          "4": {
            "from": null,
            "to": {
              "borrowableBitmap": "1",
              "collateralBitmap": "16",
              "eModeCategory": 4,
              "isolated": false,
              "label": "wstETH Correlated",
              "liquidationBonus": 10100,
              "liquidationThreshold": 9600,
              "ltv": 9400
            }
          },
          "5": {
            "from": null,
            "to": {
              "borrowableBitmap": "1",
              "collateralBitmap": "32",
              "eModeCategory": 5,
              "isolated": false,
              "label": "wrsETH Correlated",
              "liquidationBonus": 10100,
              "liquidationThreshold": 9500,
              "ltv": 9300
            }
          },
          "6": {
            "from": null,
            "to": {
              "borrowableBitmap": "1",
              "collateralBitmap": "64",
              "eModeCategory": 6,
              "isolated": false,
              "label": "ezETH Correlated",
              "liquidationBonus": 10100,
              "liquidationThreshold": 9500,
              "ltv": 9300
            }
          }
        }
      }
      \`\`\`
      "
    `);
  });
});

// Topic hashes for IAgentConfigurator events (keccak256 of signature)
const AGENT_REGISTERED = '0x0d063c6022bff16d09991a9f91882ffa112f5fb2529136f65eb4c77bbd047e43';
const AGENT_ADDRESS_SET = '0x49ae5a2f9400fc9a6874ec8e69cf4dcb82883d824c93388271dca846098e8bfe';
const AGENT_ADMIN_SET = '0xd61d2421c5bb057269066046ce93b137bb1df44332310530dec71fca964485b4';
const AGENT_ENABLED_SET = '0x2d687e7e18d7d5e9fccf01f905bb15b7a6521a83eea31080b430fe99a82c3d82';
const AGENT_PERMISSIONED_STATUS_SET =
  '0xfb39cc5d87e3067ba835813b35ed2181005ece073d76c7cbbdb4779b7a6446ed';
const MARKETS_FROM_AGENT_ENABLED =
  '0x50cdda6e37491918e4a5f7941910c68aa643a311610f9dd213f6d2955a246c0a';
const EXPIRATION_PERIOD_SET = '0x6a8e901a014ecaeac1bf64b55f5cf50d9988250d9f33a56f9b694971592ade43';
const MINIMUM_DELAY_SET = '0x272ec2b5975364e003ffa08930bbafc77472bc7fc2c2b078bf9a09997de6632f';
const AGENT_CONTEXT_SET = '0x62628638a1817b830bc3c14382a2f4df99a461cee4408e978bb6aaaab6a1b036';
const ALLOWED_MARKET_ADDED = '0x2fc0d54cb5ab2406eb24b175bf09b6fff1268acd21ac14c7e3422146a60bb37e';
const ALLOWED_MARKET_REMOVED = '0x65bb60f6360137104c7b1d036ac5e53273c9da5662306bae223c1f8942a01bcd';
const RESTRICTED_MARKET_ADDED =
  '0xa32f8d38bd6f79b28a99f671eafa0d6c7d9ed79a92c6fbf9433124f335b39b84';
const RESTRICTED_MARKET_REMOVED =
  '0x9fdc8893bd7bb12c1431f72399b7caf70867c7c68b1da755533287dd68c4f1dc';
const PERMISSIONED_SENDER_ADDED =
  '0x0040935b7c4188ff3d4b804d38d3008c9cd5fb141b3b3453904a76cfae835d54';
const PERMISSIONED_SENDER_REMOVED =
  '0xefd1a368b568dd579ddf460ad65587bdc6ed7797375b82f559c40901f1f3ad36';
const MAX_BATCH_SIZE_SET = '0x41122ae347d086d4eca255208d465d964ae84c71bc0dd28e1d2be5861d966e0b';
const UPDATE_INJECTED = '0x3b5f9b036a0fa1bd3e6bda204322458c0667dcc37bbcc038d0903e57e8a058be';

// Padded values reused across tests
const AGENT_ID_0 = '0x0000000000000000000000000000000000000000000000000000000000000000';
const AGENT_ID_1 = '0x0000000000000000000000000000000000000000000000000000000000000001';
const RISK_ORACLE = '0x0000000000000000000000002e4d168044b4532b4182dc00434498082e13e0bf';
const AGENT_ADDRESS = '0x000000000000000000000000a2430ab7ac492d70c2bd4ea83feaf6f8af3e165c';
const ADMIN_ADDRESS = '0x0000000000000000000000001df462e2712496373a347f8ad10802a5e95f053d';
const MARKET_ADDRESS = '0x0000000000000000000000004200000000000000000000000000000000000006';
const SENDER_ADDRESS = '0x000000000000000000000000050e8fc96dd6c1ba971e3633c0b340680043661e';
const BOOL_TRUE = '0x0000000000000000000000000000000000000000000000000000000000000001';
const BOOL_FALSE = '0x0000000000000000000000000000000000000000000000000000000000000000';
const VALUE_1000 = '0x00000000000000000000000000000000000000000000000000000000000003e8';
const VALUE_255 = '0x00000000000000000000000000000000000000000000000000000000000000ff';
const UPDATE_TYPE_HASH = '0xa2a23724fc9bbd60f7d28de9b7010ef0fc522d17af97a644153b859501877e51';
const CONTEXT_HASH = '0x20fb6752da6295cc7038ee3d686e0cc48f953d7463d6801aa3902ce2e84811f0';

const AGENT_HUB = '0x17781Ba226b359e5C1E1ee5ac9E28Ec5b84fd039';
// Ink chain id
const INK_CHAIN_ID = 57073;

describe('renderLogsSection - IAgentConfigurator events', () => {
  it('decodes AgentRegistered', async () => {
    const result = await renderLogsSection(
      [
        {
          emitter: AGENT_HUB,
          topics: [AGENT_REGISTERED, AGENT_ID_0, RISK_ORACLE, UPDATE_TYPE_HASH],
          data: '0x',
        },
      ],
      INK_CHAIN_ID
    );
    expect(result).toContain('AgentRegistered(');
    expect(result).not.toContain('topics:');
  });

  it('decodes AgentAddressSet', async () => {
    const result = await renderLogsSection(
      [{ emitter: AGENT_HUB, topics: [AGENT_ADDRESS_SET, AGENT_ID_0, AGENT_ADDRESS], data: '0x' }],
      INK_CHAIN_ID
    );
    expect(result).toContain('AgentAddressSet(');
    expect(result).not.toContain('topics:');
  });

  it('decodes AgentAdminSet', async () => {
    const result = await renderLogsSection(
      [{ emitter: AGENT_HUB, topics: [AGENT_ADMIN_SET, AGENT_ID_0, ADMIN_ADDRESS], data: '0x' }],
      INK_CHAIN_ID
    );
    expect(result).toContain('AgentAdminSet(');
    expect(result).not.toContain('topics:');
  });

  it('decodes AgentEnabledSet', async () => {
    const result = await renderLogsSection(
      [{ emitter: AGENT_HUB, topics: [AGENT_ENABLED_SET, AGENT_ID_0, BOOL_TRUE], data: '0x' }],
      INK_CHAIN_ID
    );
    expect(result).toContain('AgentEnabledSet(');
    expect(result).not.toContain('topics:');
  });

  it('decodes AgentPermissionedStatusSet', async () => {
    const result = await renderLogsSection(
      [
        {
          emitter: AGENT_HUB,
          topics: [AGENT_PERMISSIONED_STATUS_SET, AGENT_ID_0, BOOL_FALSE],
          data: '0x',
        },
      ],
      INK_CHAIN_ID
    );
    expect(result).toContain('AgentPermissionedStatusSet(');
    expect(result).not.toContain('topics:');
  });

  it('decodes MarketsFromAgentEnabled', async () => {
    const result = await renderLogsSection(
      [
        {
          emitter: AGENT_HUB,
          topics: [MARKETS_FROM_AGENT_ENABLED, AGENT_ID_0, BOOL_TRUE],
          data: '0x',
        },
      ],
      INK_CHAIN_ID
    );
    expect(result).toContain('MarketsFromAgentEnabled(');
    expect(result).not.toContain('topics:');
  });

  it('decodes ExpirationPeriodSet', async () => {
    const result = await renderLogsSection(
      [
        {
          emitter: AGENT_HUB,
          topics: [EXPIRATION_PERIOD_SET, AGENT_ID_0, VALUE_1000],
          data: '0x',
        },
      ],
      INK_CHAIN_ID
    );
    expect(result).toContain('ExpirationPeriodSet(');
    expect(result).not.toContain('topics:');
  });

  it('decodes MinimumDelaySet', async () => {
    const result = await renderLogsSection(
      [{ emitter: AGENT_HUB, topics: [MINIMUM_DELAY_SET, AGENT_ID_0, VALUE_1000], data: '0x' }],
      INK_CHAIN_ID
    );
    expect(result).toContain('MinimumDelaySet(');
    expect(result).not.toContain('topics:');
  });

  it('decodes AgentContextSet', async () => {
    const result = await renderLogsSection(
      [{ emitter: AGENT_HUB, topics: [AGENT_CONTEXT_SET, AGENT_ID_0, CONTEXT_HASH], data: '0x' }],
      INK_CHAIN_ID
    );
    expect(result).toContain('AgentContextSet(');
    expect(result).not.toContain('topics:');
  });

  it('decodes AllowedMarketAdded', async () => {
    const result = await renderLogsSection(
      [
        {
          emitter: AGENT_HUB,
          topics: [ALLOWED_MARKET_ADDED, AGENT_ID_0, MARKET_ADDRESS],
          data: '0x',
        },
      ],
      INK_CHAIN_ID
    );
    expect(result).toContain('AllowedMarketAdded(');
    expect(result).not.toContain('topics:');
  });

  it('decodes AllowedMarketRemoved', async () => {
    const result = await renderLogsSection(
      [
        {
          emitter: AGENT_HUB,
          topics: [ALLOWED_MARKET_REMOVED, AGENT_ID_0, MARKET_ADDRESS],
          data: '0x',
        },
      ],
      INK_CHAIN_ID
    );
    expect(result).toContain('AllowedMarketRemoved(');
    expect(result).not.toContain('topics:');
  });

  it('decodes RestrictedMarketAdded', async () => {
    const result = await renderLogsSection(
      [
        {
          emitter: AGENT_HUB,
          topics: [RESTRICTED_MARKET_ADDED, AGENT_ID_0, MARKET_ADDRESS],
          data: '0x',
        },
      ],
      INK_CHAIN_ID
    );
    expect(result).toContain('RestrictedMarketAdded(');
    expect(result).not.toContain('topics:');
  });

  it('decodes RestrictedMarketRemoved', async () => {
    const result = await renderLogsSection(
      [
        {
          emitter: AGENT_HUB,
          topics: [RESTRICTED_MARKET_REMOVED, AGENT_ID_0, MARKET_ADDRESS],
          data: '0x',
        },
      ],
      INK_CHAIN_ID
    );
    expect(result).toContain('RestrictedMarketRemoved(');
    expect(result).not.toContain('topics:');
  });

  it('decodes PermissionedSenderAdded', async () => {
    const result = await renderLogsSection(
      [
        {
          emitter: AGENT_HUB,
          topics: [PERMISSIONED_SENDER_ADDED, AGENT_ID_0, SENDER_ADDRESS],
          data: '0x',
        },
      ],
      INK_CHAIN_ID
    );
    expect(result).toContain('PermissionedSenderAdded(');
    expect(result).not.toContain('topics:');
  });

  it('decodes PermissionedSenderRemoved', async () => {
    const result = await renderLogsSection(
      [
        {
          emitter: AGENT_HUB,
          topics: [PERMISSIONED_SENDER_REMOVED, AGENT_ID_0, SENDER_ADDRESS],
          data: '0x',
        },
      ],
      INK_CHAIN_ID
    );
    expect(result).toContain('PermissionedSenderRemoved(');
    expect(result).not.toContain('topics:');
  });

  it('decodes MaxBatchSizeSet', async () => {
    const result = await renderLogsSection(
      [{ emitter: AGENT_HUB, topics: [MAX_BATCH_SIZE_SET, VALUE_255], data: '0x' }],
      INK_CHAIN_ID
    );
    expect(result).toContain('MaxBatchSizeSet(');
    expect(result).not.toContain('topics:');
  });

  it('decodes UpdateInjected', async () => {
    const result = await renderLogsSection(
      [
        {
          emitter: AGENT_HUB,
          topics: [UPDATE_INJECTED, AGENT_ID_1, MARKET_ADDRESS, UPDATE_TYPE_HASH],
          data:
            '0x' +
            '0000000000000000000000000000000000000000000000000000000000000001' + // updateId
            '0000000000000000000000000000000000000000000000000000000000000040' + // offset for newValue bytes
            '0000000000000000000000000000000000000000000000000000000000000004' + // length of newValue
            '0000000000000000000000000000000000000000000000000000000000000000', // newValue padded
        },
      ],
      INK_CHAIN_ID
    );
    expect(result).toContain('UpdateInjected(');
    expect(result).not.toContain('topics:');
  });

  it('decodes all agent hub events in a single batch', async () => {
    const logs = [
      {
        emitter: AGENT_HUB,
        topics: [AGENT_REGISTERED, AGENT_ID_0, RISK_ORACLE, UPDATE_TYPE_HASH],
        data: '0x',
      },
      { emitter: AGENT_HUB, topics: [AGENT_ADDRESS_SET, AGENT_ID_0, AGENT_ADDRESS], data: '0x' },
      { emitter: AGENT_HUB, topics: [AGENT_ADMIN_SET, AGENT_ID_0, ADMIN_ADDRESS], data: '0x' },
      { emitter: AGENT_HUB, topics: [AGENT_ENABLED_SET, AGENT_ID_0, BOOL_TRUE], data: '0x' },
      {
        emitter: AGENT_HUB,
        topics: [AGENT_PERMISSIONED_STATUS_SET, AGENT_ID_0, BOOL_FALSE],
        data: '0x',
      },
      {
        emitter: AGENT_HUB,
        topics: [MARKETS_FROM_AGENT_ENABLED, AGENT_ID_0, BOOL_TRUE],
        data: '0x',
      },
      { emitter: AGENT_HUB, topics: [EXPIRATION_PERIOD_SET, AGENT_ID_0, VALUE_1000], data: '0x' },
      { emitter: AGENT_HUB, topics: [MINIMUM_DELAY_SET, AGENT_ID_0, VALUE_1000], data: '0x' },
      { emitter: AGENT_HUB, topics: [AGENT_CONTEXT_SET, AGENT_ID_0, CONTEXT_HASH], data: '0x' },
      {
        emitter: AGENT_HUB,
        topics: [ALLOWED_MARKET_ADDED, AGENT_ID_0, MARKET_ADDRESS],
        data: '0x',
      },
    ];
    const result = await renderLogsSection(logs, INK_CHAIN_ID);
    expect(result).toContain('AgentRegistered(');
    expect(result).toContain('AgentAddressSet(');
    expect(result).toContain('AgentAdminSet(');
    expect(result).toContain('AgentEnabledSet(');
    expect(result).toContain('AgentPermissionedStatusSet(');
    expect(result).toContain('MarketsFromAgentEnabled(');
    expect(result).toContain('ExpirationPeriodSet(');
    expect(result).toContain('MinimumDelaySet(');
    expect(result).toContain('AgentContextSet(');
    expect(result).toContain('AllowedMarketAdded(');
    expect(result).not.toContain('topics:');
  });
});

const DEFAULT_RANGE_CONFIG_SET =
  '0xd277e912eff2e23b18786458bede5c399d8f47442262dc054ddf0f6462b5afaf';
const MARKET_RANGE_CONFIG_SET =
  '0x4666070bf03e7e4884898dfcc3348243da2fda61acc197ce66d0a3da1b60d793';

const RANGE_VALIDATION_MODULE = '0xd24790E75799968CE3feD6E27285baD0a26e7e36';
const AGENT_HUB_PADDED = '0x00000000000000000000000017781ba226b359e5c1e1ee5ac9e28ec5b84fd039';
// ABI-encoded RangeConfig(maxIncrease=3000, maxDecrease=3000, isIncreaseRelative=false, isDecreaseRelative=false)
const RANGE_CONFIG_DATA =
  '0x' +
  '0000000000000000000000000000000000000000000000000000000000000bb8' + // maxIncrease = 3000
  '0000000000000000000000000000000000000000000000000000000000000bb8' + // maxDecrease = 3000
  '0000000000000000000000000000000000000000000000000000000000000000' + // isIncreaseRelative = false
  '0000000000000000000000000000000000000000000000000000000000000000'; // isDecreaseRelative = false

// ABI-encoded (string updateType, RangeConfig config) for MarketRangeConfigSet
// RangeConfig is a static tuple, so its fields are encoded inline in the head.
// Head: [offset_to_string(5*32=160), maxIncrease, maxDecrease, isIncreaseRelative, isDecreaseRelative]
// Tail: [string_length, string_data]
const MARKET_RANGE_CONFIG_DATA =
  '0x' +
  '00000000000000000000000000000000000000000000000000000000000000a0' + // offset to string = 5*32 = 160
  '0000000000000000000000000000000000000000000000000000000000000bb8' + // maxIncrease = 3000
  '0000000000000000000000000000000000000000000000000000000000000bb8' + // maxDecrease = 3000
  '0000000000000000000000000000000000000000000000000000000000000000' + // isIncreaseRelative = false
  '0000000000000000000000000000000000000000000000000000000000000000' + // isDecreaseRelative = false
  '0000000000000000000000000000000000000000000000000000000000000012' + // length of "RateStrategyUpdate" = 18
  '5261746553747261746567795570646174650000000000000000000000000000'; // "RateStrategyUpdate" padded

describe('renderLogsSection - IRangeValidationModule events', () => {
  it('decodes DefaultRangeConfigSet', async () => {
    const result = await renderLogsSection(
      [
        {
          emitter: RANGE_VALIDATION_MODULE,
          topics: [DEFAULT_RANGE_CONFIG_SET, AGENT_HUB_PADDED, AGENT_ID_0, UPDATE_TYPE_HASH],
          data: RANGE_CONFIG_DATA,
        },
      ],
      INK_CHAIN_ID
    );
    expect(result).toContain('DefaultRangeConfigSet(');
    expect(result).not.toContain('topics:');
  });

  it('decodes MarketRangeConfigSet', async () => {
    const result = await renderLogsSection(
      [
        {
          emitter: RANGE_VALIDATION_MODULE,
          topics: [MARKET_RANGE_CONFIG_SET, AGENT_HUB_PADDED, AGENT_ID_0, MARKET_ADDRESS],
          data: MARKET_RANGE_CONFIG_DATA,
        },
      ],
      INK_CHAIN_ID
    );
    expect(result).toContain('MarketRangeConfigSet(');
    expect(result).not.toContain('topics:');
  });
});

// GHO CCIP bridge and token pool logs of the governance payload that bridges 50M GHO to Monad
// chainId 1, a subset of the tx logs, in receipt order
const GHO_BRIDGE_SEND_LOGS = [
  // https://etherscan.io/tx/0x54cc456c9c7909bfe342a2b6ef4a3c924f439b131f3d92da0d1181a527e838d3#eventlog#187
  {
    emitter: '0x7f2f96fcdc3a29be75938d2ac3d92e7006919fe6',
    topics: [
      '0x57d9847e0596b610ccc2eabf5e53f8fb209e821c0da68a9a0f4da3f00a2959ed',
      '0x00000000000000000000000000000000000000000000000075b59c77f9926079',
    ],
    data: '0x0000000000000000000000000000000000000000000000000000000000000060000000000000000000000000000000000000000000000000000000000006ddd000000000000000000000000000000000000000000000000000000000000000a0000000000000000000000000000000000000000000000000000000000000002000000000000000000000000016a6d0fd02d4dab40fee3014faa05b39d083f4ee0000000000000000000000000000000000000000000000000000000000000000',
  },
  // https://etherscan.io/tx/0x54cc456c9c7909bfe342a2b6ef4a3c924f439b131f3d92da0d1181a527e838d3#eventlog#193
  {
    emitter: '0x06179f7c1be40863405f374e7f5f8806c728660a',
    topics: ['0x1871cdf8010e63f2eb8384381a68dfa7416dc571a5517e66e88b2d2d0c0a690a'],
    data: '0x000000000000000000000000000000000000000000295be96e64066972000000',
  },
  // https://etherscan.io/tx/0x54cc456c9c7909bfe342a2b6ef4a3c924f439b131f3d92da0d1181a527e838d3#eventlog#194
  {
    emitter: '0x06179f7c1be40863405f374e7f5f8806c728660a',
    topics: [
      '0x9f1ec8c880f76798e7b793325d625e9b60e4082a553c98f42b6cda368dd60008',
      '0x000000000000000000000000913814782144864e523c3fdb78e3ca25d2c2aeca',
    ],
    data: '0x000000000000000000000000000000000000000000295be96e64066972000000',
  },
  // https://etherscan.io/tx/0x54cc456c9c7909bfe342a2b6ef4a3c924f439b131f3d92da0d1181a527e838d3#eventlog#196
  {
    emitter: '0x7f2f96fcdc3a29be75938d2ac3d92e7006919fe6',
    topics: [
      '0x4e2d500e0cd498669ca4851f0d0f21bbbccb646874595b4c03bf0571fa568cc9',
      '0x4005acc7127f868ce6655ac17156fc9ea7ecd7709ec04751ac1e3748af659b04',
      '0x00000000000000000000000000000000000000000000000075b59c77f9926079',
      '0x0000000000000000000000005300a1a15135ea4dc7ad5a167152c01efc9b192a',
    ],
    data: '0x000000000000000000000000000000000000000000295be96e64066972000000',
  },
  // https://etherscan.io/tx/0x54cc456c9c7909bfe342a2b6ef4a3c924f439b131f3d92da0d1181a527e838d3#eventlog#197
  {
    emitter: '0x06179f7c1be40863405f374e7f5f8806c728660a',
    topics: ['0x9ea3374b67bf275e6bb9c8ae68f9cae023e1c528b4b27e092f0bb209d3531c19'],
    data: '0x00000000000000000000000000000000000000000000000000000000000000010000000000000000000000000000000000000000000422ca8b0a00a42500000000000000000000000000000000000000000000000000003635c9adc5dea00000',
  },
  // https://etherscan.io/tx/0x54cc456c9c7909bfe342a2b6ef4a3c924f439b131f3d92da0d1181a527e838d3#eventlog#198
  {
    emitter: '0x06179f7c1be40863405f374e7f5f8806c728660a',
    topics: ['0x9ea3374b67bf275e6bb9c8ae68f9cae023e1c528b4b27e092f0bb209d3531c19'],
    data: '0x00000000000000000000000000000000000000000000000000000000000000010000000000000000000000000000000000000000000422ca8b0a00a42500000000000000000000000000000000000000000000000000003635c9adc5dea00000',
  },
  // https://etherscan.io/tx/0x54cc456c9c7909bfe342a2b6ef4a3c924f439b131f3d92da0d1181a527e838d3#eventlog#199
  {
    emitter: '0x06179f7c1be40863405f374e7f5f8806c728660a',
    topics: ['0x0350d63aa5f270e01729d00d627eeb8f3429772b1818c016c66a588a864f912b'],
    data: '0x00000000000000000000000000000000000000000000000075b59c77f992607900000000000000000000000000000000000000000000000000000000000000010000000000000000000000000000000000000000000422ca8b0a00a42500000000000000000000000000000000000000000000000000003635c9adc5dea0000000000000000000000000000000000000000000000000000000000000000000010000000000000000000000000000000000000000000422ca8b0a00a42500000000000000000000000000000000000000000000000000003635c9adc5dea00000',
  },
];

// GHO CCIP token pool logs of the governance payload that migrates liquidity to the new token pool
// chainId 1, a subset of the tx logs, in receipt order
const GHO_POOL_MIGRATION_LOGS = [
  // https://etherscan.io/tx/0x0caea898cd00b1798f7bfe3eb12efd6bfe43c11f844f8f0d14029b4802496d10#eventlog#28
  {
    emitter: '0x5756880b6a1eaba0175227bf02a7e87c1e02b28c',
    topics: [
      '0xc2c3f06e49b9f15e7b4af9055e183b0d73362e033ad82a07dec9bf9840171719',
      '0x00000000000000000000000006179f7c1be40863405f374e7f5f8806c728660a',
      '0x00000000000000000000000000000000000000000003877f6a1ac9e81a9cebbd',
    ],
    data: '0x',
  },
  // https://etherscan.io/tx/0x0caea898cd00b1798f7bfe3eb12efd6bfe43c11f844f8f0d14029b4802496d10#eventlog#29
  {
    emitter: '0x06179f7c1be40863405f374e7f5f8806c728660a',
    topics: [
      '0x6fa7abcf1345d1d478e5ea0da6b5f26a90eadb0546ef15ed3833944fbfd1db62',
      '0x0000000000000000000000005756880b6a1eaba0175227bf02a7e87c1e02b28c',
    ],
    data: '0x00000000000000000000000000000000000000000003877f6a1ac9e81a9cebbd',
  },
  // https://etherscan.io/tx/0x0caea898cd00b1798f7bfe3eb12efd6bfe43c11f844f8f0d14029b4802496d10#eventlog#30
  {
    emitter: '0x5756880b6a1eaba0175227bf02a7e87c1e02b28c',
    topics: ['0x87db66ed7286ad069a338fab241305fcdc1c662324285bb1fa8d2cb1a767c27e'],
    data: '0x000000000000000000000000000000000000000000108b2a2c280290940000000000000000000000000000000000000000000000000000000000000000000000',
  },
  // https://etherscan.io/tx/0x0caea898cd00b1798f7bfe3eb12efd6bfe43c11f844f8f0d14029b4802496d10#eventlog#38
  {
    emitter: '0x06179f7c1be40863405f374e7f5f8806c728660a',
    topics: [
      '0xbd0ba0d8d06887a7c8d73e5b98f6d8c6423d94ba71955630db2690d2b670a9e7',
      '0x0000000000000000000000000000000000000000000000000000000000000000',
      '0x000000000000000000000000c5bcc58be6172769ca1a78b8a45752e3c5059c39',
    ],
    data: '0x',
  },
];

// CCIP OnRamp 2.0.0 deployment (constructor log)
// chainId 1, a subset of the tx logs, in receipt order
const ONRAMP_DEPLOY_LOGS = [
  // https://etherscan.io/tx/0x29d4db4be1a32ddefb599f6116055b45814ad2a5eee6ad0d8371a34503121cbd#eventlog#889
  {
    emitter: '0xc3423f3fb30857d9c14717b119884b1b63d250b7',
    topics: ['0x0a7df5db91fe3762aa97fa5fb05e9c7adfb1fb97fa4c95ec9cfc0d755e6ef85c'],
    data: '0x00000000000000000000000000000000000000000000000045849994fc9c7b15000000000000000000000000411de17f12d1a34ecc7f45f49844626267c75e8100000000000000000000000000000000000000000000000000000000000f4240000000000000000000000000b22764f98dd05c789929716d677382df22c05cb600000000000000000000000093669cf8eabe869687544de34b453063fb23bb690000000000000000000000000000000000000000000000000000000000000000000000000000000000000000062f05cd6c835677b05a8658a351969476861316',
  },
];

// CCIP OnRamp 2.0.0 destination chain setup (applyDestChainConfigUpdates)
// chainId 1, a subset of the tx logs, in receipt order
const ONRAMP_DEST_CONFIG_LOGS = [
  // https://etherscan.io/tx/0xbc443380604c6124c1937074bde860cb9837f65f2f1499f0792609a22aa0a395#eventlog#731
  {
    emitter: '0xc3423f3fb30857d9c14717b119884b1b63d250b7',
    topics: [
      '0x99415f1fd5d7f97dec3730fd98d0161792f21251c2e963782304b609b288cb26',
      '0x00000000000000000000000000000000000000000000000015980d8672ad338a',
    ],
    data: '0x0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000004000000000000000000000000000000000000000000000000015980d8672ad338a00000000000000000000000080226fc0ee2b096224eeac085bb9a8cba1146f7d00000000000000000000000000000000000000000000000000000000000000140000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000003200000000000000000000000000000000000000000000000000000000000000320000000000000000000000000000000000000000000000000000000000030d40000000000000000000000000000000000000000000000000000000000000016000000000000000000000000000000000000000000000000000000000000001a00000000000000000000000006608d995bbde874de5292bfd289643c88d176ed300000000000000000000000000000000000000000000000000000000000001c000000000000000000000000000000000000000000000000000000000000000010000000000000000000000002caafd3b4cf606220580c885bd2b448fb93dc03b00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000014102423a5371944ab99aad7185052f969904c6d65000000000000000000000000',
  },
];

// CCIP OnRamp 2.0.0 log of a third-party CCIP send
// chainId 1, a subset of the tx logs, in receipt order
const ONRAMP_SEND_LOGS = [
  // https://etherscan.io/tx/0xafe79c8603dc849be9b7bc4b4b17e567cebb3ffd8a43e1fcb034cfc5eddc5d96#eventlog#230
  {
    emitter: '0xc3423f3fb30857d9c14717b119884b1b63d250b7',
    topics: [
      '0x371bc2ff0a006f4ef863b1d27a065d4e9f938b6d883eb154572b4aea593b32cc',
      '0x00000000000000000000000000000000000000000000000029dbbd42639f1296',
      '0x0000000000000000000000009ec0e4a4c411493773e01e2abf4d42395788846b',
      '0xd04822d8c8466b35a35116c7e5163a0afc09970a01994267d1db5c3a637c7d3a',
    ],
    data: '0x000000000000000000000000c02aaa39b223fe8d0a0e5c4f27ead9083c756cc2000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000a000000000000000000000000000000000000000000000000000000000000001c0000000000000000000000000000000000000000000000000000000000000048000000000000000000000000000000000000000000000000000000000000000ff0145849994fc9c7b1529dbbd42639f1296000000000000021a000780dc00030d400000000057f26601394e874c981211a7626034b7130cd6a1b5c61d89ff5e9d15118a7ae320000000000000000000000000c3423f3fb30857d9c14717b119884b1b63d250b71428d9fdfc7a5c17183db1599bd80399f4746d9c57200000000000000000000000009ec0e4a4c411493773e01e2abf4d42395788846b149ec0e4a4c411493773e01e2abf4d42395788846b0000000000480000000000000000000000006f9b1b798e688bdf64b63aa5142711ad8268b88072330d77c464cdf9000000000000000000000000000000000000000000000001031fda0f8f1637540000000000000000000000000000000000000000000000000000000000000000030000000000000000000000000000000000000000000000000000000000000060000000000000000000000000000000000000000000000000000000000000012000000000000000000000000000000000000000000000000000000000000001e00000000000000000000000002caafd3b4cf606220580c885bd2b448fb93dc03b00000000000000000000000000000000000000000000000000000000000124f80000000000000000000000000000000000000000000000000000000000000246000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000a000000000000000000000000000000000000000000000000000000000000000000000000000000000000000006608d995bbde874de5292bfd289643c88d176ed30000000000000000000000000000000000000000000000000000000000061a8000000000000000000000000000000000000000000000000000000000000000ff00000000000000000000000000000000000000000000000000000540eb384c2a00000000000000000000000000000000000000000000000000000000000000a0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000080226fc0ee2b096224eeac085bb9a8cba1146f7d00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000106adf0fee03400000000000000000000000000000000000000000000000000000000000000a00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000100000000000000000000000000000000000000000000000000000000000000200000000000000000000000000000000000000000000000000000000000000004e9a05a2000000000000000000000000000000000000000000000000000000000',
  },
];

describe('renderLogsSection - GHO CCIP events', () => {
  it('decodes the bridge and token pool events of a bridge send', async () => {
    const result = await renderLogsSection(GHO_BRIDGE_SEND_LOGS, CHAIN_ID.MAINNET);
    expect(result).not.toContain('topics:');
    expect(result).toContain(
      '| 0 | DestinationChainSet(chainSelector: 8481857512324358265, destination: 0x00000000000000000000000016a6d0fd02d4dab40fee3014faa05b39d083f4ee, gasLimit: 450000, extraArgs: 0x) |'
    );
    expect(result).toContain(
      '| 3 | BridgeMessageInitiated(messageId: 0x4005acc7127f868ce6655ac17156fc9ea7ecd7709ec04751ac1e3748af659b04, destinationChainSelector: 8481857512324358265, from: 0x5300A1a15135EA4dc7aD5a167152C01EFc9b192A, amount: 50000000000000000000000000) |'
    );
    expect(result).toContain('| 1 | TokensConsumed(tokens: 50000000000000000000000000) |');
    expect(result).toContain(
      '| 2 | Locked(sender: 0x913814782144864e523C3FdB78E3ca25D2c2aeCa, amount: 50000000000000000000000000) |'
    );
    expect(result).toContain(
      '| 4 | ConfigChanged(config: {isEnabled: true, capacity: 5000000000000000000000000, rate: 1000000000000000000000}) |'
    );
    expect(result).toContain(
      '| 5 | ConfigChanged(config: {isEnabled: true, capacity: 5000000000000000000000000, rate: 1000000000000000000000}) |'
    );
    expect(result).toContain(
      '| 6 | ChainConfigured(remoteChainSelector: 8481857512324358265, outboundRateLimiterConfig: {isEnabled: true, capacity: 5000000000000000000000000, rate: 1000000000000000000000}, inboundRateLimiterConfig: {isEnabled: true, capacity: 5000000000000000000000000, rate: 1000000000000000000000}) |'
    );
  });

  it('decodes the token pool events of a pool migration', async () => {
    const result = await renderLogsSection(GHO_POOL_MIGRATION_LOGS, CHAIN_ID.MAINNET);
    expect(result).not.toContain('topics:');
    expect(result).toContain(
      '| 0 | LiquidityRemoved(provider: 0x06179f7C1be40863405f374E7f5F8806c728660A, amount: 4266647316173966871948221) |'
    );
    expect(result).toContain(
      '| 2 | BridgeLimitUpdated(oldBridgeLimit: 20000000000000000000000000, newBridgeLimit: 0) |'
    );
    expect(result).toContain(
      '| 1 | LiquidityTransferred(from: 0x5756880B6a1EAba0175227bf02a7E87c1e02B28C, amount: 4266647316173966871948221) |'
    );
    expect(result).toContain(
      '| 3 | BridgeLimitAdminUpdated(oldAdmin: 0x0000000000000000000000000000000000000000, newAdmin: 0xC5BcC58BE6172769ca1a78B8A45752E3C5059c39) |'
    );
  });

  it('decodes OnRamp ConfigSet with its struct arguments', async () => {
    const result = await renderLogsSection(ONRAMP_DEPLOY_LOGS, CHAIN_ID.MAINNET);
    expect(result).not.toContain('topics:');
    expect(result).toContain(
      '| 0 | ConfigSet(staticConfig: {chainSelector: 5009297550715157269, rmnRemote: 0x411dE17f12D1A34ecC7F45f49844626267c75e81, maxUSDCentsPerMessage: 1000000, tokenAdminRegistry: 0xb22764f98dD05c789929716D677382Df22C05Cb6}, dynamicConfig: {feeQuoter: 0x93669Cf8EabE869687544De34B453063fb23Bb69, reentrancyGuardEntered: false, feeAggregator: 0x062f05CD6c835677B05a8658A351969476861316}) |'
    );
  });

  it('decodes OnRamp DestChainConfigSet with its struct and array arguments', async () => {
    const result = await renderLogsSection(ONRAMP_DEST_CONFIG_LOGS, CHAIN_ID.MAINNET);
    expect(result).not.toContain('topics:');
    expect(result).toContain(
      '| 0 | DestChainConfigSet(destChainSelector: 1556008542357238666, messageNumber: 0, config: {destChainSelector: 1556008542357238666, router: 0x80226fc0Ee2b096224EeAc085Bb9a8cba1146f7D, addressBytesLength: 20, tokenReceiverAllowed: false, messageNetworkFeeUSDCents: 50, tokenNetworkFeeUSDCents: 50, baseExecutionGasCost: 200000, defaultCCVs: [0x2CaAfd3B4Cf606220580c885Bd2B448FB93dC03b], laneMandatedCCVs: [], defaultExecutor: 0x6608d995bBDE874De5292bFD289643c88D176ED3, offRamp: 0x102423a5371944ab99aad7185052f969904c6d65}) |'
    );
  });

  it('decodes OnRamp CCIPMessageSent with its nested receipts tuple array', async () => {
    const result = await renderLogsSection(ONRAMP_SEND_LOGS, CHAIN_ID.MAINNET);
    expect(result).not.toContain('topics:');
    expect(result).toContain(
      '| 0 | CCIPMessageSent(destChainSelector: 3016212468291539606, sender: 0x9eC0e4A4c411493773E01e2ABF4D42395788846b, messageId: 0xd04822d8c8466b35a35116c7e5163a0afc09970a01994267d1db5c3a637c7d3a, feeToken: 0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2, tokenAmountBeforeTokenPoolFees: 0, encodedMessage: 0x0145849994fc9c7b1529dbbd42639f1296000000000000021a000780dc00030d400000000057f26601394e874c981211a7626034b7130cd6a1b5c61d89ff5e9d15118a7ae320000000000000000000000000c3423f3fb30857d9c14717b119884b1b63d250b71428d9fdfc7a5c17183db1599bd80399f4746d9c57200000000000000000000000009ec0e4a4c411493773e01e2abf4d42395788846b149ec0e4a4c411493773e01e2abf4d42395788846b0000000000480000000000000000000000006f9b1b798e688bdf64b63aa5142711ad8268b88072330d77c464cdf9000000000000000000000000000000000000000000000001031fda0f8f163754, receipts: [{issuer: 0x2CaAfd3B4Cf606220580c885Bd2B448FB93dC03b, destGasLimit: 75000, destBytesOverhead: 582, feeTokenAmount: 0, extraArgs: 0x}, {issuer: 0x6608d995bBDE874De5292bFD289643c88D176ED3, destGasLimit: 400000, destBytesOverhead: 255, feeTokenAmount: 5776382381098, extraArgs: 0x}, {issuer: 0x80226fc0Ee2b096224EeAc085Bb9a8cba1146f7D, destGasLimit: 0, destBytesOverhead: 0, feeTokenAmount: 288819119054900, extraArgs: 0x}], verifierBlobs: [0xe9a05a20]) |'
    );
  });
});

// OP Mainnet AAVE withdrawal to Ethereum through the L2StandardBridge, tx 0x7a7f10a5b63775b4e9703d604df960596db42bbd64311c0158a20600c3bb9683
const OP_WITHDRAWAL_LOGS = [
  {
    emitter: '0x76FB31fb4af56892A25e32cFC43De717950c9278',
    topics: [
      '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef',
      '0x00000000000000000000000012517ec7a589b4114f215c59e79cfa488d091230',
      '0x0000000000000000000000000000000000000000000000000000000000000000',
    ],
    data: '0x0000000000000000000000000000000000000000000000013b44c5e334efc000',
  },
  {
    emitter: '0x76FB31fb4af56892A25e32cFC43De717950c9278',
    topics: [
      '0xcc16f5dbb4873280815c1ee09dbd06736cffcc184412cf7a71a0fdb75d397ca5',
      '0x00000000000000000000000012517ec7a589b4114f215c59e79cfa488d091230',
    ],
    data: '0x0000000000000000000000000000000000000000000000013b44c5e334efc000',
  },
  {
    emitter: '0x4200000000000000000000000000000000000010',
    topics: [
      '0x73d170910aba9e6d50b102db522b1dbcd796216f5128b445aa2135272886497e',
      '0x0000000000000000000000007fc66500c84a76ad7e9c93437bfc5ac33e2ddae9',
      '0x00000000000000000000000076fb31fb4af56892a25e32cfc43de717950c9278',
      '0x00000000000000000000000012517ec7a589b4114f215c59e79cfa488d091230',
    ],
    data: '0x00000000000000000000000012517ec7a589b4114f215c59e79cfa488d0912300000000000000000000000000000000000000000000000013b44c5e334efc00000000000000000000000000000000000000000000000000000000000000000600000000000000000000000000000000000000000000000000000000000000000',
  },
  {
    emitter: '0x4200000000000000000000000000000000000010',
    topics: [
      '0x7ff126db8024424bbfd9826e8ab82ff59136289ea440b04b39a0df1b03b9cabf',
      '0x00000000000000000000000076fb31fb4af56892a25e32cfc43de717950c9278',
      '0x0000000000000000000000007fc66500c84a76ad7e9c93437bfc5ac33e2ddae9',
      '0x00000000000000000000000012517ec7a589b4114f215c59e79cfa488d091230',
    ],
    data: '0x00000000000000000000000012517ec7a589b4114f215c59e79cfa488d0912300000000000000000000000000000000000000000000000013b44c5e334efc00000000000000000000000000000000000000000000000000000000000000000600000000000000000000000000000000000000000000000000000000000000000',
  },
  {
    emitter: '0x4200000000000000000000000000000000000016',
    topics: [
      '0x02a52367d10742d8032712c1bb8e0144ff1ec5ffda1ed7d70bb05a2744955054',
      '0x0001000000000000000000000000000000000000000000000000000000008c70',
      '0x0000000000000000000000004200000000000000000000000000000000000007',
      '0x00000000000000000000000025ace71c97b33cc4729cf772ae268934f7ab5fa1',
    ],
    data: '0x0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000007e3760000000000000000000000000000000000000000000000000000000000000080afbb6b3b1b579c159f6bf71a5da6b1f333774c079917782f5343bae2cbdeecb200000000000000000000000000000000000000000000000000000000000001e4d764ad0b0001000000000000000000000000000000000000000000000000000000008c4a000000000000000000000000420000000000000000000000000000000000001000000000000000000000000099c9fc46f92e8a1c0dec1b1747d010903e884be100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000030d4000000000000000000000000000000000000000000000000000000000000000c000000000000000000000000000000000000000000000000000000000000000e40166a07a0000000000000000000000007fc66500c84a76ad7e9c93437bfc5ac33e2ddae900000000000000000000000076fb31fb4af56892a25e32cfc43de717950c927800000000000000000000000012517ec7a589b4114f215c59e79cfa488d09123000000000000000000000000012517ec7a589b4114f215c59e79cfa488d0912300000000000000000000000000000000000000000000000013b44c5e334efc00000000000000000000000000000000000000000000000000000000000000000c000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000',
  },
  {
    emitter: '0x4200000000000000000000000000000000000007',
    topics: [
      '0xcb0f7ffd78f9aee47a248fae8db181db6eee833039123e026dcbff529522e52a',
      '0x00000000000000000000000099c9fc46f92e8a1c0dec1b1747d010903e884be1',
    ],
    data: '0x000000000000000000000000420000000000000000000000000000000000001000000000000000000000000000000000000000000000000000000000000000800001000000000000000000000000000000000000000000000000000000008c4a0000000000000000000000000000000000000000000000000000000000030d4000000000000000000000000000000000000000000000000000000000000000e40166a07a0000000000000000000000007fc66500c84a76ad7e9c93437bfc5ac33e2ddae900000000000000000000000076fb31fb4af56892a25e32cfc43de717950c927800000000000000000000000012517ec7a589b4114f215c59e79cfa488d09123000000000000000000000000012517ec7a589b4114f215c59e79cfa488d0912300000000000000000000000000000000000000000000000013b44c5e334efc00000000000000000000000000000000000000000000000000000000000000000c0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000',
  },
  {
    emitter: '0x4200000000000000000000000000000000000007',
    topics: [
      '0x8ebb2ec2465bdb2a06a66fc37a0963af8a2a6a1479d81d56fdb8cbb98096d546',
      '0x0000000000000000000000004200000000000000000000000000000000000010',
    ],
    data: '0x0000000000000000000000000000000000000000000000000000000000000000',
  },
];

// Base WETH9 deposit, tx 0xf571303c40d9f649b3cdd375d9f6c4dc3b7e9fbb604787e720b6874c6e90dd3a
const BASE_WETH_DEPOSIT_LOGS = [
  {
    emitter: '0x4200000000000000000000000000000000000006',
    topics: [
      '0xe1fffcc4923d04b559f4d29a8bfc6cda04eb5b0d3c460751c2402c5c5cc9109c',
      '0x0000000000000000000000002626664c2603336e57b271c5c0b26f421741e481',
    ],
    data: '0x000000000000000000000000000000000000000000000000000654b834fd6000',
  },
];

// AAVE_ARB_ETH_BRIDGE emits Bridge with an indexed token, tx 0xc6a55ab35815c552d9994685bf94da8e1a0b644bd77fa35f7a6a9dd6599c9f97
const ARB_BRIDGE_LOGS = [
  {
    emitter: '0x0335ffa9af5CE05590d6C9A75B645470e07744a9',
    topics: [
      '0x22e3f162fca16dc0fcfb65eddf406531a0c555a2c24c58cf5d10fc2d202a882e',
      '0x000000000000000000000000ff970a61a04b1ca14834a43f5de4533ebddb5cc8',
    ],
    data: '0x000000000000000000000000000000000000000000000000000000083ec0091d',
  },
];

// AAVE_POL_ETH_BRIDGE emits Bridge with a non-indexed token, tx 0xa47ae55ef62575cdd862e2ac8d4d3e8736a6803f14659b275510c8add066ade3
const POL_BRIDGE_LOGS = [
  {
    emitter: '0x1C2BA5b8ab8e795fF44387ba6d251fa65AD20b36',
    topics: ['0x22e3f162fca16dc0fcfb65eddf406531a0c555a2c24c58cf5d10fc2d202a882e'],
    data: '0x0000000000000000000000007ceb23fd6bc0add59e62ac25578270cff1b9f619000000000000000000000000000000000000000000000000be40a00f61c6e753',
  },
];

// CapsRangeValidationModuleV3 OnboardingSet of the Arbitrum USDG listing payload (aave-proposals-v3#1281), not yet emitted on-chain
const ARB_ONBOARDING_SET_LOGS = [
  {
    emitter: '0x039C0E59F728bA984dFAA96dFF977B977aA82Beb',
    topics: [
      '0xac129dab9e0e07cb6ff2f49e3942f15b2bfc0261b663e7725c09c76f02473387',
      '0x000000000000000000000000004b506865409877c9fa29bfb1eba929984b9bbc',
      '0x0000000000000000000000000000000000000000000000000000000000000000',
    ],
    data: '0x000000000000000000000000000000000000000000000000000000006b33874500000000000000000000000000000000000000000000000000000000019bfcc0',
  },
];

describe('renderLogsSection - OP Stack bridge, WETH and caps onboarding events', () => {
  it('decodes every log of an OP Mainnet L2StandardBridge withdrawal', async () => {
    const result = await renderLogsSection(OP_WITHDRAWAL_LOGS, CHAIN_ID.OPTIMISM);
    expect(result).not.toContain('topics:');
    expect(result).toContain(
      '| 1 | Burn(_account: 0x12517eC7a589B4114F215C59E79cfA488D091230, _amount: 22717500000000000000) |'
    );
    expect(result).toContain(
      '| 2 | WithdrawalInitiated(l1Token: 0x7Fc66500c84A76Ad7e9c93437bFc5Ac33E2DDaE9, l2Token: 0x76FB31fb4af56892A25e32cFC43De717950c9278, from: 0x12517eC7a589B4114F215C59E79cfA488D091230, to: 0x12517eC7a589B4114F215C59E79cfA488D091230, amount: 22717500000000000000, extraData: 0x) |'
    );
    expect(result).toContain(
      '| 3 | ERC20BridgeInitiated(localToken: 0x76FB31fb4af56892A25e32cFC43De717950c9278, remoteToken: 0x7Fc66500c84A76Ad7e9c93437bFc5Ac33E2DDaE9, from: 0x12517eC7a589B4114F215C59E79cfA488D091230, to: 0x12517eC7a589B4114F215C59E79cfA488D091230, amount: 22717500000000000000, extraData: 0x) |'
    );
    expect(result).toContain(
      '| 4 | MessagePassed(nonce: 1766847064778384329583297500742918515827483896875618958121606201292655728, sender: 0x4200000000000000000000000000000000000007, target: 0x25ace71c97B33Cc4729CF772ae268934F7ab5fA1, value: 0, gasLimit: 516982, data: 0xd764ad0b'
    );
    expect(result).toContain(
      'withdrawalHash: 0xafbb6b3b1b579c159f6bf71a5da6b1f333774c079917782f5343bae2cbdeecb2) |'
    );
    expect(result).toContain(
      '| 5 | SentMessage(target: 0x99C9fc46f92E8a1c0deC1b1747d010903E884bE1, sender: 0x4200000000000000000000000000000000000010, message: 0x0166a07a'
    );
    expect(result).toContain(
      'messageNonce: 1766847064778384329583297500742918515827483896875618958121606201292655690, gasLimit: 200000) |'
    );
    expect(result).toContain(
      '| 6 | SentMessageExtension1(sender: 0x4200000000000000000000000000000000000010, value: 0) |'
    );
  });

  it('decodes WETH9 Deposit', async () => {
    const result = await renderLogsSection(BASE_WETH_DEPOSIT_LOGS, CHAIN_ID.BASE);
    expect(result).not.toContain('topics:');
    expect(result).toContain(
      '| 0 | Deposit(dst: 0x2626664c2603336E57B271c5C0b26F421741e481, wad: 1782000000000000) |'
    );
  });

  it('decodes Bridge with an indexed token despite the non-indexed variant sharing its selector', async () => {
    const result = await renderLogsSection(ARB_BRIDGE_LOGS, CHAIN_ID.ARBITRUM);
    expect(result).not.toContain('topics:');
    expect(result).toContain(
      '| 0 | Bridge(token: 0xFF970A61A04b1cA14834A43f5dE4533eBDDB5CC8 (symbol: USDC), amount: 35412511005) |'
    );
  });

  it('decodes Bridge with a non-indexed token', async () => {
    const result = await renderLogsSection(POL_BRIDGE_LOGS, CHAIN_ID.POLYGON);
    expect(result).not.toContain('topics:');
    expect(result).toContain(
      '| 0 | Bridge(token: 0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619 (symbol: WETH), amount: 13709133253641168723) |'
    );
  });

  it('decodes CapsRangeValidationModuleV3 OnboardingSet', async () => {
    const result = await renderLogsSection(ARB_ONBOARDING_SET_LOGS, CHAIN_ID.ARBITRUM);
    expect(result).not.toContain('topics:');
    expect(result).toContain(
      '| 0 | OnboardingSet(asset: 0x004B506865409877C9fA29bfb1ebA929984B9bbC (symbol: USDG), kind: 0, until: 1798539077, listingCap: 27000000) |'
    );
  });
});

// Ethereum CrossChainController allowing a Polygon receiver bridge adapter, tx 0x501169dd977ec029b9daf407702b8befb56fe5121ed6a61331b6aacb4bf296e8
const CCC_RECEIVER_ADAPTER_LOGS = [
  {
    emitter: '0xEd42a7D8559a463722Ca4beD50E0Cc05a386b0e1',
    topics: [
      '0x537ae69afd3600f30d8c662539017cc022c73b04db804445c9eaae801c2f4a83',
      '0x00000000000000000000000001dcb90cf13b82cde4a0bacc655585a83af3ccc1',
      '0x0000000000000000000000000000000000000000000000000000000000000001',
      '0x0000000000000000000000000000000000000000000000000000000000000089',
    ],
    data: '0x',
  },
];

describe('renderLogsSection - CrossChainController events', () => {
  it('decodes ReceiverBridgeAdaptersUpdated', async () => {
    const result = await renderLogsSection(CCC_RECEIVER_ADAPTER_LOGS, CHAIN_ID.MAINNET);
    expect(result).not.toContain('topics:');
    expect(result).toContain(
      '| 0 | ReceiverBridgeAdaptersUpdated(bridgeAdapter: 0x01dcb90Cf13b82Cde4A0BAcC655585a83Af3cCC1, allowed: true, chainId: 137) |'
    );
  });
});

// Simulated execution of the sGHO upgrade payload, aave-dao/aave-proposals-v3#1295
const SGHO_UPGRADE_LOGS = [
  {
    emitter: '0xE1753F2e00940cC31213dd92013cF019DFE4ca1d',
    topics: [
      '0x2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d',
      '0x470f4f1717679395b6a9e0700797bfeeaa970f1643e72f5684d687c0be10fe27',
      '0x0000000000000000000000005300a1a15135ea4dc7ad5a167152c01efc9b192a',
      '0x0000000000000000000000005300a1a15135ea4dc7ad5a167152c01efc9b192a',
    ],
    data: '0x',
  },
  {
    emitter: '0xE1753F2e00940cC31213dd92013cF019DFE4ca1d',
    topics: ['0xc8d1043f24843c0a1c9251fdc30017d84e87498fbcf232af9f86816b5e182bde'],
    data: '0x000000000000000000000000000000000000000000000000000000006b23ade300000000000000000000000000000000000000000350bc4e4029f0315dcfcbbf',
  },
  {
    emitter: '0xE1753F2e00940cC31213dd92013cF019DFE4ca1d',
    topics: ['0xb1b4485dd939bb9ea116f338adbf241dd12b4dcdcd083b5740c31497af8a5e64'],
    data: '0x00000000000000000000000000000000000000000000000000000000000001c2',
  },
  {
    emitter: '0xE1753F2e00940cC31213dd92013cF019DFE4ca1d',
    topics: [
      '0xbc7cd75a20ee27fd9adebab32041f755214dbc6bffa90cc0225b39da2e5c2d3b',
      '0x000000000000000000000000fd710510526d3c428f40c8a05c98f755601e0c15',
    ],
    data: '0x',
  },
  {
    emitter: '0xE1753F2e00940cC31213dd92013cF019DFE4ca1d',
    topics: ['0x5250a38a2d30d036e9551d0ffebae487372c83817a8d740854c5d4768587bf77'],
    data: '0x00000000000000000000000000000000000000000350bc4e4029f0315dcfcbbf00000000000000000000000000000000000000000000000000000000000001c2000000000000000000000000000000000000000000000000000000006b23ade3',
  },
  {
    emitter: '0xE1753F2e00940cC31213dd92013cF019DFE4ca1d',
    topics: ['0xc7f505b2f371ae2175ee4913f4499e1f2633a7b5936321eed1cdaeb6115181d2'],
    data: '0x0000000000000000000000000000000000000000000000000000000000000002',
  },
  {
    emitter: '0xE1753F2e00940cC31213dd92013cF019DFE4ca1d',
    topics: [
      '0xbc7cd75a20ee27fd9adebab32041f755214dbc6bffa90cc0225b39da2e5c2d3b',
      '0x000000000000000000000000a69112f6f7ebaf8b898f69e9d78123acaa13863b',
    ],
    data: '0x',
  },
  {
    emitter: '0xE1753F2e00940cC31213dd92013cF019DFE4ca1d',
    topics: ['0xa9aeed6f9e49844bdc2e29cb8d3da3c05eb6eb0f8c6ab973cffc0a6601fe0092'],
    data: '0x00000000000000000000000000000000000000000000000000000000000001b9000000000000000000000000000000000000000000000000000000006b23ade3',
  },
  {
    emitter: '0xE1753F2e00940cC31213dd92013cF019DFE4ca1d',
    topics: ['0x5250a38a2d30d036e9551d0ffebae487372c83817a8d740854c5d4768587bf77'],
    data: '0x00000000000000000000000000000000000000000350bc4e4029f0315dcfcbbf00000000000000000000000000000000000000000000000000000000000001b9000000000000000000000000000000000000000000000000000000006b23ade3',
  },
  {
    emitter: '0xE1753F2e00940cC31213dd92013cF019DFE4ca1d',
    topics: [
      '0xf6391f5c32d9c69d2a47ea670b442974b53935d1edc7fd64eb21e047a839171b',
      '0x470f4f1717679395b6a9e0700797bfeeaa970f1643e72f5684d687c0be10fe27',
      '0x00000000000000000000000060bf2df49f17529cf956d57848ebeb8a0d0a2757',
      '0x0000000000000000000000005300a1a15135ea4dc7ad5a167152c01efc9b192a',
    ],
    data: '0x',
  },
  {
    emitter: '0xE1753F2e00940cC31213dd92013cF019DFE4ca1d',
    topics: [
      '0x2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d',
      '0x470f4f1717679395b6a9e0700797bfeeaa970f1643e72f5684d687c0be10fe27',
      '0x0000000000000000000000003f3af17ca524c80dc54bd8fd8ef8184c90f41ae6',
      '0x0000000000000000000000005300a1a15135ea4dc7ad5a167152c01efc9b192a',
    ],
    data: '0x',
  },
  {
    emitter: '0xE1753F2e00940cC31213dd92013cF019DFE4ca1d',
    topics: [
      '0x2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d',
      '0x73af0850e83472f493f0cbbf4b44220c5f00d47300ce49043122b5796c99b6a2',
      '0x0000000000000000000000003f3af17ca524c80dc54bd8fd8ef8184c90f41ae6',
      '0x0000000000000000000000005300a1a15135ea4dc7ad5a167152c01efc9b192a',
    ],
    data: '0x',
  },
  {
    emitter: '0xE1753F2e00940cC31213dd92013cF019DFE4ca1d',
    topics: [
      '0x2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d',
      '0x73af0850e83472f493f0cbbf4b44220c5f00d47300ce49043122b5796c99b6a2',
      '0x0000000000000000000000002cfe3ec4d5a6811f4b8067f0de7e47dfa938aa30',
      '0x0000000000000000000000005300a1a15135ea4dc7ad5a167152c01efc9b192a',
    ],
    data: '0x',
  },
  {
    emitter: '0x464C71f6c2F760DdA6093dCB91C24c39e5d6e18c',
    topics: [
      '0x2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d',
      '0x46554e44535f41444d494e000000000000000000000000000000000000000000',
      '0x0000000000000000000000003f3af17ca524c80dc54bd8fd8ef8184c90f41ae6',
      '0x0000000000000000000000005300a1a15135ea4dc7ad5a167152c01efc9b192a',
    ],
    data: '0x',
  },
  {
    emitter: '0x3F3af17Ca524c80dc54bd8Fd8EF8184C90F41AE6',
    topics: [
      '0x2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d',
      '0x9f29eee2263c2102949fd3febafb3dd6dbbaee114f48a474222b2159942eb2b2',
      '0x0000000000000000000000008513e6f37dbc52de87b166980fa3f50639694b60',
      '0x0000000000000000000000005300a1a15135ea4dc7ad5a167152c01efc9b192a',
    ],
    data: '0x',
  },
  {
    emitter: '0x3F3af17Ca524c80dc54bd8Fd8EF8184C90F41AE6',
    topics: [
      '0x2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d',
      '0xd80d9d0ff316eff281c9ad4af05bb752fc81bf0c14b061734f4cdefac56e6c04',
      '0x0000000000000000000000008513e6f37dbc52de87b166980fa3f50639694b60',
      '0x0000000000000000000000005300a1a15135ea4dc7ad5a167152c01efc9b192a',
    ],
    data: '0x',
  },
  {
    emitter: '0x3F3af17Ca524c80dc54bd8Fd8EF8184C90F41AE6',
    topics: [
      '0x2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d',
      '0xea8d51a4ffd626a5927f4dad1e7b75fc294555a3fec078f3ea7ccb2456da53b9',
      '0x0000000000000000000000008513e6f37dbc52de87b166980fa3f50639694b60',
      '0x0000000000000000000000005300a1a15135ea4dc7ad5a167152c01efc9b192a',
    ],
    data: '0x',
  },
  {
    emitter: '0x40D16FC0246aD3160Ccc09B8D0D3A2cD28aE6C2f',
    topics: [
      '0x8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b925',
      '0x000000000000000000000000464c71f6c2f760dda6093dcb91c24c39e5d6e18c',
      '0x00000000000000000000000022740deba78d5a0c24c58c740e3715ec29de1bfa',
    ],
    data: '0x0000000000000000000000000000000000000000000000000000000000000000',
  },
  {
    emitter: '0x5300A1a15135EA4dc7aD5a167152C01EFc9b192A',
    topics: [
      '0x528c26f4cc05f95dc8bad30284946548f08ec44f7dd536473f28b08c65334cdd',
      '0x0000000000000000000000005615deb798bb3e4dfa0139dfa1b3d433cc23b72f',
    ],
    data: '0x000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000c00000000000000000000000000000000000000000000000000000000000000100000000000000000000000000000000000000000000000000000000006b23ade3000000000000000000000000000000000000000000000000000000000000000100000000000000000000000000000000000000000000000000000000000001200000000000000000000000000000000000000000000000000000000000000009657865637574652829000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000',
  },
  {
    emitter: '0xdAbad81aF85554E9ae636395611C58F7eC1aAEc5',
    topics: ['0xda6084bb0aa902a7f6da10ba185d4aa129414651c90772417eff02a52112af2a'],
    data: '0x0000000000000000000000000000000000000000000000000000000000000207',
  },
];

// sGhoSteward 0x3F3af17Ca524c80dc54bd8Fd8EF8184C90F41AE6 calls by the Risk Council and the Level 1 Executor, simulated after the sGHO upgrade payload
const SGHO_STEWARD_LOGS = [
  {
    emitter: '0xE1753F2e00940cC31213dd92013cF019DFE4ca1d',
    topics: ['0xa9aeed6f9e49844bdc2e29cb8d3da3c05eb6eb0f8c6ab973cffc0a6601fe0092'],
    data: '0x00000000000000000000000000000000000000000000000000000000000001c2000000000000000000000000000000000000000000000000000000006b30dce3',
  },
  {
    emitter: '0x3F3af17Ca524c80dc54bd8Fd8EF8184C90F41AE6',
    topics: [
      '0x9cbee22f3803052d7b9534c63a05f87b1385c18380dc36859ecb5da5de483344',
      '0x0000000000000000000000008513e6f37dbc52de87b166980fa3f50639694b60',
    ],
    data: '0x00000000000000000000000000000000000000000000000000000000000001c2000000000000000000000000000000000000000000000000000000006b30dce3',
  },
  {
    emitter: '0xE1753F2e00940cC31213dd92013cF019DFE4ca1d',
    topics: ['0x9a61e8333f78bad2e6dd3a091884f2278508748ce520c24627480aa6ca00925f'],
    data: '0x00000000000000000000000000000000000000000000000000000000000001c2000000000000000000000000000000000000000000000000000000006b30dce3',
  },
  {
    emitter: '0x3F3af17Ca524c80dc54bd8Fd8EF8184C90F41AE6',
    topics: [
      '0xb5760ed23d7cffc7bd10d7a64cbf10f9694be11f7341fad633f1ada8b70321b2',
      '0x0000000000000000000000008513e6f37dbc52de87b166980fa3f50639694b60',
    ],
    data: '0x',
  },
  {
    emitter: '0xE1753F2e00940cC31213dd92013cF019DFE4ca1d',
    topics: ['0x4e44c8be34d12f1b7f56b13b4bbe97e64ca37a91916f86c73412da80c21748e2'],
    data: '0x000000000000000000000000000000000000000000000000000000001dcd6500',
  },
  {
    emitter: '0x3F3af17Ca524c80dc54bd8Fd8EF8184C90F41AE6',
    topics: [
      '0x638a463c59949a284e093291dedfbadcb32ebf9007e649767344e67346ab8829',
      '0x0000000000000000000000008513e6f37dbc52de87b166980fa3f50639694b60',
    ],
    data: '0x000000000000000000000000000000000000000000000000000000001dcd6500',
  },
  {
    emitter: '0x40D16FC0246aD3160Ccc09B8D0D3A2cD28aE6C2f',
    topics: [
      '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef',
      '0x000000000000000000000000464c71f6c2f760dda6093dcb91c24c39e5d6e18c',
      '0x000000000000000000000000e1753f2e00940cc31213dd92013cf019dfe4ca1d',
    ],
    data: '0x00000000000000000000000000000000000000000000021e19e0c9bab2400000',
  },
  {
    emitter: '0x3F3af17Ca524c80dc54bd8Fd8EF8184C90F41AE6',
    topics: [
      '0x6a6e63524fbe196e6e8693070852e4d559a0efd52471d7e1045376f7c2a15e16',
      '0x0000000000000000000000008513e6f37dbc52de87b166980fa3f50639694b60',
      '0x00000000000000000000000040d16fc0246ad3160ccc09b8d0d3a2cd28ae6c2f',
    ],
    data: '0x00000000000000000000000000000000000000000000021e19e0c9bab2400000',
  },
  {
    emitter: '0x3F3af17Ca524c80dc54bd8Fd8EF8184C90F41AE6',
    topics: [
      '0x471c351d2ade37d9adc6bfb22b5bb2a231244eb2ef1ce7611fd85140ef9b32f8',
      '0x0000000000000000000000005300a1a15135ea4dc7ad5a167152c01efc9b192a',
    ],
    data: '0x000000000000000000000000000000000000000000002a5a058fc295ed000000',
  },
];

describe('renderLogsSection - sGHO and sGhoSteward events', () => {
  it('decodes every log of the sGHO upgrade payload', async () => {
    const result = await renderLogsSection(SGHO_UPGRADE_LOGS, CHAIN_ID.MAINNET);
    expect(result).not.toContain('topics:');
    expect(result).toContain(
      '| 1 | ExchangeRateUpdated(timestamp: 1797500387, currentRate: 1026058343401513370086525887) |'
    );
    expect(result).toContain('| 2 | TargetRateUpdated(newRate: 450) |');
    expect(result).toContain(
      '| 4 | YieldUpdated(yieldIndex: 1026058343401513370086525887, targetRate: 450, timestamp: 1797500387) |'
    );
    expect(result).toContain('| 7 | TargetRateScheduled(newRate: 441, effectiveAt: 1797500387) |');
    expect(result).toContain(
      '| 8 | YieldUpdated(yieldIndex: 1026058343401513370086525887, targetRate: 441, timestamp: 1797500387) |'
    );
  });

  it('decodes sGHO and sGhoSteward events of rate, supply cap and funding calls', async () => {
    const result = await renderLogsSection(SGHO_STEWARD_LOGS, CHAIN_ID.MAINNET);
    expect(result).not.toContain('topics:');
    expect(result).toContain('| 0 | TargetRateScheduled(newRate: 450, effectiveAt: 1798364387) |');
    expect(result).toContain(
      '| 1 | TargetRateScheduled(caller: 0x8513e6F37dBc52De87b166980Fa3F50639694B60'
    );
    expect(result).toContain('targetRate: 450, effectiveAt: 1798364387) |');
    expect(result).toContain(
      '| 2 | PendingTargetRateCancelled(rate: 450, effectiveAt: 1798364387) |'
    );
    expect(result).toContain(
      '| 3 | TargetRateCancelled(caller: 0x8513e6F37dBc52De87b166980Fa3F50639694B60'
    );
    expect(result).toContain('| 4 | SupplyCapUpdated(newSupplyCap: 500000000) |');
    expect(result).toContain(
      '| 5 | SupplyCapUpdated(caller: 0x8513e6F37dBc52De87b166980Fa3F50639694B60'
    );
    expect(result).toContain('supplyCap: 500000000) |');
    expect(result).toContain('| 7 | SGhoFunded(caller: 0x8513e6F37dBc52De87b166980Fa3F50639694B60');
    expect(result).toContain('ghoAmount: 10000000000000000000000) |');
    expect(result).toContain(
      '| 8 | MaxFundingAmountUpdated(caller: 0x5300A1a15135EA4dc7aD5a167152C01EFc9b192A'
    );
    expect(result).toContain('maxFundingAmount: 200000000000000000000000) |');
  });
});
