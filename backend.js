// Small client for the public database functions (see supabase/schema.sql).
window.Backend = (() => {
  'use strict';
  const settings = (window.SITE_CONFIG && window.SITE_CONFIG.backend) || {};
  const url = String(settings.url || '').replace(/\/+$/, '');
  const key = String(settings.anonKey || '');

  async function rpc(name, args = {}) {
    const response = await fetch(`${url}/rest/v1/rpc/${name}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: key },
      body: JSON.stringify(args)
    });
    if (!response.ok) throw new Error(`Backend error ${response.status}`);
    return response.json();
  }

  return { ready: Boolean(url && key), url, key, rpc };
})();
