import type DesignService from '#server/services/DesignService.ts'

export interface DesignEvents {
    'design:registered': {
        design: DesignService
    }
}
