"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import s from "./marketing.module.css";
import { VIDEOS, type VideoItem } from "./video-data";
import { SiteHeader, SiteFooter } from "./BrandChrome";
export { SiteHeader, SiteFooter } from "./BrandChrome";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={diagonal ? "M7 17 17 7M8 7h9v9" : "M4 12h16m-7-7 7 7-7 7"}/></svg>;
}
function Shell({ active, children, embedded = false }: { active: string, children: React.ReactNode, embedded?: boolean }) {
  return <div className={s.root}>{!embedded && <SiteHeader active={active}/>}<main className={s.main}>{children}</main>{!embedded && <SiteFooter/>}</div>;
}
function Pill({ children }: { children: React.ReactNode }) {return <span className={s.pill}><span className={s.pillDot}/>{children}</span>}
function SectionTitle({ kicker, title, body }: { kicker: string, title: string, body?: string }) {return <div className={s.sectionIntro}><span className={s.overline}>{kicker}</span><h2>{title}</h2>{body && <p>{body}</p>}</div>}

export function HomePage({ embedded = false }: { embedded?: boolean }) {
  return <Shell active="/" embedded={embedded}><div className={s.container}>
    <section className={s.homeHero}>
      <div className={s.heroCopy}><Pill>Bilim olimpiyatlarına yeni yaklaşım</Pill><h1>Derin düşün.<br/><span className={s.gradientText}>Gerçekten öğren.</span></h1><p>Fizik, matematik ve diğer bilim olimpiyatları için video çözümlerini, konuları ve hazırlık yolunu tek bir yerde keşfet.</p><div className={s.actions}><Link className={s.primaryButton} href="/video-kutuphanesi">Video kütüphanesini keşfet <Arrow/></Link><Link className={s.secondaryButton} href="/branslar">Branşları incele <Arrow/></Link></div><div className={s.heroMiniLine}><span>01 / Keşfet</span><span>02 / Anla</span><span>03 / Çöz</span></div></div>
      <div className={s.heroVisual} aria-label="Öğrenme yol haritası örneği"><div className={s.visualTop}><span className={s.visualDot}/><span>ÖĞRENME ROTASI</span><span>OL / 2026</span></div><div className={s.visualStage}><span className={s.visualStep}>01</span><div><small>Başlangıç</small><strong>Temel kavramlar</strong><p>Önce sağlam bir anlayış oluştur.</p></div><span className={s.visualCheck}>✓</span></div><div className={`${s.visualStage} ${s.visualStageActive}`}><span className={s.visualStep}>02</span><div><small>Odak</small><strong>Olimpiyat soruları</strong><p>Yaklaşımı adım adım öğren.</p></div><span className={s.visualLive}>Aktif</span></div><div className={s.visualStage}><span className={s.visualStep}>03</span><div><small>İleri seviye</small><strong>Analitik düşünme</strong><p>Bilgini yeni problemlere aktar.</p></div><span className={s.visualLock}>↗</span></div><div className={s.visualBottom}>Φ(x) <span>Her soruda bir adım ileri</span><span>↗</span></div></div>
    </section>
    <section className={s.homeFeatures}><SectionTitle kicker="PLATFORMU KEŞFET" title="Az karmaşa. Daha fazla odak." body="İhtiyacın olan yere hızlıca ulaş; konu, çözüm ve kaynaklar bir arada."/><div className={s.featureGrid}><Link href="/video-kutuphanesi" className={s.featureCard}><span className={s.featureIcon}>▶</span><strong>Video kütüphanesi</strong><p>Ücretsiz içerikler ve Plus çözüm arşivi.</p><span className={s.featureLink}>İçeriklere git <Arrow/></span></Link><Link href="/branslar" className={s.featureCard}><span className={s.featureIcon}>∑</span><strong>Branşları keşfet</strong><p>Bilim alanlarına göre öğrenme rotaları.</p><span className={s.featureLink}>Branşları gör <Arrow/></span></Link><Link href="/fiyatlandirma" className={s.featureCard}><span className={s.featureIcon}>✦</span><strong>Planını belirle</strong><p>Free ile başla, ihtiyaç duydukça genişlet.</p><span className={s.featureLink}>Planları karşılaştır <Arrow/></span></Link></div></section>
    <section className={s.slimCTA}><div><span className={s.overline}>HAZIRSAN BAŞLAYALIM</span><h2>Bir sonraki soruyu daha iyi çöz.</h2></div><Link className={s.primaryButton} href="/video-kutuphanesi">Kütüphaneye gir <Arrow/></Link></section>
  </div></Shell>
}

const FILTERS = ["Tümü", "Fizik", "Matematik", "Kimya", "Biyoloji", "Rehberlik", "Proje"] as const;
type Access = "Tümü" | "Ücretsiz" | "Plus";
const published = VIDEOS.filter(video => video.status === "published");
const freeCount = published.filter(video => !video.premium).length;
const plusCount = published.length - freeCount;
const plannedCount = VIDEOS.length - published.length;

function Thumb({ v, large = false }: { v: VideoItem, large?: boolean }) {
 const planned = v.status === "planned";
 const image = !planned && !v.premium ? `https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/hqdefault.jpg` : "";
 return <div className={`${s.thumb} ${large ? s.thumbLarge : ""}`} style={{backgroundImage: image ? `linear-gradient(180deg, rgba(4,12,25,.12), rgba(4,12,25,.75)), url("${image}")` : "linear-gradient(145deg,#263d63,#0c1c34)"}}>
  {v.premium && <span className={s.thumbPremium}>✦ PLUS</span>}
  {!planned && <span className={s.playBubble}>▶</span>}
  <span className={s.thumbDuration}>{planned ? "YAKINDA" : v.duration}</span>
 </div>
}
function VideoCard({ v }: { v: VideoItem }) {
 const planned = v.status === "planned";
 const action = planned ? "Hazırlanıyor" : v.premium ? "Plus dersini aç" : "YouTube'da izle";
 const content = <><Thumb v={v}/><div className={s.videoBody}><div className={s.videoMeta}><span>{v.branch.toLocaleUpperCase("tr-TR")}</span><span>{v.premium ? "Plus" : "Ücretsiz"} · {planned ? "Planlandı" : "Yayında"}</span></div><h3>{v.title}</h3><div className={s.videoFooter}><span>{action}</span>{!planned && <Arrow diagonal/>}</div></div></>;
 if (planned) return <article className={`${s.videoCard} ${s.plannedCard}`}>{content}</article>;
 if (v.premium) return <Link className={s.videoCard} href={`/rota/video/${encodeURIComponent(v.id)}`}>{content}</Link>;
 return <a className={s.videoCard} href={`https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}`} rel="noopener noreferrer" target="_blank" aria-label={`${v.title}, YouTube'da aç`}>{content}</a>;
}
export function VideoLibraryPage({ embedded = false }: { embedded?: boolean }) {
 const params = useSearchParams();
 const filter = FILTERS.find(item => item.toLocaleLowerCase("tr-TR") === params.get("brans")) ?? "Tümü";
 const access: Access = params.get("erisim") === "plus" ? "Plus" : params.get("erisim") === "ucretsiz" ? "Ücretsiz" : "Tümü";
 const status = params.get("durum") === "planlanan" ? "planned" : "published";
 const query = params.get("q") ?? "";
 const [visibleCount, setVisibleCount] = useState(9);
 function updateFilters(changes: Record<string, string>) {
   const url = new URL(window.location.href);
   for (const [key, value] of Object.entries(changes)) {
     if (value) url.searchParams.set(key, value);
     else url.searchParams.delete(key);
   }
   window.history.replaceState(null, "", url);
   setVisibleCount(9);
 }
 const normalized = query.toLocaleLowerCase("tr-TR").trim();
 const found = useMemo(() => VIDEOS.filter(v => v.status === status && (filter === "Tümü" || v.branch === filter.toLocaleLowerCase("tr-TR")) && (access === "Tümü" || (access === "Plus" ? v.premium : !v.premium)) && (!normalized || v.title.toLocaleLowerCase("tr-TR").includes(normalized))),[filter,access,normalized,status]);
 const freeMatches = found.filter(video => !video.premium && video.status === "published");
 const featured = freeMatches.find(video => video.id === "9iVC2sHLl24") ?? freeMatches[0];
 const list = found.filter(video => video !== featured);
 const shown = list.slice(0, visibleCount);
 const nextCount = Math.min(9, list.length - shown.length);
 return <Shell active="/video-kutuphanesi" embedded={embedded}><div className={s.container}>
  <section className={s.pageHero}><div><Pill>VIDEO KÜTÜPHANESİ</Pill><h1>İzlemenin ötesinde.<span className={s.gradientText}>Anlayarak ilerle.</span></h1><p>Bilim olimpiyatlarına hazırlık, adım adım çözümler ve proje rehberleri. Bir sonraki konuna buradan başla. Hazırlanan videoları da katalogda görebilirsin.</p></div><div className={s.heroSideNote}><span>OL / ARŞİV</span><strong>{plannedCount}</strong><small>Planlanan konu ve video başlığı</small><span className={s.sideSmall}>{freeCount} ücretsiz video yayında · {plusCount} Plus videosu yayında</span></div><div className={s.mobileCount}><span>✦ {plannedCount} planlanan konu</span><span>▶ {freeCount} ücretsiz video yayında</span></div></section>
  {featured && <section className={s.featuredArea}><div className={s.featuredTop}><span className={s.overline}>ÖNE ÇIKAN</span><span>Başlamak için bir öneri</span></div><div className={s.featuredVideo}><a href={`https://www.youtube.com/watch?v=${featured.id}`} rel="noopener noreferrer" target="_blank" aria-label="Öne çıkan videoyu YouTube'da aç"><Thumb v={featured} large/></a><div className={s.featuredText}><span className={s.categoryTag}>ÜCRETSİZ İÇERİK</span><h2>{featured.title}</h2><p>Olimpiyat hazırlığında ve bilimsel çalışmalarda sağlam bir başlangıç. Videoyu doğrudan YouTube'da izleyebilirsin.</p><a href={`https://www.youtube.com/watch?v=${featured.id}`} className={s.primaryButton} rel="noopener noreferrer" target="_blank">Hemen izle <Arrow diagonal/></a></div></div></section>}
  <section className={s.librarySection}><div className={s.libraryHeading}><SectionTitle kicker="YAYINDA & PLANLANAN" title="Arşivi keşfet" body="Yayındaki videoları izleyebilir, hazırlanan başlıkları inceleyebilirsin."/><div className={s.searchBox}><span aria-hidden="true">⌕</span><input value={query} onChange={e=>{updateFilters({ q: e.target.value });}} placeholder="Video veya konu ara..." aria-label="Video ara"/></div></div><div className={s.filterRow}><div className={s.chipGroup} aria-label="Yayın durumu">{(["published", "planned"] as const).map(value => <button key={value} type="button" aria-pressed={status === value} className={`${s.chip} ${status === value ? s.chipSelected : ""}`} onClick={() => updateFilters({ durum: value === "planned" ? "planlanan" : "" })}>{value === "published" ? "Yayında" : "Planlanan"}</button>)}</div><div className={s.chipGroup}>{FILTERS.map(f=><button type="button" key={f} className={`${s.chip} ${filter===f ? s.chipSelected : ""}`} onClick={()=>{updateFilters({ brans: f === "Tümü" ? "" : f.toLocaleLowerCase("tr-TR") })}}>{f}</button>)}</div><div className={s.chipGroup}>{(["Tümü","Ücretsiz","Plus"] as Access[]).map(f=><button type="button" key={f} className={`${s.chip} ${access===f ? s.chipSelected : ""}`} onClick={()=>{updateFilters({ erisim: f === "Plus" ? "plus" : f === "Ücretsiz" ? "ucretsiz" : "" })}}>{f === "Plus" ? "✦ Plus" : f}</button>)}</div></div>
  {shown.length ? <div className={s.videoGrid}>{shown.map((v,i)=><VideoCard key={`${v.title}-${i}`} v={v}/>)}</div> : featured ? null : <div className={s.emptyState}><strong>Bu filtrede video bulunamadı.</strong><p>Başka bir branş veya arama terimi deneyebilirsin.</p><button className={s.secondaryButton} type="button" onClick={()=>{updateFilters({ brans: "", erisim: "", q: "", durum: "" })}}>Filtreleri temizle</button></div>}
  {list.length > visibleCount && <div className={s.moreWrapper}><button type="button" className={s.secondaryButton} onClick={()=>setVisibleCount(n=>n+9)}>{nextCount} başlık daha göster <Arrow/></button></div>}
  </section><section className={s.slimCTA}><div><span className={s.overline}>BİR ADIM İLERİ</span><h2>Plus arşiviyle çalışmanı derinleştir.</h2><p>Yayında olan Plus dersleri üyelikle açılır. Hazırlanan başlıklar yayınlandığında izlenebilir.</p></div><Link className={s.primaryButton} href="/fiyatlandirma">Planları gör <Arrow/></Link></section>
 </div></Shell>
}

const PLANS = [
 {key:"free", name:"Free", amount:"0", tag:"Başlangıç", description:"Platformu keşfet ve ücretsiz içeriklerden yararlan.", features:["Seçili ücretsiz videolar", "Açık kaynak içerik önizlemeleri", "Branşları keşfet"], href:"/giris?mode=register&plan=free", action:"Ücretsiz başla"},
 {key:"plus", name:"Plus", amount:"349", tag:"Lansman fiyatı", description:"30 günlük Plus erişimi; otomatik yenilenmez.", features:["Free planındaki tüm içerikler", plusCount ? `Yayında: ${plusCount} Plus videosu` : "Plus video çözüm arşivi hazırlanıyor", "AI Koç modülü*", "PDF notları ve çalışma kaynakları", "Konu odaklı hazırlık"], href:"/odeme?plan=plus", action:"Plus'a geç"},
 {key:"pro", name:"Pro", amount:"649", tag:"Lansman fiyatı", description:"30 günlük Pro erişimi; otomatik yenilenmez.", features:["Plus planındaki tüm içerikler (AI Koç dahil)", "Laboratuvar modülleri*", "Genişletilmiş platform erişimi*"], href:"/odeme?plan=pro", action:"Pro'ya geç"}
] as const;
const SHOPIER_PRODUCTS = {
  plus: "https://www.shopier.com/ozanoktemer/52427384",
  pro: "https://www.shopier.com/ozanoktemer/52427721",
} as const;
export function PricingPage({ embedded = false }: { embedded?: boolean }) {
 const [selected, setSelected] = useState<(typeof PLANS)[number]["key"]>("plus");
 const mobilePlan = PLANS.find(p => p.key === selected) ?? PLANS[1];
 return <Shell active="/fiyatlandirma" embedded={embedded}><div className={s.container}><section className={s.centerHero}><Pill>FİYATLANDIRMA</Pill><h1>Hedefine uygun<br/><span className={s.gradientText}>planı seç.</span></h1><p>Free ile başla; Plus ve Pro için lansmana özel 30 günlük üyelikleri keşfet. Ödemeler Shopier üzerinden alınır.</p></section>
 <section className={s.pricingGrid}>{PLANS.map(plan=><article key={plan.key} className={`${s.priceCard} ${plan.key==='plus' ? s.priceFeatured : ''}`}>
 <div className={s.priceTop}><div><span className={s.planEyebrow}>{plan.tag}</span><h2>{plan.name}</h2></div>{plan.key==='plus' && <span className={s.popularBadge}>ÖNE ÇIKAN</span>}</div><p className={s.priceDescription}>{plan.description}</p><div className={s.amount}>₺{plan.amount}<span>{plan.key === "free" ? "" : " / 30 gün"}</span></div><Link href={plan.href} className={plan.key==='plus' ? s.primaryButton : s.priceButton}>{plan.action}<Arrow/></Link><div className={s.featureDivider}/><span className={s.featureCaption}>PLANIN İÇERDİKLERİ</span><ul className={s.featureList}>{plan.features.map(f=><li key={f}><span>✓</span>{f}</li>)}</ul>
 </article>)}</section>
 <p className={s.pricingDisclaimer}>Plus ve Pro 30 günlük tek seferlik erişimdir, otomatik yenilenmez. Shopier ödemesi doğrulandıktan sonra üyelik manuel tanımlanır. Lansman fiyatları 349 TL ve 649 TL'dir.</p>
 <section className={s.mobilePricing} aria-label="Mobil plan karşılaştırma">
  <div className={s.mobilePlanSelector} role="group" aria-label="Plan seçimi">{PLANS.map(p => <button type="button" key={p.key} aria-pressed={selected === p.key} className={`${s.mobilePlanTab} ${selected === p.key ? s.mobilePlanSelected : ""}`} onClick={() => setSelected(p.key)}>{p.name}</button>)}</div>
  <article className={s.mobilePlanPanel} key={mobilePlan.key}>
   <div className={s.mobilePlanHeader}><div><small>{mobilePlan.tag}</small><h2>{mobilePlan.name}</h2></div><div className={s.mobilePlanPrice}>₺{mobilePlan.amount}<span>{mobilePlan.key === "free" ? "" : " / 30 gün"}</span></div></div>
   <p className={s.mobilePlanDescription}>{mobilePlan.description}</p>
   <div className={s.mobileFeatureTitle}>PLAN ÖZELLİKLERİ</div>
   <ul className={s.mobileFeatureList}>{mobilePlan.features.map(f => <li key={f}><span>{f}</span><strong aria-label="Dahil">✓</strong></li>)}</ul>
   <Link href={mobilePlan.href} className={s.mobilePlanButton}>{mobilePlan.action}<Arrow /></Link>
   <p className={s.mobilePayNote}>{selected === "free" ? "Ücretsiz içerikler için kayıt ekranına geçersin." : "Ödeme Shopier üzerinden yapılır. Üyelik, ödeme kontrolünden sonra manuel açılır."}</p>
  </article>
 </section>
 </div></Shell>
}

export function CheckoutPage({ plan = "plus", embedded = false }: { plan?: string, trial?: boolean, embedded?: boolean }) {
 const [selectedKey, setSelectedKey] = useState<"free" | "plus" | "pro">(
   plan === "free" ? "free" : plan === "pro" ? "pro" : "plus"
 );
 const chosen = PLANS.find(item => item.key === selectedKey) ?? PLANS[1];
 const isFree = selectedKey === "free";
 const accessPath = isFree ? "/giris?mode=register&plan=free" : (selectedKey === "pro" ? SHOPIER_PRODUCTS.pro : SHOPIER_PRODUCTS.plus);
 return <Shell active="/fiyatlandirma" embedded={embedded}>
   <div className={s.checkoutV7}>
     <div className={s.checkoutV7Glow} aria-hidden="true"/>
     <div className={s.checkoutV7Inner}>
       <section className={s.checkoutV7Hero}>
         <div className={s.checkoutV7Eyebrow}><span className={s.checkoutV7Dot}/> OLYMPION ÜYELİK PLANLARI</div>
         <h1>Bir sonraki adımın <span>buradan başlıyor.</span></h1>
         <p>Planını seç ve 30 günlük Plus veya Pro üyeliğini Shopier üzerinden satın al. Ödeme sonrası erişim doğrulanarak açılır.</p>
         <div className={s.checkoutV7Artwork} aria-label="Olympion öğrenme yolculuğu görselleştirmesi">
           <svg viewBox="0 0 580 280" role="img" aria-label="Başlangıçtan hedefe uzanan bilimsel öğrenme rotası">
             <defs><linearGradient id="cv7" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#76eaf4"/><stop offset="1" stopColor="#8eafff"/></linearGradient><radialGradient id="cv7glow"><stop stopColor="#76eaf4" stopOpacity=".18"/><stop offset="1" stopColor="#76eaf4" stopOpacity="0"/></radialGradient></defs>
             <ellipse cx="290" cy="140" rx="240" ry="135" fill="url(#cv7glow)"/>
             <g stroke="#5386a1" strokeOpacity=".17" fill="none">{Array.from({length:11},(_,i)=><path key={i} d={"M"+(40+i*49)+" 0V280"}/>)}{Array.from({length:6},(_,i)=><path key={i} d={"M0 "+(25+i*45)+"H580"}/>)}</g>
             <path d="M55 202C135 228 163 92 246 144S355 216 430 105 506 69 535 52" stroke="url(#cv7)" strokeWidth="4" strokeLinecap="round" strokeDasharray="11 10" fill="none"/>
             <g stroke="#81e7ff" strokeWidth="2" fill="#092337"><circle cx="55" cy="202" r="15"/><circle cx="246" cy="144" r="17"/><circle cx="430" cy="105" r="19"/><circle cx="535" cy="52" r="16"/></g>
             <g fill="#c3faff"><circle cx="55" cy="202" r="5"/><circle cx="246" cy="144" r="6"/><circle cx="430" cy="105" r="7"/><circle cx="535" cy="52" r="5"/></g>
             <g stroke="#79b3db" strokeOpacity=".5" fill="none"><ellipse cx="371" cy="130" rx="82" ry="38" transform="rotate(-24 371 130)"/><ellipse cx="371" cy="130" rx="80" ry="38" transform="rotate(37 371 130)"/></g>
             <g fill="#9cbfd5" fontSize="12" fontWeight="700"><text x="28" y="237">BAŞLANGIÇ</text><text x="202" y="183">ÖĞRENME</text><text x="408" y="147">PRATİK</text><text x="502" y="27">HEDEF</text></g>
             <g fill="#8cddf3" fillOpacity=".6"><text x="90" y="58" fontSize="27">F = ma</text><text x="475" y="227" fontSize="25">∑</text><text x="264" y="53" fontSize="29">λ</text></g>
           </svg>
           <div className={s.checkoutV7ArtworkCaption}><span>01 · KEŞFET</span><span>02 · ÖĞREN</span><span>03 · GELİŞ</span></div>
         </div>
         <div className={s.checkoutV7Links}><Link href="/video-kutuphanesi">Video kütüphanesini keşfet <Arrow/></Link><Link href="/mentorluk-basvurusu">Mentörlük hakkında bilgi al <Arrow/></Link></div>
       </section>
       <section className={s.checkoutV7Panel} aria-label="Üyelik planı seçimi">
         <div className={s.checkoutV7PanelTop}><div><span>ÜYELİK PLANIN</span><h2>Sana uygun olanı seç.</h2></div><span className={s.checkoutV7MiniMark}>✦ OLYMPION</span></div>
         <div className={s.checkoutV7Tabs} role="group" aria-label="Planlar">{PLANS.map(p=><button type="button" key={p.key} aria-pressed={selectedKey===p.key} onClick={()=>setSelectedKey(p.key)} className={[s.checkoutV7Tab,selectedKey===p.key?s.checkoutV7TabActive:""].join(" ")}>{p.name}</button>)}</div>
         <div key={selectedKey} className={s.checkoutV7Content}>
           <div className={s.checkoutV7PlanHead}><div><span>{chosen.tag}</span><h3>{chosen.name}</h3></div><div className={s.checkoutV7Price}>₺{chosen.amount}<small>{isFree ? "" : " / 30 gün"}</small></div></div>
           <p className={s.checkoutV7Description}>{chosen.description}</p>
           {!isFree && <div className={s.checkoutV7Trial}><span>✧</span><div><strong>30 günlük tek seferlik üyelik</strong><small>Otomatik yenileme veya karttan tekrar çekim yapılmaz.</small></div></div>}
           <div className={s.checkoutV7FeaturesTitle}>PLAN ÖZELLİKLERİ <span>{chosen.features.length} özellik</span></div>
           <ul className={s.checkoutV7Features}>{chosen.features.map(f=><li key={f}><span aria-hidden="true">✓</span>{f}</li>)}</ul>
         </div>
         {isFree ? <Link href={accessPath} className={s.checkoutV7Action}>Ücretsiz hesap oluştur <Arrow/></Link> : <a href={accessPath} target="_blank" rel="noopener noreferrer" className={s.checkoutV7Action}>Shopier'de ₺{chosen.amount} öde <Arrow/></a>}
         {isFree
           ? <p className={s.checkoutV7ActionNote}>Free planı için kart bilgisi istenmez.</p>
           : <p className={s.checkoutV7ActionNote}>Satın almadan önce <Link href="/giris?mode=register">Olympionlab hesabını oluştur veya giriş yap</Link>. Shopier'de mümkünse aynı e-postayı kullan. Ödeme sonrasında sipariş numaranı <a href={"mailto:oktemerozannnn@gmail.com?subject=" + encodeURIComponent("Olympionlab " + chosen.name + " üyelik aktivasyonu")}>destek ekibimize e-postayla gönder</a>. Sipariş numaranla <Link href="/odeme-dogrula">üyeliğini doğrula</Link>. Ödeme onaylandıktan ve hesap e-postan eşleştirildikten sonra erişimin açılır.</p>}
       </section>
     </div>
     <div className={s.checkoutV7Bottom}><span>✦ Düşün. Deneyimle. İlerle.</span><Link href="/fiyatlandirma">Planları karşılaştır <Arrow/></Link></div>
   </div>
 </Shell>;
}
