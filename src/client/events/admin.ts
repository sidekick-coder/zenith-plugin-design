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
        to: '/admin/design/config',
    })

    admin.menu.add({
        label: 'tokens',
        icon: 'boxes',
        group: 'design',
        to: '/admin/design/tokens',
    })

    admin.menu.add({
        label: 'pallets',
        icon: 'palette',
        group: 'design',
        to: '/admin/design/pallets',
    })

    admin.menu.add({
        label: 'fonts',
        icon: 'type',
        group: 'design',
        to: '/admin/design/fonts',
    })
})
