import { useEffect, useState } from 'react';

import { useMemberSetting } from 'api/memberSettings';
import { NOOP } from 'constants/noop';
import { useAuthContext } from 'context/AuthProvider';
import storage, { STORAGE_KEYS } from 'helpers/storage';

import { AI_PERMISSION_RETRY_INTERVAL } from './AppNavigation.constants';

export function useAiPermissionGate() {
  const { authState } = useAuthContext();
  const { isInitialising, isSignedIn } = authState;
  const [hasAnswered, setHasAnswered] = useState(false);
  const { data: memberSetting } = useMemberSetting({
    queryParams: {
      enabled: isSignedIn,
      refetchInterval: ({ state }) =>
        state.status === 'error' ? AI_PERMISSION_RETRY_INTERVAL : false,
    },
  });
  const isAnswered = memberSetting?.aiProcessingEnabled !== undefined;

  useEffect(() => {
    async function syncStoredAnswer() {
      if (!isSignedIn) {
        await storage.writeStorage(STORAGE_KEYS.AI_PERMISSION_ANSWERED, false);
        setHasAnswered(false);
        return;
      }

      setHasAnswered(!!(await storage.readStorage(STORAGE_KEYS.AI_PERMISSION_ANSWERED)));
    }

    if (!isInitialising) {
      syncStoredAnswer().catch(NOOP);
    }
  }, [isInitialising, isSignedIn]);

  useEffect(() => {
    if (isSignedIn && memberSetting) {
      storage.writeStorage(STORAGE_KEYS.AI_PERMISSION_ANSWERED, isAnswered);
    }
  }, [isSignedIn, memberSetting, isAnswered]);

  return {
    isAiPermissionLoading: isSignedIn && !memberSetting && !hasAnswered,
    isAiPermissionPending: isSignedIn && !!memberSetting && !isAnswered,
  };
}
