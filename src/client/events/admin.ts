import { defineListener } from '@sidekick-coder/zenith-kit/client'

export default defineListener('admin:registered', ({ admin }) => {
    admin.menu.addGroup({
        id: 'design',
        label: $t('desgin'),
    })

    admin.menu.add({
        label: 'config',
        icon: 'settings',
        group: 'design',
        to: '/design/config',
    })

    admin.menu.add({
        label: 'tokens',
        icon: 'key-round',
        group: 'design',
        to: '/design/tokens',
    })
})
