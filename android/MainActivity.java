package __PKG__;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.view.WindowManager;
import android.webkit.*;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/** Contenitore: serve i file di assets/www da un indirizzo interno, senza passare dalla rete. */
public class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private WebView web;
    private final long avvio = System.currentTimeMillis();
    private TextToSpeech voce;
    private int pronta; // 0 da accendere, 1 in avvio, 2 pronta, -1 assente
    private String[] prossima;

    private void esito(final String id, final String e) {
        runOnUiThread(new Runnable() { @Override public void run() {
            if (web != null) web.evaluateJavascript("window.onVoce&&onVoce('" + id.replaceAll("\\D", "") + "','" + e + "')", null);
        } });
    }

    /** Legge ad alta voce con la sintesi del telefono. */
    private void dici(String[] x) {
        if (pronta == -1) { esito(x[3], "manca"); return; }
        if (pronta < 2) {
            prossima = x;
            if (pronta == 1) return;
            pronta = 1;
            voce = new TextToSpeech(this, new TextToSpeech.OnInitListener() {
                @Override public void onInit(final int s) {
                    runOnUiThread(new Runnable() { @Override public void run() {
                        pronta = s == TextToSpeech.SUCCESS ? 2 : -1;
                        if (pronta == 2) voce.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                            @Override public void onStart(String id) { }
                            @Override public void onDone(String id) { esito(id, "fine"); }
                            @Override public void onError(String id) { esito(id, "fermo"); }
                        });
                        String[] p = prossima; prossima = null;
                        if (p != null) dici(p);
                    } });
                }
            });
            return;
        }
        int r = voce.setLanguage(Locale.forLanguageTag(x[1]));
        if (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) { esito(x[3], "manca"); return; }
        try { voce.setSpeechRate(Float.parseFloat(x[2])); } catch (NumberFormatException ignored) { }
        if (voce.speak(x[0], TextToSpeech.QUEUE_FLUSH, null, x[3]) != TextToSpeech.SUCCESS) esito(x[3], "fermo");
    }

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
            /** Se il sistema chiude il motore della pagina per liberare memoria, l'app riparte invece di chiudersi. */
            @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
                if (web != null) {
                    ((android.view.ViewGroup) web.getParent()).removeView(web);
                    web.destroy();
                    web = null;
                }
                if (System.currentTimeMillis() - avvio > 10000) recreate(); else finish();
                return true;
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
        @JavascriptInterface public void parla(final String t, final String lingua, final String vel, final String id) {
            runOnUiThread(new Runnable() { @Override public void run() { dici(new String[]{t, lingua, vel, id}); } });
        }
        @JavascriptInterface public void zitto() {
            runOnUiThread(new Runnable() { @Override public void run() { prossima = null; if (pronta == 2) voce.stop(); } });
        }
        /** Tiene acceso lo schermo mentre si pensa a una mossa o si ascolta una storia. */
        @JavascriptInterface public void sveglio(final boolean si) {
            runOnUiThread(new Runnable() { @Override public void run() {
                if (si) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            } });
        }
        @JavascriptInterface public void condividi(final String t) {
            runOnUiThread(new Runnable() { @Override public void run() {
                Intent i = new Intent(Intent.ACTION_SEND);
                i.setType("text/plain");
                i.putExtra(Intent.EXTRA_TEXT, t);
                try { startActivity(Intent.createChooser(i, null)); } catch (Exception ignored) { }
            } });
        }
    }

    @Override public void onBackPressed() {
        if (web == null) { finish(); return; }
        web.evaluateJavascript("window.onBack ? window.onBack() : false", new ValueCallback<String>() {
            @Override public void onReceiveValue(String v) { if (!"true".equals(v)) finish(); }
        });
    }
    @Override protected void onPause() { super.onPause(); if (web != null) web.onPause(); }
    @Override protected void onResume() { super.onResume(); if (web != null) web.onResume(); }
    @Override protected void onDestroy() { if (voce != null) voce.shutdown(); if (web != null) web.destroy(); super.onDestroy(); }
}
