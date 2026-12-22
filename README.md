# GunZ Aim and Movement Guide

I created [this community guide](https://gunz-guide.netlify.app/) to help new and veteran GunZ players learn how to use Hall Effect keyboards. These keyboards let you adjust how far you press a key before it registers and how much you release it before you can press it again.

You can hold your crosshair on a target while standing still and lose it as soon as you start moving. If a movement key registers or resets sooner or later than you expect, your character may stop short or move too far. That can leave your crosshair off target when you fire. I teach players to compare standing aim, walking and dashing before deciding whether to adjust the keyboard.

I learned how those settings affected my movement by changing one at a time and comparing the results in practice and in full matches. I wrote step-by-step lessons, recorded 14 videos and built a [Rapid Trigger Cycle Tester](https://gunz-guide.netlify.app/rapid-trigger-cycle-tester.html) so players can check their own settings.

If you’re new to GunZ, start with a single keypress and the standing aim drill. If you’ve played for years, keep your usual settings as a starting point and compare the same movement with Rapid Trigger off and on.

## How I turned a missed shot into a lesson

**What I noticed.** I could land shots while standing still or walking. When I dashed, my crosshair sometimes stopped short of the other player or moved past them.

**What I wanted to test.** Could I keep my crosshair on the player while walking, then repeat the same shots while dashing?

**What I tried.** I stood still and fired each shotgun as soon as it was ready. Taking my own movement out of the exercise made it easier to see where I was aiming as the other player changed direction. That gave me a starting point for comparison.

**How I teach it.** Follow one player without firing. Add the first shot, then the weapon switch and the second shot. Repeat the sequence while walking, then dashing. If you lose the player, go back one step. Can you dash left and right and keep the second shot on target?

## How to check whether a change helped

Save your original settings. Pick one change and write down what you expect it to improve. For example, if you shorten the distance a key has to travel before it registers again, can you start a dash more consistently without triggering an extra input?

Record the old and new values, which shot missed, which way you were moving and whether the same thing happened in a full match. If the first shot improves but you lose the target on the second, restore the previous setting and repeat the comparison. My settings below are examples from my own testing.

## What to practice first

1. [Check standing aim](https://gunz-guide.netlify.app/#aim). Start with [swap shotting](https://gunz-guide.netlify.app/#aim-start). Stand still and track one player. Fire your primary shotgun, tap reload and immediately switch to your second shotgun. Fire, tap reload and switch back. Keep following the player through each swap. [See where you lose them](https://gunz-guide.netlify.app/#aim-read) as they cross in front of you or change direction.
2. If you use a Hall Effect keyboard, [check your first press](https://gunz-guide.netlify.app/#plain) with Rapid Trigger off. Turn it on, [find a repeatable double tap](https://gunz-guide.netlify.app/#initial) and bring those values into the [slash shot release check](https://gunz-guide.netlify.app/#release-check).
3. Keep tracking as you move. [Start from a walk](https://gunz-guide.netlify.app/#transitions). Check when your dash starts and where your first two shots land.
4. Compare the result across [full Clan War and Team Deathmatch games](https://gunz-guide.netlify.app/#test).

Save a separate profile for each server, check your view and standing aim, then compare your first two shots under match pressure. [My current settings](https://gunz-guide.netlify.app/#my-setup) are 0.60 mm actuation, 0.30 mm RT A and 0.20 mm RT D. I confirmed 0.30 mm RT A and 0.25 mm RT D in FreeStyle GunZ Clan War. I’ve since lowered RT D to 0.20 mm and still need to check that change in a match. The earlier Training Room profile uses 1.30 mm RT A and 0.25 mm RT D with the same actuation. I haven’t confirmed these settings in Team Deathmatch or on Steam GunZ. The 1.50 mm first press in the lesson is a separate example.

## Use the guide

The [live guide](https://gunz-guide.netlify.app/) includes 14 lesson videos. Watch the player change direction, then replay the clip and follow the crosshair. Try the same movement yourself and compare the first two shots.

Open [the guide](https://gunz-guide.netlify.app/) or [the Cycle Tester](https://gunz-guide.netlify.app/rapid-trigger-cycle-tester.html) in a current browser. I start with a longer second press to keep the lift and press familiar. Choose [Training Room](https://gunz-guide.netlify.app/rapid-trigger-cycle-tester.html?mode=room), Clan War or [Try your profile](https://gunz-guide.netlify.app/rapid-trigger-cycle-tester.html?mode=custom). The tester starts with Clan War. Page 7 shows how to enter the example from Page 3 and change only RT D.

The guide offers translated navigation, headings and summaries. The detailed drills and tester use English. Open [Troubleshooting](https://gunz-guide.netlify.app/#troubleshoot) to find a check for a specific problem. Select a colored term for its definition or an underlined lesson phrase for a short preview. Choose **Visit** to read the full steps. **Return to where I was reading** takes you back one visit at a time.

The site uses static HTML, CSS and JavaScript. There are no runtime dependencies to install. See [deployment](DEPLOYMENT.md), [quality checks](PROJECT_QUALITY.md), [security](SECURITY.md) and [rights](LICENSE.md).
