import type {
  Scripts_AnnouncementBarInit_AnnouncementBarInit_AnnouncementId,
  Scripts_AnnouncementBarInit_AnnouncementBarInit_BaseDismissKey,
  Scripts_AnnouncementBarInit_AnnouncementBarInit_DismissDataAttribute,
  Scripts_AnnouncementBarInit_AnnouncementBarInit_DismissStorageKey,
  Scripts_AnnouncementBarInit_AnnouncementBarInit_Lines,
  Scripts_AnnouncementBarInit_AnnouncementBarInit_Options,
  Scripts_AnnouncementBarInit_AnnouncementBarInit_Returns,
  Scripts_AnnouncementBarInit_AnnouncementBarInit_SerializedDismissStorageKey,
  Scripts_AnnouncementBarInit_AnnouncementBarInit_SerializedStorageType,
  Scripts_AnnouncementBarInit_AnnouncementBarInit_StorageLookupLine,
  Scripts_AnnouncementBarInit_AnnouncementBarInit_StorageType,
} from '../types/scripts/announcement-bar-init.d.ts';

/**
 * Scripts - Announcement Bar Init - Announcement Bar Init.
 *
 * Generates an inline JavaScript string that checks browser storage for a
 * previously dismissed announcement bar state and sets the corresponding
 * data attribute on the document element at page load.
 *
 * @param {Scripts_AnnouncementBarInit_AnnouncementBarInit_Options} options - Options.
 *
 * @returns {Scripts_AnnouncementBarInit_AnnouncementBarInit_Returns}
 *
 * @since 0.15.0
 */
export function announcementBarInit(options: Scripts_AnnouncementBarInit_AnnouncementBarInit_Options): Scripts_AnnouncementBarInit_AnnouncementBarInit_Returns {
  const announcementId: Scripts_AnnouncementBarInit_AnnouncementBarInit_AnnouncementId = options['announcementId'] ?? '';
  const baseDismissKey: Scripts_AnnouncementBarInit_AnnouncementBarInit_BaseDismissKey = (announcementId !== '') ? `docusaurus.announcement.dismiss.${announcementId}` : 'docusaurus.announcement.dismiss';
  const dismissStorageKey: Scripts_AnnouncementBarInit_AnnouncementBarInit_DismissStorageKey = `${baseDismissKey}${options['siteStorage']['namespace']}`;
  const dismissDataAttribute: Scripts_AnnouncementBarInit_AnnouncementBarInit_DismissDataAttribute = 'data-announcement-bar-initially-dismissed';
  const storageType: Scripts_AnnouncementBarInit_AnnouncementBarInit_StorageType = (options['siteStorage']['type'] !== '') ? options['siteStorage']['type'] : 'localStorage';
  const serializedStorageType: Scripts_AnnouncementBarInit_AnnouncementBarInit_SerializedStorageType = JSON.stringify(storageType).replaceAll('<', '\\u003c');
  const serializedDismissStorageKey: Scripts_AnnouncementBarInit_AnnouncementBarInit_SerializedDismissStorageKey = JSON.stringify(dismissStorageKey).replaceAll('<', '\\u003c');
  const storageLookupLine: Scripts_AnnouncementBarInit_AnnouncementBarInit_StorageLookupLine = (storageType === 'none') ? '      return false;' : `      return window[${serializedStorageType}].getItem(${serializedDismissStorageKey}) === 'true';`;

  const lines: Scripts_AnnouncementBarInit_AnnouncementBarInit_Lines = [
    '(function() {',
    '  function isDismissed() {',
    '    try {',
    storageLookupLine,
    '    } catch (err) {}',
    '    return false;',
    '  }',
    `  document.documentElement.setAttribute('${dismissDataAttribute}', isDismissed());`,
    '})();',
  ];

  return lines.join('\n');
}
