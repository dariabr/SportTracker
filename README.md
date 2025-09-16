# Getting Started

Sports Performance Tracker

Cross-platform React Native module and demo app for recording sports performances.
Implemented in TypeScript, with Zod validation, React Hook Form, Redux state management, i18n, and configurable optional fields.

The app demonstrates a standalone, reusable Sports Performance module:
• Performance List screen showing all recorded performances.
• Add/Edit Performance screen driven by configuration.
• Optional fields: distance, duration, heartRate, notes.
• Data validation using Zod.
• State stored in Redux (in-memory only).
• Cross-platform date picker and input handling.
• i18n support for multiple languages (Czech, English).
• Standalone components for reusability.

Configuration (src/modules/sportsPerformance/config/config.ts)

export const defaultConfig = {
enabledFields: ['distance', 'duration', 'heartRate', 'notes'],
listFields: ['title', 'date', 'distance', 'duration'],
sortBy: 'date',
};

Fields in enabledFields will appear in the form, listFields in the list view.

Limitations
• Performances are stored in-memory (lost on app restart).
• Config changes require app reload.
• No persistent DB/AsyncStorage in this demo version.

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.
