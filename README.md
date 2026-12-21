# Kenya Mingle

Location-based online dating platform for people in Kenya.

## Features (MVP)

- Landing page with Kenyan vibes (Karibu, Tuko Pamoja)
- User auth via Netlify Identity (enable in dashboard)
- Discover / swipe interface with mock nearby profiles
- GPS location request
- Matches tracking (local for demo)
- County-aware (Nairobi, Mombasa, Kisumu, Kiambu, etc.)

## Setup

1. Clone the repo
2. `npm install`
3. `npm run dev` for local
4. Deploy to Netlify (linked to this repo)
5. In Netlify dashboard → Identity → Enable Identity
6. (Optional) Configure registration, providers

## Tech

- React + Vite + TypeScript
- Netlify Functions + Blobs
- Netlify Identity
- Hosted on Netlify

## Next Steps

- Real profile storage in Blobs
- Distance calculation (Haversine)
- Real-time chat
- Photo uploads
- M-Pesa integration
- Report/block system
- Filters (age, distance, tribe, religion)

Built for Kenyans to connect nearby. Karibu!
