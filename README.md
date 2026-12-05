# My Helper

Built for Softcom '27, **Inclusion and Accessibility** track.

- **Live (no login):** https://softcom-27.vercel.app/
- **Technical document:** [docs/technical-brief.md](docs/technical-brief.md)

## The problem

An older adult in early-stage dementia can forget who a family member is, what comes next in the day, where their glasses or papers are, and the way home. Most apps add to the difficulty with sign-ups, passwords, menus and long text.

## The user

Our example is "Ayesha" (fictional): an older Pakistani woman with glasses, diabetes, high blood pressure and early dementia, who has an Android phone. Her family sets the app up once.

## What it does

| Button | What the person gets |
| --- | --- |
| My family | A picture, a memory and a one-tap call for each person |
| Daily tasks | What to do and when, with reminders in the Android app |
| My things | A photo and note showing where each thing is kept |
| Take me home | The home area on a map, and directions |
| Documents | Pictures of important papers, encrypted on the device |
| My help code | A QR code a helper can scan to call family |

No account, no password, no tracking. Details stay on the device.

## Honest limits

Not a medical device or emergency service. Not yet tested with people who have dementia. English only.

## Run it

Node 22.18 or newer:

```
npm ci
npm test
npm run build
npm run preview
```

All people, phone numbers and documents in this repository are fictional.
