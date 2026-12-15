declare module 'react-native-config' {
  export interface NativeConfig {
    APP_ENV: 'development' | 'staging' | 'production';
    BASE_API_URL: string;
    GOOGLE_WEB_CLIENT_ID?: string;
    GOOGLE_IOS_CLIENT_ID?: string;
  }

  export const Config: NativeConfig;
  export default Config;
}
