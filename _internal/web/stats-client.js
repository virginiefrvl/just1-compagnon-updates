/* Just1 Compagnon — statistiques anonymes, opt-in uniquement. */
(function(){
 'use strict';
 var KEY='just1.stats.consent.v1', DEVICE='just1.stats.device.v1';
 var cfg=window.JUST1_STATS_CONFIG||{};
 function getDevice(){try{var id=localStorage.getItem(DEVICE);if(!id){id=(crypto.randomUUID?crypto.randomUUID():String(Date.now())+'-'+Math.random().toString(16).slice(2));localStorage.setItem(DEVICE,id);}return id;}catch(e){return null;}}
 function heartbeat(){if(!cfg.supabaseUrl||!cfg.supabaseAnonKey||!window.supabase)return;var id=getDevice();if(!id)return;var client=window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey);client.rpc('just1_heartbeat',{p_device_id:id}).catch(function(){});}
 function start(){heartbeat();setInterval(heartbeat,60000);}
 function ask(){var panel=document.createElement('aside');panel.id='just1StatsConsent';panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Statistiques anonymes');panel.innerHTML='<div><strong>Aider à améliorer Just1 Compagnon ?</strong><p>Tu peux autoriser l’envoi de statistiques anonymes : utilisateurs actifs et fréquentation. Aucun nom, e-mail ou emplacement de jeu n’est demandé. Tu peux refuser sans perdre aucune fonctionnalité.</p><div class="just1-stats-actions"><button type="button" data-choice="yes">Accepter</button><button type="button" data-choice="no">Refuser</button></div></div>';
 var style=document.createElement('style');style.textContent='#just1StatsConsent{position:fixed;z-index:99999;left:16px;right:16px;bottom:16px;display:flex;justify-content:center;color:#f3eee7;font:14px system-ui}#just1StatsConsent>div{max-width:620px;background:#15191f;border:1px solid #56504a;border-radius:14px;padding:18px;box-shadow:0 10px 40px #000b}#just1StatsConsent p{line-height:1.5;color:#c6c0b8;margin:8px 0 14px}.just1-stats-actions{display:flex;gap:10px}.just1-stats-actions button{border:0;border-radius:8px;padding:9px 16px;cursor:pointer;background:#e8a33d;color:#17120a;font-weight:700}.just1-stats-actions button[data-choice=no]{background:#343941;color:#fff}';document.head.appendChild(style);document.body.appendChild(panel);
 panel.addEventListener('click',function(e){var choice=e.target&&e.target.dataset&&e.target.dataset.choice;if(!choice)return;try{localStorage.setItem(KEY,choice==='yes'?'yes':'no');}catch(err){}panel.remove();if(choice==='yes')start();});
 }
 document.addEventListener('DOMContentLoaded',function(){var choice=null;try{choice=localStorage.getItem(KEY);}catch(e){}if(choice==='yes')start();else if(choice!=='no')ask();});
})();