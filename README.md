# WispNote Mobile

Quick notes on your phone, written like a chat with yourself. Type a thought, send it, done. Share a link or text from any app and it lands in the same chat.

Every note syncs to your [WispNote](https://wispnote.app) account, next to what you saved on the desktop.

Early and in progress. Android first, iOS next.

## Run

```bash
yarn
cp .env.example .env.development   # BASE_API_URL points at the WispNote backend
yarn android                       # or: yarn ios
```

The backend lives in [wispnote/wispnote](https://github.com/wispnote/wispnote); `make up` there starts it on http://localhost:8090.

Built with Expo 58 and React Native 0.88.
