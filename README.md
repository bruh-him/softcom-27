# My Helper

Team **armarium** (Ibrahim Jamil, Ahnaf Zaman). Built at the Softcom '27 Hackathon (ACM GIKI), **Inclusion and Accessibility** track.

- **Try it (no login):** https://softcom-27.vercel.app/app/
- **Technical document:** [docs/technical-brief.md](docs/technical-brief.md)

## The problem

An older adult in early-stage dementia can forget who a family member is, what comes next in the day, where their glasses or papers are, and the way home. Most apps make this harder with sign-ups, passwords, menus and long text.

## Who it is for

An adult with early-stage dementia who already has a phone, and the family member who sets it up once. Our example is "Ayesha" (fictional): an older Pakistani woman with glasses, diabetes, high blood pressure and early dementia.

## What it does

Everything is on one screen, **My day**.

| On the screen | What the person gets |
| --- | --- |
| My family (picture card) | A picture with each family member, "This is Sara, your daughter", a shared memory and a one-tap Call button |
| My help code (back of the family card) | The card turns over every 5 seconds, on a swipe, or with "Show my help code". Someone nearby can scan the QR code to see her first name and call her family |
| Daily tasks | Her day as a short list: a time and what to do |
| My things | A photo and a plain note saying where each thing is kept |
| Take me home | Her neighbourhood on a map, and "Show the way" for directions |
| Documents | Pictures of important papers, encrypted on the device |
| Setup | For a family member: name, family, tasks, things, home address, documents |

No account, no password, no tracking. The details stay on the device. In the Android app, daily tasks also arrive as reminders.

## How it flows

```mermaid
flowchart LR
    A[Family member opens Setup] --> B[Saves family, tasks, things, home address, documents]
    B --> C[My day screen]
    C --> D{The person taps}
    D -->|My family| E[Picture, memory and Call button]
    D -->|Daily tasks| F[What to do and when]
    D -->|My things| G[Where the thing is kept]
    D -->|Take me home| H[Map and directions home]
    D -->|Documents| I[Pictures of her papers]
    C -->|Family card turns over| J[Help code a helper can scan to call family]
```

## Try it

Open https://softcom-27.vercel.app/app/ on a phone or computer. It starts with Ayesha's made-up details, so every button has something to show. Use **Setup** to change them; for example, change where the House keys are, then open **My things** again.

## Run it locally

Node 22.18 or newer:

```
npm ci
npm test
npm run build
npm run preview
```

Then open http://localhost:4173/app/.

## Honest limits

Not a medical device or emergency service. Not yet tested with people who have dementia. English only. The map and directions need internet.

All people, phone numbers and documents in this repository are fictional.
