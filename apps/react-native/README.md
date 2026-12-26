# React Native test app

A small Expo app that uses every component in `@failtedesign/react-native`, for Hydrometer to scan.

## Run it

The design system's packages are private, in the `failtedesign` organization's GitHub Packages. `.npmrc` sends npm there for them. It has no token in it.

1. On GitHub, create a classic personal access token with only the `read:packages` scope.
2. Sign in to npm with it. Your username is your GitHub username, and your password is the token:

   ```sh
   npm login --scope=@failtedesign --auth-type=legacy --registry=https://npm.pkg.github.com
   ```

   npm saves the token in `.npmrc` in your home folder, not here. Never commit a token.

3. Install and start it:

   ```sh
   npm install
   npm run ios
   ```

   `npm run ios` opens it in Expo Go on the iOS simulator, and `npm run android` on an Android emulator.
