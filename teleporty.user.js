// ==UserScript==
// @name         Margonem NI — Teleporty
// @namespace    https://github.com/Doiua97/teleport-queue
// @version      0.1.7
// @description  Przeloty po e2 
// @author       Doiua
// @match        https://*.margonem.pl/*
// @match        https://*.margonem.com/*
// @run-at       document-idle
// @updateURL    https://raw.githubusercontent.com/Doiua97/teleport-queue/main/teleporty.user.js
// @downloadURL  https://raw.githubusercontent.com/Doiua97/teleport-queue/main/teleporty.user.js
// @require      https://raw.githubusercontent.com/Doiua97/teleport-queue/040efb9c11192651b8c71266cc22fa054d5b7920/teleporty.core.js?v=0.1.7
// @resource     tp_css https://raw.githubusercontent.com/Doiua97/teleport-queue/040efb9c11192651b8c71266cc22fa054d5b7920/teleporty.css?v=0.1.7
// @resource     tp_icon https://raw.githubusercontent.com/Doiua97/teleport-queue/040efb9c11192651b8c71266cc22fa054d5b7920/assets/widget.png?v=0.1.7
// @grant        unsafeWindow
// @grant        GM_getResourceText
// @grant        GM_getResourceURL
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// ==/UserScript==

(() => {
    'use strict';
    globalThis.TeleportQueue.boot({
        win: unsafeWindow,
        css: () => GM_addStyle(GM_getResourceText('tp_css')),
        icon: GM_getResourceURL('tp_icon'),
        get: (key, value) => GM_getValue(key, value),
        set: (key, value) => GM_setValue(key, value)
    });
})();
