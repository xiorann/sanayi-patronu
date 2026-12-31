'use strict';
const { onValueWritten } = require('firebase-functions/v2/database');
const { initializeApp } = require('firebase-admin/app');
const { getDatabase } = require('firebase-admin/database');
const { handle } = require('./audit');
const app = initializeApp();
// Veritabanı ve işlev aynı bölgede olmalı. Yalnız skor dalını dinler.
exports.skorDenetim = onValueWritten({
  ref: '/skor/{uid}', region: 'europe-west1', instance: 'sanayi-patronu-default-rtdb',
  retry: true, maxInstances: 3
}, event => handle(event, { ref: path => event.data.after.ref.root.child(path) }));
