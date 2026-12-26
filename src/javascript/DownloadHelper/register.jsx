import {registry} from '@jahia/ui-extender';
import {Download} from '@jahia/moonstone';
import DownloadHelperAdmin from './DownloadHelper';
import React from 'react';

export default function registerDownloadHelper() {
    registry.add('adminRoute', 'downloadHelper', {
        targets: ['administration-server-systemHealth:10'],
        requiredPermission: 'adminDownloadHelper',
        icon: <Download/>,
        label: 'download-helper:label.menu_entry',
        isSelectable: true,
        render: () => <DownloadHelperAdmin/>
    });
}
