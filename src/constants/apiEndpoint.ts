const API_ENDPOINT = {
  REGISTER: '/v1/register',
  LOGIN: '/v1/login',
  LOGIN_GOOGLE_ID_TOKEN: '/v1/login/google/id-token',
  LOGIN_APPLE_ID_TOKEN: '/v1/login/apple/id-token',
  REFRESH_TOKEN: '/v1/refresh',
  EMAIL_VERIFICATION_CONFIRM: '/v1/email-verification/confirm',
  EMAIL_VERIFICATION_RESEND: '/v1/email-verification/resend',
  MEMBERS_ME: '/v1/members/me',
  MEMBER_SETTINGS: '/v1/members/me/settings',
  MEMBER_FEATURE_FLAGS: '/v1/members/me/feature-flags',
  NOTES: '/v1/notes',
  NOTE_DETAIL: '/v1/notes/{noteId}',
  NOTE_VOLUME: '/v1/notes/volume',
  SOURCES: '/v1/sources',
  AUTOMATIONS: '/v1/automations',
  AUTOMATION_DETAIL: '/v1/automations/{automationId}',
  NOTE_GROUPS: '/v1/note-groups',
  NOTE_GROUP_DETAIL: '/v1/note-groups/{noteGroupId}',
  NOTE_GROUP_NOTES: '/v1/note-groups/{noteGroupId}/notes',
  NOTE_GROUP_NOTE_DETAIL: '/v1/note-groups/{noteGroupId}/notes/{noteId}',
};

export const TOKEN_PAIR_ENDPOINTS: string[] = [
  API_ENDPOINT.LOGIN,
  API_ENDPOINT.LOGIN_GOOGLE_ID_TOKEN,
  API_ENDPOINT.LOGIN_APPLE_ID_TOKEN,
  API_ENDPOINT.EMAIL_VERIFICATION_CONFIRM,
];

export default API_ENDPOINT;
