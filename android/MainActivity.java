package __PKG__;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.*;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

/** Contenitore: serve i file di assets/www da un indirizzo interno, senza passare dalla rete. */
public class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private WebView web;

    static String mime(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "text/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".wasm")) return "application/wasm";
        if (p.endsWith(".woff2")) return "font/woff2";
        if (p.endsWith(".webp")) return "image/webp";
        if (p.endsWith(".jpg")) return "image/jpeg";
        if (p.endsWith(".mp4")) return "video/mp4";
        if (p.endsWith(".m4a")) return "audio/mp4";
        if (p.endsWith(".glb")) return "model/gltf-binary";
        if (p.endsWith(".json")) return "application/json";
        return "text/plain";
    }

    private static final int FOTO = 64;
    private ValueCallback<Uri[]> attesa;

    /** La foto scelta torna alla pagina, che la ritaglia e la tiene solo sul telefono. */
    @Override protected void onActivityResult(int cod, int esito, Intent dati) {
        super.onActivityResult(cod, esito, dati);
        if (cod != FOTO || attesa == null) return;
        Uri u = esito == RESULT_OK && dati != null ? dati.getData() : null;
        attesa.onReceiveValue(u == null ? null : new Uri[]{u});
        attesa = null;
    }

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("__BG__"));
        web.setOverScrollMode(android.view.View.OVER_SCROLL_NEVER);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        web.addJavascriptInterface(new Bridge(), "Android");
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams par) {
                if (attesa != null) attesa.onReceiveValue(null);
                attesa = cb;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("image/*");
                try { startActivityForResult(Intent.createChooser(i, null), FOTO); }
                catch (Exception e) { attesa = null; return false; }
                return true;
            }
        });
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (!HOST.equals(u.getHost())) return null;
                String p = u.getPath();
                if (p == null || p.equals("/")) p = "/index.html";
                try {
                    InputStream in = getAssets().open("www" + p);
                    String m = mime(p);
                    boolean bin = m.startsWith("font/") || m.startsWith("image/w") || m.startsWith("image/j") || m.startsWith("video/") || m.startsWith("audio/") || m.startsWith("model/") || m.equals("application/wasm");
                    Map<String, String> h = new HashMap<>();
                    h.put("Cache-Control", "no-cache");
                    return new WebResourceResponse(m, bin ? null : "utf-8", 200, "OK", h, in);
                } catch (Exception e) {
                    return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", new HashMap<String, String>(), null);
                }
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if (HOST.equals(r.getUrl().getHost())) return false;
                if ("https".equals(r.getUrl().getScheme())) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl())); } catch (Exception ignored) { }
                }
                return true;
            }
        });
        setContentView(web);
        web.loadUrl("https://" + HOST + "/index.html");
    }

    class Bridge {
        @JavascriptInterface public void chiudi() { runOnUiThread(new Runnable() { @Override public void run() { finish(); } }); }
    }

    @Override public void onBackPressed() {
        web.evaluateJavascript("window.onBack ? window.onBack() : false", new ValueCallback<String>() {
            @Override public void onReceiveValue(String v) { if (!"true".equals(v)) finish(); }
        });
    }
    @Override protected void onPause() { super.onPause(); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
}
