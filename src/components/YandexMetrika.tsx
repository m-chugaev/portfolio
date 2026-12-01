import Script from "next/script";
import { yandexMetrika } from "@/data/site";
import { YandexMetrikaHit } from "./YandexMetrikaHit";

export function YandexMetrika() {
  const { id, src, watch } = yandexMetrika;

  return (
    <>
      <Script id="yandex-metrika" strategy="afterInteractive">
        {`(function(){
var id=${id};
var src=${JSON.stringify(src)};
function load(){
if(window.__ymReady)return;
window.__ymReady=1;
(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,"script",src,"ym");
window.dataLayer=window.dataLayer||[];
ym(id,"init",{ssr:true,webvisor:true,clickmap:true,ecommerce:"dataLayer",referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true});
}
function arm(){setTimeout(load,4500);}
["pointerdown","keydown"].forEach(function(ev){window.addEventListener(ev,load,{once:true,passive:true});});
if(document.readyState==="complete"){arm();}
else{window.addEventListener("load",arm,{once:true});}
})();`}
      </Script>
      <YandexMetrikaHit />
      <noscript>
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={watch}
            width={1}
            height={1}
            alt=""
            style={{ position: "absolute", left: "-9999px" }}
          />
        </div>
      </noscript>
    </>
  );
}
