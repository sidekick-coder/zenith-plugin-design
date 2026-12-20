import type { DesignEvents } from './contracts/events'

export {} 

declare module '@sidekick-coder/zenith-kit/server' {
    interface EventContract extends DesignEvents {

    }
}
