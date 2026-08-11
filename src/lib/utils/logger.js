/**
 * Utilidad de logging centralizado para SISALUD.
 * Facilita el manejo de errores y permite una futura integración sencilla
 * con servicios de monitoreo de errores como Sentry o Datadog.
 */

const isDev = process.env.NODE_ENV === 'development';

class Logger {
    error(message, ...optionalParams) {
        if (isDev) {
            console.error(`[ERROR] ${message}`, ...optionalParams);
        } else {
            // En producción también logueamos por ahora, pero aquí se integraría Sentry
            console.error(message, ...optionalParams);
        }
    }

    warn(message, ...optionalParams) {
        if (isDev) {
            console.warn(`[WARN] ${message}`, ...optionalParams);
        } else {
            console.warn(message, ...optionalParams);
        }
    }

    info(message, ...optionalParams) {
        if (isDev) {
            console.info(`[INFO] ${message}`, ...optionalParams);
        }
    }

    debug(message, ...optionalParams) {
        if (isDev) {
            console.debug(`[DEBUG] ${message}`, ...optionalParams);
        }
    }
}

export const logger = new Logger();
