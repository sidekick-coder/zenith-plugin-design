import { CliCommand } from '@sidekick-coder/zenith-kit/server'
import design from '#server/facades/design.ts'

const command = new CliCommand('pallet:show')

command
    .helpGroup('design')
    .requiredOption('-i, --id <id>', 'The ID of the pallet to load')
    .action(async (options) => {
        const { id } = options

        const all = design.pallets.list()
        const pallet = all.find(p => p.id === id)

        if (!pallet) {
            console.error(`Pallet ${id} not found.`)
            process.exit(1)
        }

        console.log(JSON.stringify(pallet, null, 2))
    })

export default command
