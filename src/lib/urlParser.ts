import { AppStoreUrl } from '../types/app';

export function parseAppStoreUrl(url: string): AppStoreUrl {
  const cleanUrl = url.trim();

  // iOS App Store patterns
  const iosPatterns = [
    /^https:\/\/apps\.apple\.com\/[a-z]{2}\/app\/[^\/]+\/id(\d+)/,
    /^https:\/\/itunes\.apple\.com\/[a-z]{2}\/app\/[^\/]+\/id(\d+)/,
    /^https:\/\/apps\.apple\.com\/app\/id(\d+)/,
    /id(\d+)/ // fallback for just app ID
  ];

  // Google Play Store patterns
  const androidPatterns = [
    /^https:\/\/play\.google\.com\/store\/apps\/details\?id=([a-zA-Z0-9._]+)/,
    /id=([a-zA-Z0-9._]+)/ // fallback for package name
  ];

  // Check iOS patterns
  for (const pattern of iosPatterns) {
    const match = cleanUrl.match(pattern);
    if (match) {
      return {
        url: cleanUrl,
        platform: 'ios',
        appId: match[1],
        isValid: true
      };
    }
  }

  // Check Android patterns
  for (const pattern of androidPatterns) {
    const match = cleanUrl.match(pattern);
    if (match) {
      return {
        url: cleanUrl,
        platform: 'android',
        appId: match[1],
        isValid: true
      };
    }
  }

  return {
    url: cleanUrl,
    platform: 'ios', // default
    appId: '',
    isValid: false
  };
}

export function validateAppStoreUrl(url: string): boolean {
  const parsed = parseAppStoreUrl(url);
  return parsed.isValid;
}

export function buildAppStoreUrl(appId: string, platform: 'ios' | 'android'): string {
  if (platform === 'ios') {
    return `https://apps.apple.com/app/id${appId}`;
  } else {
    return `https://play.google.com/store/apps/details?id=${appId}`;
  }
}