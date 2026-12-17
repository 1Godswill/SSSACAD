package com.ststephens.sssacad;

import android.os.Bundle;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(AlertsPlugin.class);
        super.onCreate(savedInstanceState);
        try { getBridge().getWebView().getSettings().setTextZoom(100); } catch (Exception ignored) { }

        // Phone Back button: ask the page (www/back-handler.js) to go one step back inside the app.
        // It answers "exit" only when the person is on the home screen and pressed Back twice.
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                WebView web = null;
                try { web = getBridge().getWebView(); } catch (Exception ignored) { }
                if (web == null) { finish(); return; }
                try {
                    web.evaluateJavascript(
                        "(function(){try{return window.__appBack?window.__appBack():'exit';}catch(e){return 'exit';}})()",
                        value -> {
                            // value is a JSON string such as "\"handled\""; anything but "handled" closes the app
                            if (value == null || !value.contains("handled")) finish();
                        });
                } catch (Exception e) {
                    finish();
                }
            }
        });
    }
}
