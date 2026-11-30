type VisibilityDb={prepare(sql:string):{first<T>():Promise<T|null>;bind(...values:unknown[]):{first<T>():Promise<T|null>}}};

export async function siteIsPublic(db:VisibilityDb):Promise<boolean>{
  const row=await db.prepare("SELECT value FROM settings WHERE key='site_visibility'").first<{value:string}>();
  return !row||JSON.parse(row.value).hidden!==true;
}

export function requiresVisibilityCheck(path:string):boolean{
  if(/^\/admin(?:\.html)?\/?$/.test(path)||/^\/api\/admin\/?$/.test(path))return false;
  return path.startsWith('/api/')||path==='/robots.txt'||path==='/sitemap.xml'||! /\.[a-z0-9]+$/i.test(path)||path.toLowerCase().endsWith('.html');
}

export async function validAdminSession(request:Request,db:VisibilityDb):Promise<boolean>{
  const raw=request.headers.get('Cookie')?.match(/(?:^|;\s*)morada_admin=([^;]+)/)?.[1];if(!raw)return false;
  const bytes=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw)));
  const digest=Array.from(bytes,v=>v.toString(16).padStart(2,'0')).join('');
  return Boolean(await db.prepare('SELECT token FROM sessions WHERE token=? AND expires>?').bind(digest,Date.now()).first());
}

export function unavailablePage():Response{
  return new Response('<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Volvemos pronto · La Morada</title><link rel="stylesheet" href="/maintenance.css"></head><body><main><img src="/assets/brand/logo-dark.webp" width="118" height="101" alt="La Morada"><h1>Volvemos pronto.</h1><p>La página de La Morada no está disponible temporalmente. Vuelve a visitarnos más tarde.</p><a href="/admin">Acceso del equipo</a></main></body></html>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Retry-After':'3600'}});
}
