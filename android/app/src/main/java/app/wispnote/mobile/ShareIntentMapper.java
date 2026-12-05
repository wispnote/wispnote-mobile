package app.wispnote.mobile;

import android.content.Intent;
import android.net.Uri;

/**
 * Turns a share from another app (ACTION_SEND with text) into a deep link the JavaScript side
 * already knows how to receive: wispnote://share?text=...&subject=...
 *
 * React Native delivers VIEW intents to JS through Linking, so no native module is needed.
 */
public final class ShareIntentMapper {

    private static final String SCHEME = "wispnote";
    private static final String HOST = "share";
    private static final String PARAM_TEXT = "text";
    private static final String PARAM_SUBJECT = "subject";
    private static final String TEXT_MIME_PREFIX = "text/";

    private ShareIntentMapper() {
    }

    public static Intent toDeepLink(Intent intent) {
        if (!isTextShare(intent)) {
            return intent;
        }

        CharSequence text = intent.getCharSequenceExtra(Intent.EXTRA_TEXT);

        if (text == null || text.toString().trim().isEmpty()) {
            return intent;
        }

        Uri.Builder uri = new Uri.Builder()
                .scheme(SCHEME)
                .authority(HOST)
                .appendQueryParameter(PARAM_TEXT, text.toString());

        CharSequence subject = intent.getCharSequenceExtra(Intent.EXTRA_SUBJECT);

        if (subject != null && !subject.toString().trim().isEmpty()) {
            uri.appendQueryParameter(PARAM_SUBJECT, subject.toString());
        }

        Intent deepLink = new Intent(Intent.ACTION_VIEW, uri.build());
        deepLink.setFlags(intent.getFlags());

        return deepLink;
    }

    private static boolean isTextShare(Intent intent) {
        return intent != null
                && Intent.ACTION_SEND.equals(intent.getAction())
                && intent.getType() != null
                && intent.getType().startsWith(TEXT_MIME_PREFIX);
    }
}
