import fs from 'fs'
import { defineConfig, globalLogger as logger } from 'tsdown'

export default defineConfig({
    entry: [
        'src/server/index.ts',
        'src/server/api/**/*.ts',
        'src/server/events/**/*.ts',
    ],
    outDir: 'dist/server',
    tsconfig: 'tsconfig.server.json',
    minify: true,
    unbundle: true,
    dts: false,
    hooks(hooks) {
        // copy resources to dist/server/resources
        hooks.hook('build:done', async () => {
            const resources = { 'src/server/pallets': 'dist/server/pallets', }

            for (const [src, dest] of Object.entries(resources)) {
                fs.cpSync(src, dest, { recursive: true })

                logger.info(`${src} copied to ${dest}`)
            }
        })
    }

})

