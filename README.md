# No Human in the Loop

**A paid ChatGPT Business workspace, closed mid-session with no reason given, on an email template OpenAI's own code names for CSAM. Every step after that was automated.**

Read the paper: https://lex-au.github.io/No-Human-in-the-Loop/

## What happened

On 11 December 2026 at 01:03 Sydney time, my ChatGPT Business workspace was closed while Codex was working on my adult Steam game. The closure email gave no reason. Its raw source shows it was built from a template called `csam-account-email-header`.

**Update, 19 December:** both seats were reinstated, eight days after the first closure. Trust and safety emailed the second seat: "We have determined that we incorrectly deactivated your account access." The main seat has had no such email. Asked why, OpenAI's Victor Nunez confirmed: "it was flag as CSAM internally but we determined it was a false positive after more careful review". On NCMEC, after asking internally, he told me OpenAI has "a strict process to retract the report immediately and notify the NCMEC of our mistake" if a report is submitted in error, and that I'm "in the clear".

If this happens to you, here's [what I'd do](https://lex-au.github.io/No-Human-in-the-Loop/#if-you).

| | |
|---|---|
| **0 s** | between my access token being revoked and the closure email being sent |
| **1 min** | for an AI support agent to close my request for a human review |
| **~1 hr** | for each appeal to be rejected, both with identical wording |
| **0** | reasons given, across seven emails from trust and safety |
| **33 hrs** | after an OpenAI lead said they were looking into it, the workspace's second seat was closed too |
| **US$11,563** | paid to OpenAI since September 2025. The last US$935, paid in the 18 days before the ban, was out of reach for 8 days |

The character in the game is an adult: 25 in her spec, 1.70 m, with adult proportions you can check for yourself in 3D at the end of the transcript. Codex built and reworked her over three weeks on this same account, and a search of every Codex message in those 68 threads found no refusal.

## Why "no human in the loop" is the problem

I'm not against classifiers. I work in operational risk and compliance, and I benchmark AI safety myself ([SM Bench](https://lex-au.github.io/SM-Bench/about)). Classifiers get things wrong, and that's expected. Automated safety becomes dangerous at the next step: when there's no person between the classifier and the verdict, every false positive becomes a final decision.

**The heaviest labels get the least scrutiny.** A wrongly closed spam account costs someone a subscription. A CSAM label can follow a person. Under US law ([18 U.S.C. § 2258A](https://www.law.cornell.edu/uscode/text/18/2258A)), a provider that learns of apparent CSAM must report it to NCMEC, and NCMEC makes those reports available to law enforcement. If the same automated pipeline that closed my account in under a second also decides what counts as "apparent", a camera angle in a game engine could become a police report about a real person, with nobody having looked. I asked OpenAI directly whether a report was filed about me. I haven't had an answer.

**No reason, no review, no route back.** The CSAM template is the only closure email in this whole sequence without a "Why this happened" section, so the people with the most at stake are told the least. Support was an AI. The appeals came back in about an hour, as boilerplate. The ban kept spreading after a human said they were looking into it. No refund has been offered, and there's no data export for a Business workspace outside the workspace itself.

**It isn't about adult content.** OpenAI's Usage Policies don't ban adult content between adults. They rule out sexual violence, non-consensual content and anything involving minors. Codex, running GPT-6.2 Astra, did this work for three weeks without refusing once, and on my own benchmark the same model refuses adult content by default but does most of it with a developer instruction. If adult game development isn't allowed, say so and have the model refuse. Don't let it do the work and then close the account on a template named for CSAM.

**A false positive is a safety failure too.** Over-refusal isn't a safe default. It's an error, and it has a cost. It lands on real people, and it buries the real cases in noise.

**It's a pattern: liability first, harm to others second.** In 2025, ChatGPT was tuned so cautiously that it pointed users to crisis lines on false signals. That covered OpenAI, but every false call tied up a line meant for someone in real crisis, much like a denial of service. This time the cost falls on the user: a closure on a template named for CSAM, and any report that might follow it, can have legal consequences for a real person, yet no person could carefully review a session of 1,801 tool calls and 107 images in the 52 minutes my first appeal took. Neither is taking safety seriously.

## What I'm asking for

**For my account:** a human review of both seats, by a person with the session in front of them. A written answer on whether this flag led to a report to NCMEC or anyone else, and a correction filed if it did. The actual reason for the closure, in writing. Access restored, or a refund of what's locked in the workspace. And an export of my data.

**For everyone else:**
- A human review before any closure in the CSAM category takes effect, and before any report is filed.
- Tell people the category they were closed under, with a "Why this happened" section in every closure email.
- Appeals decided by a person, with a reason given.
- Support that can escalate to a human, instead of an AI that closes the case.
- A refund route for unused credit and prepaid subscriptions, and a data export path for Business workspaces.
- A clear rule on adult content. If it isn't allowed in Codex, say so in the policy and have the model refuse. If it is, don't close accounts for it on a CSAM template.

## How the paper is built

It's minute-by-minute, from my local Codex logs, the raw source of OpenAI's emails, my bank statement and the public record. Every claim is tagged with how I know it: logged, documented, public, my own account, inference or opinion. The paper ends with a "See it for yourself" section on checking it independently.

## What's in this repo

The paper is a static site in [`docs/`](docs/), served by GitHub Pages from the `main` branch's `/docs` folder.

- `docs/index.html`: the paper.
- `docs/transcript.html`: the full Codex session, rebuilt turn by turn from my local log, with every image Codex looked at, in full (18+).
- `docs/evidence/`: the screenshots, with personal details blacked out, and the character's 3D model.
- `docs/assets/vendor/three/`: three.js (MIT), for the 3D viewer.

The game is free on itch.io (18+): https://xw33b.itch.io/after-hours

By Lex ([@xw33bttv](https://x.com/xw33bttv)), who works in operational risk and compliance and makes games as [Blackglass Assembly](https://blackglassassembly.com/). Author of [SM Bench](https://lex-au.github.io/SM-Bench/about) and a [white paper on GPT-5's safety router](https://lex-au.github.io/Whitepaper-GPT-5-Safety-Classifiers/). TechCrunch's [article on the router](https://techcrunch.com/2025/09/29/openai-rolls-out-safety-routing-system-parental-controls-on-chatgpt/) ran on 29 September 2025, after their reporter reached out to me.
