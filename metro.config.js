// metro.config.js
const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const projectRoot = __dirname;
const shimsRoot = path.join(projectRoot, 'shims');

const defaultConfig = getDefaultConfig(projectRoot);

// ensure resolver object exists
defaultConfig.resolver = defaultConfig.resolver || {};

defaultConfig.resolver.extraNodeModules = {
    ...(defaultConfig.resolver.extraNodeModules || {}),

    // Force Metro to use the app's react / react-native
    react: path.join(projectRoot, 'node_modules', 'react'),
    'react-native': path.join(projectRoot, 'node_modules', 'react-native'),

    // Map Node-only and build-time packages to local shims so they are not bundled into RN runtime
    '@expo/config-plugins': path.join(shimsRoot, 'expo-config-plugins.js'),
    fs: path.join(shimsRoot, 'node-shims', 'fs.js'),
    assert: path.join(shimsRoot, 'node-shims', 'assert.js'),
    path: path.join(shimsRoot, 'node-shims', 'path.js'),
};

defaultConfig.resolver.resolverMainFields = ['react-native', 'main', 'module', 'browser'];

// Make Metro watch the shims folder
defaultConfig.watchFolders = Array.from(
    new Set([...(defaultConfig.watchFolders || []), shimsRoot])
);

// If you have a local/symlinked SDK package, add its path here so Metro watches it.
// Example: path.join(projectRoot, '../react-native-sdk')
//
// defaultConfig.watchFolders.push(path.join(projectRoot, '../path-to-local-sdk'))

// Optionally allow symlinked modules to resolve correctly:
defaultConfig.server = {
    ...(defaultConfig.server || {}),
};



module.exports = defaultConfig;
