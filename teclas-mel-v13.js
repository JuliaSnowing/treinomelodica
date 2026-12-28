/* Teclado: 37 teclas (Fá a Fá, 22 brancas e 15 pretas) ou 32 teclas (Fá a Dó) */
window.MEL_TECLAS=(function(){ try{ return localStorage.getItem("mel_teclas")==="32"?32:37; }catch(e){ return 37; } })();
window.MEL_HI=window.MEL_TECLAS===32?84:89;
/* Na de 37, estas ficam calmas: não usam o agudo novo */
window.MEL_CALMAS=["Away in a Manger","Brahms Lullaby","Silent Night"];
/* Um trecho pode subir uma oitava? notas: [{m,d}] */
window.melPodeSubir=function(nome,notas){
  const top=Math.max(...notas.map(n=>n.m))+12;
  if(top<=84) return true;               /* já cabia na de 32: igual nas duas */
  if(top>MEL_HI||MEL_CALMAS.includes(nome)) return false;
  let s=0,t=0; notas.forEach(n=>{ s+=(n.m+12)*n.d; t+=n.d; });
  return s/t<=83;                        /* evita ficar muito tempo gritando no agudo */
};
(function(){ const s=document.getElementById("melTeclas"); if(s) s.value=String(MEL_TECLAS); })();
