# So, to make this test app work I ran:

### IN THE SDK Directory ([https://github.com/pngme/pngme-expo-sdk](https://github.com/pngme/pngme-expo-sdk)):
```shell
npm i
npm run prepare 
npm pack
```

### IN THIS APP DIRECTORY
```shell
npm install "../rob-expo-sdk/pngme-react-native-sms-pngme-android-7.0.7.tgz" # Or whatever the pack command above created
npm install
npx expo prebuild --platform android
npx expo run:android
```

After that hopefully everything works!
