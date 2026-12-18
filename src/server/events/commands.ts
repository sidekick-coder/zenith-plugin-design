import path from 'node:path'
import { defineListener } from '@sidekick-coder/zenith-kit/server'

export default defineListener('cli:registered', ({ cli }) => {
    cli.addSource({ directory: path.resolve(import.meta.dirname, '../commands'), })
})
