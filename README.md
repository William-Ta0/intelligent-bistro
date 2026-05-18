# 🥖 The Intelligent Bistro

A premium take-home demo: a React Native (Expo) ordering app that lets you browse a menu, manage a cart, and place orders through a conversational AI (Google Gemini).

Free-form requests like _"Add two spicy chicken sandwiches and a large water"_ become real cart mutations.

```
IB/
├── server/   # Node + Express + TypeScript + Google Gemini
└── my-app/   # Expo (React Native) + NativeWind + Expo Router
```

---

## Quick start

### 1. Backend — `server/`

```bash
cd server
npm install
cp .env.example .env       # then paste your GEMINI_API_KEY=...
npm run dev                # http://localhost:3000
```

Get a Gemini API key from [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey).

Smoke-test the API:

```bash
curl -s localhost:3000/health
curl -s localhost:3000/menu | jq '.items | length'
curl -s localhost:3000/chat -H 'content-type: application/json' \
  -d '{"message":"Add two spicy chicken sandwiches and a large water","cart":[],"history":[]}' \
  | jq
```

### 2. Mobile app — `my-app/`

```bash
cd my-app
npm install
npm run web                # easiest demo target: opens at http://localhost:8081
# or:
npm run ios                # iOS Simulator
npm run android            # Android Emulator
```

The app calls `http://localhost:3000` by default. Set `EXPO_PUBLIC_API_URL` to override for LAN demos:

```bash
EXPO_PUBLIC_API_URL=http://192.168.1.42:3000 npm run start
```

---

## How it works

### Conversational flow

1. App sends `{ message, cart, history }` to `POST /chat`.
2. Backend injects the **full menu** and **current cart** into the system prompt.
3. Gemini returns JSON matching a strict response schema (`responseSchema`):
   ```json
   {
     "reply": "Adding two spicy chicken sandwiches and a large water — that's $32.50 so far.",
     "actions": [
       { "type": "add", "itemId": "spicy-chicken-sandwich", "quantity": 2 },
       { "type": "add", "itemId": "bottled-water", "quantity": 1, "sizeId": "large" }
     ]
   }
   ```
4. Backend validates every action against the menu (drops unknown items, clamps quantity, etc.).
5. App applies the actions through the same cart reducer that handles taps — single source of truth, no drift.

### Action vocabulary

| Action  | Required fields                          | Effect                                |
|---------|------------------------------------------|---------------------------------------|
| `add`   | `itemId`, `quantity`                     | Adds to cart (merges matching lines)  |
| `update`| `lineId`, `quantity`                     | Changes quantity (0 removes)          |
| `remove`| `lineId`                                 | Removes a specific cart line          |
| `clear` | —                                        | Empties the cart                      |
| `noop`  | `reason`                                 | Couldn't fulfill — explained to guest |

### Backend endpoints

| Method | Path     | Body                                                       | Returns                          |
|--------|----------|------------------------------------------------------------|----------------------------------|
| GET    | `/health`| —                                                          | `{ ok, model }`                  |
| GET    | `/menu`  | —                                                          | `{ items: MenuItem[] }`          |
| POST   | `/chat`  | `{ message, cart, history }`                               | `{ reply, actions }`             |

### App architecture

- **State** — `CartProvider` (React Context + `useReducer`) is the single mutation point for both UI taps and AI actions. `ChatProvider` wraps it to send messages and toast user-visible feedback.
- **Routing** — Expo Router file-based routes: `index.tsx` (Menu), `chat.tsx`, `cart.tsx`.
- **Styling** — NativeWind v4 (Tailwind for RN). Custom theme tokens (cream / forest / tomato / coffee / ink).
- **Fonts** — Inter via `@expo-google-fonts/inter`.
- **Images** — `expo-image` with transitions.
- **Haptics** — `expo-haptics` light-impact on add-to-cart.
- **Animations** — `react-native-reanimated` v4 powers the action toast.

---

## Sample prompts to try

- `Add two spicy chicken sandwiches and a large water`
- `Make it three fries instead`
- `Anything vegetarian?`
- `Surprise me with two mains and a dessert`
- `Remove the burger`
- `Clear my cart`
- `Add a unicorn burger` _(graceful "not on the menu" handling)_

---