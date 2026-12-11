---
'@aave-dao/aave-helpers-js': patch
---

Add WETH9 events (Deposit, Withdrawal) from Base 0x4200000000000000000000000000000000000006, OP Stack L2ToL1MessagePasser events from Optimism 0x4200000000000000000000000000000000000016, L2StandardBridge events from Optimism 0x4200000000000000000000000000000000000010, L2CrossDomainMessenger events from Optimism 0x4200000000000000000000000000000000000007, OptimismMintableERC20 Mint/Burn from Optimism 0x68f180fcCe6836688e9084f035309E29Bf0A2095 and CapsRangeValidationModuleV3 HoldSet/OnboardingSet from Arbitrum 0x039C0E59F728bA984dFAA96dFF977B977aA82Beb to eventDb, and decode logs against every eventDb entry sharing a selector so indexed and non-indexed variants of an event (e.g. Bridge) both decode
