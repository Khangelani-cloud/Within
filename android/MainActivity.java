package app.within.conversationcards;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.*;
import android.view.WindowInsets;
import java.io.IOException;

public final class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        WebView view = new WebView(this);
        view.setBackgroundColor(0xfffaf8f2);
        if (android.os.Build.VERSION.SDK_INT >= 35) {
            view.setOnApplyWindowInsetsListener((v, insets) -> {
                android.graphics.Insets bars = insets.getInsets(
                    WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                v.setPadding(bars.left, bars.top, bars.right, bars.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        WebSettings settings = view.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        view.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
                return true;
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest req) {
                android.net.Uri uri = req.getUrl();
                String path = uri.getPath();
                if (!HOST.equals(uri.getHost()) || !"https".equals(uri.getScheme())
                        || path == null || !path.matches("/[a-zA-Z0-9_-]+[.][a-zA-Z0-9]+")) return null;
                String ext = MimeTypeMap.getFileExtensionFromUrl(uri.toString());
                String mime = MimeTypeMap.getSingleton().getMimeTypeFromExtension(ext);
                if ("js".equals(ext)) mime = "application/javascript";
                if ("woff2".equals(ext)) mime = "font/woff2";
                if ("webmanifest".equals(ext)) mime = "application/manifest+json";
                try {
                    return new WebResourceResponse(mime, null, getAssets().open(path.substring(1)));
                } catch (IOException missing) { return null; }
            }
        });
        setContentView(view);
        view.loadUrl("https://" + HOST + "/index.html");
    }
}
