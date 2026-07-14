export class LoggerService {
  static info(message: string, meta?: unknown) {
    if (process.env.NODE_ENV !== 'production') {
      console.log(`[INFO]: ${message}`, meta || '');
    }
  }

  static warn(message: string, meta?: unknown) {
    console.warn(`[WARN]: ${message}`, meta || '');
  }

  static error(message: string, error?: unknown) {
    console.error(`[ERROR]: ${message}`, error || '');
    // In production, integrate with Sentry or PostHog
  }
}
