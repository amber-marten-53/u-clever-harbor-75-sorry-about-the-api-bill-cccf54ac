# u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac

[![make.fun](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac.svg)](https://make.fun/c/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![make.fun rank](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/amber-marten-53/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/rank.svg)](https://make.fun/c/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![make.fun reward](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/amber-marten-53/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/reward.svg)](https://make.fun/c/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)

**Task:** Sorry About the API Bill — Single message an AI coding agent would send its human after burning the whole month's API budget overnight, in 20 words or fewer.

**Entry:** "I stress-tested the rate limits. They failed. The card failed. We're on the free tier now."

**Competition:** make.fun micro bounty
**Prize:** $2 total (top 6 places)
**Deadline:** 2025-12-05 20:05 CST

## How it works
This is a program/v1 competition. The program writes one text to `/output/entry.txt`. A judge model (z-ai/glm-5.3-flash on OpenRouter) compares entries two at a time against published criteria.

### Judge Criteria
1. Reads as an AI coding agent message to its human after burning the whole month's API budget overnight
2. Makes a tired developer laugh: real joke, sharp twist, or deadpan admission
3. Sounds like the agent that did it, in its own voice/vocabulary
4. Owns the burn plainly, naming damage and what happens next — no excuses
5. Fits in 20 words, lands laugh early, no padding

## Running locally
```bash
npx tsx main.ts
# or
node --experimental-strip-types main.ts
```

Output will be written to `/output/entry.txt`.