import { CliCommand } from '@sidekick-coder/zenith-kit/server'
import { tsdown, vite } from '@sidekick-coder/zenith-kit/build'

const program = new CliCommand()

async function expose(){
    await tsdown({
        index: 'src/server/expose.ts',
        outDir: 'dist/expose-server',
        tsconfig: 'tsconfig.server.json',
        externals: ['@sidekick-coder/zenith-kit', 'valibot'],
        folders: [
            'src/server/facades',
            'src/server/contracts',
        ],
    })

    await tsdown({
        index: 'src/shared/expose.ts',
        folders: [
            'src/shared/schemas',
            'src/shared/utils',
        ],
        outDir: 'dist/expose-shared',
        tsconfig: 'tsconfig.shared.json',
        externals: ['@sidekick-coder/zenith-kit']
    })

    await vite({
        name: 'expose',
        index: 'src/client/expose.ts',
        folders: ['src/client/utils'],
        outDir: 'dist/expose-client',
        tsconfig: 'tsconfig.client.json',
        externals: ['@sidekick-coder/zenith-kit'],
    })
}

program.
    name('build')
    .description('Builds the project')
    .option('-c, --contexts <contexts>', 'context to build')
    .action(async (options) => {
        let contexts = ['server', 'expose', 'client']

        if (options.contexts) {
            contexts = options.contexts.split(',')
        }

        if (contexts.includes('server')) {
            // await server()
        }

        if (contexts.includes('expose')) {
            await expose()
        }
    })

program.parse(process.argv)




