/** Stable identifiers from the Phase 2 screen inventory. */
export const screens = [
  { id: 'S-01', path: '/splash', title: 'common.appName', public: true, next: 'S-02' },
  { id: 'S-02', path: '/onboarding', title: 'shell.onboarding', public: true, parent: 'S-01', next: 'S-03' },
  { id: 'S-03', path: '/login', title: 'shell.login', public: true, parent: 'S-02', next: 'S-04' },
  { id: 'S-04', path: '/', title: 'nav.home' },
  { id: 'S-05', path: '/attendance', title: 'attendance.title', parent: 'S-04', section: 'progress' },
  { id: 'S-06', path: '/attendance/:code', title: 'shell.attendanceDetail', parent: 'S-05', section: 'progress' },
  { id: 'S-07', path: '/marks', title: 'marks.title', parent: 'S-04', section: 'progress' },
  { id: 'S-08', path: '/marks/:code', title: 'shell.marksDetail', parent: 'S-07', section: 'progress' },
  { id: 'S-09', path: '/transcript', title: 'shell.transcript', parent: 'S-04', section: 'progress' },
  { id: 'S-10', path: '/progress', title: 'shell.degreeProgress', parent: 'S-04', section: 'progress' },
  { id: 'S-11', path: '/registration', title: 'nav.registration', parent: 'S-04', section: 'registration' },
  { id: 'S-12', path: '/registration/search', title: 'registration.addTitle', parent: 'S-11', section: 'registration' },
  { id: 'S-13', path: '/fees', title: 'fees.title', parent: 'S-04', section: 'fees' },
  { id: 'S-14', path: '/fees/how-to-pay', title: 'fees.howToPay', parent: 'S-13', section: 'fees' },
  { id: 'S-15', path: '/requests', title: 'requests.title', parent: 'S-04', section: 'requests' },
  { id: 'S-16', path: '/requests/:id', title: 'shell.requestDetail', parent: 'S-15', section: 'requests' },
  { id: 'S-17', path: '/alerts', title: 'notifications.title', parent: 'S-04', tab: 'alerts' },
  { id: 'S-18', path: '/settings/notifications', title: 'notifications.settings.screen', parent: 'S-17', section: 'settings', tab: 'alerts' },
  { id: 'S-19', path: '/profile', title: 'profile.title', parent: 'S-04', tab: 'profile' },
  { id: 'S-20', path: '/settings/display', title: 'shell.displaySettings', parent: 'S-19', section: 'settings', tab: 'profile' },
  { id: 'S-21', path: '/help', title: 'glossary.title', parent: 'S-04', section: 'settings' },
];

export const screenById = Object.fromEntries(screens.map((screen) => [screen.id, screen]));
