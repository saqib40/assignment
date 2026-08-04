/* eslint-disable @typescript-eslint/no-var-requires */
const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const defaultConfig = getDefaultConfig(__dirname);

defaultConfig.resolver.sourceExts.push('cjs');

// On native, @firebase/app's "exports" map offers only "require"/"default"
// (no "react-native" condition). Metro resolves our ESM `import` to the ESM
// build (dist/esm/index.esm2017.js) while @firebase/auth's RN build
// `require('@firebase/app')` resolves to the CJS build
// (dist/index.cjs.js). Two @firebase/app copies => two auth component
// registries => "Component auth has not been registered yet".
// Force @firebase/app to the single CJS build on non-web so the whole app
// shares one registry.
const originalResolveRequest = defaultConfig.resolver.resolveRequest;
defaultConfig.resolver.resolveRequest = (context, moduleName, platform) => {
  if (platform !== 'web' && moduleName === '@firebase/app') {
    return {
      filePath: path.resolve(
        __dirname,
        'node_modules/@firebase/app/dist/index.cjs.js'
      ),
      type: 'sourceFile',
    };
  }
  if (originalResolveRequest) {
    return originalResolveRequest(context, moduleName, platform);
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = defaultConfig;