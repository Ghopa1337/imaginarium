# Imaginarium Mobile

Modular React Native starter built with Expo and TypeScript.

## Scripts

```bash
npm run start
npm run android
npm run ios
npm run web
npm run typecheck
```

If Expo tries to reach the network during local start, use:

```bash
npm run start -- --offline
```

## Structure

```text
src/
  application/  app providers, navigation and bootstrapping
  screens/      route-level screens
  features/     reusable user actions and feature state
  entities/     domain models and entity data
  shared/       UI kit, theme, API client and common utilities
```

The aliases are configured in `tsconfig.json` and `babel.config.js`:

```text
@app/*
@screens/*
@features/*
@entities/*
@shared/*
```
