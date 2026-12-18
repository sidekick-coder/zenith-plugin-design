import { container } from '@sidekick-coder/zenith-kit/server'
import DesignService from '#server/services/DesignService.ts'

const design = container.proxy(DesignService)

export default design
