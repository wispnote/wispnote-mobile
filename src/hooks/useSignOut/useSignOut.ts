import { useAuthContext } from 'context/AuthProvider';
import { useChatContext } from 'context/ChatProvider';

// Everything tied to the signed-in member is cleared here, so the next person to sign in on this
// device does not see it.
function useSignOut() {
  const { authDispatch } = useAuthContext();
  const { chatDispatch } = useChatContext();

  async function signOut() {
    chatDispatch.clear();
    await authDispatch.signOut();
  }

  return { signOut };
}

export default useSignOut;
