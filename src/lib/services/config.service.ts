export class ConfigService {
  static get(key: string, defaultValue?: string): string {
    return process.env[key] || defaultValue || '';
  }

  static getRequired(key: string): string {
    const value = process.env[key];
    if (!value) {
      throw new Error(`Configuration Error: Missing required environment variable ${key}`);
    }
    return value;
  }

  static get isProduction(): boolean {
    return process.env.NODE_ENV === 'production';
  }
}
