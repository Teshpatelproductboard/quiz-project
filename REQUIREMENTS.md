# Coffee Personality Quiz - Requirements

## Overview
A "What's Your Coffee Personality?" quiz where users answer lifestyle questions and receive a personality breakdown with coffee recommendations.

---

## Personality → Coffee Pairings

| Personality | Coffee | Tagline |
|---|---|---|
| Cozy Classic | Medium Roast Drip | "Comfort in every cup" |
| Night Owl | Red Eye (coffee + espresso shot) | "Sleep is optional" |
| Artisan Snob | Pour-Over, Single Origin | "You know what you like" |
| Indulgent Treat | Mocha with Whip | "Coffee is dessert" |

---

## Result Display Style
**Option B: Show all percentages**
- Show all 4 personalities with their percentage breakdown
- Display all 4 coffee recommendations
- Example: "You're 50% Artisan Snob, 30% Night Owl, 20% Cozy Classic, 0% Indulgent Treat"

---

## Visual Style
**Style 1: Playful & Colorful**
- Bright gradient background (orange → pink → purple)
- White card with rounded corners (border-radius: 32px)
- Bold, rounded font (Nunito)
- Colorful answer options with emoji icons
- Progress dots at top
- Gradient button

---

## Icons
- Yes - emoji icons next to each answer option

## Images
- Skipping for now - can add later during iteration

---

## Quiz Questions

**Q1: What does your ideal Sunday morning look like?**
- 🛋️ Slow start, blanket, no plans → Cozy Classic
- 🌙 Still awake from Saturday night → Night Owl
- ☕ Farmers market, then a perfect pour-over at home → Artisan Snob
- 🥞 Stacked pancakes and something sweet → Indulgent Treat

**Q2: How do you take your vacation?**
- 🏡 Quiet rental, good books, zero agenda → Cozy Classic
- 🌃 City that never sleeps - dinner at midnight → Night Owl
- 🗺️ Local neighborhoods, hidden gems only → Artisan Snob
- 🏖️ All-inclusive resort, full spa day → Indulgent Treat

**Q3: What's your go-to work style?**
- 🎧 Headphones in, cozy corner, do not disturb → Cozy Classic
- 🌙 Best work happens after 10pm → Night Owl
- 📐 Deep focus, everything in its place, no distractions → Artisan Snob
- 🍫 Snacks on deck, comfort is productivity → Indulgent Treat

**Q4: Pick your ideal Friday night:**
- 🕯️ Home, wine, something on Netflix → Cozy Classic
- 🎉 Out late, first one on the dance floor → Night Owl
- 🍷 Small dinner party, great conversation → Artisan Snob
- 🍕 Takeout, dessert, no regrets → Indulgent Treat

**Q5: What's your relationship with trends?**
- 🤷 I find what I like and stick with it → Cozy Classic
- 🌑 I'm ahead of trends before they exist → Night Owl
- 🔍 I do my research - I know the best version of everything → Artisan Snob
- 💅 If it's popular and delicious, I'm in → Indulgent Treat

---

## Logic
- Each answer maps to one of the 4 personalities
- At the end, tally how many times each personality was selected
- Show all 4 results as percentages (out of 5 questions)
- Display corresponding coffee recommendation for each personality
