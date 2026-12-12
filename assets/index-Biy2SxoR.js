const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PokemonMoves-LsuZS0YE.js","assets/vendor-CsJGtyvS.js","assets/pba-guides-BYp8-t4_.js","assets/pokedex-data-Dp8OPaSE.js","assets/moveCatalogue-CSmeXzo9.js","assets/PokemonBuildTab-D2wkofqD.js","assets/BuildSummary-y132Xn67.js","assets/WorldMap-BO3I3ycN.js","assets/mapRegion-Djii6P57.js","assets/OfficialMapPage-BD7dOjwo.js","assets/PokemonOptions-BJUFy0OB.js","assets/ShinyHuntsPage-C_30nG38.js","assets/FeebasPage-isS4ouxT.js","assets/FeebasPage-DPJfQuEv.css","assets/BreedingSimulator-CjbMc6r_.js","assets/BreedingSimulator-C6OcBS1p.css","assets/ReferenceCatalogues-lGxutRmh.js","assets/ReferenceCatalogues-C6fhRsDc.css","assets/TeamBuilderPage-BpwQoy-Y.js","assets/BattleToolsPage-BCDZJB0g.js","assets/QuizPage-C-iUt7Iq.js","assets/TrainerPage-C9DsYygH.js","assets/virtual_pwa-register-BrKOmStx.js"])))=>i.map(i=>d[i]);
import{r as x,j as e,C as be,S as xn,a as ia,M as Ee,A as I,B as sa,b as je,c as Ce,d as he,e as Aa,E as wa,f as Me,g as V,X as ra,h as Fe,i as D,I as pe,k as bn,T as za,F as jn,Z as La,D as Ea,l as Ue,L as Ma,m as ta,H as ye,U as kn,n as Fa,R as Rn,o as ke,p as X,V as Cn,q as yn,s as Sn,t as Pn,u as An,v as wn,w as zn,x as Ta,P as Ln,y as En,z as $a,G as Mn,J as Fn,K as Tn,N as $n,O as Vn,Q as In,W as Dn,Y as On,_ as Gn,$ as qn,a0 as _n,a1 as Hn,a2 as Bn,a3 as Zn,a4 as Wn}from"./vendor-CsJGtyvS.js";import{p as $,m as Un,M as Kn,a as Jn,c as O,l as Yn,e as Xn}from"./pokedex-data-Dp8OPaSE.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function o(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=o(s);fetch(s.href,r)}})();const Qn="modulepreload",eo=function(a){return"/PokedexBattleAdvanced/"+a},xa={},F=function(n,o,i){let s=Promise.resolve();if(o&&o.length>0){let l=function(t){return Promise.all(t.map(m=>Promise.resolve(m).then(c=>({status:"fulfilled",value:c}),c=>({status:"rejected",reason:c}))))};document.getElementsByTagName("link");const u=document.querySelector("meta[property=csp-nonce]"),h=(u==null?void 0:u.nonce)||(u==null?void 0:u.getAttribute("nonce"));s=l(o.map(t=>{if(t=eo(t),t in xa)return;xa[t]=!0;const m=t.endsWith(".css"),c=m?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${t}"]${c}`))return;const p=document.createElement("link");if(p.rel=m?"stylesheet":Qn,m||(p.as="script"),p.crossOrigin="",p.href=t,h&&p.setAttribute("nonce",h),document.head.appendChild(p),m)return new Promise((d,g)=>{p.addEventListener("load",d),p.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${t}`)))})}))}function r(l){const u=new Event("vite:preloadError",{cancelable:!0});if(u.payload=l,window.dispatchEvent(u),!u.defaultPrevented)throw l}return s.then(l=>{for(const u of l||[])u.status==="rejected"&&r(u.reason);return n().catch(r)})},T=Object.fromEntries($.map(a=>[a.id,a])),Va=new Set($.map(a=>a.id)),Te=$.length.toLocaleString("pt-BR");function ao(a,n=Va){const o=typeof a=="string"&&/^\d+$/.test(a)?Number(a):a;return n.has(o)?o:null}function Se(a,n=Va){if(!Array.isArray(a))return[];const o=new Set;for(const i of a){const s=ao(i,n);s!==null&&o.add(s)}return[...o]}const Ia={Grass:"Planta",Poison:"Veneno",Fire:"Fogo",Flying:"Voador",Water:"Água",Bug:"Inseto",Normal:"Normal",Electric:"Elétrico",Ground:"Terra",Fairy:"Fada",Fighting:"Lutador",Psychic:"Psíquico",Rock:"Pedra",Ice:"Gelo",Ghost:"Fantasma",Dragon:"Dragão",Steel:"Aço",Dark:"Sombrio"},me={Grass:"#76a877",Poison:"#a47ab5",Fire:"#e88a5f",Flying:"#939fc9",Water:"#77a8d0",Bug:"#a3ae64",Normal:"#aaa494",Electric:"#d9b748",Ground:"#c49b70",Fighting:"#bb7865",Psychic:"#cd84a3",Rock:"#aaa17d",Ice:"#7bbab8",Ghost:"#9082b5",Dragon:"#797bb4",Steel:"#8b9da5",Dark:"#887e72",Fairy:"#d58da9"},se=a=>String(a).padStart(a>151?4:3,"0"),no={1:"A semente em suas costas cresce junto com ele. Um parceiro equilibrado para os primeiros desafios de Kanto.",4:"A chama na ponta de sua cauda indica sua vitalidade. Evolui em um dos Pokémon mais emblemáticos de Kanto.",6:"Sobrevoa o céu em busca de adversários fortes. Apesar da aparência, em FireRed/LeafGreen é do tipo Fogo e Voador.",7:"Protege-se dentro de seu casco e ataca com jatos de água. Uma boa escolha para atravessar cavernas e enfrentar Pokémon de Pedra.",25:"Armazena eletricidade nas bochechas. Pode ser encontrado na Floresta de Viridian, mas é um encontro raro.",133:"Sua evolução se adapta a diferentes condições. Em Kanto, Water Stone, Thunder Stone e Fire Stone oferecem três caminhos.",150:"Um Pokémon criado a partir de pesquisas genéticas, com notável poder psíquico.",151:"Um Pokémon mítico de Kanto, conhecido por sua grande versatilidade de golpes.",443:"Um Pokémon Dragão e Terra que vive em cavernas. Adicionado pelo mod Pokémon Battle Advanced Coop.",444:"A evolução de Gible. Seus hábitos estão ligados às cavernas; faz parte do mod Pokémon Battle Advanced Coop.",445:"A forma final da linha de Gible, conhecida por sua velocidade. Faz parte do mod Pokémon Battle Advanced Coop."},oo=["Kanto","Johto","Hoenn","Sinnoh","Unova","Kalos","Alola","Galar","Paldea"],io=[151,251,386,493,649,721,809,905,1025];function so(a){const n=io.findIndex(o=>a<=o&&a>0);return n<0?null:n+1}const Da=a=>String(a??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim().toLowerCase();function ro(a,n){return n?/^#\d+$|^\d{3,}$/.test(n)?a.id===Number(n.replace("#","")):Da(a.name).includes(n)||se(a.id).includes(n):!0}function to(a,{search:n="",type:o="all",status:i="all",caught:s=[],favorites:r=[],sort:l="number",generation:u="all"}){const h=Da(n);return[...a.filter(m=>ro(m,h)&&(o==="all"||m.types.includes(o))&&(u==="all"||so(m.id)===Number(u))&&(i==="all"||(i==="caught"?s.includes(m.id):i==="missing"?!s.includes(m.id):r.includes(m.id))))].sort((m,c)=>l==="name"?m.name.localeCompare(c.name):l==="total"?Object.values(c.stats).reduce((p,d)=>p+d,0)-Object.values(m.stats).reduce((p,d)=>p+d,0):m.id-c.id)}const J="/PokedexBattleAdvanced/",de=24,Oa="Treinador",Ga="rival_early",Pe=[{id:"red",name:"Red"},{id:"leaf",name:"Leaf"},{id:"rival_early",name:"Rival"},{id:"brock",name:"Brock"},{id:"misty",name:"Misty"},{id:"lt_surge",name:"Lt. Surge"},{id:"erika",name:"Erika"},{id:"koga",name:"Koga"},{id:"sabrina",name:"Sabrina"},{id:"blaine",name:"Blaine"},{id:"giovanni",name:"Giovanni"},{id:"lorelei",name:"Lorelei"},{id:"bruno",name:"Bruno"},{id:"agatha",name:"Agatha"},{id:"lance",name:"Lance"},{id:"champion_rival",name:"Rival campeão"},{id:"oak",name:"Professor Oak"}];function Ae(a){return typeof a!="string"?"":a.replace(/[\u0000-\u001f\u007f]/g,"").replace(/\s+/g," ").trim().slice(0,de).trim()}function la(a,n){return{name:Ae(a)||Oa,avatar:Pe.find(o=>o.id===n)||Pe.find(o=>o.id===Ga)}}function ce(a){return`${J}trainers/${a.id}.png`}const qa="pokeatlas-onboarded";function lo(a=globalThis.localStorage){try{const n=a==null?void 0:a.getItem(qa);return n?n==="true"||JSON.parse(n)===!0:!1}catch{return!1}}function co(a=globalThis.localStorage){try{a==null||a.setItem(qa,"true")}catch{}}function mo({profile:a,onSave:n,onCancel:o}){const[i,s]=x.useState(a.name),[r,l]=x.useState(a.avatar.id),[u,h]=x.useState(""),t=x.useId(),m=la(i,r);function c(p){p.preventDefault();const d=Ae(i);if(!d){h("Digite um nome para o seu treinador."),p.currentTarget.elements.trainerName.focus();return}n(d,m.avatar.id)}return e.jsxs("form",{className:"trainer-editor",onSubmit:c,noValidate:!0,children:[e.jsx("div",{className:"eyebrow",children:"A SUA JORNADA, DO SEU JEITO"}),e.jsx("h2",{children:"Seu treinador"}),e.jsx("p",{className:"subtle",children:"Escolha como você aparece no PokéAtlas."}),e.jsxs("div",{className:"trainer-preview",children:[e.jsx("span",{className:"trainer-preview-sprite",children:e.jsx("img",{src:ce(m.avatar),alt:`Avatar: ${m.avatar.name}`})}),e.jsxs("span",{children:[e.jsx("small",{children:"PRÉVIA DO PERFIL"}),e.jsxs("strong",{children:["Olá, ",m.name,"!"]}),e.jsx("span",{children:"A aventura é sua."})]})]}),e.jsxs("label",{className:"trainer-name-label",htmlFor:`${t}-name`,children:["Nome do treinador"," ",e.jsxs("small",{children:[i.length,"/",de]})]}),e.jsx("input",{className:"trainer-name-input",id:`${t}-name`,name:"trainerName",value:i,onChange:p=>{s(p.target.value),h("")},maxLength:de,autoComplete:"nickname",spellCheck:!1,"aria-invalid":!!u,"aria-describedby":`${t}-hint${u?` ${t}-error`:""}`,required:!0}),e.jsxs("p",{id:`${t}-hint`,className:"trainer-name-hint",children:["Até ",de," caracteres. Acentos são bem-vindos."]}),u&&e.jsx("p",{id:`${t}-error`,role:"alert",className:"trainer-name-error",children:u}),e.jsxs("fieldset",{className:"trainer-avatar-fieldset",children:[e.jsx("legend",{children:"Escolha seu avatar"}),e.jsx("p",{className:"subtle",children:"Sprites originais de FireRed/LeafGreen, a base visual deste projeto."}),e.jsx("div",{className:"trainer-avatar-grid",children:Pe.map(p=>e.jsxs("label",{className:`trainer-avatar-option ${r===p.id?"selected":""}`,children:[e.jsx("input",{type:"radio",name:"trainerAvatar",value:p.id,checked:r===p.id,onChange:()=>l(p.id)}),e.jsxs("span",{className:"trainer-avatar-tile",children:[e.jsx("img",{src:ce(p),alt:"",loading:"lazy"}),e.jsx("span",{children:p.name}),r===p.id&&e.jsx(be,{size:13,className:"trainer-avatar-check","aria-hidden":"true"})]})]},p.id))})]}),e.jsx("p",{className:"trainer-storage-note",children:"Nome e avatar ficam salvos apenas neste navegador. Nenhuma conta é criada."}),e.jsxs("div",{className:"trainer-editor-actions",children:[e.jsx("button",{type:"button",className:"secondary-button",onClick:o,children:"Cancelar"}),e.jsxs("button",{type:"submit",className:"primary-button",children:[e.jsx(xn,{size:15})," Salvar perfil"]})]})]})}const Be="https://assets.pokestats.gg/pokeapi/v1/pokemon",ba=[["generation-ix","scarlet-violet"],["generation-ix","legends-za"],["generation-ix","champions"],["generation-viii","brilliant-diamond-shining-pearl"],["generation-viii","sword-shield"]];function Ke(a){return a>=1&&a<=151||a>=443&&a<=445?`${J}sprites/${a}.png`:null}function da(a,{still:n=!1,shiny:o=!1,female:i=!1,local:s=!1,game:r="scarlet-violet"}={}){const l=`${o?"shiny/":""}${i?"female/":""}`,u=[],h=r==="legends-za"?ba.slice(1):ba;for(const[t,m]of h){const c=`pokemon/versions/${t}/${m}/${l}${a}.webp`;n||u.push(`https://assets.pokestats.gg/pokeapi/v1/anim/${c}`),u.push(`https://assets.pokestats.gg/pokeapi/v1/${c}`)}return n||(u.push(`${Be}/other/showdown/${l}${a}.gif`),u.push(`${Be}/versions/generation-v/black-white/animated/${l}${a}.gif`)),u.push(`${Be}/${l}${a}.webp`),s&&!o&&!i&&Ke(a)&&u.push(Ke(a)),u}function _a(a,n=!1){return da(a,{still:n,local:!0})[0]}function Ha(a,n){const o=a.currentTarget,i=n.indexOf(o.getAttribute("src"));return i>=0&&i<n.length-1?(o.src=n[i+1],!0):!1}function Ba(a,n,o=!1){if(Ha(a,da(n,{still:o,local:!0})))return!0;const i=a.currentTarget,s=`${J}favicon.svg`;return i.getAttribute("src")!==s&&(i.src=s),!1}function _({id:a,alt:n="",fallback:o,...i}){const[s,r]=x.useState(null);return o&&s===a?o:e.jsx("img",{src:Ke(a)||_a(a,!0),alt:n,onError:l=>{!Ba(l,a,!0)&&o&&r(a)},...i},a)}function uo({size:a=28}){return e.jsxs("svg",{width:a,height:a,viewBox:"0 0 32 32",fill:"none","aria-hidden":"true",children:[e.jsx("circle",{cx:"16",cy:"16",r:"14",fill:"#fff",stroke:"currentColor",strokeWidth:"2.2"}),e.jsx("path",{d:"M2 16a14 14 0 0 1 28 0Z",fill:"#e97850"}),e.jsx("path",{d:"M2 16h28",stroke:"currentColor",strokeWidth:"2.2"}),e.jsx("circle",{cx:"16",cy:"16",r:"4.3",fill:"#fff",stroke:"currentColor",strokeWidth:"2.2"})]})}const po=[{id:"pokedex",title:`Pokédex nacional (${Te} Pokémon)`,description:"Pesquise por nome ou número nas nove gerações. Veja atributos, tipos, evoluções e golpes, monte sua equipe e registre capturas e favoritos.",cta:"Explorar a Pokédex",Icon:sa},{id:"map",title:"Mapa Interativo em 2D e 3D",description:"Consulte os encontros dos jogos oficiais por Pokémon e região ou veja o mapa de Kanto com os dados separados de Battle Advanced e Coop.",cta:"Abrir o mapa de encontros",Icon:je},{id:"guide",title:"Guia da Jornada Passo a Passo",description:"Siga as 12 etapas da aventura desde Pallet Town até a Liga Pokémon, marcando cada capítulo concluído para acompanhar seu progresso.",cta:"Ver o Guia da Jornada",Icon:Ce},{id:"leaders",title:"Líderes, Liga Pokémon e Rival",description:"Prepare sua equipe estudando os Pokémon, níveis e pontos fracos dos 8 Líderes de Ginásio, da Elite Four, do seu Rival e da Equipe Rocket.",cta:"Conhecer os Líderes",Icon:he},{id:"moves",title:"Catálogos de Golpes e Itens",description:"Pesquise rapidamente os 155 golpes e 78 itens da 1ª geração, filtrando por tipo, categoria, Máquinas Técnicas (MTs), preços e formas de obtenção.",cta:"Consultar Golpes e Itens",Icon:Aa},{id:"breeding",title:"Simulador de PokeCriação",description:"Verifique compatibilidade de grupos de ovos na creche, passos para chocar, probabilidades de IVs, Brilhante e Natureza e cadeias de cruzamento.",cta:"Testar a PokeCriação",Icon:wa}];function vo({profile:a,dark:n,onToggleDark:o,onSaveProfile:i,onComplete:s}){const[r,l]=x.useState("welcome"),[u,h]=x.useState(a.name),[t,m]=x.useState(a.avatar.id),[c,p]=x.useState(""),d=x.useId(),g=la(u,t),R=N=>{var j;N.preventDefault();const v=Ae(u);if(!v){p("Digite um nome para o seu treinador."),(j=N.currentTarget.elements.trainerName)==null||j.focus();return}i(v,g.avatar.id),l("tour"),window.scrollTo({top:0,behavior:"smooth"})},f=()=>{const N=Ae(u);N&&i(N,g.avatar.id),s()};return e.jsxs("div",{className:"onboarding-shell","data-testid":"welcome-onboarding",children:[e.jsxs("header",{className:"onboarding-topbar",children:[e.jsxs("div",{className:"onboarding-brand",children:[e.jsx("span",{className:"brand-mark",children:e.jsx(uo,{size:28})}),e.jsxs("span",{children:["Poké",e.jsx("span",{className:"brand-light",children:"Atlas"}),e.jsx("small",{children:"BATTLE ADVANCED"})]})]}),e.jsxs("div",{className:"onboarding-steps-indicator","aria-label":"Etapas de boas-vindas",children:[e.jsxs("span",{className:`onboarding-step-pill ${r==="welcome"?"active":"done"}`,children:[r==="tour"?e.jsx(be,{size:13}):"1."," Boas-vindas e Perfil"]}),e.jsx("span",{className:`onboarding-step-pill ${r==="tour"?"active":""}`,children:"2. O que fazer no guia"})]}),e.jsxs("div",{className:"onboarding-top-actions",children:[e.jsx("button",{type:"button",className:"icon-button theme-toggle",onClick:o,"aria-label":n?"Ativar tema claro":"Ativar tema escuro",children:n?e.jsx(ia,{size:18}):e.jsx(Ee,{size:18})}),e.jsx("button",{type:"button",className:"onboarding-skip-btn",onClick:f,children:"Pular introdução"})]})]}),e.jsx("main",{className:"onboarding-main",children:r==="welcome"?e.jsxs("section",{className:"onboarding-welcome-grid","aria-labelledby":`${d}-welcome-heading`,"data-testid":"onboarding-step-welcome",children:[e.jsxs("div",{className:"onboarding-hero-card",children:[e.jsxs("div",{children:[e.jsx("div",{className:"onboarding-eyebrow",children:"PASSO 1 DE 2 · SUA JORNADA COMEÇA AQUI"}),e.jsx("h1",{id:`${d}-welcome-heading`,children:"Boas-vindas ao PokéAtlas!"}),e.jsx("p",{className:"onboarding-lead",children:"Este é o seu atlas interativo para explorar cada cidade, rota, captura, ginásio e cruzamento de Pokémon Battle Advanced. Antes de começar, personalize seu nome e escolha o avatar que acompanhará a sua jornada."})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"trainer-preview",style:{margin:"0 0 16px"},children:[e.jsx("span",{className:"trainer-preview-sprite",children:e.jsx("img",{src:ce(g.avatar),alt:`Avatar: ${g.avatar.name}`})}),e.jsxs("span",{children:[e.jsx("small",{children:"PRÉVIA DO SEU PERFIL"}),e.jsxs("strong",{children:["Olá, ",g.name,"!"]}),e.jsxs("span",{children:["Pokédex nacional · ",Te," Pokémon"]})]})]}),e.jsxs("div",{className:"onboarding-oak-stage",children:[e.jsx("span",{className:"onboarding-oak-sprite",children:e.jsx("img",{src:`${J}trainers/oak.png`,alt:"Professor Oak"})}),e.jsxs("div",{className:"onboarding-oak-quote",children:[e.jsx("strong",{children:"Um mundo de descobertas espera por você!"}),e.jsx("p",{children:"Todo o seu progresso, favoritos e preferências ficam salvos diretamente neste navegador, sem precisar criar conta."}),e.jsx("div",{className:"onboarding-starters-row",children:[1,4,7].map(N=>e.jsxs("span",{className:"onboarding-starter-chip",children:[e.jsx(_,{id:N}),T[N].name]},N))})]})]})]})]}),e.jsxs("form",{className:"onboarding-form-card",onSubmit:R,noValidate:!0,children:[e.jsx("h2",{children:"Personalize seu treinador"}),e.jsx("p",{className:"onboarding-sub",children:"Você poderá alterar seu nome e avatar a qualquer momento no topo do guia."}),e.jsxs("label",{className:"trainer-name-label",htmlFor:`${d}-name`,children:["Nome do treinador"," ",e.jsxs("small",{children:[u.length,"/",de]})]}),e.jsx("input",{className:"trainer-name-input",id:`${d}-name`,name:"trainerName",value:u,onChange:N=>{h(N.target.value),p("")},maxLength:de,autoComplete:"nickname",spellCheck:!1,placeholder:"Ex.: Red, Leaf, Treinador...","aria-invalid":!!c,"aria-describedby":`${d}-hint${c?` ${d}-error`:""}`,required:!0}),e.jsxs("p",{id:`${d}-hint`,className:"trainer-name-hint",children:["Até ",de," caracteres. Acentos são bem-vindos."]}),c&&e.jsx("p",{id:`${d}-error`,role:"alert",className:"trainer-name-error",children:c}),e.jsxs("fieldset",{className:"trainer-avatar-fieldset",children:[e.jsx("legend",{children:"Escolha seu avatar"}),e.jsx("p",{className:"onboarding-sub",style:{marginTop:6,marginBottom:12},children:"Sprites clássicos de Kanto para representar você na jornada."}),e.jsx("div",{className:"trainer-avatar-grid",children:Pe.map(N=>e.jsxs("label",{className:`trainer-avatar-option ${t===N.id?"selected":""}`,children:[e.jsx("input",{type:"radio",name:"trainerAvatar",value:N.id,checked:t===N.id,onChange:()=>m(N.id)}),e.jsxs("span",{className:"trainer-avatar-tile",children:[e.jsx("img",{src:ce(N),alt:"",loading:"lazy"}),e.jsx("span",{children:N.name}),t===N.id&&e.jsx(be,{size:13,className:"trainer-avatar-check","aria-hidden":"true"})]})]},N.id))})]}),e.jsxs("div",{className:"onboarding-actions-row",children:[e.jsx("button",{type:"button",className:"onboarding-secondary-btn",onClick:f,children:"Manter padrão e pular"}),e.jsxs("button",{type:"submit",className:"onboarding-cta-btn",children:["Continuar ",e.jsx(I,{size:16})]})]})]})]}):e.jsxs("section",{className:"onboarding-tour-wrap","aria-labelledby":`${d}-tour-heading`,"data-testid":"onboarding-step-tour",children:[e.jsxs("div",{className:"onboarding-tour-head",children:[e.jsxs("div",{children:[e.jsx("div",{className:"onboarding-eyebrow",children:"PASSO 2 DE 2 · CONHEÇA OS RECURSOS"}),e.jsxs("h1",{id:`${d}-tour-heading`,children:["Tudo pronto, ",g.name,"! Veja o que você pode fazer aqui no guia."]}),e.jsx("p",{className:"onboarding-lead",children:"Explore todas as ferramentas do PokéAtlas pelo menu lateral ou escolha por onde deseja começar agora:"})]}),e.jsxs("div",{className:"onboarding-tour-trainer-badge",children:[e.jsx("img",{src:ce(g.avatar),alt:`Avatar: ${g.avatar.name}`}),e.jsxs("div",{children:[e.jsx("strong",{children:g.name}),e.jsx("small",{children:"Perfil configurado · PokéAtlas"})]})]})]}),e.jsx("div",{className:"onboarding-features-grid",children:po.map(({id:N,title:v,description:j,cta:C,Icon:y})=>e.jsxs("article",{className:"onboarding-feature-card",children:[e.jsxs("div",{children:[e.jsx("span",{className:"onboarding-feature-icon",children:e.jsx(y,{size:19})}),e.jsx("h3",{children:v}),e.jsx("p",{children:j})]}),e.jsxs("button",{type:"button",className:"onboarding-feature-link",onClick:()=>s(N),children:[C," ",e.jsx(I,{size:12})]})]},N))}),e.jsxs("div",{className:"onboarding-actions-row",style:{marginTop:26},children:[e.jsxs("button",{type:"button",className:"onboarding-secondary-btn",onClick:()=>l("welcome"),children:[e.jsx(Me,{size:16})," Voltar ao perfil"]}),e.jsxs("button",{type:"button",className:"onboarding-cta-btn",onClick:()=>s(),children:[e.jsx(V,{size:15})," Começar minha jornada ",e.jsx(I,{size:16})]})]})]})}),e.jsxs("footer",{className:"onboarding-footer",children:[e.jsxs("span",{children:["Criado por"," ",e.jsx("a",{href:"https://github.com/FilipeGoulart-dev",target:"_blank",rel:"noreferrer",children:"Filipe Goulart (@FilipeGoulart-dev)"})]}),e.jsxs("span",{children:[e.jsx("a",{href:"https://github.com/FilipeGoulart-dev/PokedexBattleAdvanced",target:"_blank",rel:"noreferrer",children:"Repositório GitHub"})," ","· Projeto independente de fã"]})]})]})}function W(a,n,o){const[i,s]=x.useState(()=>{try{const r=JSON.parse(localStorage.getItem(a));return o?o(r):Array.isArray(n)?Array.isArray(r)?r:n:typeof r==typeof n?r:n}catch{return n}});return x.useEffect(()=>{try{localStorage.setItem(a,JSON.stringify(i))}catch{}},[a,i]),[i,s]}const Za={Normal:{Rock:.5,Ghost:0,Steel:.5},Fire:{Fire:.5,Water:.5,Grass:2,Ice:2,Bug:2,Rock:.5,Dragon:.5,Steel:2},Water:{Fire:2,Water:.5,Grass:.5,Ground:2,Rock:2,Dragon:.5},Electric:{Water:2,Electric:.5,Grass:.5,Ground:0,Flying:2,Dragon:.5},Grass:{Fire:.5,Water:2,Grass:.5,Poison:.5,Ground:2,Flying:.5,Bug:.5,Rock:2,Dragon:.5,Steel:.5},Ice:{Fire:.5,Water:.5,Grass:2,Ice:.5,Ground:2,Flying:2,Dragon:2,Steel:.5},Fighting:{Normal:2,Ice:2,Poison:.5,Flying:.5,Psychic:.5,Bug:.5,Rock:2,Ghost:0,Dark:2,Steel:2,Fairy:.5},Poison:{Fairy:2,Grass:2,Poison:.5,Ground:.5,Rock:.5,Ghost:.5,Steel:0},Ground:{Fire:2,Electric:2,Grass:.5,Poison:2,Flying:0,Bug:.5,Rock:2,Steel:2},Flying:{Electric:.5,Grass:2,Fighting:2,Bug:2,Rock:.5,Steel:.5},Psychic:{Fighting:2,Poison:2,Psychic:.5,Dark:0,Steel:.5},Bug:{Fire:.5,Grass:2,Fighting:.5,Poison:.5,Flying:.5,Psychic:2,Ghost:.5,Dark:2,Steel:.5,Fairy:.5},Rock:{Fire:2,Ice:2,Fighting:.5,Ground:.5,Flying:2,Bug:2,Steel:.5},Ghost:{Normal:0,Psychic:2,Ghost:2,Dark:.5,Steel:.5},Dragon:{Dragon:2,Steel:.5,Fairy:0},Dark:{Fairy:.5,Fighting:.5,Psychic:2,Ghost:2,Dark:.5,Steel:.5},Fairy:{Fighting:2,Poison:.5,Dragon:2,Dark:2,Steel:.5,Fire:.5},Steel:{Fairy:2,Fire:.5,Water:.5,Electric:.5,Ice:2,Rock:2,Steel:.5}},U=Object.keys(Za);function K(a,n){return n.reduce((o,i)=>{var s;return o*(((s=Za[a])==null?void 0:s[i])??1)},1)}function Wa(a){return U.map(n=>({type:n,multiplier:K(n,a)}))}const $e=["HP","Attack","Defense","Sp. Attack","Sp. Defense","Speed"],Je={HP:"HP",Attack:"Ataque",Defense:"Defesa","Sp. Attack":"Atq. especial","Sp. Defense":"Def. especial",Speed:"Velocidade"},Mi={HP:"HP",Attack:"Atq",Defense:"Def","Sp. Attack":"AtE","Sp. Defense":"DfE",Speed:"Vel"},we=6,Ze={hardy:{name:"Forte",up:null,down:null},lonely:{name:"Solitária",up:"Attack",down:"Defense"},brave:{name:"Valente",up:"Attack",down:"Speed"},adamant:{name:"Firme",up:"Attack",down:"Sp. Attack"},naughty:{name:"Danada",up:"Attack",down:"Sp. Defense"},bold:{name:"Ousada",up:"Defense",down:"Attack"},relaxed:{name:"Relaxada",up:"Defense",down:"Speed"},impish:{name:"Arteira",up:"Defense",down:"Sp. Attack"},lax:{name:"Desleixada",up:"Defense",down:"Sp. Defense"},timid:{name:"Tímida",up:"Speed",down:"Attack"},hasty:{name:"Apressada",up:"Speed",down:"Defense"},jolly:{name:"Alegre",up:"Speed",down:"Sp. Attack"},naive:{name:"Ingênua",up:"Speed",down:"Sp. Defense"},modest:{name:"Modesta",up:"Sp. Attack",down:"Attack"},mild:{name:"Suave",up:"Sp. Attack",down:"Defense"},quiet:{name:"Quieta",up:"Sp. Attack",down:"Speed"},rash:{name:"Precipitada",up:"Sp. Attack",down:"Sp. Defense"},calm:{name:"Calma",up:"Sp. Defense",down:"Attack"},gentle:{name:"Gentil",up:"Sp. Defense",down:"Defense"},sassy:{name:"Atrevida",up:"Sp. Defense",down:"Speed"},careful:{name:"Cuidadosa",up:"Sp. Defense",down:"Sp. Attack"}};function Ua(a){const n=Ze[a]||Ze.hardy;return{id:Ze[a]?a:"hardy",...n,effect:n.up?`+${Je[n.up]}, −${Je[n.down]}`:"Neutra (sem bônus)"}}const Ka=a=>$e.reduce((n,o)=>n+a[o],0);function ho(a,n,{level:o=50,iv:i=31,ev:s=0,nature:r="hardy"}={}){const l=Math.floor((2*n+i+Math.floor(s/4))*o/100);if(a==="HP")return n===1?1:l+o+10;const u=Ua(r),h=u.up===a?110:u.down===a?90:100;return Math.floor((l+5)*h/100)}function Fi(a,n,o=50){return Object.fromEntries($e.map(i=>{var s,r;return[i,ho(i,a.stats[i],{level:o,ev:((s=n==null?void 0:n.evs)==null?void 0:s[i])||0,nature:((r=n==null?void 0:n.nature)==null?void 0:r.id)||"hardy"})]}))}const oe=a=>{const n=Object.fromEntries($e.map(o=>[o,0]));for(const[o,i]of a)n[o]=i;return n},No={"fast-physical":{label:"Atacante físico veloz",summary:"Ataca primeiro e derruba com golpes físicos antes de levar dano."},"fast-special":{label:"Atacante especial veloz",summary:"Usa a Velocidade para disparar golpes especiais antes do adversário."},"fast-mixed":{label:"Atacante misto veloz",summary:"Ataque e Atq. especial equilibrados: pega de surpresa muralhas físicas e especiais."},"bulky-physical":{label:"Força bruta física",summary:"Não é muito rápido, mas aguenta golpes e responde com muito dano físico."},"bulky-special":{label:"Força bruta especial",summary:"Resiste bem e devolve golpes especiais poderosos, mesmo agindo depois."},"bulky-mixed":{label:"Atacante misto resistente",summary:"Dano dos dois lados com HP extra para sobreviver mais um turno."},"wall-physical":{label:"Muralha física",summary:"Segura atacantes físicos (Ataque) e desgasta o adversário com o tempo."},"wall-special":{label:"Muralha especial",summary:"Segura golpes especiais (Fogo, Água, Elétrico, Psíquico…) com folga."},"wall-mixed":{label:"Muralha de HP",summary:"HP enorme: o investimento corrige a defesa mais fraca."},transform:{label:"Imitador",summary:"Transform copia golpes e atributos do adversário, exceto o HP."}};function Ti(a){var v,j,C,y;const n=a.stats,o=n.Attack,i=n["Sp. Attack"],s=n.Defense,r=n["Sp. Defense"],l=n.Speed,u=n.HP,h=Math.max(o,i),t=o>=i,m=Math.min(o,i)>=85&&Math.abs(o-i)<=15,c=Math.max(s,r),p=[];let d,g,R;if(a.id===132)d="transform",g="hardy",R=oe([["HP",252]]),p.push("Transform copia Ataque, Defesas, Atq./Def. especial e Velocidade do alvo."),p.push("Só o HP é próprio de Ditto, então todo o investimento vai para ele.");else if(u===1)d="fast-physical",g="jolly",R=oe([["Attack",252],["Speed",252]]),p.push(`${a.name} sempre tem 1 HP. Invista em Ataque e Velocidade em vez de HP.`);else if(l>=80&&h>=c-10&&(h>=80||l>=c))d=m?"fast-mixed":t?"fast-physical":"fast-special",g=m?"naive":t?"jolly":"timid",R=oe(m?[["Speed",252],["Attack",128],["Sp. Attack",128]]:[["Speed",252],[t?"Attack":"Sp. Attack",252],["HP",4]]),p.push(`Velocidade base ${l} é alta: vale maximizá-la para agir antes da maioria dos adversários.`),p.push(m?`Ataque ${o} e Atq. especial ${i} são parecidos; a natureza reduz a Def. especial, que pouco importa a um atacante.`:`${t?"Ataque":"Atq. especial"} ${h} é o atributo ofensivo principal; o outro (${t?i:o}) é sacrificado pela natureza.`);else if(h>=90&&h>=c)d=m?"bulky-mixed":t?"bulky-physical":"bulky-special",g=m?t?"lonely":"mild":t?"adamant":"modest",R=oe(m?[["HP",252],["Attack",128],["Sp. Attack",128]]:[["HP",252],[t?"Attack":"Sp. Attack",252],[t?"Sp. Defense":"Defense",4]]),p.push(`Velocidade base ${l} não é das melhores: em vez dela, HP extra ajuda a aguentar o primeiro golpe.`),p.push(`${t?"Ataque":"Atq. especial"} ${h} é alto o bastante para causar estrago mesmo agindo depois.`);else{const S=s>=r,A=Math.min(s,r);if(u>=100&&A<c*.5){d="wall-mixed";const L=S?"Sp. Defense":"Defense";g=L==="Defense"?t?"impish":"bold":t?"careful":"calm",R=oe([["HP",252],[L,252],[S?"Defense":"Sp. Defense",4]]),p.push(`HP base ${u} é enorme, mas ${Je[L]} (${A}) é muito baixa: o investimento compensa esse ponto fraco.`)}else d=S?"wall-physical":"wall-special",g=S?t?"impish":"bold":t?"careful":"calm",R=oe([["HP",252],[S?"Defense":"Sp. Defense",252],[S?"Sp. Defense":"Defense",4]]),p.push(`${S?"Defesa":"Def. especial"} ${c} é o ponto forte; HP e essa defesa juntos rendem mais que investir em ataque (${h}).`);p.push(`A natureza reduz o ${t?"Atq. especial":"Ataque"}, o atributo ofensivo que ${a.name} menos usa.`)}const f=[];(j=(v=a.evolution)==null?void 0:v.next)!=null&&j.length&&f.push(`A linha de ${a.name} inclui evoluções na Pokédex nacional. Os EVs são mantidos ao evoluir, mas os atributos base mudam.`),Ka(n)<330&&((y=(C=a.evolution)==null?void 0:C.next)!=null&&y.length)&&f.push("Atributos baixos para batalhas difíceis: priorize evoluir antes de investir pesado.");const N=$e.filter(S=>R[S]>=128).sort((S,A)=>R[A]-R[S]);return{role:{id:d,...No[d]},nature:Ua(g),evs:R,focus:N,reasons:p,notes:f}}const go={doublekick:2,twineedle:2,bonemerang:2,doubleslap:3,cometpunch:3,furyattack:3,pinmissile:3,spikecannon:3,barrage:3,armthrust:3,furyswipes:3,bulletseed:3,rockblast:3,iciclespear:3,bonerush:3},fo={hyperbeam:.55,solarbeam:.6,skyattack:.5,skullbash:.55,razorwind:.5,explosion:.15,selfdestruct:.15,focuspunch:.3,dreameater:.3,overheat:.6,psychoboost:.6,superpower:.75,dig:.8,fly:.8,dive:.8,bounce:.8,thrash:.85,outrage:.85,petaldance:.85,rollout:.4,furycutter:.4,snore:.2,spitup:0,facade:.6,doubleedge:.9,submission:.85,takedown:.85,hijumpkick:.8,jumpkick:.85,superpower:.85,megakick:.8,futuresight:.6,uproar:.6,revenge:.6,bide:0,struggle:0,rage:.3},xo=new Set(["seismictoss","nightshade","dragonrage","sonicboom","superfang","psywave","counter","mirrorcoat","lowkick","flail","reversal","return","frustration","hiddenpower","fissure","guillotine","horndrill","sheercold","present","magnitude","endeavor","eruption","waterspout","beatup","naturepower","secretpower","weatherball"]),We={physical:["dragondance","swordsdance","bulkup","agility"],special:["calmmind","amnesia","growth","agility"],wall:["softboiled","recover","milkdrink","toxic","leechseed","thunderwave","reflect","lightscreen","rest","stunspore"]};function ze(a){if((a==null?void 0:a.key)==="return")return 102*(a.accuracy>0?a.accuracy/100:1);if(!a||a.category==="Status"||xo.has(a.key))return 0;const n=a.accuracy>0?a.accuracy/100:1;return a.power*(go[a.key]||1)*n*(fo[a.key]??1)}function bo(a,n,o){if(!(o!=null&&o.length))return[];if(n.role.id==="transform")return o.filter(N=>N.key==="transform");const i=n.role.id,s=/physical/.test(i),r=/special/.test(i),l=/mixed/.test(i)||i.startsWith("wall"),u=N=>{if(l)return N.category==="Físico"?a.stats.Attack/Math.max(a.stats.Attack,a.stats["Sp. Attack"]):a.stats["Sp. Attack"]/Math.max(a.stats.Attack,a.stats["Sp. Attack"]);const v=Math.min(a.stats.Attack,a.stats["Sp. Attack"])/Math.max(a.stats.Attack,a.stats["Sp. Attack"]),j=Math.max(.4,v*.9);return s?N.category==="Físico"?1:j:r?N.category==="Especial"?1:j:1},h=N=>ze(N)*u(N)*(a.types.includes(N.type)?1.5:1),t=o.filter(N=>ze(N)>0).sort((N,v)=>h(v)-h(N)),m=[],c=(N,v)=>{N&&!m.some(j=>j.key===N.key)&&m.push({...N,reason:v})};for(const N of a.types){const v=t.find(C=>C.type===N);!v||!l&&u(v)<.8&&t.some(C=>u(C)===1&&h(C)>h(v))||c(v,"Mesmo tipo (STAB): dano ×1,5")}const p=i.startsWith("wall"),g=(p?We.wall:/mixed/.test(i)?[]:We[r?"special":"physical"]).map(N=>o.find(v=>v.key===N)).filter(Boolean).slice(0,p?2:1),R=g.length,f=()=>new Set(U.filter(N=>m.some(v=>v.category!=="Status"&&K(v.type,[N])>=2)));for(;m.length<4-R;){const N=f();let v=null,j=0;for(const y of t){if(m.some(L=>L.key===y.key||L.type===y.type))continue;const S=U.filter(L=>!N.has(L)&&K(y.type,[L])>=2).length,A=h(y)*(1+S*.35);A>j&&(j=A,v=y)}if(!v)break;const C=U.filter(y=>!N.has(y)&&K(v.type,[y])>=2);c(v,C.length?`Cobertura: super efetivo contra ${C.length} ${C.length===1?"tipo":"tipos"} a mais`:"Dano alto e confiável")}for(const N of g)c(N,p?"Apoio: desgaste ou recuperação":"Apoio: aumenta o poder antes de atacar");for(const N of We.wall){if(m.length>=4)break;c(o.find(v=>v.key===N),"Apoio")}return m.slice(0,4)}const jo=["toxic","thunderwave","willowisp","leechseed","stunspore","confuseray","spore","sleeppowder","substitute","protect","recover","softboiled","milkdrink","rest","safeguard"],ko=["quickattack","machpunch","extremespeed"];function Ro(a,n,o,i=[]){if(!(o!=null&&o.length))return[];if(n.role.id==="transform")return[];const s=new Set(i.map(f=>f.key)),r=o.filter(f=>!s.has(f.key));if(!r.length)return[];const l=n.role.id,u=/physical/.test(l),h=/special/.test(l),t=/mixed/.test(l)||l.startsWith("wall"),m=f=>{if(t)return f.category==="Físico"?a.stats.Attack/Math.max(a.stats.Attack,a.stats["Sp. Attack"]):a.stats["Sp. Attack"]/Math.max(a.stats.Attack,a.stats["Sp. Attack"]);const N=Math.min(a.stats.Attack,a.stats["Sp. Attack"])/Math.max(a.stats.Attack,a.stats["Sp. Attack"]),v=Math.max(.4,N*.9);return u?f.category==="Físico"?1:v:h?f.category==="Especial"?1:v:1},c=f=>ze(f)*m(f)*(a.types.includes(f.type)?1.5:1),p=r.filter(f=>ze(f)>0).sort((f,N)=>c(N)-c(f)),d=[],g=(f,N)=>{f&&!d.some(v=>v.key===f.key)&&d.push({...f,reason:N})};for(const f of a.types){if(d.length>=4)break;const N=p.find(v=>v.type===f);N&&g(N,"STAB alternativo: mesmo tipo, outra opção")}const R=()=>new Set(U.filter(f=>[...i,...d].some(N=>N.category!=="Status"&&K(N.type,[f])>=2)));for(;d.length<3;){const f=R();let N=null,v=0;for(const C of p){if(d.some(A=>A.key===C.key||A.type===C.type))continue;const y=U.filter(A=>!f.has(A)&&K(C.type,[A])>=2).length,S=c(C)*(1+y*.35);S>v&&(v=S,N=C)}if(!N)break;const j=U.filter(C=>!f.has(C)&&K(N.type,[C])>=2);g(N,j.length?`Cobertura nova: super efetivo contra ${j.length} ${j.length===1?"tipo":"tipos"} a mais`:"Dano alto e confiável")}if(d.length<4){const f=jo.map(v=>r.find(j=>j.key===v)).find(Boolean),N=ko.map(v=>r.find(j=>j.key===v)).find(Boolean);f?g(f,"Utilidade: desgaste ou controle"):N&&g(N,"Prioridade: ataca antes")}for(const f of p){if(d.length>=4)break;g(f,"Dano alto e confiável")}return d.slice(0,4)}function $i(a,n,o){const i=bo(a,n,o),s=Ro(a,n,o,i);return{primary:i,alternate:s}}function Vi(a,{pokemon:n,evYieldFor:o,encountersFor:i,limit:s=3}){const r=[];for(const l of n){const u=o(l.id)[a]||0;if(!u)continue;const h=i(l.id)||[];if(!h.length)continue;const t=[...h].sort((m,c)=>(c.chance||0)-(m.chance||0))[0];r.push({pokemon:l,amount:u,encounter:t,expected:u*(t.chance||.05)})}return r.sort((l,u)=>u.expected-l.expected||u.amount-l.amount||l.pokemon.id-u.pokemon.id).slice(0,s)}const Ja=(a,n)=>(n==null?void 0:n[a.id])??a.types;function Co(a,n){const o=U.map(m=>{const c={type:m,weak:[],resist:[],immune:[],multipliers:{}};for(const p of a){const d=K(m,p.types);c.multipliers[p.id]=d,d===0?c.immune.push(p.id):d>1?c.weak.push(p.id):d<1&&c.resist.push(p.id)}return c}),i=o.filter(m=>m.weak.length>=2&&m.weak.length>m.resist.length+m.immune.length).sort((m,c)=>c.weak.length-m.weak.length),s=a.length?o.filter(m=>!m.resist.length&&!m.immune.length).map(m=>m.type):[],r=U.map(m=>({type:m,hitters:a.filter(c=>Ja(c,n).some(p=>K(p,[m])>=2)).map(c=>c.id)})),l=a.length?r.filter(m=>!m.hitters.length).map(m=>m.type):[],u=U.length-l.length,h={};for(const m of a)for(const c of m.types)h[c]=(h[c]||0)+1;const t=Object.entries(h).filter(([,m])=>m>=3).map(([m])=>m);return{defense:o,sharedWeaknesses:i,unresisted:s,offense:r,uncovered:l,coverage:a.length?u:0,repeatedTypes:t}}function Ye(a,n){return Math.max(0,...a.map(o=>K(o,n)))}function Ii(a,n,o){return n.map(i=>{const s=a.map(l=>{const u=Ye(Ja(l,o),i.types),h=Ye(i.types,l.types),t=l.stats.Speed-i.stats.Speed;return{id:l.id,dealt:u,taken:h,speedEdge:t,score:u/Math.max(h,.25)}}),r=[...s].sort((l,u)=>u.score-l.score||u.speedEdge-l.speedEdge);return{enemy:i,best:r.filter(l=>l.dealt>=2&&l.taken<=1).map(l=>l.id),risky:s.filter(l=>l.taken>=2&&l.dealt<2).map(l=>l.id),rows:r}})}function Di(a){if(!a.length)return 0;const n=a.filter(o=>o.best.length>0).length;return Math.round(n/a.length*100)}function Oi(a,n,o=3){if(!a.length||a.length>=we)return[];const i=Co(a),s=i.sharedWeaknesses.map(t=>t.type),r=i.unresisted,l=i.uncovered,u=new Set(a.map(t=>t.id));return n.filter(t=>!u.has(t.id)).map(t=>{const m=Wa(t.types),c=N=>{var v;return(((v=m.find(j=>j.type===N))==null?void 0:v.multiplier)??1)<1},p=s.filter(c),d=r.filter(c),g=l.filter(N=>Ye(t.types,[N])>=2),R=i.sharedWeaknesses.length?s.filter(N=>{var v;return!c(N)&&(((v=m.find(j=>j.type===N))==null?void 0:v.multiplier)??1)>1}).length:0,f=p.length*3+d.length+g.length*2-R*3+Ka(t.stats)/200;return{pokemon:t,fixes:p,walls:d,adds:g,score:f}}).filter(t=>t.fixes.length||t.adds.length||t.walls.length).sort((t,m)=>m.score-t.score||t.pokemon.id-m.pokemon.id).slice(0,o)}function Xe(a,n){return Se(a,n).slice(0,we)}function Q({size:a=22,className:n=""}){return e.jsxs("svg",{width:a,height:a,viewBox:"0 0 32 32",className:n,fill:"none","aria-hidden":"true",children:[e.jsx("circle",{cx:"16",cy:"16",r:"13",stroke:"currentColor",strokeWidth:"2.5"}),e.jsx("path",{d:"M3 16h9m8 0h9",stroke:"currentColor",strokeWidth:"2.5"}),e.jsx("circle",{cx:"16",cy:"16",r:"4.5",stroke:"currentColor",strokeWidth:"2.5"})]})}function Ve({onClose:a,children:n,className:o="",label:i}){const s=x.useRef(null);return x.useEffect(()=>{var h;const r=document.activeElement,l=document.body.style.overflow;document.body.style.overflow="hidden",(h=s.current)==null||h.focus();function u(t){var m;if(t.key==="Escape"&&a(),t.key==="Tab"){const c=(m=s.current)==null?void 0:m.querySelectorAll('button,input,select,a[href],[tabindex="0"]');if(!(c!=null&&c.length))return;const p=c[0],d=c[c.length-1];t.shiftKey&&document.activeElement===p?(t.preventDefault(),d.focus()):!t.shiftKey&&document.activeElement===d&&(t.preventDefault(),p.focus())}}return document.addEventListener("keydown",u),()=>{document.body.style.overflow=l,document.removeEventListener("keydown",u),r==null||r.focus()}},[a]),e.jsx("div",{className:"modal-backdrop",onMouseDown:r=>{r.target===r.currentTarget&&a()},children:e.jsxs("section",{ref:s,tabIndex:-1,role:"dialog","aria-modal":"true","aria-label":i,className:`modal ${o}`,children:[e.jsx("button",{className:"modal-close icon-button",onClick:a,"aria-label":"Fechar janela",children:e.jsx(ra,{size:20})}),n]})})}const Ya={1:[1,0],2:[1,0],3:[1,1],4:[1,0],5:[1,0],6:[1,0],7:[1,0],8:[1,0],9:[1,0],10:[4,0],11:[4,0],12:[4,1],13:[4,0],14:[4,0],15:[4,0],16:[4,0],17:[4,0],18:[4,0],19:[4,1],20:[4,1],21:[4,0],22:[4,0],23:[4,0],24:[4,0],25:[4,1],26:[4,1],27:[4,0],28:[4,0],29:[8,0],30:[8,0],31:[8,0],32:[0,0],33:[0,0],34:[0,0],35:[6,0],36:[6,0],37:[6,0],38:[6,0],39:[6,0],40:[6,0],41:[4,1],42:[4,1],43:[4,0],44:[4,1],45:[4,1],46:[4,0],47:[4,0],48:[4,0],49:[4,0],50:[4,0],51:[4,0],52:[4,0],53:[4,0],54:[4,0],55:[4,0],56:[4,0],57:[4,0],58:[2,0],59:[2,0],60:[4,0],61:[4,0],62:[4,0],63:[2,0],64:[2,1],65:[2,1],66:[2,0],67:[2,0],68:[2,0],69:[4,0],70:[4,0],71:[4,0],72:[4,0],73:[4,0],74:[4,0],75:[4,0],76:[4,0],77:[4,0],78:[4,0],79:[4,0],80:[4,0],81:[-1,0],82:[-1,0],83:[4,0],84:[4,1],85:[4,1],86:[4,0],87:[4,0],88:[4,0],89:[4,0],90:[4,0],91:[4,0],92:[4,0],93:[4,0],94:[4,0],95:[4,0],96:[4,0],97:[4,1],98:[4,0],99:[4,0],100:[-1,0],101:[-1,0],102:[4,0],103:[4,0],104:[4,0],105:[4,0],106:[0,0],107:[0,0],108:[4,0],109:[4,0],110:[4,0],111:[4,1],112:[4,1],113:[8,0],114:[4,0],115:[8,0],116:[4,0],117:[4,0],118:[4,1],119:[4,1],120:[-1,0],121:[-1,0],122:[4,0],123:[4,1],124:[8,0],125:[2,0],126:[2,0],127:[4,0],128:[0,0],129:[4,1],130:[4,1],131:[4,0],132:[-1,0],133:[1,1],134:[1,0],135:[1,0],136:[1,0],137:[-1,0],138:[1,0],139:[1,0],140:[1,0],141:[1,0],142:[1,0],143:[1,0],144:[-1,0],145:[-1,0],146:[-1,0],147:[4,0],148:[4,0],149:[4,0],150:[-1,0],151:[-1,0],152:[1,0],153:[1,0],154:[1,1],155:[1,0],156:[1,0],157:[1,0],158:[1,0],159:[1,0],160:[1,0],161:[4,0],162:[4,0],163:[4,0],164:[4,0],165:[4,1],166:[4,1],167:[4,0],168:[4,0],169:[4,0],170:[4,0],171:[4,0],172:[4,0],173:[6,0],174:[6,0],175:[1,0],176:[1,0],177:[4,0],178:[4,1],179:[4,0],180:[4,0],181:[4,0],182:[4,0],183:[4,0],184:[4,0],185:[4,1],186:[4,1],187:[4,0],188:[4,0],189:[4,0],190:[4,1],191:[4,0],192:[4,0],193:[4,0],194:[4,1],195:[4,1],196:[1,0],197:[1,0],198:[4,1],199:[4,0],200:[4,0],201:[-1,0],202:[4,1],203:[4,1],204:[4,0],205:[4,0],206:[4,0],207:[4,1],208:[4,1],209:[6,0],210:[6,0],211:[4,0],212:[4,1],213:[4,0],214:[4,1],215:[4,1],216:[4,0],217:[4,1],218:[4,0],219:[4,0],220:[4,0],221:[4,1],222:[6,0],223:[4,0],224:[4,1],225:[4,0],226:[4,0],227:[4,0],228:[4,0],229:[4,1],230:[4,0],231:[4,0],232:[4,1],233:[-1,0],234:[4,0],235:[4,0],236:[0,0],237:[0,0],238:[8,0],239:[2,0],240:[2,0],241:[8,0],242:[8,0],243:[-1,0],244:[-1,0],245:[-1,0],246:[4,0],247:[4,0],248:[4,0],249:[-1,0],250:[-1,0],251:[-1,0],252:[1,0],253:[1,0],254:[1,0],255:[1,1],256:[1,1],257:[1,1],258:[1,0],259:[1,0],260:[1,0],261:[4,0],262:[4,0],263:[4,0],264:[4,0],265:[4,0],266:[4,0],267:[4,1],268:[4,0],269:[4,1],270:[4,0],271:[4,0],272:[4,1],273:[4,0],274:[4,1],275:[4,1],276:[4,0],277:[4,0],278:[4,0],279:[4,0],280:[4,0],281:[4,0],282:[4,0],283:[4,0],284:[4,0],285:[4,0],286:[4,0],287:[4,0],288:[4,0],289:[4,0],290:[4,0],291:[4,0],292:[-1,0],293:[4,0],294:[4,0],295:[4,0],296:[2,0],297:[2,0],298:[6,0],299:[4,0],300:[6,0],301:[6,0],302:[4,0],303:[4,0],304:[4,0],305:[4,0],306:[4,0],307:[4,1],308:[4,1],309:[4,0],310:[4,0],311:[4,0],312:[4,0],313:[0,0],314:[8,0],315:[4,1],316:[4,1],317:[4,1],318:[4,0],319:[4,0],320:[4,0],321:[4,0],322:[4,1],323:[4,1],324:[4,0],325:[4,0],326:[4,0],327:[4,0],328:[4,0],329:[4,0],330:[4,0],331:[4,0],332:[4,1],333:[4,0],334:[4,0],335:[4,0],336:[4,0],337:[-1,0],338:[-1,0],339:[4,0],340:[4,0],341:[4,0],342:[4,0],343:[-1,0],344:[-1,0],345:[1,0],346:[1,0],347:[1,0],348:[1,0],349:[4,0],350:[4,1],351:[4,0],352:[4,0],353:[4,0],354:[4,0],355:[4,0],356:[4,0],357:[4,0],358:[4,0],359:[4,0],360:[4,0],361:[4,0],362:[4,0],363:[4,0],364:[4,0],365:[4,0],366:[4,0],367:[4,0],368:[4,0],369:[1,1],370:[6,0],371:[4,0],372:[4,0],373:[4,0],374:[-1,0],375:[-1,0],376:[-1,0],377:[-1,0],378:[-1,0],379:[-1,0],380:[8,0],381:[0,0],382:[-1,0],383:[-1,0],384:[-1,0],385:[-1,0],386:[-1,0],387:[1,0],388:[1,0],389:[1,0],390:[1,0],391:[1,0],392:[1,0],393:[1,0],394:[1,0],395:[1,0],396:[4,1],397:[4,1],398:[4,1],399:[4,1],400:[4,1],401:[4,1],402:[4,1],403:[4,1],404:[4,1],405:[4,1],406:[4,0],407:[4,1],408:[1,0],409:[1,0],410:[1,0],411:[1,0],412:[4,0],413:[8,0],414:[0,0],415:[1,1],416:[8,0],417:[4,1],418:[4,1],419:[4,1],420:[4,0],421:[4,0],422:[4,0],423:[4,0],424:[4,1],425:[4,0],426:[4,0],427:[4,0],428:[4,0],429:[4,0],430:[4,0],431:[6,0],432:[6,0],433:[4,0],434:[4,0],435:[4,0],436:[-1,0],437:[-1,0],438:[4,0],439:[4,0],440:[8,0],441:[4,0],442:[4,0],443:[4,1],444:[4,1],445:[4,1],446:[1,0],447:[1,0],448:[1,0],449:[4,1],450:[4,1],451:[4,0],452:[4,0],453:[4,1],454:[4,1],455:[4,0],456:[4,1],457:[4,1],458:[4,0],459:[4,1],460:[4,1],461:[4,1],462:[-1,0],463:[4,0],464:[4,1],465:[4,1],466:[2,0],467:[2,0],468:[1,0],469:[4,0],470:[1,0],471:[1,0],472:[4,0],473:[4,1],474:[-1,0],475:[0,0],476:[4,0],477:[4,0],478:[8,0],479:[-1,0],480:[-1,0],481:[-1,0],482:[-1,0],483:[-1,0],484:[-1,0],485:[4,0],486:[-1,0],487:[-1,0],488:[8,0],489:[-1,0],490:[-1,0],491:[-1,0],492:[-1,0],493:[-1,0],494:[-1,0],495:[1,0],496:[1,0],497:[1,0],498:[1,0],499:[1,0],500:[1,0],501:[1,0],502:[1,0],503:[1,0],504:[4,0],505:[4,0],506:[4,0],507:[4,0],508:[4,0],509:[4,0],510:[4,0],511:[1,0],512:[1,0],513:[1,0],514:[1,0],515:[1,0],516:[1,0],517:[4,0],518:[4,0],519:[4,0],520:[4,0],521:[4,1],522:[4,0],523:[4,0],524:[4,0],525:[4,0],526:[4,0],527:[4,0],528:[4,0],529:[4,0],530:[4,0],531:[4,0],532:[2,0],533:[2,0],534:[2,0],535:[4,0],536:[4,0],537:[4,0],538:[0,0],539:[0,0],540:[4,0],541:[4,0],542:[4,0],543:[4,0],544:[4,0],545:[4,0],546:[4,0],547:[4,0],548:[8,0],549:[8,0],550:[4,0],551:[4,0],552:[4,0],553:[4,0],554:[4,0],555:[4,0],556:[4,0],557:[4,0],558:[4,0],559:[4,0],560:[4,0],561:[4,0],562:[4,0],563:[4,0],564:[1,0],565:[1,0],566:[1,0],567:[1,0],568:[4,0],569:[4,0],570:[1,0],571:[1,0],572:[6,0],573:[6,0],574:[6,0],575:[6,0],576:[6,0],577:[4,0],578:[4,0],579:[4,0],580:[4,0],581:[4,0],582:[4,0],583:[4,0],584:[4,0],585:[4,0],586:[4,0],587:[4,0],588:[4,0],589:[4,0],590:[4,0],591:[4,0],592:[4,1],593:[4,1],594:[4,0],595:[4,0],596:[4,0],597:[4,0],598:[4,0],599:[-1,0],600:[-1,0],601:[-1,0],602:[4,0],603:[4,0],604:[4,0],605:[4,0],606:[4,0],607:[4,0],608:[4,0],609:[4,0],610:[4,0],611:[4,0],612:[4,0],613:[4,0],614:[4,0],615:[-1,0],616:[4,0],617:[4,0],618:[4,0],619:[4,0],620:[4,0],621:[4,0],622:[-1,0],623:[-1,0],624:[4,0],625:[4,0],626:[4,0],627:[0,0],628:[0,0],629:[8,0],630:[8,0],631:[4,0],632:[4,0],633:[4,0],634:[4,0],635:[4,0],636:[4,0],637:[4,0],638:[-1,0],639:[-1,0],640:[-1,0],641:[0,0],642:[0,0],643:[-1,0],644:[-1,0],645:[0,0],646:[-1,0],647:[-1,0],648:[-1,0],649:[-1,0],650:[1,0],651:[1,0],652:[1,0],653:[1,0],654:[1,0],655:[1,0],656:[1,0],657:[1,0],658:[1,0],659:[4,0],660:[4,0],661:[4,0],662:[4,0],663:[4,0],664:[4,0],665:[4,0],666:[4,0],667:[7,0],668:[7,1],669:[8,0],670:[8,0],671:[8,0],672:[4,0],673:[4,0],674:[4,0],675:[4,0],676:[4,0],677:[4,0],678:[4,1],679:[4,0],680:[4,0],681:[4,0],682:[4,0],683:[4,0],684:[4,0],685:[4,0],686:[4,0],687:[4,0],688:[4,0],689:[4,0],690:[4,0],691:[4,0],692:[4,0],693:[4,0],694:[4,0],695:[4,0],696:[1,0],697:[1,0],698:[1,0],699:[1,0],700:[1,0],701:[4,0],702:[4,0],703:[-1,0],704:[4,0],705:[4,0],706:[4,0],707:[4,0],708:[4,0],709:[4,0],710:[4,0],711:[4,0],712:[4,0],713:[4,0],714:[4,0],715:[4,0],716:[-1,0],717:[-1,0],718:[-1,0],719:[-1,0],720:[-1,0],721:[-1,0],722:[1,0],723:[1,0],724:[1,0],725:[1,0],726:[1,0],727:[1,0],728:[1,0],729:[1,0],730:[1,0],731:[4,0],732:[4,0],733:[4,0],734:[4,0],735:[4,0],736:[4,0],737:[4,0],738:[4,0],739:[4,0],740:[4,0],741:[6,0],742:[4,0],743:[4,0],744:[4,0],745:[4,0],746:[4,0],747:[4,0],748:[4,0],749:[4,0],750:[4,0],751:[4,0],752:[4,0],753:[4,0],754:[4,0],755:[4,0],756:[4,0],757:[1,0],758:[8,0],759:[4,0],760:[4,0],761:[8,0],762:[8,0],763:[8,0],764:[6,0],765:[4,0],766:[4,0],767:[4,0],768:[4,0],769:[4,0],770:[4,0],771:[4,0],772:[-1,0],773:[-1,0],774:[-1,0],775:[4,0],776:[4,0],777:[4,0],778:[4,0],779:[4,0],780:[4,0],781:[-1,0],782:[4,0],783:[4,0],784:[4,0],785:[-1,0],786:[-1,0],787:[-1,0],788:[-1,0],789:[-1,0],790:[-1,0],791:[-1,0],792:[-1,0],793:[-1,0],794:[-1,0],795:[-1,0],796:[-1,0],797:[-1,0],798:[-1,0],799:[-1,0],800:[-1,0],801:[-1,0],802:[-1,0],803:[-1,0],804:[-1,0],805:[-1,0],806:[-1,0],807:[-1,0],808:[-1,0],809:[-1,0],810:[1,0],811:[1,0],812:[1,0],813:[1,0],814:[1,0],815:[1,0],816:[1,0],817:[1,0],818:[1,0],819:[4,0],820:[4,0],821:[4,0],822:[4,0],823:[4,0],824:[4,0],825:[4,0],826:[4,0],827:[4,0],828:[4,0],829:[4,0],830:[4,0],831:[4,0],832:[4,0],833:[4,0],834:[4,0],835:[4,0],836:[4,0],837:[4,0],838:[4,0],839:[4,0],840:[4,0],841:[4,0],842:[4,0],843:[4,0],844:[4,0],845:[4,0],846:[4,0],847:[4,0],848:[4,0],849:[4,0],850:[4,0],851:[4,0],852:[4,0],853:[4,0],854:[-1,0],855:[-1,0],856:[8,0],857:[8,0],858:[8,0],859:[0,0],860:[0,0],861:[0,0],862:[4,0],863:[4,0],864:[6,0],865:[4,0],866:[4,0],867:[4,0],868:[8,0],869:[8,0],870:[-1,0],871:[4,0],872:[4,0],873:[4,0],874:[4,0],875:[4,0],876:[4,1],877:[4,0],878:[4,0],879:[4,0],880:[-1,0],881:[-1,0],882:[-1,0],883:[-1,0],884:[4,0],885:[4,0],886:[4,0],887:[4,0],888:[-1,0],889:[-1,0],890:[-1,0],891:[1,0],892:[1,0],893:[-1,0],894:[-1,0],895:[-1,0],896:[-1,0],897:[-1,0],898:[-1,0],899:[4,0],900:[4,0],901:[4,0],902:[4,1],903:[4,0],904:[4,0],905:[8,0],906:[1,0],907:[1,0],908:[1,0],909:[1,0],910:[1,0],911:[1,0],912:[1,0],913:[1,0],914:[1,0],915:[4,0],916:[0,1],917:[4,0],918:[4,0],919:[4,0],920:[4,0],921:[4,0],922:[4,0],923:[4,0],924:[-1,0],925:[-1,0],926:[4,0],927:[4,0],928:[4,0],929:[4,0],930:[4,0],931:[4,0],932:[4,0],933:[4,0],934:[4,0],935:[4,0],936:[4,0],937:[4,0],938:[4,0],939:[4,0],940:[4,0],941:[4,0],942:[4,0],943:[4,0],944:[4,0],945:[4,0],946:[4,0],947:[4,0],948:[4,0],949:[4,0],950:[4,0],951:[4,0],952:[4,0],953:[4,0],954:[4,0],955:[4,0],956:[4,0],957:[8,0],958:[8,0],959:[8,0],960:[4,0],961:[4,0],962:[4,0],963:[4,0],964:[4,0],965:[4,0],966:[4,0],967:[4,0],968:[4,0],969:[4,0],970:[4,0],971:[4,0],972:[4,0],973:[4,0],974:[4,0],975:[4,0],976:[4,0],977:[4,0],978:[4,0],979:[4,0],980:[4,0],981:[4,0],982:[4,0],983:[4,0],984:[-1,0],985:[-1,0],986:[-1,0],987:[-1,0],988:[-1,0],989:[-1,0],990:[-1,0],991:[-1,0],992:[-1,0],993:[-1,0],994:[-1,0],995:[-1,0],996:[4,0],997:[4,0],998:[4,0],999:[-1,0],1e3:[-1,0],1001:[-1,0],1002:[-1,0],1003:[-1,0],1004:[-1,0],1005:[-1,0],1006:[-1,0],1007:[-1,0],1008:[-1,0],1009:[-1,0],1010:[-1,0],1011:[4,0],1012:[-1,0],1013:[-1,0],1014:[0,0],1015:[0,0],1016:[0,0],1017:[8,0],1018:[4,0],1019:[4,0],1020:[-1,0],1021:[-1,0],1022:[-1,0],1023:[-1,0],1024:[4,0],1025:[-1,0]},yo={3:[{id:10033,label:"Mega",kind:"mega"},{id:10195,label:"Gigantamax",kind:"gmax"}],6:[{id:10034,label:"Mega X",kind:"mega"},{id:10035,label:"Mega Y",kind:"mega"},{id:10196,label:"Gigantamax",kind:"gmax"}],9:[{id:10036,label:"Mega",kind:"mega"},{id:10197,label:"Gigantamax",kind:"gmax"}],12:[{id:10198,label:"Gigantamax",kind:"gmax"}],15:[{id:10090,label:"Mega",kind:"mega"}],18:[{id:10073,label:"Mega",kind:"mega"}],19:[{id:10091,label:"Alola",kind:"regional"}],20:[{id:10092,label:"Alola",kind:"regional"},{id:10093,label:"Alola",kind:"regional"}],25:[{id:10199,label:"Gigantamax",kind:"gmax"}],26:[{id:10100,label:"Alola",kind:"regional"},{id:10304,label:"Mega X",kind:"mega"},{id:10305,label:"Mega Y",kind:"mega"}],27:[{id:10101,label:"Alola",kind:"regional"}],28:[{id:10102,label:"Alola",kind:"regional"}],36:[{id:10278,label:"Mega",kind:"mega"}],37:[{id:10103,label:"Alola",kind:"regional"}],38:[{id:10104,label:"Alola",kind:"regional"}],50:[{id:10105,label:"Alola",kind:"regional"}],51:[{id:10106,label:"Alola",kind:"regional"}],52:[{id:10107,label:"Alola",kind:"regional"},{id:10161,label:"Galar",kind:"regional"},{id:10200,label:"Gigantamax",kind:"gmax"}],53:[{id:10108,label:"Alola",kind:"regional"}],58:[{id:10229,label:"Hisui",kind:"regional"}],59:[{id:10230,label:"Hisui",kind:"regional"}],65:[{id:10037,label:"Mega",kind:"mega"}],68:[{id:10201,label:"Gigantamax",kind:"gmax"}],71:[{id:10279,label:"Mega",kind:"mega"}],74:[{id:10109,label:"Alola",kind:"regional"}],75:[{id:10110,label:"Alola",kind:"regional"}],76:[{id:10111,label:"Alola",kind:"regional"}],77:[{id:10162,label:"Galar",kind:"regional"}],78:[{id:10163,label:"Galar",kind:"regional"}],79:[{id:10164,label:"Galar",kind:"regional"}],80:[{id:10071,label:"Mega",kind:"mega"},{id:10165,label:"Galar",kind:"regional"}],83:[{id:10166,label:"Galar",kind:"regional"}],88:[{id:10112,label:"Alola",kind:"regional"}],89:[{id:10113,label:"Alola",kind:"regional"}],94:[{id:10038,label:"Mega",kind:"mega"},{id:10202,label:"Gigantamax",kind:"gmax"}],99:[{id:10203,label:"Gigantamax",kind:"gmax"}],100:[{id:10231,label:"Hisui",kind:"regional"}],101:[{id:10232,label:"Hisui",kind:"regional"}],103:[{id:10114,label:"Alola",kind:"regional"}],105:[{id:10115,label:"Alola",kind:"regional"}],110:[{id:10167,label:"Galar",kind:"regional"}],115:[{id:10039,label:"Mega",kind:"mega"}],121:[{id:10280,label:"Mega",kind:"mega"}],122:[{id:10168,label:"Galar",kind:"regional"}],127:[{id:10040,label:"Mega",kind:"mega"}],128:[{id:10250,label:"Paldea · Raça de Combate",kind:"regional"},{id:10251,label:"Paldea · Raça Ardente",kind:"regional"},{id:10252,label:"Paldea · Raça Aquática",kind:"regional"}],130:[{id:10041,label:"Mega",kind:"mega"}],131:[{id:10204,label:"Gigantamax",kind:"gmax"}],133:[{id:10205,label:"Gigantamax",kind:"gmax"}],142:[{id:10042,label:"Mega",kind:"mega"}],143:[{id:10206,label:"Gigantamax",kind:"gmax"}],144:[{id:10169,label:"Galar",kind:"regional"}],145:[{id:10170,label:"Galar",kind:"regional"}],146:[{id:10171,label:"Galar",kind:"regional"}],149:[{id:10281,label:"Mega",kind:"mega"}],150:[{id:10043,label:"Mega X",kind:"mega"},{id:10044,label:"Mega Y",kind:"mega"}],154:[{id:10282,label:"Mega",kind:"mega"}],157:[{id:10233,label:"Hisui",kind:"regional"}],160:[{id:10283,label:"Mega",kind:"mega"}],181:[{id:10045,label:"Mega",kind:"mega"}],194:[{id:10253,label:"Paldea",kind:"regional"}],199:[{id:10172,label:"Galar",kind:"regional"}],208:[{id:10072,label:"Mega",kind:"mega"}],211:[{id:10234,label:"Hisui",kind:"regional"}],212:[{id:10046,label:"Mega",kind:"mega"}],214:[{id:10047,label:"Mega",kind:"mega"}],215:[{id:10235,label:"Hisui",kind:"regional"}],222:[{id:10173,label:"Galar",kind:"regional"}],227:[{id:10284,label:"Mega",kind:"mega"}],229:[{id:10048,label:"Mega",kind:"mega"}],248:[{id:10049,label:"Mega",kind:"mega"}],254:[{id:10065,label:"Mega",kind:"mega"}],257:[{id:10050,label:"Mega",kind:"mega"}],260:[{id:10064,label:"Mega",kind:"mega"}],263:[{id:10174,label:"Galar",kind:"regional"}],264:[{id:10175,label:"Galar",kind:"regional"}],282:[{id:10051,label:"Mega",kind:"mega"}],302:[{id:10066,label:"Mega",kind:"mega"}],303:[{id:10052,label:"Mega",kind:"mega"}],306:[{id:10053,label:"Mega",kind:"mega"}],308:[{id:10054,label:"Mega",kind:"mega"}],310:[{id:10055,label:"Mega",kind:"mega"}],319:[{id:10070,label:"Mega",kind:"mega"}],323:[{id:10087,label:"Mega",kind:"mega"}],334:[{id:10067,label:"Mega",kind:"mega"}],354:[{id:10056,label:"Mega",kind:"mega"}],358:[{id:10306,label:"Mega",kind:"mega"}],359:[{id:10057,label:"Mega",kind:"mega"},{id:10307,label:"Mega Z",kind:"mega"}],362:[{id:10074,label:"Mega",kind:"mega"}],373:[{id:10089,label:"Mega",kind:"mega"}],376:[{id:10076,label:"Mega",kind:"mega"}],380:[{id:10062,label:"Mega",kind:"mega"}],381:[{id:10063,label:"Mega",kind:"mega"}],384:[{id:10079,label:"Mega",kind:"mega"}],398:[{id:10308,label:"Mega",kind:"mega"}],428:[{id:10088,label:"Mega",kind:"mega"}],445:[{id:10058,label:"Mega",kind:"mega"},{id:10309,label:"Mega Z",kind:"mega"}],448:[{id:10059,label:"Mega",kind:"mega"},{id:10310,label:"Mega Z",kind:"mega"}],460:[{id:10060,label:"Mega",kind:"mega"}],475:[{id:10068,label:"Mega",kind:"mega"}],478:[{id:10285,label:"Mega",kind:"mega"}],485:[{id:10311,label:"Mega",kind:"mega"}],491:[{id:10312,label:"Mega",kind:"mega"}],500:[{id:10286,label:"Mega",kind:"mega"}],503:[{id:10236,label:"Hisui",kind:"regional"}],530:[{id:10287,label:"Mega",kind:"mega"}],531:[{id:10069,label:"Mega",kind:"mega"}],545:[{id:10288,label:"Mega",kind:"mega"}],549:[{id:10237,label:"Hisui",kind:"regional"}],554:[{id:10176,label:"Galar",kind:"regional"}],555:[{id:10177,label:"Galar · Padrão",kind:"regional"},{id:10178,label:"Galar · Zen",kind:"regional"}],560:[{id:10289,label:"Mega",kind:"mega"}],562:[{id:10179,label:"Galar",kind:"regional"}],569:[{id:10207,label:"Gigantamax",kind:"gmax"}],570:[{id:10238,label:"Hisui",kind:"regional"}],571:[{id:10239,label:"Hisui",kind:"regional"}],604:[{id:10290,label:"Mega",kind:"mega"}],609:[{id:10291,label:"Mega",kind:"mega"}],618:[{id:10180,label:"Galar",kind:"regional"}],623:[{id:10313,label:"Mega",kind:"mega"}],628:[{id:10240,label:"Hisui",kind:"regional"}],652:[{id:10292,label:"Mega",kind:"mega"}],655:[{id:10293,label:"Mega",kind:"mega"}],658:[{id:10294,label:"Mega",kind:"mega"}],668:[{id:10295,label:"Mega",kind:"mega"}],670:[{id:10296,label:"Mega",kind:"mega"}],678:[{id:10314,label:"Mega · Macho",kind:"mega",gender:"M"},{id:10326,label:"Mega · Fêmea",kind:"mega",gender:"F"}],687:[{id:10297,label:"Mega",kind:"mega"}],689:[{id:10298,label:"Mega",kind:"mega"}],691:[{id:10299,label:"Mega",kind:"mega"}],701:[{id:10300,label:"Mega",kind:"mega"}],705:[{id:10241,label:"Hisui",kind:"regional"}],706:[{id:10242,label:"Hisui",kind:"regional"}],713:[{id:10243,label:"Hisui",kind:"regional"}],718:[{id:10301,label:"Mega",kind:"mega"}],719:[{id:10075,label:"Mega",kind:"mega"}],724:[{id:10244,label:"Hisui",kind:"regional"}],740:[{id:10315,label:"Mega",kind:"mega"}],768:[{id:10316,label:"Mega",kind:"mega"}],780:[{id:10302,label:"Mega",kind:"mega"}],801:[{id:10317,label:"Mega",kind:"mega"},{id:10318,label:"Mega · Original",kind:"mega"}],807:[{id:10319,label:"Mega",kind:"mega"}],809:[{id:10208,label:"Gigantamax",kind:"gmax"}],812:[{id:10209,label:"Gigantamax",kind:"gmax"}],815:[{id:10210,label:"Gigantamax",kind:"gmax"}],818:[{id:10211,label:"Gigantamax",kind:"gmax"}],823:[{id:10212,label:"Gigantamax",kind:"gmax"}],826:[{id:10213,label:"Gigantamax",kind:"gmax"}],834:[{id:10214,label:"Gigantamax",kind:"gmax"}],839:[{id:10215,label:"Gigantamax",kind:"gmax"}],841:[{id:10216,label:"Gigantamax",kind:"gmax"}],842:[{id:10217,label:"Gigantamax",kind:"gmax"}],844:[{id:10218,label:"Gigantamax",kind:"gmax"}],849:[{id:10219,label:"Gigantamax · Aguda",kind:"gmax"},{id:10228,label:"Gigantamax · Grave",kind:"gmax"}],851:[{id:10220,label:"Gigantamax",kind:"gmax"}],858:[{id:10221,label:"Gigantamax",kind:"gmax"}],861:[{id:10222,label:"Gigantamax",kind:"gmax"}],869:[{id:10223,label:"Gigantamax",kind:"gmax"}],870:[{id:10303,label:"Mega",kind:"mega"}],879:[{id:10224,label:"Gigantamax",kind:"gmax"}],884:[{id:10225,label:"Gigantamax",kind:"gmax"}],892:[{id:10226,label:"Gigantamax · Golpe Decisivo",kind:"gmax"},{id:10227,label:"Gigantamax · Golpe Fluido",kind:"gmax"}],952:[{id:10320,label:"Mega",kind:"mega"}],970:[{id:10321,label:"Mega",kind:"mega"}],978:[{id:10322,label:"Mega · Curvada",kind:"mega"},{id:10323,label:"Mega · Caída",kind:"mega"},{id:10324,label:"Mega · Alongada",kind:"mega"}],998:[{id:10325,label:"Mega",kind:"mega"}]};function So(a){var o;const n=(o=Ya[a])==null?void 0:o[0];return n==null||n===-1?[{value:"M",label:"Sem gênero"}]:n===0?[{value:"M",label:"Macho"}]:n===8?[{value:"F",label:"Fêmea"}]:[{value:"M",label:"Macho"},{value:"F",label:"Fêmea"}]}function Xa(a){return yo[a]||[]}function Qa(a,n,o,i,s=null){var h;const r=!s&&o==="F"&&((h=Ya[a])==null?void 0:h[1])===1,l=Xa(a).find(t=>t.id===Number(s)),u=(l==null?void 0:l.kind)==="mega"?"legends-za":"scarlet-violet";return da(s||a,{shiny:n,female:r,still:i,local:!s,game:u})}function Po(a,n,o,i,s=null){return Qa(a,n,o,i,s)[0]}function Ao({p:a,still:n}){var N;const o=So(a.id),i=Xa(a.id),[s,r]=x.useState(o[0].value),[l,u]=x.useState(!1),[h,t]=x.useState("base"),[m,c]=x.useState(""),p=i.find(v=>String(v.id)===h),d=(p==null?void 0:p.gender)||s,g=`${a.id}-${d}-${l}-${n}-${h}`,R=Po(a.id,l,d,n,p==null?void 0:p.id),f=Qa(a.id,l,d,n,p==null?void 0:p.id);return e.jsxs("div",{className:"pokemon-variant",children:[m===g?e.jsx("div",{className:"variant-unavailable",role:"status",children:"Imagem desta versão indisponível."}):e.jsx("img",{className:"detail-pokemon",src:R,alt:`${a.name}${p?` · ${p.label}`:""}${l?" Shiny":""} · ${(N=o.find(v=>v.value===d))==null?void 0:N.label}`,onError:v=>{Ha(v,f)||c(g)}},g),e.jsxs("div",{className:"variant-controls",children:[i.length>0&&e.jsxs("label",{children:["Forma",e.jsxs("select",{"aria-label":"Forma do Pokémon",value:h,onChange:v=>{c(""),t(v.target.value)},children:[e.jsx("option",{value:"base",children:"Forma original"}),i.map(v=>e.jsx("option",{value:v.id,children:v.label},v.id))]})]}),e.jsxs("label",{children:["Versão",e.jsxs("select",{"aria-label":"Versão do Pokémon",value:l?"shiny":"normal",onChange:v=>{c(""),u(v.target.value==="shiny")},children:[e.jsx("option",{value:"normal",children:"Normal"}),e.jsx("option",{value:"shiny",children:"Shiny ✨"})]})]}),e.jsxs("label",{children:["Gênero",e.jsx("select",{"aria-label":"Gênero do Pokémon",value:d,onChange:v=>{c(""),r(v.target.value)},disabled:o.length===1||!!(p!=null&&p.gender),children:o.map(v=>e.jsx("option",{value:v.value,children:v.label},v.value))})]})]}),e.jsx("small",{children:p?"Visualização da forma; os dados abaixo pertencem à espécie original. Disponibilidade no jogo não confirmada.":"Imagem de referência; a disponibilidade no jogo pode variar."})]})}const wo=`# 🗺️ PBA Wiki — Localizações dos Pokémon

Lista completa das localizações de **152 Pokémon** (1016 registros de aparição), extraída de [pbawiki.server.tec.br](https://pbawiki.server.tec.br/pt/pokedex) em 04/12/2026.

Cada Pokémon traz, como no site: **localização**, **nível**, **porcentagem de aparição** e **horário**. As localizações estão ordenadas da chance mais rara para a mais comum, igual à página da wiki.

**Horários:** *dia* (aparece só de dia) · *noite* (aparece só à noite) · *sempre* (dia e noite).

---

## #001 Bulbasaur
*Planta / Veneno*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Floresta Viridiana | Nv 4–6 | 0.09% | noite |

## #002 Ivysaur
*Planta / Veneno*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #003 Venusaur
*Planta / Veneno*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Zona Safari Norte | Nv 38–40 | 0.42% | sempre |

## #004 Charmander
*Fogo*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 3 – Entrada do Monte Lua | Nv 8–12 | 0.2% | noite |

## #005 Charmeleon
*Fogo*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #006 Charizard
*Fogo / Voador*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #007 Squirtle
*Água*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 25 | Nv 15–25 | 0.03% | dia |
| Rota 24 | Nv 15–25 | 0.04% | dia |
| route_24_water | Nv 11–14 | 0.2% | dia |
| route_25_water | Nv 11–14 | 0.2% | dia |

## #008 Wartortle
*Água*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #009 Blastoise
*Água*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #010 Caterpie
*Inseto*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Pewter City (árvores e jardim de flores) | Nv 6–8 | 18% | dia |
| Floresta Viridiana | Nv 3–5 | 18.54% | dia |
| Rota 5 bosques | Nv 10–12 | 20% | dia |
| Rota 6 bosques | Nv 12–15 | 23.33% | dia |
| Madeira leste vermelhão | Nv 8–12 | 25% | sempre |
| Velho bosque de lavanda | Nv 8–11 | 30% | dia |
| Rota 22 (bosque) | Nv 3–5 | 30.77% | dia |
| Matagal da Rota 9 | Nv 12–15 | 35% | sempre |
| Rota 1 (bosques) | Nv 2–4 | 40% | sempre |
| Parte interna da Floresta de Viridian | Nv 3–5 | 40% | sempre |
| Rota 2 (bosques) | Nv 3–5 | 50% | sempre |
| Arredores da Floresta de Viridian | Nv 3–5 | 70% | sempre |

## #011 Metapod
*Inseto*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Floresta Viridiana | Nv 5–5 | 2.32% | dia |
| Rota 5 bosques | Nv 10–11 | 8.57% | dia |
| Rota 6 bosques | Nv 12–14 | 10% | dia |
| Matagal da Rota 9 | Nv 13–16 | 15% | sempre |
| Arredores da Floresta de Viridian | Nv 5–5 | 30% | sempre |
| Parte interna da Floresta de Viridian | Nv 5–5 | 60% | sempre |

## #012 Butterfree
*Inseto / Voador*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 13 | Nv 26–28 | 0.54% | dia |
| Rota 16 | Nv 22–24 | 1.29% | dia |
| Rota 17 | Nv 26–28 | 1.38% | dia |
| Rota 18 | Nv 28–30 | 1.38% | dia |
| Rota 15 | Nv 28–30 | 1.58% | dia |
| Campos costeiros da Rota 13 | Nv 26–28 | 5.71% | dia |

## #013 Weedle
*Inseto / Veneno*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 6 bosques | Nv 12–15 | 6.67% | sempre |
| Rota 5 bosques | Nv 10–12 | 8.57% | noite |
| Pewter City (árvores e jardim de flores) | Nv 6–8 | 18% | dia |
| Floresta Viridiana | Nv 3–5 | 18.54% | dia |
| Rota 5 bosques | Nv 10–12 | 20% | dia |
| Rota 22 (bosque) | Nv 3–5 | 30.77% | dia |
| Matagal da Rota 9 | Nv 12–15 | 35% | sempre |
| Rota 1 (bosques) | Nv 2–4 | 40% | sempre |
| Parte interna da Floresta de Viridian | Nv 3–5 | 40% | sempre |
| Rota 2 (bosques) | Nv 3–5 | 50% | sempre |
| Arredores da Floresta de Viridian | Nv 3–5 | 70% | sempre |

## #014 Kakuna
*Inseto / Veneno*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Floresta Viridiana | Nv 4–6 | 4.64% | dia |
| Rota 6 bosques | Nv 12–14 | 6.67% | sempre |
| Rota 5 bosques | Nv 10–11 | 8.57% | dia |
| Matagal da Rota 9 | Nv 13–16 | 15% | sempre |
| Arredores da Floresta de Viridian | Nv 4–6 | 30% | sempre |
| Parte interna da Floresta de Viridian | Nv 4–6 | 60% | sempre |

## #015 Beedrill
*Inseto / Veneno*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 16 | Nv 22–24 | 1.29% | dia |
| Rota 17 | Nv 26–28 | 1.38% | dia |
| Rota 18 | Nv 28–30 | 1.38% | dia |
| Rota 14 | Nv 27–29 | 1.49% | dia |
| Rota 15 | Nv 28–30 | 1.58% | dia |

## #016 Pidgey
*Normal / Voador*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 12 | Nv 23–23 | 0.16% | sempre |
| Rota 12 | Nv 23–23 | 0.65% | sempre |
| Rota 12 | Nv 27–27 | 0.81% | sempre |
| Rota 12 | Nv 23–23 | 1.62% | sempre |
| Rota 12 | Nv 25–25 | 1.62% | sempre |
| Rota 25 | Nv 11–13 | 2.14% | dia |
| Rota 24 | Nv 11–13 | 3.22% | dia |
| Pewter City (árvores e jardim de flores) | Nv 7–9 | 4% | dia |
| Rota 13 | Nv 25–27 | 4.05% | dia |
| Rota 17 | Nv 24–27 | 5.17% | dia |
| Rota 6 | Nv 13–16 | 5.96% | dia |
| Rota 18 | Nv 25–27 | 6.23% | dia |
| Rota 15 | Nv 25–27 | 7.91% | dia |
| Rota 16 | Nv 18–22 | 8.04% | dia |
| Rota 4 | Nv 8–12 | 9.01% | dia |
| Rota 14 | Nv 27–27 | 9.29% | dia |
| Viridian City (parque ao lado do lago e bosque noroeste) | Nv 3–5 | 11.75% | dia |
| Rota 2 | Nv 2–5 | 12.33% | dia |
| Cidade Cerulean (a Floresta Leste) | Nv 13–16 | 13.04% | dia |
| Rota 3 | Nv 6–7 | 13.04% | dia |
| Cidade de estanho | Nv 8–10 | 13.76% | dia |
| Madeiras para paletes | Nv 2–4 | 14.08% | dia |
| Gramado costeiro da Rota 21 | Nv 20–24 | 15% | sempre |
| Rota 8 | Nv 18–20 | 15% | dia |
| Rota 8 | Nv 18–20 | 15% | noite |
| Gramados da Rota 16 | Nv 18–22 | 15.38% | dia |
| Rota 1 | Nv 2–5 | 15.38% | dia |
| Rota 14 prados rodoviários | Nv 27–27 | 16.22% | dia |
| Cidade de Açafrão | Nv 17–21 | 19.92% | dia |
| Rota 1 (bosques) | Nv 2–3 | 20% | sempre |
| Rota 5 | Nv 13–16 | 20% | dia |
| Rota 5 | Nv 13–16 | 20% | noite |
| Cidade de paletes | Nv 2–3 | 21.05% | dia |
| Cidade de Celadon | Nv 15–19 | 21.55% | dia |
| Parque de piquenique da Rota 8 | Nv 17–19 | 22.5% | dia |
| Parque de piquenique da Rota 8 | Nv 17–19 | 22.5% | noite |
| Rota 15 prados rodoviários | Nv 25–27 | 22.6% | dia |
| Campos costeiros da Rota 13 | Nv 25–27 | 22.86% | dia |
| Rota 7 | Nv 19–22 | 23.08% | sempre |
| Cidade Viridiana | Nv 3–5 | 24.97% | dia |
| Praia de Cinábrio | Nv 12–16 | 25% | sempre |
| Cidade de Pallet (bosques) | Nv 2–3 | 28.57% | dia |
| Rota 12 madeiras e telhas | Nv 23–25 | 29.63% | dia |
| Madeira leste vermelhão | Nv 10–14 | 30% | sempre |
| Anel da cidade fúcsia | Nv 8–12 | 33.33% | sempre |
| Cerulean City (gramados e jardins ribeirinhos) | Nv 15–18 | 40% | dia |
| Praia fúcsia | Nv 8–12 | 40% | sempre |
| Velho bosque de lavanda | Nv 10–13 | 40% | dia |
| Costa vermelha | Nv 12–15 | 40% | sempre |
| Pátio da torre lavanda | Nv 10–13 | 43.31% | dia |
| Cidade de Cinábrio | Nv 12–16 | 55% | sempre |

## #017 Pidgeotto
*Normal / Voador*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 6 | Nv 15–17 | 0.04% | dia |
| Rota 13 | Nv 29–29 | 0.67% | dia |
| Rota 25 | Nv 13–15 | 1.43% | dia |
| Cidade de Açafrão | Nv 22–24 | 1.59% | dia |
| Rota 16 | Nv 23–25 | 1.61% | dia |
| Cidade de Celadon | Nv 21–23 | 1.72% | dia |
| Rota 17 | Nv 27–29 | 1.72% | dia |
| Rota 18 | Nv 29–29 | 1.73% | dia |
| Rota 14 | Nv 29–29 | 1.86% | dia |
| Rota 15 | Nv 29–29 | 1.98% | dia |
| Rota 24 | Nv 13–15 | 2.15% | dia |

## #018 Pidgeot
*Normal / Voador*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #019 Rattata
*Normal*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 10 | Nv 14–17 | 3.14% | noite |
| Rota 10 | Nv 14–17 | 3.92% | dia |
| Rota 13 | Nv 22–26 | 4.05% | dia |
| Rota 4 | Nv 8–12 | 5.41% | dia |
| Rota 25 | Nv 11–13 | 7.14% | dia |
| Rota 18 | Nv 24–27 | 7.61% | dia |
| Rota 15 | Nv 25–28 | 7.91% | dia |
| Rota 17 | Nv 22–26 | 8.62% | dia |
| Rota 14 | Nv 24–27 | 9.29% | dia |
| Rota 16 | Nv 18–22 | 9.65% | dia |
| Rota 24 | Nv 11–13 | 10.73% | dia |
| Rota 2 | Nv 2–5 | 12.33% | dia |
| Gramados costeiros da Rota 18 | Nv 24–27 | 13.89% | dia |
| Madeiras para paletes | Nv 2–4 | 14.08% | dia |
| Gramado costeiro da Rota 21 | Nv 20–24 | 15% | sempre |
| Rota 1 | Nv 2–4 | 15.38% | dia |
| Rota 22 | Nv 2–5 | 15.56% | dia |
| Cidade de Açafrão | Nv 16–20 | 15.94% | dia |
| Rota 14 prados rodoviários | Nv 24–27 | 16.22% | dia |
| Pistas da Rota 17 | Nv 22–26 | 16.22% | dia |
| Rota 15 prados rodoviários | Nv 25–28 | 16.95% | dia |
| Campos costeiros da Rota 13 | Nv 22–26 | 17.14% | dia |
| Cidade de Celadon | Nv 15–19 | 17.24% | dia |
| Cidade de paletes | Nv 2–3 | 18.42% | dia |
| Cidade Viridiana | Nv 3–5 | 19.42% | dia |
| Cidade de Açafrão | Nv 16–20 | 19.92% | noite |
| Praia de Cinábrio | Nv 12–16 | 20% | sempre |
| Gramados da Rota 16 | Nv 18–22 | 20.51% | dia |
| Cidade de Celadon | Nv 15–19 | 21.55% | noite |
| Rota 3 | Nv 6–8 | 21.74% | dia |
| Anel da cidade fúcsia | Nv 8–12 | 25% | sempre |
| Viridian City (parque ao lado do lago e bosque noroeste) | Nv 3–5 | 29.38% | dia |
| Cerulean City (gramados e jardins ribeirinhos) | Nv 15–18 | 30% | dia |
| Rota 9 | Nv 14–17 | 32% | sempre |
| Cidade Cerulean (a Floresta Leste) | Nv 13–16 | 43.48% | dia |
| Cidade de Cinábrio | Nv 12–16 | 45% | sempre |

## #020 Raticate
*Normal*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 13 | Nv 27–29 | 0.67% | dia |
| Rota 25 | Nv 11–13 | 1.43% | noite |
| Rota 16 | Nv 23–25 | 1.61% | dia |
| Rota 17 | Nv 25–29 | 1.72% | dia |
| Rota 18 | Nv 25–29 | 1.73% | dia |
| Rota 15 | Nv 28–30 | 1.98% | dia |
| Rota 24 | Nv 11–13 | 2.15% | noite |
| Cidade de Açafrão | Nv 21–23 | 2.39% | noite |
| Cidade de Celadon | Nv 20–22 | 2.59% | noite |

## #021 Spearow
*Normal / Voador*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 10 | Nv 13–17 | 3.14% | sempre |
| Rota 13 | Nv 24–27 | 3.37% | dia |
| Rota 22 | Nv 2–5 | 4.44% | dia |
| Rota 10 | Nv 13–17 | 5.49% | dia |
| Rota 11 | Nv 13–17 | 6.52% | dia |
| Rota 11 | Nv 13–17 | 6.52% | noite |
| Cidade de paletes | Nv 2–3 | 7.89% | dia |
| Rota 15 | Nv 26–29 | 7.91% | dia |
| Rota 16 | Nv 18–22 | 9.65% | dia |
| Rota 17 | Nv 22–26 | 9.66% | dia |
| Rota 18 | Nv 24–28 | 9.69% | dia |
| Rota 10 penhascos | Nv 13–17 | 10% | dia |
| Rota 14 | Nv 25–29 | 11.15% | dia |
| Madeiras para paletes | Nv 2–4 | 11.27% | dia |
| Rota 23 | Nv 32–34 | 12% | dia |
| Rota 2 | Nv 2–5 | 13.7% | dia |
| Ilhas da Rota 21 | Nv 26–30 | 13.81% | dia |
| Rota 1 | Nv 2–4 | 15.38% | dia |
| Rota 20 ilhas | Nv 24–28 | 16.13% | dia |
| Rota 14 prados rodoviários | Nv 25–29 | 16.22% | dia |
| Pistas da Rota 17 | Nv 22–26 | 16.22% | dia |
| Gramados costeiros da Rota 18 | Nv 24–28 | 19.44% | dia |
| Pátio da torre lavanda | Nv 12–15 | 19.69% | dia |
| Madeira leste vermelhão | Nv 11–15 | 25% | sempre |
| Rota 9 | Nv 13–17 | 28% | sempre |
| Cume da Rota 9 | Nv 13–17 | 30% | sempre |
| Costa vermelha | Nv 12–16 | 35% | sempre |

## #022 Fearow
*Normal / Voador*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 16 | Nv 23–25 | 1.29% | dia |
| Rota 17 | Nv 25–27 | 1.38% | dia |
| Rota 18 | Nv 25–29 | 1.73% | dia |
| Costa vermelha | Nv 16–18 | 8% | sempre |
| Rota 23 | Nv 40–44 | 20% | sempre |

## #023 Ekans
*Veneno*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 4 | Nv 6–12 | 2.7% | noite |
| Rota 10 | Nv 11–17 | 5.49% | noite |
| Rota 11 | Nv 12–15 | 7.45% | noite |
| Rota 8 | Nv 17–19 | 10% | dia |
| Rota 23 | Nv 32–34 | 16% | dia |
| Rota 9 | Nv 11–17 | 20% | sempre |
| Rota 3 | Nv 6–8 | 21.74% | noite |

## #024 Arbok
*Veneno*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 23 | Nv 44–44 | 4% | dia |
| Estrada da Vitória 1F | Nv 44–44 | 4.76% | dia |
| Estrada da Vitória 2F | Nv 46–46 | 4.76% | dia |
| Estrada da Vitória 3F | Nv 44–44 | 4.76% | dia |

## #025 Pikachu
*Elétrico*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Floresta Viridiana | Nv 3–5 | 0.23% | dia |
| Parque de piquenique da Rota 8 | Nv 16–18 | 5% | dia |
| Parque de piquenique da Rota 8 | Nv 16–18 | 5% | noite |
| Central Elétrica (interior) | Nv 17–22 | 27.99% | sempre |

## #026 Raichu
*Elétrico*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Central Elétrica (interior) | Nv 24–28 | 0.38% | sempre |
| Centro da Zona Safari | Nv 30–33 | 0.42% | sempre |

## #027 Sandshrew
*Terrestre*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 4 | Nv 6–12 | 2.7% | dia |
| Rota 10 | Nv 11–17 | 3.92% | dia |
| Rota 10 | Nv 11–17 | 4.71% | sempre |
| Rota 10 penhascos | Nv 12–16 | 6.67% | sempre |
| Rota 11 | Nv 12–15 | 7.45% | dia |
| Rota 8 | Nv 17–19 | 10% | noite |
| Rota 10 penhascos | Nv 12–16 | 10% | dia |
| Rota 23 | Nv 32–34 | 16% | noite |
| Cidade de estanho | Nv 8–10 | 17.21% | dia |
| Rota 9 | Nv 11–17 | 20% | sempre |
| Rota 3 | Nv 6–8 | 21.74% | dia |
| Cume da Rota 9 | Nv 12–16 | 30% | sempre |

## #028 Sandslash
*Terrestre*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 23 | Nv 44–44 | 4% | noite |
| Estrada da Vitória 1F | Nv 44–44 | 4.76% | noite |
| Estrada da Vitória 2F | Nv 46–46 | 4.76% | noite |
| Estrada da Vitória 3F | Nv 44–44 | 4.76% | noite |

## #029 Nidoran F
*Veneno*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 13 | Nv 22–26 | 1.35% | dia |
| Zona Safari Leste | Nv 24–24 | 2.08% | sempre |
| Zona Safari Oeste | Nv 30–30 | 2.11% | sempre |
| Rota 17 | Nv 23–27 | 2.76% | dia |
| Rota 18 | Nv 25–28 | 2.77% | dia |
| Rota 15 | Nv 25–28 | 3.16% | dia |
| Rota 16 | Nv 18–22 | 3.22% | dia |
| Rota 14 | Nv 24–27 | 3.72% | dia |
| Rota 22 | Nv 2–5 | 4.44% | dia |
| Floresta Viridiana | Nv 3–5 | 4.64% | sempre |
| Madeiras para paletes | Nv 2–4 | 9.86% | sempre |

## #030 Nidorina
*Veneno*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 16 | Nv 24–25 | 1.29% | dia |
| Rota 17 | Nv 28–30 | 1.38% | dia |
| Rota 18 | Nv 30–32 | 1.38% | dia |
| Rota 14 | Nv 29–31 | 1.49% | dia |
| Rota 15 | Nv 30–32 | 1.58% | dia |
| Zona Safari Norte | Nv 30–30 | 2.09% | sempre |
| Centro da Zona Safari | Nv 31–31 | 2.1% | sempre |

## #031 Nidoqueen
*Veneno / Terrestre*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Centro da Zona Safari | Nv 34–36 | 0.42% | sempre |
| Zona Safari Leste | Nv 35–37 | 0.83% | sempre |

## #032 Nidoran M
*Veneno*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 13 | Nv 22–26 | 1.35% | dia |
| Rota 17 | Nv 23–27 | 2.76% | dia |
| Rota 18 | Nv 25–28 | 2.77% | dia |
| Rota 15 | Nv 25–28 | 3.16% | dia |
| Rota 16 | Nv 18–22 | 3.22% | dia |
| Rota 14 | Nv 24–27 | 3.72% | dia |
| Rota 22 | Nv 2–5 | 4.44% | dia |
| Floresta Viridiana | Nv 3–5 | 4.64% | sempre |
| Zona Safari Leste | Nv 24–24 | 8.33% | sempre |
| Zona Safari Norte | Nv 30–30 | 8.37% | sempre |
| Centro da Zona Safari | Nv 22–22 | 8.4% | sempre |
| Zona Safari Oeste | Nv 22–22 | 8.44% | sempre |
| Madeiras para paletes | Nv 2–4 | 9.86% | sempre |

## #033 Nidorino
*Veneno*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 16 | Nv 24–25 | 1.29% | dia |
| Rota 17 | Nv 28–30 | 1.38% | dia |
| Rota 18 | Nv 30–32 | 1.38% | dia |
| Rota 14 | Nv 29–31 | 1.49% | dia |
| Rota 15 | Nv 30–32 | 1.58% | dia |
| Zona Safari Leste | Nv 33–33 | 4.17% | sempre |
| Zona Safari Norte | Nv 30–30 | 4.18% | sempre |
| Centro da Zona Safari | Nv 31–31 | 4.2% | sempre |
| Zona Safari Oeste | Nv 30–30 | 4.22% | sempre |

## #034 Nidoking
*Veneno / Terrestre*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Zona Safari Norte | Nv 36–38 | 0.84% | sempre |

## #035 Clefairy
*Normal*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Cidade de estanho | Nv 8–10 | 0.1% | noite |
| Monte Lua 1F | Nv 8–8 | 0.2% | sempre |
| Monte Lua B2F | Nv 10–12 | 0.63% | sempre |
| Bosque Clefairy | Nv 12–16 | 100% | sempre |

## #036 Clefable
*Normal*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #037 Vulpix
*Fogo*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 13 | Nv 24–26 | 0.13% | dia |
| Rota 16 | Nv 20–22 | 0.32% | dia |
| Rota 17 | Nv 24–27 | 0.34% | dia |
| Rota 18 | Nv 26–28 | 0.35% | dia |
| Rota 14 | Nv 25–27 | 0.37% | dia |
| Rota 15 | Nv 26–28 | 0.4% | dia |
| Rota 7 | Nv 18–20 | 7.69% | noite |
| Rota 8 | Nv 15–18 | 10% | noite |
| Vulcão Cinnabar – a câmara de lava | Nv 40–44 | 23.66% | sempre |
| Vulcão Cinábrio – 2F | Nv 38–42 | 24.3% | sempre |
| Vulcão Cinábrio – 1F | Nv 34–38 | 36% | sempre |
| Vulcão Cinnabar – as tocas | Nv 36–41 | 56.7% | sempre |

## #038 Ninetales
*Fogo*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Vulcão Cinábrio – 2F | Nv 41–44 | 7.48% | sempre |
| Vulcão Cinnabar – a câmara de lava | Nv 42–45 | 10.75% | sempre |
| Vulcão Cinnabar – as tocas | Nv 40–43 | 15.46% | sempre |

## #039 Jigglypuff
*Normal*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #040 Wigglytuff
*Normal*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #041 Zubat
*Veneno / Voador*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 10 | Nv 12–16 | 3.92% | noite |
| Estrada da Vitória 1F | Nv 32–32 | 9.52% | sempre |
| Estrada da Vitória 2F | Nv 34–34 | 9.52% | sempre |
| Estrada da Vitória 3F | Nv 32–32 | 9.52% | sempre |
| Túnel de rocha – o corte | Nv 16–18 | 9.8% | sempre |
| Rota 10 penhascos | Nv 12–16 | 11.67% | noite |
| Rota 2 | Nv 2–5 | 13.7% | noite |
| Madeiras para paletes | Nv 2–4 | 14.08% | noite |
| Rota 1 | Nv 2–4 | 15.38% | noite |
| Cidade de estanho | Nv 8–10 | 17.21% | noite |
| Madeira leste vermelhão | Nv 10–14 | 20% | noite |
| Pewter City (árvores e jardim de flores) | Nv 6–8 | 20% | noite |
| Rota 22 | Nv 2–5 | 22.22% | noite |
| Caverna de Diglett | Nv 14–17 | 25% | sempre |
| Velho bosque de lavanda | Nv 10–14 | 30% | noite |
| Pátio da torre lavanda | Nv 11–14 | 31.5% | noite |
| Túnel de rocha B1F | Nv 15–17 | 35.42% | sempre |
| Túnel de rocha 1F | Nv 13–16 | 36% | sempre |
| Rock Tunnel – a lareira | Nv 13–16 | 40% | sempre |
| Ilhas Seafoam – os bancos | Nv 27–31 | 40% | sempre |
| Monte Lua B2F | Nv 8–11 | 51.69% | sempre |
| Monte Lua 1F | Nv 7–10 | 69.42% | sempre |
| Rock Tunnel - o anel Zubat | Nv 15–18 | 70% | sempre |
| Monte Lua (poleiros Zubat) | Nv 7–11 | 100% | sempre |

## #042 Golbat
*Veneno / Voador*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Túnel de rocha – o corte | Nv 18–20 | 2.94% | sempre |
| Túnel de rocha 1F | Nv 17–19 | 3% | sempre |
| Túnel de rocha B1F | Nv 18–20 | 4.17% | sempre |
| Estrada da Vitória 1F | Nv 44–44 | 4.76% | sempre |
| Estrada da Vitória 2F | Nv 46–46 | 4.76% | sempre |
| Estrada da Vitória 3F | Nv 44–44 | 4.76% | sempre |
| Rock Tunnel - o anel Zubat | Nv 18–18 | 5% | sempre |
| Ilhas Seafoam – os bancos | Nv 30–33 | 10% | sempre |

## #043 Oddish
*Planta / Veneno*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 12 | Nv 26–26 | 0.81% | dia |
| Rota 12 | Nv 22–22 | 1.62% | dia |
| Rota 12 | Nv 24–24 | 3.24% | dia |
| Rota 13 | Nv 22–26 | 3.37% | dia |
| Rota 25 | Nv 12–14 | 3.57% | noite |
| Rota 6 | Nv 13–16 | 3.73% | noite |
| Rota 17 | Nv 22–26 | 5.17% | dia |
| Rota 18 | Nv 22–26 | 5.19% | dia |
| Rota 24 | Nv 12–14 | 5.36% | noite |
| Rota 15 | Nv 22–26 | 5.93% | dia |
| Rota 16 | Nv 18–22 | 6.43% | dia |
| Rota 14 | Nv 22–26 | 7.43% | dia |
| Madeiras para paletes | Nv 2–4 | 11.27% | noite |
| Rota 5 | Nv 13–16 | 12.5% | noite |
| Pistas da Rota 17 | Nv 22–26 | 13.51% | dia |
| Rota 2 | Nv 2–5 | 13.7% | noite |
| Gramados costeiros da Rota 18 | Nv 22–26 | 13.89% | dia |
| Rota 7 | Nv 19–22 | 15.38% | dia |
| Gramados da Rota 16 | Nv 18–22 | 15.38% | dia |
| Rota 1 | Nv 2–4 | 15.38% | noite |
| Cidade de estanho | Nv 8–10 | 17.21% | noite |
| Rota 14 prados rodoviários | Nv 22–26 | 18.92% | dia |
| Rota 15 prados rodoviários | Nv 22–26 | 19.77% | dia |
| Campos costeiros da Rota 13 | Nv 22–26 | 20% | dia |
| Pewter City (árvores e jardim de flores) | Nv 6–8 | 20% | noite |
| Rota 22 | Nv 2–5 | 22.22% | noite |
| Anel da cidade fúcsia | Nv 8–12 | 25% | dia |
| Rota 12 madeiras e telhas | Nv 22–26 | 25.93% | dia |
| Cidade de paletes | Nv 2–3 | 26.32% | noite |
| Cidade Viridiana | Nv 3–5 | 27.75% | noite |
| Viridian City (parque ao lado do lago e bosque noroeste) | Nv 3–5 | 29.38% | noite |
| Jardim da Erika | Nv 14–18 | 29.85% | sempre |
| Cerulean City (gramados e jardins ribeirinhos) | Nv 14–17 | 30% | noite |
| Rota 22 (bosque) | Nv 3–5 | 38.46% | noite |
| Cidade Cerulean (a Floresta Leste) | Nv 13–16 | 43.48% | noite |
| Cidade de Pallet (bosques) | Nv 2–3 | 71.43% | noite |

## #044 Gloom
*Planta / Veneno*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 6 | Nv 15–17 | 0.04% | noite |
| Rota 12 | Nv 30–30 | 0.16% | dia |
| Rota 12 | Nv 28–28 | 0.65% | dia |
| Rota 13 | Nv 28–30 | 0.67% | dia |
| Rota 16 | Nv 23–25 | 1.61% | dia |
| Rota 17 | Nv 27–29 | 1.72% | dia |
| Rota 18 | Nv 28–30 | 1.73% | dia |
| Rota 14 | Nv 30–30 | 1.86% | dia |
| Rota 15 | Nv 28–30 | 1.98% | dia |
| Rota 25 | Nv 12–14 | 7.14% | noite |
| Rota 24 | Nv 12–14 | 10.73% | noite |
| Jardim da Erika | Nv 18–22 | 11.19% | noite |

## #045 Vileplume
*Planta / Veneno*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #046 Paras
*Inseto / Planta*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Monte Lua 1F | Nv 8–8 | 5.03% | sempre |
| Zona Safari Leste | Nv 22–22 | 6.25% | sempre |
| Zona Safari Norte | Nv 23–23 | 6.28% | sempre |
| Jardim da Erika | Nv 16–20 | 11.19% | noite |
| Rota 6 bosques | Nv 12–14 | 13.33% | dia |
| Caverna de Diglett | Nv 14–17 | 14% | sempre |
| Rota 5 bosques | Nv 10–12 | 14.29% | noite |
| Monte Lua B2F | Nv 10–12 | 15.82% | sempre |
| Rota 6 bosques | Nv 12–14 | 16.67% | noite |
| Floresta Viridiana | Nv 4–6 | 23.18% | noite |
| Caverna de Diglett - bolsos de cogumelos | Nv 14–18 | 70% | sempre |
| Monte Lua B1F | Nv 5–10 | 99.8% | sempre |

## #047 Parasect
*Inseto / Planta*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Zona Safari Leste | Nv 25–25 | 2.08% | sempre |
| Centro da Zona Safari | Nv 30–30 | 2.1% | sempre |

## #048 Venonat
*Inseto / Veneno*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 12 | Nv 26–26 | 1.62% | sempre |
| Rota 12 | Nv 24–24 | 3.24% | sempre |
| Rota 13 | Nv 24–26 | 4.05% | noite |
| Centro da Zona Safari | Nv 22–22 | 6.3% | sempre |
| Zona Safari Oeste | Nv 23–23 | 6.33% | sempre |
| Rota 16 | Nv 20–24 | 9.65% | noite |
| Rota 17 | Nv 24–26 | 10.34% | noite |
| Rota 18 | Nv 24–26 | 10.38% | noite |
| Rota 14 | Nv 24–26 | 11.15% | noite |
| Rota 15 | Nv 24–26 | 11.86% | noite |
| Gramados da Rota 16 | Nv 20–24 | 12.82% | noite |
| Rota 14 prados rodoviários | Nv 24–26 | 13.51% | noite |
| Pistas da Rota 17 | Nv 24–26 | 13.51% | noite |
| Gramados costeiros da Rota 18 | Nv 24–26 | 13.89% | noite |
| Rota 15 prados rodoviários | Nv 24–26 | 14.12% | noite |
| Campos costeiros da Rota 13 | Nv 24–26 | 14.29% | noite |
| Anel da cidade fúcsia | Nv 8–12 | 16.67% | noite |
| Rota 12 madeiras e telhas | Nv 24–26 | 18.52% | noite |
| Rota 5 bosques | Nv 11–13 | 20% | noite |
| Floresta Viridiana | Nv 4–6 | 23.18% | noite |
| Rota 6 bosques | Nv 12–15 | 23.33% | noite |

## #049 Venomoth
*Inseto / Veneno*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Zona Safari Oeste | Nv 32–35 | 1.27% | sempre |
| Zona Safari Norte | Nv 32–32 | 2.09% | sempre |
| Zona Safari Oeste | Nv 32–32 | 2.11% | sempre |

## #050 Diglett
*Terrestre*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Cidade de estanho | Nv 8–10 | 0.1% | dia |
| Caverna de Diglett - bolsos de cogumelos | Nv 15–18 | 30% | sempre |
| Caverna de Diglett | Nv 15–19 | 60% | sempre |

## #051 Dugtrio
*Terrestre*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Caverna de Diglett | Nv 19–22 | 1% | sempre |

## #052 Meowth
*Normal*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 6 | Nv 10–16 | 7.46% | noite |
| Madeiras para paletes | Nv 2–4 | 8.45% | noite |
| Cidade de Açafrão | Nv 17–21 | 11.95% | dia |
| Cidade de Celadon | Nv 16–20 | 12.93% | dia |
| Rota 2 | Nv 2–5 | 13.7% | noite |
| Rota 8 | Nv 18–20 | 15% | dia |
| Rota 8 | Nv 18–20 | 15% | noite |
| Rota 1 | Nv 2–4 | 15.38% | noite |
| Cidade de Açafrão | Nv 17–21 | 15.94% | noite |
| Costa vermelha | Nv 10–14 | 17% | noite |
| Rota 5 | Nv 10–16 | 17.5% | dia |
| Rota 5 | Nv 10–16 | 17.5% | noite |
| Cidade de Celadon | Nv 16–20 | 21.55% | noite |
| Rota 22 | Nv 2–5 | 22.22% | noite |
| Parque de piquenique da Rota 8 | Nv 17–19 | 22.5% | dia |
| Parque de piquenique da Rota 8 | Nv 17–19 | 22.5% | noite |
| Cidade de paletes | Nv 2–3 | 26.32% | noite |
| Cidade Viridiana | Nv 3–5 | 27.75% | noite |
| Viridian City (parque ao lado do lago e bosque noroeste) | Nv 3–5 | 29.38% | noite |
| Rota 7 | Nv 17–20 | 30.77% | sempre |

## #053 Persian
*Normal*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Zona Safari Norte | Nv 32–35 | 0.42% | sempre |
| Cidade de Celadon | Nv 22–24 | 0.86% | noite |

## #054 Psyduck
*Água*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 13 | Nv 25–35 | 0.13% | dia |
| Rota 10 | Nv 25–35 | 0.16% | dia |
| Rota 12 | Nv 25–35 | 0.16% | dia |
| Rota 11 | Nv 25–35 | 0.19% | dia |
| Rota 24 | Nv 25–35 | 0.21% | dia |
| Rio Rota 10 | Nv 12–17 | 0.4% | dia |
| Rota 25 | Nv 15–35 | 0.71% | dia |
| Rota 6 | Nv 15–35 | 0.75% | dia |
| Rota 4 | Nv 25–35 | 0.9% | dia |
| Lago Rota 22 | Nv 15–35 | 1.12% | dia |
| Mar de cinábrio | Nv 25–32 | 2.33% | dia |
| Baía oeste de Vermilion | Nv 25–35 | 3.52% | dia |
| Rota 20 ilhas | Nv 24–28 | 4.3% | dia |
| Ilhas da Rota 21 | Nv 26–30 | 4.42% | dia |
| Rota 20 ilhas | Nv 24–28 | 5.38% | noite |
| Ilhas da Rota 21 | Nv 26–30 | 5.52% | noite |
| Rota 19 marítima | Nv 24–30 | 6.17% | dia |
| Rota 20 marítima | Nv 26–32 | 6.17% | dia |
| Rota 21 marítima | Nv 26–34 | 6.29% | dia |
| Lago Cerúleo | Nv 20–35 | 9.59% | dia |
| Lago Cerúleo | Nv 18–30 | 10.96% | dia |
| Rota 25 | Nv 20–40 | 14.28% | dia |
| Rota 6 | Nv 20–40 | 14.91% | dia |
| Ilhas Seafoam – os bancos | Nv 27–31 | 15% | sempre |
| Lago Rota 22 | Nv 20–40 | 22.47% | dia |
| Ilhas Seafoam – o lago | Nv 27–31 | 25% | sempre |
| Rio Rota 23 | Nv 20–40 | 25% | dia |
| Zona Safari Leste | Nv 20–40 | 41.67% | dia |
| Zona Safari Norte | Nv 20–40 | 41.84% | dia |
| Centro da Zona Safari | Nv 20–40 | 42.02% | dia |
| Zona Safari Oeste | Nv 20–40 | 42.19% | dia |

## #055 Golduck
*Água*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 19 marítima | Nv 30–34 | 0.62% | dia |
| Rota 20 marítima | Nv 32–36 | 0.62% | dia |
| Rota 21 marítima | Nv 32–38 | 0.63% | dia |

## #056 Mankey
*Lutador*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 13 | Nv 24–27 | 2.02% | dia |
| Rota 22 | Nv 2–5 | 4.44% | dia |
| Rota 16 | Nv 20–23 | 4.82% | dia |
| Rota 18 | Nv 26–29 | 4.84% | dia |
| Rota 17 | Nv 24–28 | 5.17% | dia |
| Rota 14 | Nv 26–29 | 5.58% | dia |
| Rota 15 | Nv 27–30 | 5.93% | dia |
| Rota 15 prados rodoviários | Nv 27–30 | 6.78% | dia |
| Túnel de rocha 1F | Nv 14–17 | 8% | sempre |
| Túnel de rocha B1F | Nv 16–17 | 8.33% | sempre |
| Rota 23 | Nv 32–34 | 24% | sempre |

## #057 Primeape
*Lutador*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 23 | Nv 42–42 | 4% | sempre |
| Estrada da Vitória 2F | Nv 42–42 | 9.52% | sempre |

## #058 Growlithe
*Fogo*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Zona Safari Norte | Nv 24–28 | 0.84% | sempre |
| Rota 7 | Nv 18–20 | 7.69% | dia |
| Rota 8 | Nv 15–18 | 10% | dia |
| Vulcão Cinnabar – as tocas | Nv 36–41 | 25.77% | sempre |
| Vulcão Cinábrio – 2F | Nv 38–42 | 28.04% | sempre |
| Vulcão Cinnabar – a câmara de lava | Nv 40–44 | 30.11% | sempre |
| Vulcão Cinábrio – 1F | Nv 34–38 | 36% | sempre |

## #059 Arcanine
*Fogo*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Zona Safari Norte | Nv 34–37 | 0.42% | sempre |
| Vulcão Cinábrio – 2F | Nv 42–45 | 4.67% | sempre |
| Vulcão Cinnabar – a câmara de lava | Nv 43–46 | 8.6% | sempre |

## #060 Poliwag
*Água*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 6 | Nv 10–14 | 3.73% | dia |
| Rota 4 | Nv 5–15 | 4.5% | dia |
| Rota 25 | Nv 15–25 | 5.71% | dia |
| Rota 6 | Nv 15–25 | 5.96% | dia |
| Rota 21 marítima | Nv 24–30 | 6.29% | dia |
| Rota 2 | Nv 2–5 | 6.85% | dia |
| Madeiras para paletes | Nv 2–4 | 7.04% | dia |
| Rota 4 | Nv 15–25 | 7.21% | dia |
| Rota 19 marítima | Nv 22–28 | 7.41% | dia |
| Rota 20 marítima | Nv 24–30 | 7.41% | dia |
| Rota 1 | Nv 2–4 | 7.69% | dia |
| Rota 25 | Nv 5–15 | 8.57% | dia |
| Rota 6 | Nv 5–15 | 8.95% | dia |
| Lago Rota 22 | Nv 15–25 | 8.99% | dia |
| Rota 4 | Nv 5–15 | 10.81% | dia |
| Costa da Rota 13 | Nv 15–22 | 11.19% | dia |
| Costa da Rota 16 | Nv 15–22 | 11.63% | dia |
| Costa da Rota 17 | Nv 18–24 | 11.63% | dia |
| Costa da Rota 18 | Nv 20–26 | 11.63% | dia |
| Rio Rota 10 | Nv 12–17 | 12.02% | dia |
| Porto vermelho | Nv 10–15 | 12.7% | dia |
| Lago Rota 22 | Nv 2–4 | 13.48% | dia |
| Baía oeste de Vermilion | Nv 10–15 | 14.08% | dia |
| Lagoa e costa da Rota 14 | Nv 18–24 | 14.81% | dia |
| Rio Rota 23 | Nv 5–15 | 15% | dia |
| Lago fúcsia | Nv 5–15 | 16% | dia |
| Lago Cerúleo | Nv 10–15 | 16.44% | dia |
| Lagoa da cidade de Viridian | Nv 15–25 | 18.18% | dia |
| Lagoa da cidade de Viridian | Nv 2–4 | 27.27% | dia |
| route_24_water | Nv 11–14 | 29.94% | dia |
| route_6_water | Nv 11–16 | 30% | dia |
| Nadadores de lagoa | Nv 2–4 | 30% | dia |
| Lagoa da Rota 4 | Nv 7–12 | 30% | dia |
| Canal e lagoa da Rota 5 | Nv 11–16 | 30% | dia |
| route_25_water | Nv 11–14 | 34.93% | dia |
| Lagoa da Rota 11 | Nv 8–13 | 40% | dia |
| Lagoa do moinho da rota 8 | Nv 16–20 | 40% | dia |
| Lago do pomar da Rota 9 | Nv 8–13 | 40% | dia |

## #061 Poliwhirl
*Água*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 19 marítima | Nv 28–34 | 1.85% | dia |
| Rota 20 marítima | Nv 30–36 | 1.85% | dia |
| Lagoa e costa da Rota 14 | Nv 26–28 | 2.22% | dia |
| Costa da Rota 13 | Nv 25–28 | 2.24% | dia |
| Costa da Rota 16 | Nv 22–25 | 2.33% | dia |
| Costa da Rota 17 | Nv 26–28 | 2.33% | dia |
| Costa da Rota 18 | Nv 28–30 | 2.33% | dia |
| Lago Cerúleo | Nv 20–30 | 2.74% | dia |
| Rota 6 | Nv 20–30 | 5.96% | dia |
| Rota 4 | Nv 20–30 | 7.21% | dia |

## #062 Poliwrath
*Água / Lutador*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #063 Abra
*Psíquico*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 25 | Nv 9–13 | 2.14% | dia |
| Cidade de Açafrão | Nv 18–22 | 2.39% | noite |
| Rota 24 | Nv 8–12 | 3.22% | dia |

## #064 Kadabra
*Psíquico*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #065 Alakazam
*Psíquico*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #066 Machop
*Lutador*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rock Tunnel - o anel Zubat | Nv 15–17 | 10% | sempre |
| Rock Tunnel – a lareira | Nv 14–16 | 12% | sempre |
| Túnel de rocha B1F | Nv 15–17 | 16.67% | sempre |
| Túnel de rocha 1F | Nv 14–17 | 18% | sempre |
| Estrada da Vitória 1F | Nv 32–32 | 19.05% | sempre |
| Estrada da Vitória 2F | Nv 34–34 | 19.05% | sempre |
| Estrada da Vitória 3F | Nv 32–32 | 19.05% | sempre |
| Túnel de rocha – o corte | Nv 16–20 | 29.41% | sempre |

## #067 Machoke
*Lutador*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Estrada da Vitória 1F | Nv 44–46 | 4.76% | sempre |
| Estrada da Vitória 2F | Nv 46–48 | 4.76% | sempre |
| Estrada da Vitória 3F | Nv 44–46 | 4.76% | sempre |

## #068 Machamp
*Lutador*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #069 Bellsprout
*Planta / Veneno*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 12 | Nv 26–26 | 0.81% | noite |
| Rota 12 | Nv 22–22 | 1.62% | noite |
| Rota 12 | Nv 24–24 | 3.24% | noite |
| Rota 13 | Nv 22–26 | 3.37% | dia |
| Rota 25 | Nv 12–14 | 3.57% | sempre |
| Rota 6 | Nv 13–16 | 3.73% | sempre |
| Rota 13 | Nv 22–26 | 4.72% | noite |
| Rota 17 | Nv 22–26 | 5.17% | dia |
| Rota 18 | Nv 22–26 | 5.19% | dia |
| Rota 24 | Nv 12–14 | 5.36% | sempre |
| Rota 15 | Nv 22–26 | 5.93% | dia |
| Rota 16 | Nv 18–22 | 6.43% | dia |
| Rota 14 | Nv 22–26 | 7.43% | dia |
| Rota 16 | Nv 20–24 | 11.25% | noite |
| Rota 17 | Nv 22–26 | 12.07% | noite |
| Rota 18 | Nv 22–26 | 12.11% | noite |
| Rota 5 | Nv 13–16 | 12.5% | dia |
| Rota 14 | Nv 22–26 | 13.01% | noite |
| Rota 15 | Nv 22–26 | 13.83% | noite |
| Rota 7 | Nv 19–22 | 15.38% | noite |
| Gramados da Rota 16 | Nv 20–24 | 17.95% | noite |
| Rota 14 prados rodoviários | Nv 22–26 | 18.92% | noite |
| Pistas da Rota 17 | Nv 22–26 | 18.92% | noite |
| Gramados costeiros da Rota 18 | Nv 22–26 | 19.44% | noite |
| Rota 15 prados rodoviários | Nv 22–26 | 19.77% | noite |
| Campos costeiros da Rota 13 | Nv 22–26 | 20% | noite |
| Rota 12 madeiras e telhas | Nv 22–26 | 25.93% | noite |
| Jardim da Erika | Nv 14–18 | 29.85% | sempre |

## #070 Weepinbell
*Planta / Veneno*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 12 | Nv 30–30 | 0.16% | noite |
| Rota 12 | Nv 28–28 | 0.65% | noite |
| Rota 13 | Nv 28–30 | 0.67% | noite |
| Rota 16 | Nv 24–26 | 1.61% | noite |
| Rota 17 | Nv 27–29 | 1.72% | noite |
| Rota 18 | Nv 28–30 | 1.73% | noite |
| Rota 14 | Nv 30–30 | 1.86% | noite |
| Rota 15 | Nv 28–30 | 1.98% | noite |
| Jardim da Erika | Nv 18–22 | 11.19% | dia |

## #071 Victreebel
*Planta / Veneno*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #072 Tentacool
*Água / Veneno*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Lagoa e costa da Rota 14 | Nv 20–28 | 2.96% | dia |
| Costa da Rota 13 | Nv 20–28 | 2.99% | dia |
| Costa da Rota 16 | Nv 18–24 | 3.1% | dia |
| Costa da Rota 17 | Nv 20–28 | 3.1% | dia |
| Costa da Rota 18 | Nv 22–30 | 3.1% | dia |
| Porto vermelho | Nv 15–25 | 12.7% | dia |
| Rota 13 | Nv 5–40 | 13.5% | dia |
| Rota 19 marítima | Nv 20–30 | 15.43% | dia |
| Rota 20 marítima | Nv 22–32 | 15.43% | dia |
| Rota 10 | Nv 5–40 | 15.7% | dia |
| Rota 12 | Nv 5–40 | 16.18% | dia |
| Rota 11 | Nv 5–40 | 18.62% | dia |
| Rota 21 marítima | Nv 22–34 | 18.87% | dia |
| Rio Rota 10 | Nv 12–17 | 25.05% | dia |
| Mar de cinábrio | Nv 15–30 | 31.01% | dia |
| Porto vermelho | Nv 5–40 | 31.75% | dia |

## #073 Tentacruel
*Água / Veneno*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 19 marítima | Nv 28–34 | 2.47% | dia |
| Rota 20 marítima | Nv 30–36 | 2.47% | dia |
| Rota 21 marítima | Nv 30–38 | 3.14% | dia |
| Mar de cinábrio | Nv 28–36 | 3.88% | dia |

## #074 Geodude
*Pedra / Terrestre*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 10 | Nv 12–16 | 7.85% | sempre |
| Rota 10 penhascos | Nv 14–17 | 10% | noite |
| Vulcão Cinábrio – 2F | Nv 37–41 | 13.08% | sempre |
| Rota 10 penhascos | Nv 14–17 | 13.33% | dia |
| Rock Tunnel - o anel Zubat | Nv 15–17 | 15% | sempre |
| Rota 10 penhascos | Nv 14–17 | 16.67% | sempre |
| Cidade de estanho | Nv 8–10 | 17.21% | dia |
| Estrada da Vitória 1F | Nv 32–32 | 19.05% | sempre |
| Estrada da Vitória 2F | Nv 34–34 | 19.05% | sempre |
| Estrada da Vitória 3F | Nv 32–32 | 19.05% | sempre |
| Vulcão Cinábrio – 1F | Nv 33–37 | 22% | sempre |
| Monte Lua 1F | Nv 7–9 | 25.15% | sempre |
| Túnel de rocha B1F | Nv 15–17 | 27.08% | sempre |
| Túnel de rocha 1F | Nv 13–16 | 28% | sempre |
| Monte Lua B2F | Nv 9–10 | 31.65% | sempre |
| Túnel de rocha – o corte | Nv 16–19 | 39.22% | sempre |
| Cume da Rota 9 | Nv 14–17 | 40% | sempre |
| Rock Tunnel – a lareira | Nv 13–16 | 45% | sempre |
| Rota 3 – Entrada do Monte Lua | Nv 7–10 | 99.8% | sempre |
| Rota 3 — formações rochosas | Nv 8–10 | 99.8% | sempre |
| Rota 4 — formações rochosas | Nv 8–12 | 99.8% | sempre |
| Covil de ônix | Nv 10–12 | 100% | sempre |
| Rota 4 – Entrada do Monte Lua | Nv 8–12 | 100% | sempre |

## #075 Graveler
*Pedra / Terrestre*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Túnel de rocha 1F | Nv 18–20 | 3% | sempre |
| Túnel de rocha B1F | Nv 19–21 | 4.17% | sempre |
| Túnel de rocha – o corte | Nv 19–21 | 5.88% | sempre |
| Vulcão Cinnabar – a câmara de lava | Nv 41–45 | 12.9% | sempre |
| Vulcão Cinábrio – 2F | Nv 39–43 | 13.08% | sempre |

## #076 Golem
*Pedra / Terrestre*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #077 Ponyta
*Fogo*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Centro da Zona Safari | Nv 28–31 | 1.26% | sempre |

## #078 Rapidash
*Fogo*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Zona Safari Leste | Nv 33–36 | 0.83% | sempre |

## #079 Slowpoke
*Água / Psíquico*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 13 | Nv 25–35 | 0.13% | dia |
| Rota 10 | Nv 25–35 | 0.16% | dia |
| Rota 12 | Nv 25–35 | 0.16% | dia |
| Rota 11 | Nv 25–35 | 0.19% | dia |
| Rota 24 | Nv 25–35 | 0.21% | dia |
| Rio Rota 10 | Nv 12–17 | 0.4% | dia |
| Rota 25 | Nv 15–35 | 0.71% | dia |
| Rota 6 | Nv 15–35 | 0.75% | dia |
| Rota 4 | Nv 25–35 | 0.9% | dia |
| Lago Rota 22 | Nv 15–35 | 1.12% | dia |
| Mar de cinábrio | Nv 26–32 | 1.55% | dia |
| Rota 19 marítima | Nv 26–32 | 1.85% | dia |
| Rota 20 marítima | Nv 28–34 | 1.85% | dia |
| Rota 21 marítima | Nv 28–34 | 1.89% | dia |
| Costa da Rota 13 | Nv 22–28 | 2.24% | dia |
| Costa da Rota 16 | Nv 20–24 | 2.33% | dia |
| Costa da Rota 17 | Nv 24–28 | 2.33% | dia |
| Costa da Rota 18 | Nv 26–30 | 2.33% | dia |
| Lagoa e costa da Rota 14 | Nv 24–28 | 2.96% | dia |
| Baía oeste de Vermilion | Nv 25–35 | 3.52% | dia |
| Rota 20 ilhas | Nv 24–30 | 6.45% | dia |
| Ilhas da Rota 21 | Nv 26–32 | 6.63% | dia |
| Lago Cerúleo | Nv 18–30 | 10.96% | dia |
| Rota 20 ilhas | Nv 24–30 | 13.44% | noite |
| Ilhas da Rota 21 | Nv 26–32 | 13.81% | noite |
| Rota 25 | Nv 20–40 | 14.28% | dia |
| Rota 6 | Nv 20–40 | 14.91% | dia |
| Ilhas Seafoam – os bancos | Nv 27–31 | 15% | sempre |
| Ilhas Seafoam – o lago | Nv 27–31 | 17% | sempre |
| Lago Rota 22 | Nv 20–40 | 22.47% | dia |
| Rio Rota 23 | Nv 20–40 | 25% | dia |

## #080 Slowbro
*Água / Psíquico*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 19 marítima | Nv 30–34 | 0.62% | dia |
| Rota 20 marítima | Nv 32–36 | 0.62% | dia |
| Rota 21 marítima | Nv 32–38 | 0.63% | dia |
| Mar de cinábrio | Nv 30–36 | 0.78% | dia |

## #081 Magnemite
*Elétrico / Aço*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Central Elétrica (interior) | Nv 17–21 | 35.62% | sempre |
| Subestação Vermelhão | Nv 14–18 | 45% | sempre |
| Lote da usina | Nv 14–18 | 53.4% | sempre |

## #082 Magneton
*Elétrico / Aço*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #083 Farfetch'd
*Normal / Voador*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Zona Safari Oeste | Nv 26–30 | 0.84% | sempre |

## #084 Doduo
*Normal / Voador*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 16 | Nv 18–22 | 8.04% | dia |
| Zona Safari Leste | Nv 26–26 | 8.33% | sempre |
| Zona Safari Oeste | Nv 26–26 | 8.44% | sempre |
| Rota 18 | Nv 24–28 | 9.69% | dia |
| Rota 17 | Nv 24–28 | 10.34% | dia |
| Rota 2 | Nv 2–5 | 13.7% | dia |
| Gramados da Rota 16 | Nv 18–22 | 17.95% | dia |
| Gramados costeiros da Rota 18 | Nv 24–28 | 19.44% | dia |
| Pistas da Rota 17 | Nv 24–28 | 21.62% | dia |

## #085 Dodrio
*Normal / Voador*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Zona Safari Leste | Nv 31–34 | 0.83% | sempre |

## #086 Seel
*Água*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 20 ilhas | Nv 24–30 | 8.06% | dia |
| Rota 20 ilhas | Nv 24–30 | 8.06% | noite |
| Ilhas da Rota 21 | Nv 26–32 | 8.29% | dia |
| Ilhas da Rota 21 | Nv 26–32 | 8.29% | noite |
| Ilhas Seafoam – os bancos | Nv 28–32 | 20% | sempre |
| Ilhas Seafoam – o lago | Nv 28–32 | 30% | sempre |

## #087 Dewgong
*Água / Gelo*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 20 ilhas | Nv 32–36 | 1.08% | dia |
| Ilhas da Rota 21 | Nv 34–38 | 1.1% | dia |
| Ilhas Seafoam – o lago | Nv 34–38 | 18% | sempre |

## #088 Grimer
*Veneno*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #089 Muk
*Veneno*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #090 Shellder
*Água*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 21 marítima | Nv 24–32 | 10.06% | dia |
| Rota 19 marítima | Nv 22–28 | 11.11% | dia |
| Rota 20 marítima | Nv 24–30 | 11.11% | dia |
| Mar de cinábrio | Nv 15–25 | 11.63% | dia |
| Baía oeste de Vermilion | Nv 15–25 | 14.08% | dia |

## #091 Cloyster
*Água / Gelo*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 19 marítima | Nv 30–34 | 0.62% | dia |
| Rota 20 marítima | Nv 32–36 | 0.62% | dia |
| Rota 21 marítima | Nv 32–38 | 0.63% | dia |

## #092 Gastly
*Fantasma / Veneno*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Torre Pokémon 7F | Nv 15–19 | 75% | sempre |
| Torre Pokémon 6F | Nv 14–19 | 85% | sempre |
| Torre Pokémon 4F | Nv 13–19 | 86% | sempre |
| Torre Pokémon 5F | Nv 13–19 | 86% | sempre |
| Torre Pokémon 3F | Nv 13–19 | 90% | sempre |

## #093 Haunter
*Fantasma / Veneno*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Torre Pokémon 3F | Nv 20–20 | 1% | sempre |
| Torre Pokémon 4F | Nv 20–20 | 5% | sempre |
| Torre Pokémon 5F | Nv 20–20 | 5% | sempre |
| Torre Pokémon 6F | Nv 21–23 | 6% | sempre |
| Torre Pokémon 7F | Nv 23–25 | 15% | sempre |

## #094 Gengar
*Fantasma / Veneno*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #095 Onix
*Pedra / Terrestre*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Vulcão Cinábrio – 1F | Nv 35–39 | 6% | sempre |
| Rota 10 penhascos | Nv 14–17 | 6.67% | noite |
| Vulcão Cinábrio – 2F | Nv 40–44 | 7.48% | sempre |
| Túnel de rocha – o corte | Nv 16–20 | 9.8% | sempre |
| Rota 10 penhascos | Nv 14–17 | 10% | sempre |
| Vulcão Cinnabar – a câmara de lava | Nv 42–46 | 10.75% | sempre |
| Estrada da Vitória 2F | Nv 45–48 | 19.05% | sempre |
| Estrada da Vitória 1F | Nv 40–46 | 28.57% | sempre |
| Estrada da Vitória 3F | Nv 40–46 | 28.57% | sempre |

## #096 Drowzee
*Psíquico*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 16 | Nv 20–24 | 3.22% | dia |
| Rota 14 | Nv 24–28 | 3.72% | dia |
| Rota 17 | Nv 24–28 | 4.14% | dia |
| Rota 18 | Nv 26–29 | 4.15% | dia |
| Rota 11 | Nv 11–15 | 4.66% | dia |
| Rota 11 | Nv 11–15 | 4.66% | noite |
| Rota 15 | Nv 26–30 | 5.93% | dia |
| Cidade de Açafrão | Nv 19–23 | 9.96% | noite |

## #097 Hypno
*Psíquico*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #098 Krabby
*Água*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 4 | Nv 5–15 | 4.5% | dia |
| Rota 13 | Nv 15–25 | 5.4% | dia |
| Rota 12 | Nv 15–25 | 6.47% | dia |
| Rota 25 | Nv 5–15 | 7.14% | dia |
| Rota 4 | Nv 5–15 | 7.21% | dia |
| Rota 13 | Nv 5–15 | 8.1% | dia |
| Rota 10 | Nv 5–15 | 9.42% | dia |
| Porto vermelho | Nv 15–25 | 9.52% | dia |
| Rota 12 | Nv 5–15 | 9.71% | dia |
| Rota 11 | Nv 5–15 | 11.17% | dia |
| Rota 24 | Nv 5–15 | 12.87% | dia |
| Baía oeste de Vermilion | Nv 15–25 | 14.08% | dia |
| Lagoa e costa da Rota 14 | Nv 15–25 | 14.81% | dia |
| Rota 20 ilhas | Nv 24–30 | 16.13% | noite |
| Ilhas da Rota 21 | Nv 26–32 | 16.57% | noite |
| Rota 24 | Nv 15–35 | 18.02% | dia |
| Costa da Rota 13 | Nv 10–20 | 18.66% | dia |
| Rota 20 ilhas | Nv 24–30 | 18.82% | dia |
| Ilhas da Rota 21 | Nv 26–32 | 19.34% | dia |
| Costa da Rota 16 | Nv 10–20 | 19.38% | dia |
| Costa da Rota 17 | Nv 15–25 | 19.38% | dia |
| Costa da Rota 18 | Nv 15–25 | 19.38% | dia |
| Lago fúcsia | Nv 5–13 | 20% | dia |
| Praia de Cinábrio | Nv 14–20 | 55% | dia |
| Praia fúcsia | Nv 8–12 | 60% | dia |
| route_25_cove | Nv 11–15 | 100% | dia |

## #099 Kingler
*Água*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 13 | Nv 25–35 | 0.54% | dia |
| Rota 12 | Nv 25–35 | 0.65% | dia |
| Rota 20 ilhas | Nv 30–34 | 2.15% | dia |
| Ilhas da Rota 21 | Nv 32–36 | 2.21% | dia |

## #100 Voltorb
*Elétrico*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 10 | Nv 14–17 | 2.35% | dia |
| Rota 10 | Nv 14–17 | 3.14% | noite |
| Rota 10 penhascos | Nv 14–17 | 5% | noite |
| Central Elétrica (interior) | Nv 17–21 | 35.62% | sempre |
| Subestação Vermelhão | Nv 14–18 | 40% | sempre |
| Lote da usina | Nv 14–18 | 43.69% | sempre |

## #101 Electrode
*Elétrico*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Subestação Vermelhão | Nv 18–20 | 15% | sempre |

## #102 Exeggcute
*Planta / Psíquico*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 16 | Nv 20–22 | 1.93% | dia |
| Rota 17 | Nv 24–27 | 2.76% | dia |
| Rota 14 | Nv 25–27 | 2.97% | dia |
| Rota 18 | Nv 26–28 | 3.46% | dia |
| Rota 15 | Nv 26–28 | 3.95% | dia |
| Jardim da Erika | Nv 20–24 | 4.48% | dia |
| Zona Safari Leste | Nv 23–25 | 8.33% | sempre |
| Zona Safari Norte | Nv 25–27 | 8.37% | sempre |
| Centro da Zona Safari | Nv 24–25 | 8.4% | sempre |
| Zona Safari Oeste | Nv 25–27 | 8.44% | sempre |

## #103 Exeggutor
*Planta / Psíquico*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Zona Safari Leste | Nv 36–38 | 0.42% | sempre |
| Zona Safari Norte | Nv 35–38 | 0.84% | sempre |

## #104 Cubone
*Terrestre*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Pátio da torre lavanda | Nv 12–15 | 5.51% | noite |
| Torre Pokémon 3F | Nv 15–17 | 9% | sempre |
| Torre Pokémon 4F | Nv 15–17 | 9% | sempre |
| Torre Pokémon 5F | Nv 15–17 | 9% | sempre |
| Torre Pokémon 6F | Nv 17–19 | 9% | sempre |
| Torre Pokémon 7F | Nv 17–19 | 10% | sempre |

## #105 Marowak
*Terrestre*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Estrada da Vitória 1F | Nv 44–46 | 4.76% | sempre |
| Estrada da Vitória 2F | Nv 46–48 | 4.76% | sempre |
| Estrada da Vitória 3F | Nv 44–46 | 4.76% | sempre |

## #106 Hitmonlee
*Lutador*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #107 Hitmonchan
*Lutador*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #108 Lickitung
*Normal*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 16 | Nv 22–24 | 0.32% | dia |
| Rota 17 | Nv 26–28 | 0.34% | dia |
| Rota 18 | Nv 28–30 | 0.35% | dia |
| Rota 14 | Nv 27–29 | 0.37% | dia |
| Rota 15 | Nv 28–30 | 0.4% | dia |
| Zona Safari Leste | Nv 26–29 | 0.83% | sempre |

## #109 Koffing
*Veneno*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 4 | Nv 8–12 | 9.01% | noite |
| Cidade de estanho | Nv 8–10 | 17.21% | noite |
| Pewter City (árvores e jardim de flores) | Nv 6–8 | 20% | noite |
| Rota 3 | Nv 6–8 | 21.74% | noite |

## #110 Weezing
*Veneno*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #111 Rhyhorn
*Terrestre / Pedra*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 3 — formações rochosas | Nv 10–12 | 0.2% | sempre |
| Rota 4 — formações rochosas | Nv 10–14 | 0.2% | sempre |
| Monte Lua 1F | Nv 7–9 | 0.2% | sempre |
| Monte Lua B1F | Nv 7–9 | 0.2% | sempre |
| Monte Lua B2F | Nv 9–10 | 0.21% | sempre |
| Túnel de rocha 1F | Nv 15–17 | 2% | sempre |
| Túnel de rocha B1F | Nv 16–18 | 2.08% | sempre |
| Túnel de rocha – o corte | Nv 17–19 | 2.94% | sempre |
| Zona Safari Norte | Nv 26–26 | 8.37% | sempre |
| Centro da Zona Safari | Nv 25–25 | 8.4% | sempre |

## #112 Rhydon
*Terrestre / Pedra*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Zona Safari Norte | Nv 36–39 | 0.84% | sempre |

## #113 Chansey
*Normal*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Centro da Zona Safari | Nv 23–23 | 0.42% | sempre |
| Zona Safari Norte | Nv 26–26 | 1.67% | sempre |

## #114 Tangela
*Planta*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Cidade Viridiana | Nv 3–5 | 0.11% | noite |
| Viridian City (parque ao lado do lago e bosque noroeste) | Nv 3–5 | 0.12% | noite |
| Centro da Zona Safari | Nv 25–28 | 0.84% | sempre |
| Zona Safari Oeste | Nv 26–29 | 0.84% | sempre |
| Jardim da Erika | Nv 20–24 | 2.24% | sempre |
| Gramado costeiro da Rota 21 | Nv 28–32 | 70% | sempre |

## #115 Kangaskhan
*Normal*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Zona Safari Oeste | Nv 28–28 | 0.42% | sempre |
| Zona Safari Leste | Nv 25–25 | 1.67% | sempre |

## #116 Horsea
*Água*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 13 | Nv 5–15 | 2.7% | dia |
| Rota 12 | Nv 5–15 | 3.24% | dia |
| Rota 13 | Nv 15–25 | 5.4% | dia |
| Rota 12 | Nv 15–25 | 6.47% | dia |
| Lagoa e costa da Rota 14 | Nv 18–25 | 7.41% | dia |
| Costa da Rota 16 | Nv 15–20 | 7.75% | dia |
| Costa da Rota 17 | Nv 18–25 | 7.75% | dia |
| Costa da Rota 18 | Nv 20–26 | 7.75% | dia |
| Rota 13 | Nv 5–15 | 8.1% | dia |
| Rota 10 | Nv 5–15 | 9.42% | dia |
| Porto vermelho | Nv 15–25 | 9.52% | dia |
| Rota 12 | Nv 5–15 | 9.71% | dia |
| Rota 11 | Nv 5–15 | 11.17% | dia |
| Costa da Rota 13 | Nv 15–22 | 11.19% | dia |
| Rota 19 marítima | Nv 22–28 | 12.35% | dia |
| Rota 20 marítima | Nv 24–30 | 12.35% | dia |
| Rota 21 marítima | Nv 24–32 | 12.58% | dia |
| Baía oeste de Vermilion | Nv 15–35 | 15.49% | dia |
| Mar de cinábrio | Nv 15–25 | 15.5% | dia |
| Rio Rota 10 | Nv 12–17 | 20.04% | dia |

## #117 Seadra
*Água*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 13 | Nv 25–35 | 0.27% | dia |
| Rota 12 | Nv 25–35 | 0.32% | dia |
| Rota 19 marítima | Nv 28–34 | 1.85% | dia |
| Rota 20 marítima | Nv 30–36 | 1.85% | dia |
| Rota 21 marítima | Nv 30–38 | 2.52% | dia |
| Mar de cinábrio | Nv 28–36 | 3.1% | dia |

## #118 Goldeen
*Água*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 25 | Nv 5–15 | 2.86% | dia |
| Rota 6 | Nv 5–15 | 2.98% | dia |
| Rota 4 | Nv 5–15 | 3.6% | dia |
| Rio Rota 23 | Nv 5–15 | 5% | dia |
| Lago Cerúleo | Nv 15–25 | 5.48% | dia |
| Lago Cerúleo | Nv 10–15 | 5.48% | dia |
| Lago Cerúleo | Nv 20–30 | 5.48% | dia |
| Zona Safari Leste | Nv 15–25 | 8.33% | dia |
| Zona Safari Norte | Nv 15–25 | 8.37% | dia |
| Centro da Zona Safari | Nv 15–25 | 8.4% | dia |
| Zona Safari Oeste | Nv 15–25 | 8.44% | dia |
| Nadadores de lagoa | Nv 3–4 | 10% | dia |
| Lagoa da Rota 4 | Nv 7–12 | 10% | dia |
| Canal e lagoa da Rota 5 | Nv 11–16 | 10% | dia |
| Porto vermelho | Nv 10–15 | 11.11% | dia |
| Rota 21 marítima | Nv 24–32 | 11.32% | dia |
| Baía oeste de Vermilion | Nv 10–15 | 12.32% | dia |
| Rota 19 marítima | Nv 22–30 | 12.35% | dia |
| Rota 20 marítima | Nv 24–32 | 12.35% | dia |
| Costa da Rota 13 | Nv 15–25 | 14.93% | dia |
| Costa da Rota 16 | Nv 15–22 | 15.5% | dia |
| Costa da Rota 17 | Nv 18–26 | 15.5% | dia |
| Costa da Rota 18 | Nv 20–28 | 15.5% | dia |
| Lagoa e costa da Rota 14 | Nv 18–26 | 18.52% | dia |
| route_24_water | Nv 11–14 | 19.96% | dia |
| route_6_water | Nv 11–16 | 20% | dia |
| Rio Rota 10 | Nv 12–17 | 20.04% | dia |
| Lago fúcsia | Nv 5–15 | 24% | dia |
| route_25_water | Nv 11–14 | 24.95% | dia |
| Cais da Rota 12 | Nv 5–13 | 40% | dia |
| Rock Tunnel – o lago subterrâneo | Nv 13–17 | 64.52% | sempre |

## #119 Seaking
*Água*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 13 | Nv 20–30 | 2.02% | dia |
| Zona Safari Leste | Nv 20–30 | 2.08% | dia |
| Zona Safari Norte | Nv 20–30 | 2.09% | dia |
| Centro da Zona Safari | Nv 20–30 | 2.1% | dia |
| Zona Safari Oeste | Nv 20–30 | 2.11% | dia |
| Lagoa e costa da Rota 14 | Nv 25–30 | 2.22% | dia |
| Costa da Rota 13 | Nv 25–30 | 2.24% | dia |
| Costa da Rota 16 | Nv 22–26 | 2.33% | dia |
| Costa da Rota 17 | Nv 25–30 | 2.33% | dia |
| Costa da Rota 18 | Nv 26–30 | 2.33% | dia |
| Rota 12 | Nv 20–30 | 2.43% | dia |
| Rota 19 marítima | Nv 28–34 | 2.47% | dia |
| Rota 20 marítima | Nv 30–36 | 2.47% | dia |
| Rota 21 marítima | Nv 30–38 | 2.52% | dia |
| Rock Tunnel – o lago subterrâneo | Nv 20–24 | 32.26% | sempre |

## #120 Staryu
*Água*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Lagoa e costa da Rota 14 | Nv 22–26 | 3.7% | dia |
| Costa da Rota 13 | Nv 20–26 | 3.73% | dia |
| Costa da Rota 16 | Nv 18–22 | 3.88% | dia |
| Costa da Rota 17 | Nv 22–26 | 3.88% | dia |
| Costa da Rota 18 | Nv 24–28 | 3.88% | dia |
| Rota 19 marítima | Nv 24–30 | 7.41% | dia |
| Rota 20 marítima | Nv 26–32 | 7.41% | dia |
| Rota 21 marítima | Nv 26–34 | 7.55% | dia |
| Mar de cinábrio | Nv 15–25 | 9.3% | dia |
| Baía oeste de Vermilion | Nv 15–25 | 14.08% | dia |

## #121 Starmie
*Água / Psíquico*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 19 marítima | Nv 30–34 | 0.62% | dia |
| Rota 20 marítima | Nv 32–36 | 0.62% | dia |
| Rota 21 marítima | Nv 32–38 | 0.63% | dia |
| Lagoa e costa da Rota 14 | Nv 28–30 | 0.74% | dia |
| Costa da Rota 13 | Nv 28–30 | 0.75% | dia |
| Costa da Rota 16 | Nv 24–26 | 0.78% | dia |
| Costa da Rota 17 | Nv 28–30 | 0.78% | dia |
| Costa da Rota 18 | Nv 28–30 | 0.78% | dia |

## #122 Mr. Mime
*Psíquico*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #123 Scyther
*Inseto / Voador*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Zona Safari Leste | Nv 28–28 | 0.42% | sempre |
| Zona Safari Norte | Nv 28–31 | 1.26% | sempre |
| Centro da Zona Safari | Nv 23–23 | 1.68% | sempre |

## #124 Jynx
*Gelo / Psíquico*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #125 Electabuzz
*Elétrico*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #126 Magmar
*Fogo*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Vulcão Cinábrio – 2F | Nv 41–44 | 1.87% | sempre |
| Vulcão Cinnabar – a câmara de lava | Nv 42–45 | 3.23% | sempre |

## #127 Pinsir
*Inseto*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 13 | Nv 26–28 | 0.13% | dia |
| Rota 16 | Nv 22–24 | 0.32% | dia |
| Rota 17 | Nv 26–28 | 0.34% | dia |
| Rota 18 | Nv 28–30 | 0.35% | dia |
| Rota 15 | Nv 28–30 | 0.4% | dia |
| Zona Safari Leste | Nv 28–31 | 1.25% | sempre |

## #128 Tauros
*Normal*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Zona Safari Norte | Nv 28–28 | 0.42% | sempre |
| Zona Safari Oeste | Nv 25–25 | 1.69% | sempre |

## #129 Magikarp
*Água*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 13 | Nv 5–15 | 2.7% | dia |
| Rota 25 | Nv 5–15 | 2.86% | dia |
| Rota 6 | Nv 5–15 | 2.98% | dia |
| Rota 12 | Nv 5–15 | 3.24% | dia |
| Rota 4 | Nv 5–15 | 3.6% | dia |
| Rota 24 | Nv 5–15 | 4.29% | dia |
| Lago Rota 22 | Nv 2–4 | 4.49% | dia |
| Rio Rota 23 | Nv 5–15 | 5% | dia |
| Lago Cerúleo | Nv 10–15 | 5.48% | dia |
| Porto vermelho | Nv 8–14 | 7.94% | dia |
| Baía oeste de Vermilion | Nv 8–14 | 8.8% | dia |
| Lagoa da cidade de Viridian | Nv 2–4 | 9.09% | dia |
| Nadadores de lagoa | Nv 2–4 | 10% | dia |
| Lagoa da Rota 4 | Nv 7–10 | 10% | dia |
| Canal e lagoa da Rota 5 | Nv 11–14 | 10% | dia |
| Rota 21 marítima | Nv 5–15 | 12.58% | dia |
| Rota 13 | Nv 5–5 | 13.5% | dia |
| Rota 19 marítima | Nv 5–15 | 13.58% | dia |
| Rota 20 marítima | Nv 5–15 | 13.58% | dia |
| Rota 25 | Nv 5–5 | 14.28% | dia |
| Rota 6 | Nv 5–5 | 14.91% | dia |
| Rota 10 | Nv 5–5 | 15.7% | dia |
| Rota 12 | Nv 5–5 | 16.18% | dia |
| Rota 4 | Nv 5–5 | 18.02% | dia |
| Rota 11 | Nv 5–5 | 18.62% | dia |
| Mar de cinábrio | Nv 5–15 | 19.38% | dia |
| Rota 24 | Nv 5–5 | 21.45% | dia |
| Rio Rota 10 | Nv 12–15 | 22.04% | dia |
| Lago Rota 22 | Nv 2–4 | 22.47% | dia |
| Rio Rota 23 | Nv 5–5 | 25% | dia |
| Lago Cerúleo | Nv 5–10 | 27.4% | dia |
| Lagoa e costa da Rota 14 | Nv 5–15 | 29.63% | dia |
| Costa da Rota 13 | Nv 5–15 | 29.85% | dia |
| Costa da Rota 16 | Nv 5–15 | 31.01% | dia |
| Costa da Rota 17 | Nv 5–15 | 31.01% | dia |
| Costa da Rota 18 | Nv 5–15 | 31.01% | dia |
| route_25_water | Nv 11–13 | 39.92% | dia |
| Lagoa da cidade de Celadon | Nv 10–15 | 40% | dia |
| Lago fúcsia | Nv 5–10 | 40% | dia |
| Lagoa da cidade de Viridian | Nv 2–4 | 45.45% | dia |
| route_24_water | Nv 11–13 | 49.9% | dia |
| route_6_water | Nv 11–14 | 50% | dia |
| Nadadores de lagoa | Nv 2–4 | 50% | dia |
| Lagoa da Rota 4 | Nv 7–10 | 50% | dia |
| Canal e lagoa da Rota 5 | Nv 11–14 | 50% | dia |
| Lagoa da cidade de Celadon | Nv 5–10 | 60% | dia |
| Lagoa da Rota 11 | Nv 5–10 | 60% | dia |
| Cais da Rota 12 | Nv 5–10 | 60% | dia |
| Lagoa do moinho da rota 8 | Nv 16–18 | 60% | dia |
| Lago do pomar da Rota 9 | Nv 8–13 | 60% | dia |

## #130 Gyarados
*Água / Voador*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 19 marítima | Nv 28–34 | 0.62% | dia |
| Rota 20 marítima | Nv 30–36 | 0.62% | dia |
| Rota 21 marítima | Nv 30–38 | 1.26% | dia |
| Mar de cinábrio | Nv 28–36 | 1.55% | dia |
| Rota 13 | Nv 15–25 | 2.02% | dia |
| Rota 6 | Nv 15–25 | 2.24% | dia |
| Rota 10 | Nv 15–25 | 2.35% | dia |
| Rota 12 | Nv 15–25 | 2.43% | dia |
| Rota 4 | Nv 15–25 | 2.7% | dia |
| Rota 11 | Nv 15–25 | 2.79% | dia |
| Lago Rota 22 | Nv 15–25 | 3.37% | dia |
| Porto vermelho | Nv 15–25 | 4.76% | dia |

## #131 Lapras
*Água / Gelo*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 19 marítima | Nv 30–34 | 0.62% | dia |
| Rota 20 marítima | Nv 32–36 | 0.62% | dia |
| Rota 21 marítima | Nv 32–38 | 0.63% | dia |
| Ilhas Seafoam – o lago | Nv 30–34 | 3% | sempre |

## #132 Ditto
*Normal*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 13 | Nv 25–25 | 0.27% | dia |
| Rota 16 | Nv 20–22 | 0.64% | dia |
| Rota 17 | Nv 24–24 | 0.69% | dia |
| Rota 18 | Nv 25–25 | 0.69% | dia |
| Rota 14 | Nv 23–23 | 0.74% | dia |
| Rota 15 | Nv 25–25 | 0.79% | dia |

## #133 Eevee
*Normal*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Centro da Zona Safari | Nv 20–24 | 1.26% | sempre |

## #134 Vaporeon
*Água*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Zona Safari Oeste | Nv 30–34 | 0.42% | sempre |
| Ilhas Seafoam – o lago | Nv 30–34 | 3% | sempre |

## #135 Jolteon
*Elétrico*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Central Elétrica (interior) | Nv 24–28 | 0.38% | sempre |
| Zona Safari Leste | Nv 30–33 | 0.42% | sempre |
| Lote da usina | Nv 20–23 | 2.91% | sempre |

## #136 Flareon
*Fogo*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Centro da Zona Safari | Nv 30–33 | 0.42% | sempre |
| Túnel de rocha 1F | Nv 13–16 | 1% | sempre |
| Túnel de rocha B1F | Nv 15–17 | 1.04% | sempre |
| Vulcão Cinnabar – as tocas | Nv 40–40 | 2.06% | sempre |
| Rock Tunnel – a lareira | Nv 15–18 | 3% | sempre |

## #137 Porygon
*Normal*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #138 Omanyte
*Pedra / Água*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #139 Omastar
*Pedra / Água*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #140 Kabuto
*Pedra / Água*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #141 Kabutops
*Pedra / Água*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #142 Aerodactyl
*Pedra / Voador*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #143 Snorlax
*Normal*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Rota 17 | Nv 28–30 | 0.34% | dia |
| Rota 15 | Nv 30–32 | 0.4% | dia |

## #144 Articuno
*Gelo / Voador*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #145 Zapdos
*Elétrico / Voador*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #146 Moltres
*Fogo / Voador*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #147 Dratini
*Dragão*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Zona Safari Leste | Nv 15–22 | 0.83% | dia |
| Centro da Zona Safari | Nv 15–22 | 0.84% | dia |
| Zona Safari Oeste | Nv 18–24 | 0.84% | sempre |
| Zona Safari Oeste | Nv 15–22 | 0.84% | dia |
| Túnel de rocha 1F | Nv 13–16 | 1% | sempre |
| Túnel de rocha B1F | Nv 15–17 | 1.04% | sempre |
| Ilhas Seafoam – o lago | Nv 26–30 | 3% | sempre |
| Rock Tunnel – o lago subterrâneo | Nv 10–14 | 3.23% | sempre |

## #148 Dragonair
*Dragão*

| Localização | Nível | Chance | Horário |
|---|---|---|---|
| Ilhas Seafoam – o lago | Nv 32–36 | 1% | sempre |

## #149 Dragonite
*Dragão / Voador*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #150 Mewtwo
*Psíquico*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #151 Mew
*Psíquico*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

## #230 Kingdra
*Água / Dragão*

*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).

---

**Pokémon sem localização registrada (40):** #002 Ivysaur, #005 Charmeleon, #006 Charizard, #008 Wartortle, #009 Blastoise, #018 Pidgeot, #036 Clefable, #039 Jigglypuff, #040 Wigglytuff, #045 Vileplume, #062 Poliwrath, #064 Kadabra, #065 Alakazam, #068 Machamp, #071 Victreebel, #076 Golem, #082 Magneton, #088 Grimer, #089 Muk, #094 Gengar, #097 Hypno, #106 Hitmonlee, #107 Hitmonchan, #110 Weezing, #122 Mr. Mime, #124 Jynx, #125 Electabuzz, #137 Porygon, #138 Omanyte, #139 Omastar, #140 Kabuto, #141 Kabutops, #142 Aerodactyl, #144 Articuno, #145 Zapdos, #146 Moltres, #149 Dragonite, #150 Mewtwo, #151 Mew, #230 Kingdra
`,zo="https://pbawiki.server.tec.br",Qe=`${zo}/pt/pokedex`,ja={dia:"Dia",noite:"Noite",sempre:"Qualquer horário"};function Lo(a){const n={29:"Nidoran F",32:"Nidoran M"}[a.id]||a.name;return`${Qe}/${encodeURIComponent(n)}`}function Eo(a,n="all"){return a.filter(o=>n==="all"||o.period===n||o.period==="sempre")}function ea(a){return`${new Intl.NumberFormat("pt-BR",{maximumFractionDigits:4}).format(a)}%`}function Mo(a){return new Date(`${a}T12:00:00Z`).toLocaleDateString("pt-BR",{timeZone:"UTC"})}const Fo="Sem registros de aparição nas localizações do mapa",To=["Localização","Nível","Chance","Horário"];function $o(a){return a.slice(1,-1).split(new RegExp("(?<!\\\\)\\|","u")).map(n=>n.trim().replaceAll("\\|","|"))}function Vo(a){const n=a.match(/extraída de[^\n]*\bem\s+(\d{2})\/(\d{2})\/(\d{4})\./u);if(!n)throw new Error("Markdown: data de extração ausente (DD/MM/AAAA).");const o=`${n[3]}-${n[2]}-${n[1]}`,i=new Date(`${o}T12:00:00Z`);if(Number.isNaN(i.getTime())||i.toISOString().slice(0,10)!==o)throw new Error("Markdown: data de extração inválida.");return o}function Io(a,n){if(a.length!==4)throw new Error(`${n}: a linha deve ter quatro colunas.`);const[o,i,s,r]=a,l=i.match(/^Nv\.?\s*(\d+)(?:\s*[–—-]\s*(\d+))?$/iu);if(!o||!l||!/^\d+(?:[.,]\d{1,4})?%$/u.test(s))throw new Error(`${n}: local, nível ou porcentagem inválidos.`);const u=Number(l[1]),h=Number(l[2]??l[1]),t=Number(s.slice(0,-1).replace(",","."));if(u<1||h>100||u>h||t<0||t>100)throw new Error(`${n}: nível ou porcentagem fora dos limites.`);if(!["dia","noite","sempre"].includes(r))throw new Error(`${n}: horário inválido; use dia, noite ou sempre.`);return{location:o,min:u,max:h,chance:t,period:r}}function Do(a,n){if(!Array.isArray(n)||!n.length)throw new Error("Markdown: forneça o catálogo de Pokémon a exibir.");if(!a.includes(`](${Qe})`))throw new Error("Markdown: a fonte deve ser a Pokédex da PBA Wiki.");const o=a.match(/\*\*(\d+) Pokémon\*\*\s*\((\d+) registros? de aparição\)/u);if(!o)throw new Error("Markdown: totais de Pokémon e registros ausentes.");const i=Vo(a),s=new Map;let r;for(const[t,m]of a.replace(/^\uFEFF/u,"").split(/\r?\n/u).entries()){const c=m.trim();if(c.startsWith("## ")){const d=c.match(/^## #(\d+)\s+(.+)$/u);if(!d)throw new Error(`Markdown, linha ${t+1}: título de Pokémon inválido.`);const g=Number(d[1]);if(!Number.isInteger(g)||g<1||s.has(g))throw new Error(`Markdown, linha ${t+1}: número de Pokémon inválido ou duplicado.`);r={id:g,name:d[2].trim(),encounters:[],explicitEmpty:!1,table:!1},s.set(g,r);continue}if(!r)continue;const p=`Markdown #${r.id}, linha ${t+1}`;if(c.includes(Fo))r.explicitEmpty=!0;else if(c.startsWith("|")){if(!c.endsWith("|"))throw new Error(`${p}: linha de tabela incompleta.`);const d=$o(c);if(d.length===4&&d.every((g,R)=>g===To[R]))r.table=!0;else if(d.length===4&&d.every(g=>/^:?-+:?$/u.test(g))){if(!r.table)throw new Error(`${p}: cabeçalho da tabela ausente.`)}else{if(!r.table)throw new Error(`${p}: cabeçalho da tabela ausente.`);r.encounters.push(Io(d,p))}}}for(const t of s.values()){if(!t.encounters.length&&!t.explicitEmpty)throw new Error(`Markdown #${t.id}: faltam encontros ou a declaração explícita de ausência de registros.`);if(t.encounters.length&&t.explicitEmpty)throw new Error(`Markdown #${t.id}: encontros e ausência de registros são contraditórios.`)}const l=[...s.values()].reduce((t,m)=>t+m.encounters.length,0);if(s.size!==Number(o[1])||l!==Number(o[2]))throw new Error("Markdown: os totais declarados não correspondem às seções e linhas de encontros.");const u={};for(const t of n){const m=s.get(t.id);if(!m&&(t.referenceOnly||t.special))continue;if(!m)throw new Error(`Markdown: o Pokémon #${t.id} (${t.name}) está ausente.`);const c={29:"Nidoran F",32:"Nidoran M"}[t.id]||t.name;if(m.name!==c||u[t.id])throw new Error(`Markdown: nome ou identificador incompatível com o catálogo em #${t.id}.`);u[t.id]={name:m.name,status:"documented",sourceUrl:Lo(t),encounters:m.encounters}}const h=[...s.values()].filter(t=>!u[t.id]).map(t=>({id:t.id,name:t.name}));return{source:{name:"PBA Wiki",url:Qe,format:"markdown",fileName:"pba_localizacoes_pokemon.md",extractedAt:i},coverage:{documentSpecies:s.size,documentRecords:l,includedSpecies:Object.keys(u).length,includedRecords:Object.values(u).reduce((t,m)=>t+m.encounters.length,0),excludedSpecies:h},species:u}}const Oo={443:{name:"Gible",status:"coop",encounters:[{location:"Túnel de rocha B1F",min:null,max:null,chance:16.67,period:null,estimated:!0}]},444:{name:"Gabite",status:"coop",encounters:[]},445:{name:"Garchomp",status:"coop",encounters:[]}};function Go(a){return{...a,species:{...a.species,...Oo}}}const ie=Go(Do(wo,$));function qo({encounter:a}){const{location:n,min:o,max:i,chance:s,period:r}=a,l=r==="dia"?ia:r==="noite"?Ee:bn;return e.jsxs("article",{className:"wiki-encounter",children:[e.jsxs("div",{className:"wiki-encounter-name",children:[e.jsx("span",{className:"wiki-pin",children:e.jsx(Fe,{size:15})}),e.jsx("strong",{children:n})]}),e.jsx("span",{className:"wiki-level",children:o==null?"Nível não informado":`Nv. ${o}${o!==i?`–${i}`:""}`}),e.jsxs("span",{className:"wiki-chance","aria-label":`Chance: ${ea(s)}`,children:[ea(s),a.estimated?" (estimada)":""]}),e.jsxs("span",{className:`wiki-period period-${r}`,"aria-label":`Horário: ${ja[r]||"não informado"}`,children:[e.jsx(l,{size:12}),ja[r]||"Não informado"]})]})}function _o({p:a}){const[n,o]=x.useState("all"),i=ie.species[a.id],s=(i==null?void 0:i.encounters)||[],r=Eo(s,n);return e.jsxs("section",{className:"pokemon-locations","aria-label":"Localizações do Pokémon",children:[e.jsxs("div",{className:"location-filter",children:[e.jsx("h3",{children:"Locais de captura"}),s.length>0&&e.jsxs("select",{"aria-label":"Período do encontro",value:n,onChange:l=>o(l.target.value),children:[e.jsx("option",{value:"all",children:"Todos os horários"}),e.jsx("option",{value:"dia",children:"Dia"}),e.jsx("option",{value:"noite",children:"Noite"})]})]}),i?s.length===0?e.jsxs("div",{className:"wiki-no-records location-empty",children:[e.jsx(pe,{size:20}),e.jsx("p",{children:"Sem registro de encontro selvagem."}),e.jsx("small",{children:a.special?"Obtenção por evolução; encontros selvagens não informados.":"Outras formas de obtenção não verificadas."})]}):e.jsx(e.Fragment,{children:r.length?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"wiki-table-heading","aria-hidden":"true",children:[e.jsx("span",{children:"Local"}),e.jsx("span",{children:"Nível"}),e.jsx("span",{children:"Chance"}),e.jsx("span",{children:"Horário"})]}),e.jsx("div",{className:"wiki-encounter-list",children:r.map((l,u)=>e.jsx(qo,{encounter:l},`${l.location}-${l.period}-${u}`))})]}):e.jsx("p",{className:"wiki-filter-empty",children:"Nenhum registro neste horário."})}):e.jsxs("div",{className:"wiki-pending location-empty",children:[e.jsx(Fe,{size:20}),e.jsxs("p",{children:["Não há dados de encontro de ",a.name," nas fontes de Battle Advanced e Coop."]}),e.jsx("small",{children:"A presença na Pokédex nacional não confirma a disponibilidade no jogo."}),e.jsxs("a",{href:ie.source.url,target:"_blank",rel:"noreferrer",children:["Consultar na PBA Wiki ",e.jsx(D,{size:12})]})]}),(i==null?void 0:i.status)==="coop"&&e.jsxs("p",{className:"fine-print",children:["Pokémon adicionado com o mod Pokémon Battle Advanced Coop."," ",a.id===443&&"Chance estimada a partir de Machop no mesmo andar (16,67% na PBA Wiki); não é uma taxa confirmada do mod. Nível e horário não informados."]}),i&&i.status!=="coop"&&e.jsx("footer",{className:"wiki-location-footer",children:e.jsxs("a",{className:"wiki-original-link",href:i.sourceUrl,target:"_blank",rel:"noreferrer",title:`Dados do Markdown · extração em ${Mo(ie.source.extractedAt)}`,children:["PBA Wiki ",e.jsx(D,{size:11})]})})]})}function Le({type:a}){const n={Grass:Ma,Fire:Ue,Water:Ea,Electric:La,Flying:jn,Poison:V,Normal:za,Rock:he}[a]||V;return e.jsxs("span",{className:`type-badge type-${a?a.toLowerCase():"unknown"}`,style:{"--type-color":me[a]||"#8b9490"},children:[e.jsx(n,{size:12}),Ia[a]||"Não informado"]})}const Ho=x.lazy(()=>F(()=>import("./PokemonMoves-LsuZS0YE.js"),__vite__mapDeps([0,1,2,3,4]))),Bo=x.lazy(()=>F(()=>import("./PokemonBuildTab-D2wkofqD.js"),__vite__mapDeps([5,1,6,2,3,4]))),Zo={"level up in a Magnetic Field area":"Subir de nível em uma área magnética","level up near a Mossy Rock":"Subir de nível perto de Mossy Rock","level up near an Icy Rock":"Subir de nível perto de Icy Rock","High Affection and knowing Fairy move":"Afeição alta e um golpe do tipo Fada","hold Oval Stone, Daytime":"Subir de nível de dia com Oval Stone"};function ka(a=""){return Zo[a]||a.replace(/^Level /,"Nível ").replace("Attack","Ataque").replace("Defense","Defesa").replace(/^high Friendship/,"Amizade alta").replace(", Daytime"," de dia").replace(", Nighttime"," à noite").replace(/^after (.+) learned$/,"Após aprender $1").replace(/^use /,"Usar ").replace(/^trade holding /,"Troca com ").replace(/^Trade$/,"Troca")}function Wo({p:a,onClose:n,caught:o,favorite:i,toggleCaught:s,toggleFavorite:r,onSelect:l,still:u,initialTab:h="about",inTeam:t=!1,teamFull:m=!1,onToggleTeam:c,onOpenTeam:p}){const[d,g]=x.useState(h),R=$.findIndex(v=>v.id===a.id),f=a.evolution.prev&&T[a.evolution.prev[0]],N=(a.evolution.next||[]).map(([v,j])=>({p:T[v],method:j})).filter(v=>v.p);return e.jsxs(Ve,{onClose:n,className:"pokemon-modal",label:`Detalhes de ${a.name}`,children:[e.jsxs("div",{className:"detail-hero",style:{"--poke-color":me[a.types[0]]},children:[e.jsxs("span",{className:"eyebrow",children:[a.special?"POKÉMON BATTLE ADVANCED COOP":a.referenceOnly?"POKÉDEX NACIONAL · REFERÊNCIA":"POKÉDEX DE KANTO"," ",e.jsxs("span",{children:["· Nº ",se(a.id)]})]}),e.jsxs("div",{className:"detail-hero-row",children:[e.jsxs("div",{children:[e.jsx("h1",{children:a.name}),e.jsx("div",{className:"type-row",children:a.types.map(v=>e.jsx(Le,{type:v},v))}),e.jsxs("div",{className:"detail-measure",children:[e.jsxs("span",{children:[a.height,e.jsx("small",{children:"Altura"})]}),e.jsxs("span",{children:[a.weight,e.jsx("small",{children:"Peso"})]})]})]}),e.jsx(Ao,{p:a,still:u})]})]}),e.jsxs("div",{className:"detail-actions",children:[e.jsxs("button",{className:o?"primary-button captured":"primary-button",onClick:s,children:[o?e.jsx(ta,{size:17}):e.jsx(Q,{size:19})," ",o?"Capturado":"Marcar como capturado"]}),e.jsxs("button",{className:`secondary-button ${i?"favorite-active":""}`,onClick:r,children:[e.jsx(ye,{size:17,fill:i?"currentColor":"none"}),i?"Favorito":"Favoritar"]}),c&&e.jsxs("button",{className:`secondary-button ${t?"team-active":""}`,onClick:c,disabled:!t&&m,title:!t&&m?"Sua equipe já tem 6 Pokémon":void 0,children:[t?e.jsx(kn,{size:17}):e.jsx(Fa,{size:17}),t?"Remover da equipe":"Adicionar à equipe"]})]}),e.jsx("div",{className:"detail-tabs",role:"tablist",children:[["about","Informações"],["locations","Onde encontrar"],["moves","Golpes"],["build","Melhor build"],["evolution","Evoluções"]].map(([v,j])=>e.jsx("button",{role:"tab","aria-selected":d===v,className:d===v?"active":"",onClick:()=>g(v),children:j},v))}),e.jsxs("div",{className:"detail-content",children:[d==="about"&&e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"pokemon-description",children:no[a.id]||(a.referenceOnly?`${a.name} integra a Pokédex nacional. Sua disponibilidade em Pokémon Battle Advanced não foi confirmada.`:`${a.name} faz parte dos 151 Pokémon originais de Kanto. Consulte os atributos de FireRed/LeafGreen e os locais de encontro nas outras abas para planejar sua equipe.`)}),e.jsx("div",{className:"detail-section-label",children:a.special||a.referenceOnly?"HABILIDADES DE REFERÊNCIA":"HABILIDADES DA GERAÇÃO III"}),e.jsx("div",{className:"abilities",children:a.abilities.map(v=>e.jsxs("span",{children:[e.jsx(V,{size:14}),v]},v))}),e.jsxs("h3",{children:["Atributos base ",e.jsx("span",{children:a.special||a.referenceOnly?"Referência":"FR / LG"})]}),e.jsx("div",{className:"stat-list",children:Object.entries(a.stats).map(([v,j],C)=>e.jsxs("div",{className:"stat",children:[e.jsx("span",{children:["HP","Ataque","Defesa","Atq. especial","Def. especial","Velocidade"][C]}),e.jsx("strong",{children:j}),e.jsx("div",{children:e.jsx("i",{style:{width:`${j/255*100}%`,background:me[a.types[0]]}})})]},v))}),e.jsxs("div",{className:"stat-total",children:["Total ",e.jsx("strong",{children:Object.values(a.stats).reduce((v,j)=>v+j,0)})]}),e.jsxs("div",{className:"matchup-section",children:[e.jsx("h3",{children:"Fraquezas de tipo"}),e.jsx("div",{className:"matchup-list",children:Wa(a.types).filter(v=>v.multiplier>1).map(v=>e.jsxs("span",{children:[e.jsx(Le,{type:v.type}),e.jsxs("strong",{children:["×",v.multiplier]})]},v.type))}),e.jsx("p",{className:"fine-print",children:"Tabela de FR/LG com o tipo Fada. Habilidades como Levitate podem alterar as imunidades."})]})]}),d==="locations"&&e.jsx(_o,{p:a}),(d==="moves"||d==="build")&&e.jsx(x.Suspense,{fallback:e.jsx("p",{className:"subtle",children:"Carregando…"}),children:d==="moves"?e.jsx(Ho,{p:a}):e.jsx(Bo,{p:a,onOpenTeam:p})}),d==="evolution"&&e.jsxs(e.Fragment,{children:[e.jsx("h3",{children:"Linha evolutiva"}),e.jsx("p",{className:"subtle",children:"Selecione um Pokémon para abrir sua ficha."}),e.jsxs("div",{className:"evolution-line",children:[f&&e.jsxs(e.Fragment,{children:[e.jsxs("button",{onClick:()=>l(f.id),children:[e.jsx(_,{id:f.id,alt:f.name}),e.jsx("strong",{children:f.name}),e.jsx("small",{children:ka(a.evolution.prev[1])})]}),e.jsx(I,{size:19})]}),e.jsxs("button",{className:"current",onClick:()=>{},children:[e.jsx(_,{id:a.id,alt:a.name}),e.jsx("strong",{children:a.name}),e.jsx("small",{children:"Você está aqui"})]}),N.map(({p:v,method:j})=>e.jsxs(Rn.Fragment,{children:[e.jsx(I,{size:19}),e.jsxs("button",{onClick:()=>l(v.id),children:[e.jsx(_,{id:v.id,alt:v.name}),e.jsx("strong",{children:v.name}),e.jsx("small",{children:ka(j)})]})]},v.id))]}),!f&&!N.length&&e.jsxs("div",{className:"info-note",children:[e.jsx(pe,{size:17}),e.jsx("p",{children:"Nenhuma evolução registrada nesta Pokédex."})]})]}),["about","evolution"].includes(d)&&e.jsxs("p",{className:"source-note",children:[e.jsx(pe,{size:13}),a.referenceOnly?"Dados de referência: PokeAPI. A disponibilidade e as regras no Pokémon Battle Advanced não foram confirmadas. Sprites: Scarlet/Violet e Mega de Legends: Z-A no PokeStats, com reservas quando necessário.":a.special?"Pokémon adicionado com o mod Pokémon Battle Advanced Coop. Atributos, habilidades e evoluções usam dados oficiais de referência; a implementação do mod pode variar. Sprites: Scarlet/Violet e Mega de Legends: Z-A no PokeStats, com reservas quando necessário.":"Localizações: PBA Wiki, a partir do Markdown fornecido. Atributos de FireRed/LeafGreen; a linha evolutiva inclui as gerações posteriores. Sprites: Scarlet/Violet e Mega de Legends: Z-A no PokeStats, com reservas quando necessário."]})]}),e.jsxs("div",{className:"detail-pagination",children:[e.jsxs("button",{disabled:R===0,onClick:()=>l($[R-1].id),children:[e.jsx(Me,{size:16})," Anterior"]}),e.jsxs("span",{children:["Nº ",se(a.id)," · ",R+1," / ",$.length]}),e.jsxs("button",{disabled:R===$.length-1,onClick:()=>l($[R+1].id),children:["Próximo ",e.jsx(ke,{size:16})]})]})]})}const aa="PokeAtlas",na=1,en="pokeatlas-",oa="PKA1.",Uo=512*1024,Ko=["pokeatlas-caught","pokeatlas-favorites","pokeatlas-progress","pokeatlas-team"];function an(a){const n=[];for(let o=0;o<a.length;o++){const i=a.key(o);i!=null&&i.startsWith(en)&&n.push(i)}return n.sort()}function Ra(a=globalThis.localStorage,n=new Date){const o={};for(const i of an(a)){const s=a.getItem(i);try{o[i]=JSON.parse(s)}catch{o[i]=s}}return{app:aa,format:na,exportedAt:n.toISOString(),data:o}}function Ie(a){let n=a;if(typeof a=="string"){if(a.length>Uo)throw new Error("Arquivo de backup grande demais.");try{n=JSON.parse(a)}catch{throw new Error("O arquivo não é um JSON válido.")}}if(!n||typeof n!="object"||Array.isArray(n))throw new Error("Formato de backup inválido.");if(n.app!==aa)throw new Error("Este arquivo não é um backup do PokéAtlas.");if(n.format!==na)throw new Error("Versão de backup não suportada por esta versão do PokéAtlas.");if(!n.data||typeof n.data!="object"||Array.isArray(n.data))throw new Error("O backup não contém dados.");const o={};for(const[i,s]of Object.entries(n.data))if(!(!i.startsWith(en)||i.length>64)){if(Ko.includes(i)){if(!Array.isArray(s))continue;i==="pokeatlas-progress"?o[i]=[...new Set(s.map(Number).filter(r=>Number.isInteger(r)&&r>0&&r<1e4))]:o[i]=i==="pokeatlas-team"?Xe(s):Se(s);continue}(s===null||["string","number","boolean","object"].includes(typeof s))&&(o[i]=s)}return{app:aa,format:na,exportedAt:typeof n.exportedAt=="string"?n.exportedAt:null,data:o}}function Jo(a,n=globalThis.localStorage){const o=Ie(a);for(const i of an(n))n.removeItem(i);for(const[i,s]of Object.entries(o.data))n.setItem(i,JSON.stringify(s));return o}function Yo(a){const n=a.data||{},o=i=>Array.isArray(n[i])?n[i].length:0;return{caught:o("pokeatlas-caught"),favorites:o("pokeatlas-favorites"),progress:o("pokeatlas-progress"),team:o("pokeatlas-team"),trainer:typeof n["pokeatlas-trainer-name"]=="string"?n["pokeatlas-trainer-name"]:null}}function Xo(a){const n=new TextEncoder().encode(a);let o="";for(const i of n)o+=String.fromCharCode(i);return btoa(o).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Qo(a){const n=a.replace(/-/g,"+").replace(/_/g,"/"),o=atob(n+"=".repeat((4-n.length%4)%4));return new TextDecoder().decode(Uint8Array.from(o,i=>i.charCodeAt(0)))}function ei(a){return oa+Xo(JSON.stringify(Ie(a)))}function ai(a){const n=String(a||"").replace(/\s+/g,"");if(!n.startsWith(oa))throw new Error("Código inválido: ele deve começar com PKA1.");let o;try{o=Qo(n.slice(oa.length))}catch{throw new Error("Código de transferência corrompido ou incompleto.")}return Ie(o)}function ni(a=new Date){return`pokeatlas-backup-${a.toISOString().slice(0,10)}.json`}function oi({onClose:a,profile:n,dark:o,setDark:i,reduced:s,setReduced:r,caught:l,favorites:u,progress:h,onEditProfile:t,onReplayOnboarding:m,onReset:c,flash:p}){const d=x.useRef(null),[g,R]=x.useState(null),[f,N]=x.useState(""),[v,j]=x.useState(""),[C,y]=x.useState(!1);function S(){const P=new Blob([JSON.stringify(Ra(),null,2)],{type:"application/json"}),w=URL.createObjectURL(P),k=document.createElement("a");k.href=w,k.download=ni(),document.body.append(k),k.click(),k.remove(),setTimeout(()=>URL.revokeObjectURL(w),1e3),p("Backup baixado. Guarde o arquivo em um lugar seguro!")}async function A(){const P=ei(Ra());j(P),y(!0);try{await navigator.clipboard.writeText(P),p("Código de transferência copiado.")}catch{p("Selecione e copie o código exibido abaixo.")}}function L(P){N("");try{R(P())}catch(w){R(null),N(w.message)}}async function H(P){if(!P)return;const w=await P.text();L(()=>Ie(w)),d.current&&(d.current.value="")}function G(){Jo(g),p("Progresso restaurado! Recarregando…"),setTimeout(()=>window.location.reload(),400)}const E=g&&Yo(g);return e.jsxs(Ve,{onClose:a,label:"Preferências",className:"settings-modal",children:[e.jsx("div",{className:"eyebrow",children:"DO SEU JEITO"}),e.jsx("h2",{children:"Preferências"}),e.jsx("p",{className:"subtle",children:"Suas escolhas e conquistas ficam salvas neste navegador."}),e.jsxs("button",{className:"settings-profile-button",onClick:t,children:[e.jsx("img",{src:ce(n.avatar),alt:""}),e.jsxs("span",{children:[e.jsx("strong",{children:n.name}),e.jsx("small",{children:"Personalizar nome e avatar"})]}),e.jsx(X,{size:17})]}),e.jsxs("label",{className:"setting-row",children:[e.jsxs("span",{children:[e.jsx(Ee,{size:19}),e.jsxs("span",{children:[e.jsx("strong",{children:"Tema escuro"}),e.jsx("small",{children:"Uma luz mais suave para explorar."})]})]}),e.jsx("input",{type:"checkbox",checked:o,onChange:P=>i(P.target.checked)})]}),e.jsxs("label",{className:"setting-row",children:[e.jsxs("span",{children:[e.jsx(Cn,{size:19}),e.jsxs("span",{children:[e.jsx("strong",{children:"Usar sprites estáticos"}),e.jsx("small",{children:"Desativa os Pokémon animados nos cards."})]})]}),e.jsx("input",{type:"checkbox",checked:s,onChange:P=>r(P.target.checked)})]}),e.jsxs("div",{className:"settings-stats",children:[e.jsxs("span",{children:[e.jsx("strong",{children:l.length}),"capturas"]}),e.jsxs("span",{children:[e.jsx("strong",{children:u.length}),"favoritos"]}),e.jsxs("span",{children:[e.jsx("strong",{children:h.length}),"etapas"]})]}),e.jsxs("section",{className:"backup-panel","aria-labelledby":"backup-title",children:[e.jsxs("h3",{id:"backup-title",children:[e.jsx(yn,{size:17})," Backup do progresso"]}),e.jsx("p",{className:"subtle",children:"Leve capturas, favoritos, etapas, equipe e perfil para outro navegador ou aparelho."}),e.jsxs("div",{className:"backup-actions",children:[e.jsxs("button",{className:"secondary-button",onClick:S,children:[e.jsx(Sn,{size:15})," Exportar arquivo"]}),e.jsxs("button",{className:"secondary-button",onClick:()=>{var P;return(P=d.current)==null?void 0:P.click()},children:[e.jsx(Pn,{size:15})," Importar arquivo"]}),e.jsxs("button",{className:"secondary-button",onClick:A,children:[e.jsx(An,{size:15})," Copiar código"]}),e.jsxs("button",{className:"secondary-button",onClick:()=>{y(!0),j("")},children:[e.jsx(wn,{size:15})," Colar código"]})]}),e.jsx("input",{ref:d,type:"file",accept:"application/json,.json",hidden:!0,"aria-label":"Arquivo de backup do PokéAtlas",onChange:P=>{var w;return H((w=P.target.files)==null?void 0:w[0])}}),C&&e.jsxs("div",{className:"transfer-code",children:[e.jsxs("label",{children:["Código de transferência",e.jsx("textarea",{value:v,onChange:P=>j(P.target.value),rows:3,placeholder:"Cole aqui um código que começa com PKA1.",spellCheck:!1})]}),e.jsx("button",{className:"primary-button",disabled:!v.trim(),onClick:()=>L(()=>ai(v)),children:"Ler código"})]}),f&&e.jsxs("p",{className:"backup-error",role:"alert",children:[e.jsx(zn,{size:15})," ",f]}),E&&e.jsxs("div",{className:"backup-confirm",role:"group","aria-label":"Confirmar restauração",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Restaurar este backup?"})," Ele substitui o progresso atual deste navegador."]}),e.jsxs("ul",{children:[E.trainer&&e.jsxs("li",{children:["Treinador: ",E.trainer]}),e.jsxs("li",{children:[E.caught," capturas"]}),e.jsxs("li",{children:[E.favorites," favoritos"]}),e.jsxs("li",{children:[E.progress," etapas do guia"]}),e.jsxs("li",{children:[E.team," Pokémon na equipe"]})]}),e.jsxs("div",{className:"backup-actions",children:[e.jsx("button",{className:"primary-button",onClick:G,children:"Restaurar agora"}),e.jsx("button",{className:"text-button",onClick:()=>R(null),children:"Cancelar"})]})]})]}),e.jsxs("button",{className:"secondary-button",style:{width:"100%",justifyContent:"center",marginBottom:10},onClick:m,children:[e.jsx(V,{size:15}),"Rever tela de boas-vindas"]}),e.jsxs("button",{className:"danger-button",onClick:()=>{window.confirm("Apagar capturas, favoritos e etapas concluídas deste navegador? Esta ação não pode ser desfeita.")&&c()},children:[e.jsx(Ta,{size:16}),"Reiniciar meu progresso"]})]})}function ii({onClose:a}){return e.jsxs(Ve,{onClose:a,label:"Sobre o PokéAtlas",className:"about-modal",children:[e.jsx("span",{className:"brand-mark",children:e.jsx(Q,{size:30})}),e.jsx("div",{className:"eyebrow",children:"FEITO POR FÃS, PARA TREINADORES"}),e.jsx("h2",{children:"Um atlas. Muitas descobertas."}),e.jsx("p",{children:"PokéAtlas é um guia independente para acompanhar sua aventura em Pokémon Battle Advanced, de Daigan Games."}),e.jsxs("div",{className:"author-credit-card",children:[e.jsx("div",{className:"eyebrow",children:"IDEALIZAÇÃO E DESENVOLVIMENTO"}),e.jsx("strong",{children:"Filipe Goularte de Andrade Resende"}),e.jsxs("p",{children:["Projeto criado e mantido por ",e.jsx("strong",{children:"@FilipeGoulart-dev"})," para reunir em um único guia a Pokédex nacional de ",Te," espécies, os mapas de encontros, as ferramentas de batalha, os catálogos de golpes e itens e o simulador de PokeCriação."]}),e.jsxs("div",{className:"author-credit-links",children:[e.jsxs("a",{href:"https://github.com/FilipeGoulart-dev",target:"_blank",rel:"noreferrer",children:["GitHub · @FilipeGoulart-dev ",e.jsx(D,{size:12})]}),e.jsxs("a",{href:"https://github.com/FilipeGoulart-dev/PokedexBattleAdvanced",target:"_blank",rel:"noreferrer",children:["Repositório do Projeto ",e.jsx(D,{size:12})]})]})]}),e.jsxs("div",{className:"info-note",children:[e.jsx(he,{size:21}),e.jsxs("p",{children:[e.jsx("strong",{children:"Cada informação tem sua fonte."}),e.jsx("br",{}),"A Pokédex e as ferramentas incluem espécies de referência sem disponibilidade confirmada no jogo. As localizações de Battle Advanced vêm do Markdown da PBA Wiki. A linha de Gible é uma adição do mod Pokémon Battle Advanced Coop, com localização informada e chance estimada separadamente. A ausência de encontro registrado não significa impossibilidade de obtenção. Este não é um guia oficial do fangame."]})]}),e.jsx("h3",{children:"Fontes e créditos"}),e.jsxs("ul",{className:"sources-list",children:[e.jsxs("li",{children:[e.jsxs("a",{href:ie.source.url,target:"_blank",rel:"noreferrer",children:["PBA Wiki · localizações de Battle Advanced ",e.jsx(D,{size:14})]}),e.jsxs("span",{children:["Dados do arquivo ",ie.source.fileName,":"," ",ie.coverage.includedSpecies," espécies, incluindo as 151 de Kanto, e"," ",ie.coverage.includedRecords.toLocaleString("pt-BR")," registros de aparição. O arquivo é lido localmente, sem consultas à rede. Nomes, níveis, chances e horários são preservados conforme o Markdown."]})]}),e.jsxs("li",{children:[e.jsxs("a",{href:"https://www.patreon.com/cw/DaiganGames",target:"_blank",rel:"noreferrer",children:["Daigan Games · página do criador ",e.jsx(D,{size:14})]}),e.jsx("span",{children:"Resumos públicos consultados. Publicações completas com acesso restrito."})]}),e.jsxs("li",{children:[e.jsxs("a",{href:"https://pbawiki.server.tec.br/pt/golpes",target:"_blank",rel:"noreferrer",children:["PBA Wiki · golpes ",e.jsx(D,{size:14})]}),e.jsx("span",{children:"155 golpes da primeira geração em pba_golpes_pokemon.md, com nomes em inglês, tipos e informações em português."})]}),e.jsxs("li",{children:[e.jsxs("a",{href:"https://pbawiki.server.tec.br/pt/itens",target:"_blank",rel:"noreferrer",children:["PBA Wiki · itens ",e.jsx(D,{size:14})]}),e.jsx("span",{children:"78 itens da primeira geração em pba_itens_pokemon.md. Preços, efeitos e obtenção seguem o documento fornecido; imagens são referências dos jogos Pokémon, não extrações de Battle Advanced."})]}),e.jsxs("li",{children:[e.jsxs("a",{href:"https://github.com/pret/pokefirered",target:"_blank",rel:"noreferrer",children:["pret/pokefirered · dados e PokeCriação ",e.jsx(D,{size:14})]}),e.jsx("span",{children:"Atributos, tipos, habilidades, grupos de ovos, ciclos de eclosão e movimentos de ovo da Geração III (species_info.h e egg_moves.h) para os 151 Pokémon de Kanto, além de sprites de treinadores. Não é fonte de localizações."})]}),e.jsxs("li",{children:[e.jsxs("a",{href:"https://github.com/PokeAPI/pokeapi",target:"_blank",rel:"noreferrer",children:["PokeAPI · Pokédex nacional ",e.jsx(D,{size:14})]}),e.jsx("span",{children:"Espécies, evoluções, formas, gêneros e encontros dos jogos oficiais. Fora de Kanto, também fornece a referência para golpes, EVs e criação. Os jogos de origem são indicados na aba Golpes de cada ficha. As traduções do simulador são do projeto."})]}),e.jsxs("li",{children:[e.jsxs("a",{href:"https://pokestats.gg/",target:"_blank",rel:"noreferrer",children:["PokeStats · imagens da Pokédex ",e.jsx(D,{size:14})]}),e.jsx("span",{children:"As ferramentas usam miniaturas locais quando disponíveis. Outras imagens da Pokédex podem precisar de conexão."})]}),e.jsxs("li",{children:[e.jsxs("a",{href:"https://github.com/PokeAPI/sprites",target:"_blank",rel:"noreferrer",children:["PokéAPI / sprites ",e.jsx(D,{size:14})]}),e.jsx("span",{children:"Sprites animados de Black/White, sprites estáticos de FR/LG usados na PokeCriação e nos guias, ilustrações oficiais e imagens de itens (artes Dream World e sprites de inventário)."})]}),e.jsxs("li",{children:[e.jsxs("a",{href:"https://github.com/Purukitto/pokemon-data.json",target:"_blank",rel:"noreferrer",children:["Pokémon data ",e.jsx(D,{size:14})]}),e.jsx("span",{children:"Fonte complementar de nomes e medidas dos Pokémon de Kanto."})]})]}),e.jsx("p",{className:"fine-print",children:"O mapa utiliza arte isométrica ilustrada da região de Kanto com plaquinhas interativas esquemáticas, não um modelo extraído dos mapas do fangame. Pokémon e personagens pertencem a Nintendo, Game Freak e Creatures. Projeto independente desenvolvido por Filipe Goularte de Andrade Resende, sem afiliação oficial. Seus dados ficam salvos apenas localmente."})]})}const ve=a=>String(a).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim(),si={pallet:["Cidade de paletes","Cidade de Pallet (bosques)","Madeiras para paletes"],viridian:["Cidade Viridiana","Lagoa da cidade de Viridian","Viridian City (parque ao lado do lago e bosque noroeste)"],pewter:["Cidade de estanho","Pewter City (árvores e jardim de flores)"],cerulean:["Cerulean City (gramados e jardins ribeirinhos)","Cidade Cerulean (a Floresta Leste)","Lago Cerúleo"],celadon:["Cidade de Celadon","Jardim da Erika","Lagoa da cidade de Celadon"],saffron:["Cidade de Açafrão"],fuchsia:["Anel da cidade fúcsia","Praia fúcsia","Lago fúcsia"],cinnabar:["Cidade de Cinábrio","Praia de Cinábrio","Mar de cinábrio"],lavender:["Velho bosque de lavanda"],tower:["Pátio da torre lavanda"],power:["Central Elétrica (interior)","Lote da usina"]},Ca=new Map(Object.entries(si).flatMap(([a,n])=>n.map(o=>[ve(o),a])));function ri(a){const n=ve(a),o=n.match(/\b(?:rota|route) (\d+)\b/);return o&&Number(o[1])>=1&&Number(o[1])<=25?`route-${Number(o[1])}`:Ca.has(n)?Ca.get(n):/^floresta viridian/.test(n)||n==="parte interna da floresta de viridian"||n==="arredores da floresta de viridian"?"forest":n.includes("safari")?"safari":n.startsWith("monte lua")?"moon":n.startsWith("torre pokemon")?"tower":n.startsWith("estrada da vitoria")?"victory":n.startsWith("tunel de rocha")||n.startsWith("rock tunnel")?"rock":n.startsWith("ilhas seafoam")?"seafoam":n.startsWith("caverna de diglett")?"diglett":n.startsWith("vulcao cin")?"volcano":"unmapped"}function Gi(a,n,o){const i=new Map(n.map(l=>[l.id,l])),s=new Map(o.map(l=>[l.id,{...l,areas:[],records:[],pokemonIds:[]}])),r=new Map;for(const[l,u]of Object.entries(a.species)){const h=i.get(Number(l));if(h)for(const t of u.encounters){if(!r.has(t.location)){const p=ri(t.location);if(!s.has(p))throw new Error(`Destino ausente no mapa: ${p}`);const d={name:t.location,nodeId:p,records:[]};r.set(t.location,d),s.get(p).areas.push(d)}const m={...t,pokemonId:h.id,pokemonName:h.name},c=r.get(t.location);c.records.push(m),s.get(c.nodeId).records.push(m)}}for(const l of s.values())l.pokemonIds=[...new Set(l.records.map(u=>u.pokemonId))];return{groups:[...s.values()],areaCount:r.size,recordCount:[...r.values()].reduce((l,u)=>l+u.records.length,0)}}function nn(a,n){return n==="all"||(n==="cities"?a.kind==="city":n==="routes"?a.kind==="route":!["city","route"].includes(a.kind))}function on(a,{period:n="all",query:o="",area:i="all"}={}){const s=ve(o.replace(/^#/,""));return a.filter(r=>(i==="all"||r.location===i)&&(n==="all"||r.period===n||r.period==="sempre")&&(!s||ve(`${r.pokemonName} ${se(r.pokemonId)} ${r.location}`).includes(s)))}function qi(a,{query:n="",layer:o="all",period:i="all"}={}){const s=ve(n.replace(/^#/,""));return a.filter(r=>{if(!nn(r,o))return!1;const l=Array.isArray(r.plaque)?r.plaque.join(" "):"",u=ve(`${r.name} ${r.pt} ${l}`).includes(s);return!s&&i==="all"?!0:on(r.records,{period:i,query:u?"":n}).length>0||i==="all"&&u})}function _i(a,n=[],o="all"){const i=new Set(n),s={};for(const r of a){const l=new Set(on(r.records,{period:o}).filter(u=>!i.has(u.pokemonId)).map(u=>u.pokemonId));s[r.id]=l.size}return s}function ti(a,n,o=[],{limit:i=3,period:s="all"}={}){var u;const r=new Set(o),l=[];for(const h of n){if(r.has(h.id))continue;const t=(((u=a[h.id])==null?void 0:u.encounters)||[]).filter(c=>s==="all"||!c.period||c.period===s||c.period==="sempre");if(!t.length)continue;const m=[...t].sort((c,p)=>+!!c.estimated-+!!p.estimated||(p.chance||0)-(c.chance||0))[0];l.push({pokemon:h,encounter:m})}return l.sort((h,t)=>+!!h.encounter.estimated-+!!t.encounter.estimated||(t.encounter.chance||0)-(h.encounter.chance||0)||h.pokemon.id-t.pokemon.id).slice(0,i)}function ya(a,n,o,i,s){const r=i/2,l=Math.min(s,i/2);return[`M ${a+r} ${n}`,`H ${a+o-l}`,`A ${l} ${l} 0 0 1 ${a+o} ${n+l}`,`V ${n+i-l}`,`A ${l} ${l} 0 0 1 ${a+o-l} ${n+i}`,`H ${a+r}`,`A ${r} ${r} 0 0 1 ${a+r} ${n}`,"Z"].join(" ")}function Sa(a){return a==="route"?0:a==="city"||a==="league"?2:1}function Pa({count:a,x:n,y:o}){if(!a)return null;const i=a>99?"99+":String(a),s=i.length>1?10.5:9;return e.jsxs("g",{className:"map-missing-badge",transform:`translate(${n} ${o})`,"aria-hidden":"true",children:[e.jsx("circle",{r:s,fill:"#d94b33",stroke:"#ffffff",strokeWidth:"2"}),e.jsx("text",{y:"3.6",textAnchor:"middle",fontSize:"10.5",fontWeight:"900",fill:"#ffffff",children:i})]})}function li({selected:a="pallet",onSelect:n=()=>{},compact:o=!1,layer:i="all",nodes:s=Un,badges:r=null,image:l="kanto",regionName:u="Kanto",mapWidth:h=Kn,mapHeight:t=Jn}){const m=x.useId().replaceAll(":",""),c={clip:`${m}-clip`,shadow:`${m}-shadow`,activeShadow:`${m}-active-shadow`,silverFrame:`${m}-silver-frame`,goldFrame:`${m}-gold-frame`,blueFace:`${m}-blue-face`,poiFace:`${m}-poi-face`,activeFace:`${m}-active-face`,glass:`${m}-glass`,post:`${m}-post`,goldPost:`${m}-gold-post`,pokeRed:`${m}-poke-red`,pokeWhite:`${m}-poke-white`},p=s.filter(d=>Number.isFinite(d.x)&&Number.isFinite(d.y)&&nn(d,i)&&(!o||d.kind==="city")).sort((d,g)=>{const R=+(d.id===a)-+(g.id===a);return R!==0?R:Sa(d.kind)-Sa(g.kind)});return e.jsxs("svg",{className:"kanto-svg",viewBox:`0 0 ${h} ${t}`,preserveAspectRatio:o?"xMidYMid slice":"xMidYMid meet",role:o?"img":"group","aria-label":`Mapa isométrico interativo de ${u}`,children:[e.jsxs("defs",{children:[e.jsx("clipPath",{id:c.clip,children:e.jsx("rect",{width:h,height:t,rx:"18"})}),e.jsx("filter",{id:c.shadow,x:"-22%",y:"-22%",width:"144%",height:"156%",children:e.jsx("feDropShadow",{dx:"0",dy:"4",stdDeviation:"3.2",floodColor:"#061733",floodOpacity:"0.52"})}),e.jsxs("filter",{id:c.activeShadow,x:"-30%",y:"-30%",width:"160%",height:"170%",children:[e.jsx("feDropShadow",{dx:"0",dy:"0",stdDeviation:"5",floodColor:"#ffbe3b",floodOpacity:"0.65"}),e.jsx("feDropShadow",{dx:"0",dy:"5",stdDeviation:"3.5",floodColor:"#061733",floodOpacity:"0.58"})]}),e.jsxs("linearGradient",{id:c.silverFrame,x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx("stop",{offset:"0%",stopColor:"#ffffff"}),e.jsx("stop",{offset:"22%",stopColor:"#dce5f0"}),e.jsx("stop",{offset:"55%",stopColor:"#9aaac0"}),e.jsx("stop",{offset:"85%",stopColor:"#66778f"}),e.jsx("stop",{offset:"100%",stopColor:"#aebcd0"})]}),e.jsxs("linearGradient",{id:c.goldFrame,x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx("stop",{offset:"0%",stopColor:"#fff9d6"}),e.jsx("stop",{offset:"25%",stopColor:"#ffd86b"}),e.jsx("stop",{offset:"62%",stopColor:"#e59a1a"}),e.jsx("stop",{offset:"88%",stopColor:"#a86406"}),e.jsx("stop",{offset:"100%",stopColor:"#f5be49"})]}),e.jsxs("linearGradient",{id:c.blueFace,x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx("stop",{offset:"0%",stopColor:"#286ad0"}),e.jsx("stop",{offset:"48%",stopColor:"#164694"}),e.jsx("stop",{offset:"100%",stopColor:"#0b2659"})]}),e.jsxs("linearGradient",{id:c.poiFace,x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx("stop",{offset:"0%",stopColor:"#2562c2"}),e.jsx("stop",{offset:"50%",stopColor:"#143f87"}),e.jsx("stop",{offset:"100%",stopColor:"#0a224f"})]}),e.jsxs("linearGradient",{id:c.activeFace,x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx("stop",{offset:"0%",stopColor:"#317bf0"}),e.jsx("stop",{offset:"50%",stopColor:"#1952ad"}),e.jsx("stop",{offset:"100%",stopColor:"#0d2c68"})]}),e.jsxs("linearGradient",{id:c.glass,x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx("stop",{offset:"0%",stopColor:"#ffffff",stopOpacity:"0.26"}),e.jsx("stop",{offset:"100%",stopColor:"#ffffff",stopOpacity:"0.02"})]}),e.jsxs("linearGradient",{id:c.post,x1:"0",y1:"0",x2:"1",y2:"0",children:[e.jsx("stop",{offset:"0%",stopColor:"#56667a"}),e.jsx("stop",{offset:"32%",stopColor:"#eef4fb"}),e.jsx("stop",{offset:"68%",stopColor:"#97a7bc"}),e.jsx("stop",{offset:"100%",stopColor:"#48576a"})]}),e.jsxs("linearGradient",{id:c.goldPost,x1:"0",y1:"0",x2:"1",y2:"0",children:[e.jsx("stop",{offset:"0%",stopColor:"#9b5f08"}),e.jsx("stop",{offset:"35%",stopColor:"#fff0b3"}),e.jsx("stop",{offset:"70%",stopColor:"#e09b22"}),e.jsx("stop",{offset:"100%",stopColor:"#804b04"})]}),e.jsxs("radialGradient",{id:c.pokeRed,cx:"35%",cy:"30%",r:"70%",children:[e.jsx("stop",{offset:"0%",stopColor:"#ff7469"}),e.jsx("stop",{offset:"42%",stopColor:"#e82121"}),e.jsx("stop",{offset:"85%",stopColor:"#b00d0d"}),e.jsx("stop",{offset:"100%",stopColor:"#7d0707"})]}),e.jsxs("linearGradient",{id:c.pokeWhite,x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx("stop",{offset:"0%",stopColor:"#ffffff"}),e.jsx("stop",{offset:"65%",stopColor:"#e2e9f2"}),e.jsx("stop",{offset:"100%",stopColor:"#b7c4d6"})]})]}),e.jsx("rect",{width:h,height:t,rx:"18",fill:"var(--map-water, #0b5aa6)"}),e.jsx("image",{href:`${J}art/${l}-map.webp`,width:h,height:t,preserveAspectRatio:"none",clipPath:`url(#${c.clip})`}),e.jsx("rect",{width:h,height:t,rx:"18",fill:"none",stroke:"rgba(255, 255, 255, 0.24)",strokeWidth:"2",pointerEvents:"none"}),p.map(d=>{const g=!o&&a===d.id,R=d.kind==="route",f=d.kind==="city"||d.kind==="league",N=Array.isArray(d.plaque)&&d.plaque.length?d.plaque:[d.name.toUpperCase()];if(R)return e.jsxs("g",{className:`map-town route-marker ${g?"selected":""}`,role:o?void 0:"button",tabIndex:o?void 0:0,"aria-label":r!=null&&r[d.id]?`${d.name} · ${r[d.id]} não capturados`:d.name,"aria-pressed":o?void 0:g,onClick:o?void 0:()=>n(d.id),onKeyDown:Ne=>{!o&&(Ne.key==="Enter"||Ne.key===" ")&&(Ne.preventDefault(),n(d.id))},transform:`translate(${d.x} ${d.y})`,children:[e.jsxs("title",{children:[d.name,d.pt!==d.name?` · ${d.pt}`:""]}),e.jsx("rect",{className:"map-hitbox",x:-56/2-4,y:-55,width:64,height:61,fill:"transparent"}),e.jsx("ellipse",{cx:"0",cy:"0",rx:"10",ry:"3.8",fill:"#06162e",opacity:"0.44"}),g&&e.jsxs(e.Fragment,{children:[e.jsx("ellipse",{cx:"0",cy:"0",rx:"18",ry:"6.8",fill:"#ffc43d",opacity:"0.34"}),e.jsx("ellipse",{cx:"0",cy:"0",rx:"21",ry:"8",fill:"none",stroke:"#ffe17d",strokeWidth:"2"})]}),e.jsxs("g",{className:"plaque-visual",children:[e.jsx("ellipse",{cx:"0",cy:"-1",rx:"6",ry:"2.4",fill:g?"#d89216":"#6c7d93",stroke:"#1c2a3d",strokeWidth:"1"}),e.jsx("rect",{x:"-3.6",y:-11,width:"7.2",height:8+2.2,rx:"1.8",fill:`url(#${g?c.goldPost:c.post})`,stroke:"#1c2a3d",strokeWidth:"1"}),e.jsxs("g",{filter:`url(#${g?c.activeShadow:c.shadow})`,children:[e.jsx("rect",{className:"route-dot",x:-56/2,y:-51,width:56,height:43,rx:"11",fill:`url(#${g?c.goldFrame:c.silverFrame})`,stroke:g?"#5e3400":"#1b2b40",strokeWidth:"1.3"}),e.jsx("rect",{x:-56/2+3.5,y:-51+3.5,width:56-3.5*2,height:43-3.5*2,rx:"8",fill:`url(#${g?c.activeFace:c.blueFace})`,stroke:"#091d42",strokeWidth:"1"}),e.jsx("rect",{x:-56/2+3.5+1,y:-51+3.5+1,width:56-(3.5+1)*2,height:(43-(3.5+1)*2)*.44,rx:"6.5",fill:`url(#${c.glass})`})]}),e.jsx("text",{x:"0",y:-51+15.5,textAnchor:"middle",fontSize:"9.2",fontWeight:"800",letterSpacing:"0.5",fill:"#ffffff",stroke:"#081a3a",strokeWidth:"2.2",strokeLinejoin:"round",paintOrder:"stroke",children:N[0]}),e.jsx("text",{x:"0",y:-17,textAnchor:"middle",fontSize:"17.5",fontWeight:"900",fill:"#ffffff",stroke:"#081a3a",strokeWidth:"2.6",strokeLinejoin:"round",paintOrder:"stroke",children:N[1]})]}),r&&e.jsx(Pa,{count:r[d.id],x:56/2-2,y:-50})]},d.id);const v=N[0]||"",j=N[1]||"",C=f?48:41,y=f?10:8.5,S=f?14:12,A=f?3.7:3.3,L=f?10.2:8.8,H=f?13:11.1,G=Math.max(v.length*(L*.68),j.length*(H*.69)),E=Math.round(Math.max(f?146:128,C+G+(f?22:18))),P=-y-C,w=P+C/2,k=-E/2+C/2,z=f?16.6:14,re=(-E/2+C+2+(E/2-8))/2,De=ya(-E/2,P,E,C,S),ue=ya(-E/2+A,P+A,E-A*2,C-A*2,Math.max(7,S-A)),Oe=(C-(A+1)*2)*.45;return e.jsxs("g",{className:`map-town ${f?"city-plaque":"poi-plaque"} ${g?"selected":""}`,role:o?void 0:"button",tabIndex:o?void 0:0,"aria-label":r!=null&&r[d.id]?`${d.name} · ${r[d.id]} não capturados`:d.name,"aria-pressed":o?void 0:g,onClick:o?void 0:()=>n(d.id),onKeyDown:te=>{!o&&(te.key==="Enter"||te.key===" ")&&(te.preventDefault(),n(d.id))},transform:`translate(${d.x} ${d.y})`,children:[e.jsxs("title",{children:[d.name,d.pt!==d.name?` · ${d.pt}`:""]}),e.jsx("rect",{className:"map-hitbox",x:-E/2-4,y:P-4,width:E+8,height:C+y+10,fill:"transparent"}),e.jsx("ellipse",{cx:"0",cy:"0",rx:f?14:11.5,ry:f?4.8:4,fill:"#06162e",opacity:"0.44"}),g&&e.jsxs(e.Fragment,{children:[e.jsx("ellipse",{cx:"0",cy:"0",rx:"22",ry:"8",fill:"#ffc43d",opacity:"0.34"}),e.jsx("ellipse",{cx:"0",cy:"0",rx:"26",ry:"9.5",fill:"none",stroke:"#ffe17d",strokeWidth:"2.2"})]}),e.jsxs("g",{className:"plaque-visual",children:[e.jsx("ellipse",{cx:"0",cy:"-1",rx:f?7:6,ry:"2.6",fill:g?"#d89216":"#6c7d93",stroke:"#1c2a3d",strokeWidth:"1"}),e.jsx("rect",{x:f?-4.2:-3.6,y:-y-3,width:f?8.4:7.2,height:y+2.2,rx:"2",fill:`url(#${g?c.goldPost:c.post})`,stroke:"#1c2a3d",strokeWidth:"1"}),e.jsxs("g",{filter:`url(#${g?c.activeShadow:c.shadow})`,children:[e.jsx("path",{className:"city-marker",d:De,fill:`url(#${g?c.goldFrame:c.silverFrame})`,stroke:g?"#5e3400":"#1b2b40",strokeWidth:"1.35"}),e.jsx("path",{d:ue,fill:`url(#${g?c.activeFace:f?c.blueFace:c.poiFace})`,stroke:"#091d42",strokeWidth:"1"}),e.jsx("rect",{x:k,y:P+A+1,width:E/2-k-A-3,height:Oe,rx:"6",fill:`url(#${c.glass})`})]}),e.jsxs("g",{"aria-hidden":"true",children:[e.jsx("circle",{cx:k+.8,cy:w+1.4,r:z+.8,fill:"#051329",opacity:"0.52"}),e.jsx("circle",{cx:k,cy:w,r:z,fill:`url(#${c.pokeWhite})`}),e.jsx("path",{d:`M ${k-z} ${w} A ${z} ${z} 0 0 1 ${k+z} ${w} Z`,fill:`url(#${c.pokeRed})`}),e.jsx("ellipse",{cx:k-z*.34,cy:w-z*.44,rx:z*.33,ry:z*.16,transform:`rotate(-30 ${k-z*.34} ${w-z*.44})`,fill:"#ffffff",opacity:"0.68"}),e.jsx("line",{x1:k-z,y1:w,x2:k+z,y2:w,stroke:"#161f2c",strokeWidth:z*.19}),e.jsx("circle",{cx:k,cy:w,r:z,fill:"none",stroke:"#161f2c",strokeWidth:z*.13}),e.jsx("circle",{cx:k,cy:w,r:z*.35,fill:"#161f2c"}),e.jsx("circle",{cx:k,cy:w,r:z*.22,fill:"#ffffff"}),e.jsx("circle",{cx:k,cy:w,r:z*.12,fill:"none",stroke:"#aebcd0",strokeWidth:"0.7"})]}),j?e.jsxs(e.Fragment,{children:[e.jsx("text",{x:re,y:w-(f?4.2:3.4),textAnchor:"middle",fontSize:L,fontWeight:"800",letterSpacing:"0.45",fill:"#eaf2ff",stroke:"#081a3a",strokeWidth:"2.3",strokeLinejoin:"round",paintOrder:"stroke",children:v}),e.jsx("text",{x:re,y:w+(f?11.2:9.6),textAnchor:"middle",fontSize:H,fontWeight:"900",letterSpacing:"0.35",fill:"#ffffff",stroke:"#081a3a",strokeWidth:"2.6",strokeLinejoin:"round",paintOrder:"stroke",children:j})]}):e.jsx("text",{x:re,y:w+4.5,textAnchor:"middle",fontSize:H,fontWeight:"900",letterSpacing:"0.35",fill:"#ffffff",stroke:"#081a3a",strokeWidth:"2.6",strokeLinejoin:"round",paintOrder:"stroke",children:v})]}),r&&e.jsx(Pa,{count:r[d.id],x:E/2-4,y:P+1})]},d.id)})]})}const xe=[{id:6,name:"Charizard",caption:"O céu é só o começo.",icon:Ue},{id:9,name:"Blastoise",caption:"Força em cada onda.",icon:Ea},{id:3,name:"Venusaur",caption:"A natureza em sua força.",icon:Ma},{id:94,name:"Gengar",caption:"Um mistério nas sombras.",icon:V},{id:149,name:"Dragonite",caption:"Um gigante de coração gentil.",icon:V},{id:144,name:"Articuno",caption:"A beleza das asas de gelo.",icon:V},{id:145,name:"Zapdos",caption:"A energia dos céus.",icon:La},{id:146,name:"Moltres",caption:"Asas que brilham em chamas.",icon:Ue},{id:151,name:"Mew",caption:"Uma descoberta extraordinária.",icon:V},{id:150,name:"Mewtwo",caption:"Poder além do imaginável.",icon:V}];function di({reduced:a,suspended:n}){const[o,i]=x.useState(0),[s,r]=x.useState(!1),[l,u]=x.useState(()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches);x.useEffect(()=>{const p=window.matchMedia("(prefers-reduced-motion: reduce)"),d=()=>u(p.matches);return p.addEventListener("change",d),()=>p.removeEventListener("change",d)},[]);const h=a||l;x.useEffect(()=>{if(s||h||n)return;const p=window.setInterval(()=>{document.hidden||i(d=>(d+1)%xe.length)},8e3);return()=>window.clearInterval(p)},[s,h,n]);const t=xe[o],m=t.icon,c=p=>{r(!0),i(d=>(d+p+xe.length)%xe.length)};return e.jsxs("div",{className:`hero-art${h?" hero-art-reduced":""}`,children:[e.jsx("span",{className:"hero-ring ring-one"}),e.jsx("span",{className:"hero-ring ring-two"}),e.jsx("span",{className:"hero-ring ring-three"}),e.jsx("span",{className:"hero-spark spark-one",children:"✦"}),e.jsx("span",{className:"hero-spark spark-two",children:"✧"}),e.jsx("span",{className:"hero-spark spark-three",children:"+"}),e.jsxs("div",{className:"hero-number","aria-hidden":"true",children:["#",se(t.id)]}),xe.map((p,d)=>e.jsx("img",{className:`hero-pokemon-image${d===o?" is-active":""}`,src:`${J}art/${p.id}.png`,alt:d===o?`Ilustração de ${p.name}`:"","aria-hidden":d!==o},p.id)),e.jsxs("div",{className:"hero-pokemon-tag",children:[e.jsx("span",{className:"fire-medallion",children:e.jsx(m,{size:17})}),e.jsxs("div",{children:[e.jsx("strong",{children:t.name}),e.jsx("span",{children:t.caption})]}),e.jsxs("span",{className:"tag-number",children:["Nº ",se(t.id)]})]}),e.jsxs("div",{className:"hero-carousel-controls",role:"group","aria-label":"Pokémon em destaque",children:[e.jsx("button",{type:"button",onClick:()=>c(-1),"aria-label":"Pokémon em destaque anterior",children:e.jsx(Me,{size:14})}),!h&&e.jsx("button",{type:"button",onClick:()=>r(p=>!p),"aria-label":s?"Retomar rotação dos Pokémon":"Pausar rotação dos Pokémon",children:s?e.jsx(Ln,{size:12}):e.jsx(En,{size:12})}),e.jsx("button",{type:"button",onClick:()=>c(1),"aria-label":"Próximo Pokémon em destaque",children:e.jsx(ke,{size:14})})]})]})}function ci({p:a,favorite:n,caught:o,onFavorite:i,onOpen:s,list:r,still:l}){return e.jsxs("article",{className:`pokemon-card ${r?"list-card":""} card-${a.types[0].toLowerCase()}`,style:{"--poke-color":me[a.types[0]]},children:[e.jsxs("button",{className:"card-open","aria-label":`Ver detalhes de ${a.name}`,onClick:s,children:[e.jsxs("div",{className:"card-top",children:[e.jsxs("span",{className:"dex-number",children:["Nº ",se(a.id)]}),o&&e.jsxs("span",{className:"caught-indicator",children:[e.jsx(be,{size:12})," Capturado"]})]}),e.jsxs("div",{className:"pokemon-stage",children:[e.jsx("div",{className:"stage-orbit"}),e.jsx("img",{src:_a(a.id,l),onError:u=>Ba(u,a.id,l),alt:a.name,loading:"lazy"})]}),e.jsxs("div",{className:"card-bottom",children:[e.jsxs("div",{children:[e.jsx("h3",{children:a.name}),e.jsx("div",{className:"type-row",children:a.types.map(u=>e.jsx(Le,{type:u},u))})]}),e.jsx("span",{className:"card-arrow",children:e.jsx(X,{size:16})})]})]}),e.jsx("button",{className:`favorite-button ${n?"is-favorite":""}`,onClick:i,"aria-label":`${n?"Remover":"Adicionar"} ${a.name} ${n?"dos":"aos"} favoritos`,"aria-pressed":n,children:e.jsx(ye,{size:17,fill:n?"currentColor":"none"})})]})}function mi({caught:a,onOpen:n,navigate:o}){const i=ti(ie.species,$,a,{limit:3});return i.length?e.jsxs("section",{className:"next-targets-card","aria-labelledby":"next-targets-title",children:[e.jsxs("div",{className:"rail-eyebrow",children:[e.jsxs("span",{children:[e.jsx(za,{size:16})," PRÓXIMOS ALVOS"]}),e.jsx("span",{className:"mini-tag",children:"MAIS FÁCEIS"})]}),e.jsx("h3",{id:"next-targets-title",children:"O que capturar agora?"}),e.jsx("p",{children:"Os Pokémon que faltam com a maior chance de encontro registrada."}),e.jsx("ul",{children:i.map(({pokemon:s,encounter:r})=>e.jsx("li",{children:e.jsxs("button",{onClick:()=>n(s.id),"aria-label":`Onde encontrar ${s.name}`,children:[e.jsx(_,{id:s.id,loading:"lazy"}),e.jsxs("span",{children:[e.jsx("strong",{children:s.name}),e.jsxs("small",{children:[r.location," · ",ea(r.chance),r.estimated?" (estimada · Coop)":""]})]}),e.jsx(X,{size:14})]})},s.id))}),e.jsxs("button",{className:"map-open-link",onClick:()=>o("map-pba"),children:["Ver o que falta no mapa ",e.jsx(I,{size:15})]})]}):null}function ui({page:a,favorites:n,caught:o,progress:i,layout:s,setLayout:r,search:l,setSearch:u,type:h,setType:t,generation:m,setGeneration:c,showFilters:p,setShowFilters:d,status:g,setStatus:R,sort:f,setSort:N,list:v,limit:j,setLimit:C,reduced:y,heroSuspended:S,activeChapter:A,navigate:L,setSelected:H,toggleFavorite:G,setChapter:E,setAbout:P,onPokemonLocations:w}){return e.jsxs(e.Fragment,{children:[e.jsxs("section",{className:"hero",children:[e.jsxs("div",{className:"hero-copy",children:[e.jsxs("div",{className:"hero-kicker",children:[e.jsx("span",{})," O SEU GUIA PARA POKÉMON BATTLE ADVANCED"]}),e.jsxs("h1",{children:["Nove gerações.",e.jsx("br",{}),e.jsx("span",{children:"Infinitas aventuras."})]}),e.jsxs("p",{children:["Explore a Pokédex nacional, monte sua equipe",e.jsx("br",{className:"desktop-break"})," e escreva a sua história em Kanto."]}),e.jsxs("div",{className:"hero-actions",children:[e.jsxs("button",{className:"dark-button",onClick:()=>L("guide"),children:["Começar minha jornada ",e.jsx(X,{size:16})]}),e.jsxs("button",{className:"hero-map-link",onClick:()=>L("map"),children:[e.jsx(je,{size:16}),"Explorar o mapa ",e.jsx(I,{size:15})]})]}),e.jsxs("div",{className:"hero-meta",children:[e.jsxs("span",{children:[e.jsx(Q,{size:15}),e.jsx("strong",{children:Te})," Pokémon"]}),e.jsx("i",{}),e.jsxs("span",{children:[e.jsx($a,{size:14}),e.jsx("strong",{children:"8"})," ginásios"]}),e.jsx("i",{}),e.jsxs("span",{children:[e.jsx(Ce,{size:14}),e.jsx("strong",{children:"Uma"})," grande jornada"]})]})]}),e.jsx(di,{reduced:y,suspended:S})]}),e.jsxs("div",{className:"dex-layout",children:[e.jsxs("section",{className:"dex-section",id:"pokemon-list",children:[e.jsxs("div",{className:"section-heading dex-heading",children:[e.jsxs("div",{children:[e.jsx("div",{className:"eyebrow",children:a==="favorites"?"SEUS PARCEIROS PREFERIDOS":"ENCONTRE O SEU PRÓXIMO PARCEIRO"}),e.jsxs("h2",{children:[a==="favorites"?"Meus favoritos":"Pokédex nacional"," ",e.jsxs("span",{children:[a==="favorites"?n.length:$.length," Pokémon"]})]})]}),e.jsxs("div",{className:"view-switch",children:[e.jsx("button",{"aria-label":"Visualizar em grade",className:s==="grid"?"active":"",onClick:()=>r("grid"),children:e.jsx(Mn,{size:16})}),e.jsx("button",{"aria-label":"Visualizar em lista",className:s==="list"?"active":"",onClick:()=>r("list"),children:e.jsx(Fn,{size:17})})]})]}),e.jsx("p",{className:"fine-print",children:"A Pokédex nacional inclui espécies de referência; a disponibilidade fora de Kanto e Coop no jogo não foi confirmada."}),e.jsxs("p",{className:"fine-print",children:["Sprites:"," ",e.jsx("a",{href:"https://pokestats.gg/",target:"_blank",rel:"noreferrer",children:"PokeStats"}),", com imagens alternativas quando essa versão não está disponível."]}),e.jsxs("div",{className:"dex-toolbar",children:[e.jsxs("label",{className:"search-box",children:[e.jsx(Tn,{size:18}),e.jsx("input",{"aria-label":"Buscar Pokémon",placeholder:"Buscar por nome ou número...",value:l,onChange:k=>u(k.target.value)}),l&&e.jsx("button",{"aria-label":"Limpar busca",onClick:()=>u(""),children:e.jsx(ra,{size:14})})]}),e.jsxs("div",{className:"type-select",children:[e.jsx("span",{className:"select-type-dot",style:{background:h==="all"?"#8e938a":me[h]}}),e.jsxs("select",{"aria-label":"Filtrar por tipo",value:h,onChange:k=>t(k.target.value),children:[e.jsx("option",{value:"all",children:"Todos os tipos"}),Object.keys(me).filter(k=>$.some(z=>z.types.includes(k))).map(k=>e.jsx("option",{value:k,children:Ia[k]},k))]})]}),e.jsxs("button",{className:`filter-button ${p||g!=="all"||m!=="all"?"active":""}`,onClick:()=>d(!p),"aria-expanded":p,children:[e.jsx($n,{size:16}),e.jsx("span",{children:"Filtros"}),(g!=="all"||m!=="all")&&e.jsx("i",{})]})]}),p&&e.jsxs("div",{className:"expanded-filters",children:[e.jsxs("label",{children:["Geração",e.jsxs("select",{"aria-label":"Filtrar por geração",value:m,onChange:k=>c(k.target.value),children:[e.jsx("option",{value:"all",children:"Todas as gerações"}),oo.map((k,z)=>e.jsxs("option",{value:String(z+1),children:[z+1,"ª geração · ",k]},k))]})]}),e.jsxs("label",{children:["Status da coleção",e.jsxs("select",{value:g,onChange:k=>R(k.target.value),children:[e.jsx("option",{value:"all",children:"Todos os Pokémon"}),e.jsx("option",{value:"caught",children:"Capturados"}),e.jsx("option",{value:"missing",children:"Não capturados"}),e.jsx("option",{value:"favorites",children:"Favoritos"})]})]}),e.jsxs("button",{className:"text-button",onClick:()=>{u(""),t("all"),R("all"),c("all"),N("number")},children:[e.jsx(Ta,{size:14}),"Limpar filtros"]})]}),e.jsxs("div",{className:"results-line",children:[e.jsxs("span",{children:["Mostrando ",e.jsx("strong",{children:Math.min(j,v.length)})," de ",v.length," Pokémon"," ",g==="caught"&&"capturados"]}),e.jsxs("label",{children:["Ordenar por:"," ",e.jsxs("select",{"aria-label":"Ordenar Pokémon",value:f,onChange:k=>N(k.target.value),children:[e.jsx("option",{value:"number",children:"Nº da Pokédex"}),e.jsx("option",{value:"name",children:"Nome (A–Z)"}),e.jsx("option",{value:"total",children:"Total de atributos"})]})]})]}),v.length?e.jsx("div",{className:`pokemon-grid ${s==="list"?"is-list":""}`,children:v.slice(0,j).map(k=>e.jsx(ci,{still:y,p:k,list:s==="list",favorite:n.includes(k.id),caught:o.includes(k.id),onOpen:()=>H(k.id),onFavorite:()=>G(k.id)},k.id))}):e.jsxs("div",{className:"empty-state",children:[e.jsx(Q,{size:45}),e.jsx("h3",{children:a==="favorites"?"Seus favoritos moram aqui.":"Nenhum Pokémon por aqui."}),e.jsx("p",{children:a==="favorites"?"Toque no coração de um Pokémon para guardá-lo nesta lista.":"Tente outro nome, número ou combinação de filtros."}),e.jsxs("button",{className:"secondary-button",onClick:()=>{u(""),t("all"),R("all"),c("all"),a==="favorites"&&L("pokedex")},children:[a==="favorites"?"Explorar a Pokédex":"Limpar filtros",e.jsx(I,{size:15})]})]}),j<v.length&&e.jsxs("div",{className:"load-more",children:[e.jsxs("button",{className:"secondary-button",onClick:()=>C(k=>k+12),children:["Descobrir mais Pokémon ",e.jsx(Vn,{size:16})]}),e.jsxs("span",{children:[Math.min(j,v.length)," de ",v.length," descobertas à vista"]})]})]}),e.jsxs("aside",{className:"right-rail",children:[e.jsx(mi,{caught:o,onOpen:w,navigate:L}),e.jsxs("section",{className:"journey-card",children:[e.jsxs("div",{className:"rail-eyebrow",children:[e.jsxs("span",{children:[e.jsx(Ce,{size:16})," SUA JORNADA"]}),e.jsx("span",{className:"mini-tag",children:"PASSO A PASSO"})]}),e.jsx("h3",{children:i.length===O.length?"Você chegou longe!":`Todo mestre começa
em algum lugar.`}),e.jsx("p",{children:i.length?`Continue sua aventura: ${A.title.toLowerCase()}.`:"Do primeiro Pokémon à Liga. Um guia para não perder nenhum passo."}),e.jsxs("div",{className:"journey-progress-label",children:[e.jsx("span",{children:"Seu progresso"}),e.jsxs("strong",{children:[Math.round(i.length/O.length*100),"%"]})]}),e.jsx("div",{className:"progress-track",children:e.jsx("i",{style:{width:`${i.length/O.length*100}%`}})}),e.jsxs("div",{className:"journey-next",children:[e.jsx("span",{className:"chapter-number",children:String(A.id).padStart(2,"0")}),e.jsxs("span",{children:[e.jsx("strong",{children:A.title}),e.jsx("small",{children:A.area.split(" → ")[0]})]})]}),e.jsxs("button",{className:"rail-button",onClick:()=>{E(A.id),L("guide")},children:[i.length?"Continuar jornada":"Abrir guia da jornada",e.jsx(I,{size:16})]})]}),e.jsxs("section",{className:"map-preview-card",children:[e.jsx("div",{className:"rail-eyebrow",children:e.jsxs("span",{children:[e.jsx(je,{size:16})," CADA CAMINHO, UMA HISTÓRIA"]})}),e.jsx("h3",{children:"Sua jornada em Kanto."}),e.jsx("p",{children:"Encontre cidades, rotas e o seu próximo destino."}),e.jsxs("button",{className:"mini-map","aria-label":"Abrir mapa interativo de Kanto",onClick:()=>L("map-pba"),children:[e.jsx(li,{compact:!0}),e.jsxs("span",{children:[e.jsx(Fe,{size:11})," KANTO"]})]}),e.jsxs("button",{className:"map-open-link",onClick:()=>L("map-pba"),children:["Explorar mapa interativo ",e.jsx(X,{size:16})]})]}),e.jsxs("section",{className:"tip-card",children:[e.jsx("span",{className:"tip-icon",children:e.jsx(V,{size:18})}),e.jsxs("div",{children:[e.jsx("h4",{children:"Uma ajudinha no começo"}),e.jsx("p",{children:"A vantagem de tipo pode mudar uma batalha. Conheça seu adversário antes do desafio."}),e.jsxs("button",{onClick:()=>L("leaders"),children:["Conhecer os líderes ",e.jsx(I,{size:14})]})]})]}),e.jsxs("div",{className:"data-note",children:[e.jsx(he,{size:17}),e.jsxs("p",{children:["Fontes separadas, dados mais claros.",e.jsx("br",{}),e.jsx("strong",{children:"PBA Wiki e Coop · FR/LG e PokeAPI."}),e.jsxs("button",{onClick:()=>P(!0),children:["Entenda as referências ",e.jsx(X,{size:12})]})]})]})]})]})]})}function pi({progress:a,setProgress:n,chapter:o,setChapter:i,onPokemon:s,onLeaders:r}){const l=O.find(h=>h.id===o)||O[0],u=h=>n(t=>t.includes(h)?t.filter(m=>m!==h):[...t,h]);return e.jsxs("section",{children:[e.jsxs("div",{className:"page-title",children:[e.jsxs("div",{children:[e.jsx("div",{className:"eyebrow",children:"UM PASSO DE CADA VEZ"}),e.jsx("h1",{children:"A sua jornada por Kanto."}),e.jsx("p",{children:"Do primeiro parceiro ao Hall da Fama. Vamos juntos?"})]}),e.jsxs("span",{className:"reference-chip",children:[e.jsx(sa,{size:14})," Roteiro de referência · FR/LG"]})]}),e.jsxs("div",{className:"guide-intro",children:[e.jsxs("div",{children:[e.jsx("span",{className:"round-icon",children:e.jsx($a,{size:20})}),e.jsxs("div",{children:[e.jsx("strong",{children:"Cada conquista conta."}),e.jsx("p",{children:"Marque as etapas concluídas e continue de onde parou."})]})]}),e.jsxs("span",{children:[a.length," de ",O.length," etapas"]}),e.jsx("div",{className:"progress-track",children:e.jsx("i",{style:{width:`${a.length/O.length*100}%`}})})]}),e.jsxs("div",{className:"guide-layout",children:[e.jsx("aside",{className:"chapter-list",children:O.map(h=>e.jsxs("button",{className:`${o===h.id?"active":""} ${a.includes(h.id)?"completed":""}`,onClick:()=>i(h.id),children:[e.jsx("span",{className:"chapter-number",children:a.includes(h.id)?e.jsx(be,{size:15}):String(h.id).padStart(2,"0")}),e.jsxs("span",{children:[e.jsx("strong",{children:h.title}),e.jsx("small",{children:h.tag})]}),e.jsx(ke,{size:14})]},h.id))}),e.jsxs("article",{className:"chapter-content",children:[e.jsxs("div",{className:"chapter-art",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"eyebrow",children:["ETAPA ",se(l.id)," · ",l.tag.toUpperCase()]}),e.jsx("h2",{children:l.title}),e.jsxs("p",{children:[e.jsx(Fe,{size:14}),l.area]})]}),e.jsx("img",{className:"chapter-trainer",src:`${J}trainers/${l.trainer}.png`,alt:l.trainer.replaceAll("_"," ")}),e.jsx(_,{className:"chapter-pokemon",id:l.pokemon,alt:T[l.pokemon].name})]}),e.jsxs("div",{className:"chapter-body",children:[e.jsx("h3",{children:"O que fazer nesta etapa"}),e.jsx("ol",{className:"step-list",children:l.steps.map((h,t)=>e.jsxs("li",{children:[e.jsx("span",{children:t+1}),e.jsx("p",{children:h})]},h))}),e.jsxs("div",{className:"beginner-tip",children:[e.jsxs("span",{children:[e.jsx(V,{size:18})," DICA DE TREINADOR"]}),e.jsx("p",{children:l.tip})]}),e.jsxs("div",{className:"chapter-related",children:[e.jsxs("button",{className:"secondary-button",onClick:()=>s(l.pokemon),children:[e.jsx(Q,{size:18})," Conhecer ",T[l.pokemon].name,e.jsx(X,{size:15})]}),e.jsxs("button",{className:"text-button",onClick:r,children:["Ver adversários ",e.jsx(I,{size:15})]})]}),e.jsxs("button",{className:`complete-chapter ${a.includes(o)?"done":""}`,onClick:()=>u(o),children:[e.jsx(ta,{size:18}),a.includes(o)?"Etapa concluída · clique para desfazer":"Marcar etapa como concluída"]}),e.jsxs("div",{className:"chapter-navigation",children:[e.jsxs("button",{disabled:o===1,onClick:()=>i(h=>h-1),children:[e.jsx(Me,{size:16})," Etapa anterior"]}),e.jsxs("button",{disabled:o===O.length,onClick:()=>i(h=>h+1),children:["Próxima etapa ",e.jsx(ke,{size:16})]})]}),e.jsxs("p",{className:"source-note",children:[e.jsx(pe,{size:14}),"Este roteiro segue FireRed/LeafGreen. A ordem de eventos e os requisitos de Battle Advanced precisam ser confirmados na versão que você joga."]})]})]})]})]})}function vi({trainer:a,onPokemon:n}){return e.jsxs("article",{className:"trainer-card",children:[e.jsxs("div",{className:"trainer-overview",children:[e.jsx("div",{className:"trainer-portrait",style:{"--poke-color":me[a.type]},children:e.jsx("img",{src:`${J}trainers/${a.id}.png`,alt:a.name})}),e.jsxs("div",{children:[e.jsx("span",{className:"eyebrow",children:a.badge?`INSÍGNIA ${a.badge.toUpperCase()}`:a.city.toUpperCase()}),e.jsx("h3",{children:a.name}),e.jsx("p",{children:a.badge?a.city:"Liga Pokémon"}),e.jsx(Le,{type:a.type})]}),e.jsxs("span",{className:"trainer-level",children:["Nv. ",a.level]})]}),e.jsx("div",{className:"trainer-team",children:a.team.map(([o,i],s)=>e.jsxs("button",{onClick:()=>n(o),title:`Ver ${T[o].name}`,children:[e.jsx(_,{id:o,alt:T[o].name}),e.jsx("strong",{children:T[o].name}),e.jsxs("small",{children:["Nv. ",i]})]},`${o}-${s}`))}),e.jsxs("div",{className:"trainer-tip",children:[e.jsx(V,{size:17}),e.jsx("p",{children:a.tip})]}),a.id==="champion_rival"&&e.jsx("p",{className:"fine-print",children:"Acima: três membros fixos. A equipe completa depende da escolha do inicial."})]})}function hi({onPokemon:a,onGuideChapter:n}){const[o,i]=x.useState("gyms");return e.jsxs("section",{children:[e.jsxs("div",{className:"page-title",children:[e.jsxs("div",{children:[e.jsx("div",{className:"eyebrow",children:"CONHEÇA O PRÓXIMO DESAFIO"}),e.jsx("h1",{children:"Prepare-se para a batalha."}),e.jsx("p",{children:"Equipes, vantagens e dicas para os encontros que marcam a jornada."})]}),e.jsxs("span",{className:"reference-chip",children:[e.jsx(he,{size:14})," Equipes originais · FR/LG"]})]}),e.jsxs("div",{className:"leaders-banner",children:[e.jsx(In,{size:29}),e.jsxs("div",{children:[e.jsx("h3",{children:"Não é só sobre força. É sobre estratégia."}),e.jsx("p",{children:"Explore os tipos do adversário, equilibre sua equipe e leve itens de cura."})]}),e.jsx(_,{id:25,alt:T[25].name})]}),e.jsxs("div",{className:"leader-tabs",children:[e.jsxs("button",{className:o==="gyms"?"active":"",onClick:()=>i("gyms"),children:["Líderes de ginásio ",e.jsx("span",{children:"8"})]}),e.jsxs("button",{className:o==="elite"?"active":"",onClick:()=>i("elite"),children:["Liga Pokémon ",e.jsx("span",{children:"5"})]}),e.jsx("button",{className:o==="rivals"?"active":"",onClick:()=>i("rivals"),children:"Rival e Equipe Rocket"})]}),o==="rivals"?e.jsxs("div",{className:"rival-grid",children:[e.jsxs("article",{className:"story-card",children:[e.jsx("img",{src:`${J}trainers/rival_early.png`,alt:"Blue, seu rival"}),e.jsx("h2",{children:"Blue, seu rival"}),e.jsx("p",{children:"Escolhe o inicial com vantagem sobre o seu. Os encontros importantes acontecem no laboratório, na Rota 22, em Cerulean, no S.S. Anne, na Pokémon Tower, na Silph Co. e antes da Liga."}),e.jsx("h4",{children:"Seu inicial → inicial do rival"}),e.jsx("div",{className:"rival-starters",children:[[1,4],[4,7],[7,1]].map(([s,r])=>e.jsxs("div",{children:[e.jsxs("button",{onClick:()=>a(s),children:[e.jsx(_,{id:s,alt:T[s].name}),T[s].name]}),e.jsx(I,{size:15}),e.jsxs("button",{onClick:()=>a(r),children:[e.jsx(_,{id:r,alt:T[r].name}),T[r].name]})]},s))}),e.jsx("p",{className:"info-note",children:"A equipe muda durante a história. As imagens mostram os iniciais; nas fases seguintes eles evoluem."})]}),e.jsxs("article",{className:"story-card",children:[e.jsx("img",{src:`${J}trainers/giovanni.png`,alt:"Giovanni"}),e.jsx("h2",{children:"Giovanni e a Equipe Rocket"}),e.jsx("p",{children:"Os confrontos principais com Giovanni acontecem no Rocket Hideout de Celadon, na Silph Co. e no ginásio de Viridian."}),e.jsx("div",{className:"story-pokemon",children:[95,111,31,34].map(s=>e.jsxs("button",{onClick:()=>a(s),children:[e.jsx(_,{id:s,alt:T[s].name}),e.jsx("span",{children:T[s].name})]},s))}),e.jsxs("div",{className:"beginner-tip",children:[e.jsxs("span",{children:[e.jsx(V,{size:16})," PLANEJE SUA EQUIPE"]}),e.jsx("p",{children:"Água e Planta ajudam contra a base de Pedra e Terra de Giovanni. Na Silph Co., cuidado também com Kangaskhan. Veja o último ginásio na aba de líderes."})]}),e.jsxs("button",{className:"secondary-button",onClick:()=>n(8),children:["Ver a etapa da Silph Co.",e.jsx(I,{size:16})]})]})]}):e.jsx("div",{className:"trainers-grid",children:(o==="gyms"?Yn:Xn).map(s=>e.jsx(vi,{trainer:s,onPokemon:a},s.id))}),e.jsxs("p",{className:"source-note",children:[e.jsx(pe,{size:14}),"Referência: primeiras batalhas de FireRed/LeafGreen, sem rematches. Battle Advanced possui combate e balanceamento próprios; equipes e níveis precisam de confirmação."]})]})}const Ni=x.lazy(()=>F(()=>import("./WorldMap-BO3I3ycN.js"),__vite__mapDeps([7,1,8,3]))),gi=x.lazy(()=>F(()=>import("./OfficialMapPage-BD7dOjwo.js"),__vite__mapDeps([9,1,3,10]))),fi=x.lazy(()=>F(()=>import("./ShinyHuntsPage-C_30nG38.js"),__vite__mapDeps([11,1,10,3]))),xi=x.lazy(()=>F(()=>import("./FeebasPage-isS4ouxT.js"),__vite__mapDeps([12,1,3,13]))),bi=x.lazy(()=>F(()=>import("./BreedingSimulator-CjbMc6r_.js"),__vite__mapDeps([14,1,3,15])).then(a=>({default:a.BreedingSimulatorPage}))),ji=x.lazy(()=>F(()=>import("./ReferenceCatalogues-lGxutRmh.js"),__vite__mapDeps([16,1,2,3,17])).then(a=>({default:a.MovesPage}))),ki=x.lazy(()=>F(()=>import("./ReferenceCatalogues-lGxutRmh.js"),__vite__mapDeps([16,1,2,3,17])).then(a=>({default:a.ItemsPage}))),Ri=x.lazy(()=>F(()=>import("./TeamBuilderPage-BpwQoy-Y.js"),__vite__mapDeps([18,1,3,6,2,4]))),Ci=()=>Promise.all([F(()=>import("./OfficialMapPage-BD7dOjwo.js"),__vite__mapDeps([9,1,3,10])),F(()=>import("./BreedingSimulator-CjbMc6r_.js"),__vite__mapDeps([14,1,3,15])),F(()=>import("./ReferenceCatalogues-lGxutRmh.js"),__vite__mapDeps([16,1,2,3,17])),F(()=>import("./TeamBuilderPage-BpwQoy-Y.js"),__vite__mapDeps([18,1,3,6,2,4])),F(()=>import("./BattleToolsPage-BCDZJB0g.js"),__vite__mapDeps([19,1,10,3,2,4])),F(()=>import("./QuizPage-C-iUt7Iq.js"),__vite__mapDeps([20,1,3])),F(()=>import("./TrainerPage-C9DsYygH.js"),__vite__mapDeps([21,1,10,3,8]))]).catch(()=>{}),yi=x.lazy(()=>F(()=>import("./BattleToolsPage-BCDZJB0g.js"),__vite__mapDeps([19,1,10,3,2,4]))),Si=x.lazy(()=>F(()=>import("./QuizPage-C-iUt7Iq.js"),__vite__mapDeps([20,1,3]))),Pi=x.lazy(()=>F(()=>import("./TrainerPage-C9DsYygH.js"),__vite__mapDeps([21,1,10,3,8]))),Ai=["pokedex","map","map-pba","guide","leaders","team","tools","moves","items","breeding","shiny","feebas","quiz","trainer","favorites"];function wi(){return e.jsxs("div",{className:"page-loading",role:"status",children:[e.jsx(Q,{size:34,className:"spin"}),e.jsx("span",{children:"Carregando…"})]})}function zi(){const a=()=>{const b=window.location.hash.slice(1);return Ai.includes(b)?b:"pokedex"},[n,o]=x.useState(a),[i,s]=x.useState(!1),[r,l]=x.useState(""),[u,h]=x.useState("all"),[t,m]=x.useState("all"),[c,p]=x.useState("all"),[d,g]=x.useState("number"),[R,f]=x.useState(12),[N,v]=x.useState("grid"),[j,C]=x.useState(!1),[y,S]=x.useState(null),[A,L]=x.useState("about"),[H,G]=x.useState(!1),[E,P]=x.useState(!1),[w,k]=x.useState(!1),[z,re]=x.useState(""),[De,ue]=x.useState(1),[Oe,te]=x.useState(()=>!navigator.onLine),[ca,Ge]=W("pokeatlas-trainer-name",Oa),[ma,qe]=W("pokeatlas-trainer-avatar",Ga),[Ne,ua]=x.useState(()=>!lo()),ee=la(ca,ma),[q,pa]=W("pokeatlas-caught",[],Se),[ae,va]=W("pokeatlas-favorites",[],Se),[ge,ha]=W("pokeatlas-progress",[]),[Y,_e]=W("pokeatlas-dark",window.matchMedia("(prefers-color-scheme: dark)").matches),[fe,sn]=W("pokeatlas-still",window.matchMedia("(prefers-reduced-motion: reduce)").matches),[ne,rn]=W("pokeatlas-team",[],Xe),[Na,tn]=W("pokeatlas-quiz-best",0),[ln,dn]=W("pokeatlas-nuzlocke",{startedAt:null,encounters:{}}),He=b=>rn(Xe(b)),cn=b=>{ne.includes(b)?(He(ne.filter(M=>M!==b)),le(`${T[b].name} saiu da equipe.`)):ne.length<we&&(He([...ne,b]),le(`${T[b].name} entrou na equipe!`))},le=b=>re(b),B=b=>{o(b),window.location.hash=b,s(!1),window.scrollTo({top:0,behavior:"smooth"})};x.useEffect(()=>{(window.requestIdleCallback||(M=>setTimeout(M,1500)))(Ci,{timeout:4e3})},[]),x.useEffect(()=>{const b=()=>te(!1),M=()=>te(!0);return window.addEventListener("online",b),window.addEventListener("offline",M),()=>{window.removeEventListener("online",b),window.removeEventListener("offline",M)}},[]),x.useEffect(()=>{const b=()=>o(a());return window.addEventListener("hashchange",b),()=>window.removeEventListener("hashchange",b)},[]),x.useEffect(()=>{var b;document.documentElement.dataset.theme=Y?"dark":"light",(b=document.querySelector('meta[name="theme-color"]'))==null||b.setAttribute("content",Y?"#141e1d":"#f8f9f6"),document.documentElement.classList.toggle("still-pokemon",fe)},[Y,fe]),x.useEffect(()=>{f(12)},[r,u,t,c,d,n]),x.useEffect(()=>{if(!z)return;const b=setTimeout(()=>re(""),2800);return()=>clearTimeout(b)},[z]);const ga=b=>va(M=>M.includes(b)?M.filter(Z=>Z!==b):[...M,b]),mn=b=>{pa(M=>M.includes(b)?M.filter(Z=>Z!==b):[...M,b]),le(q.includes(b)?"Captura removida do seu registro.":`${T[b].name} registrado. Mais um para a coleção!`)},un=to($,{search:r,type:u,generation:c,status:n==="favorites"?"favorites":t,caught:q,favorites:ae,sort:d}),pn=O.find(b=>!ge.includes(b.id))||O[O.length-1],vn=[["EXPLORAR",[["pokedex","Pokédex",sa],["map","Mapa de encontros",je],["guide","Guia da jornada",Ce]]],["BATALHA",[["leaders","Líderes e adversários",he],["team","Montador de equipe",Fa],["tools","Ferramentas de batalha",On]]],["REFERÊNCIA",[["moves","Golpes",Aa],["items","Itens",Gn],["breeding","PokeCriação",wa],["shiny","Caça Shiny",ye],["feebas","Pontos de Feebas",je]]],["VOCÊ",[["quiz","Quem é esse Pokémon?",qn],["trainer","Meu treinador",_n],["favorites","Meus favoritos",ye]]]],Re=n==="map-pba"?"map":n,hn={pokedex:"Pokédex",map:"Mapa de encontros",guide:"Guia da jornada",leaders:"Líderes e adversários",team:"Montador de equipe",tools:"Ferramentas de batalha",favorites:"Meus favoritos",moves:"Golpes",items:"Itens",breeding:"PokeCriação",shiny:"Caça Shiny",feebas:"Pontos de Feebas",quiz:"Quem é esse Pokémon?",trainer:"Meu treinador"}[Re],fa=b=>{L("locations"),S(b)},Nn=b=>{co(),ua(!1),b?B(b):window.scrollTo({top:0,behavior:"smooth"})};return Ne?e.jsx(vo,{profile:ee,dark:Y,onToggleDark:()=>_e(!Y),onSaveProfile:(b,M)=>{Ge(b),qe(M)},onComplete:Nn}):e.jsxs("div",{className:"app",children:[e.jsxs("aside",{className:`sidebar ${i?"mobile-open":""}`,children:[e.jsxs("a",{className:"brand",href:"#pokedex",onClick:b=>{b.preventDefault(),B("pokedex")},children:[e.jsx("span",{className:"brand-mark",children:e.jsx(Q,{size:30})}),e.jsxs("span",{children:["Poké",e.jsx("span",{className:"brand-light",children:"Atlas"}),e.jsx("small",{children:"BATTLE ADVANCED"})]})]}),e.jsx("div",{className:"sidebar-caption",children:"SEU COMPANHEIRO DE JORNADA"}),e.jsx("nav",{children:vn.map(([b,M])=>e.jsxs("div",{className:"nav-group",role:"group","aria-label":b,children:[e.jsx("span",{className:"nav-group-label",children:b}),M.map(([Z,gn,fn])=>e.jsxs("button",{className:Re===Z?"nav-link active":"nav-link",onClick:()=>B(Z),"aria-current":Re===Z?"page":void 0,children:[e.jsx(fn,{size:19}),e.jsx("span",{children:gn}),Z==="pokedex"?e.jsx("span",{className:"nav-count",children:$.length}):Z==="favorites"&&ae.length>0?e.jsx("span",{className:"nav-count",children:ae.length}):null]},Z))]},b))}),e.jsxs("div",{className:"sidebar-progress",children:[e.jsxs("div",{className:"collection-icon",children:[e.jsx(Q,{size:23}),e.jsx("span",{className:"tiny-stars",children:"✦"})]}),e.jsx("h3",{children:"Sua coleção, sua história."}),e.jsx("p",{children:"Cada Pokémon é uma nova descoberta."}),e.jsxs("div",{className:"collection-label",children:[e.jsx("span",{children:"Pokémon capturados"}),e.jsxs("strong",{children:[q.length,e.jsxs("small",{children:[" / ",$.length]})]})]}),e.jsx("div",{className:"progress-track",children:e.jsx("i",{style:{width:`${q.length/$.length*100}%`}})}),e.jsxs("button",{onClick:()=>{m("caught"),B("pokedex"),setTimeout(()=>{var b;return(b=document.querySelector("#pokemon-list"))==null?void 0:b.scrollIntoView({behavior:"smooth"})},80)},children:["Ver minha coleção ",e.jsx(I,{size:14})]})]}),e.jsxs("div",{className:"sidebar-bottom",children:[e.jsxs("button",{onClick:()=>G(!0),children:[e.jsx(Hn,{size:17}),"Preferências"]}),e.jsxs("button",{onClick:()=>k(!0),children:[e.jsx(pe,{size:17}),"Sobre o projeto ",e.jsx(X,{size:14})]}),e.jsxs("div",{className:"sidebar-footer",children:[e.jsx("span",{className:"live-dot"})," Criado por"," ",e.jsx("a",{href:"https://github.com/FilipeGoulart-dev",target:"_blank",rel:"noreferrer",children:"Filipe Goulart"}),e.jsx("small",{children:"Projeto de fã · Não oficial"})]})]})]}),i&&e.jsx("button",{className:"mobile-scrim","aria-label":"Fechar menu",onClick:()=>s(!1)}),e.jsxs("div",{className:"app-body",children:[e.jsxs("header",{className:"topbar",children:[e.jsxs("div",{className:"breadcrumb",children:[e.jsx("button",{className:"icon-button mobile-toggle",onClick:()=>s(!i),"aria-label":"Abrir menu",children:e.jsx(Bn,{size:21})}),e.jsx("span",{children:"Seu PokéAtlas"}),e.jsx(ke,{size:13}),e.jsx("strong",{children:hn})]}),e.jsxs("div",{className:"topbar-right",children:[Oe?e.jsxs("span",{className:"edition-label offline-label",role:"status",children:[e.jsx(Zn,{size:13})," Modo offline"]}):e.jsxs("span",{className:"edition-label",children:[e.jsx("span",{className:"live-dot"})," Pokédex nacional"]}),e.jsx("button",{className:"icon-button theme-toggle",onClick:()=>_e(!Y),"aria-label":Y?"Ativar tema claro":"Ativar tema escuro",children:Y?e.jsx(ia,{size:18}):e.jsx(Ee,{size:18})}),e.jsxs("button",{className:"trainer-profile-button",onClick:()=>P(!0),"aria-label":`Personalizar treinador: ${ee.name}`,title:"Personalizar nome e avatar",children:[e.jsx("span",{className:"profile-avatar",children:e.jsx("img",{src:ce(ee.avatar),alt:`Avatar: ${ee.avatar.name}`})}),e.jsxs("span",{className:"profile-text",children:[e.jsxs("strong",{children:["Olá, ",ee.name,"!"]}),e.jsxs("small",{children:["Editar meu treinador ",e.jsx(Wn,{size:10})]})]})]})]})]}),e.jsxs("main",{className:"main-content",children:[(n==="pokedex"||n==="favorites")&&e.jsx(ui,{page:n,favorites:ae,caught:q,progress:ge,layout:N,setLayout:v,search:r,setSearch:l,type:u,setType:h,generation:c,setGeneration:p,showFilters:j,setShowFilters:C,status:t,setStatus:m,sort:d,setSort:g,list:un,limit:R,setLimit:f,reduced:fe,activeChapter:pn,navigate:B,setSelected:S,toggleFavorite:ga,setChapter:ue,setAbout:k,onPokemonLocations:fa,heroSuspended:!!y||H||w||E}),e.jsxs(x.Suspense,{fallback:e.jsx(wi,{}),children:[n==="moves"&&e.jsx(ji,{onPokemon:S}),n==="items"&&e.jsx(ki,{}),n==="breeding"&&e.jsx(bi,{onPokemon:S}),Re==="map"&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"team-tabs",role:"tablist","aria-label":"Fonte dos encontros",children:[["map","Jogos oficiais"],["map-pba","Battle Advanced e Coop"]].map(([b,M])=>e.jsx("button",{role:"tab","aria-selected":n===b,className:n===b?"active":"",onClick:()=>B(b),children:M},b))}),n==="map"?e.jsx(gi,{onPokemon:S}):e.jsx(Ni,{caught:q,onPokemon:fa,onGuide:b=>{ue(b),B("guide")}})]}),n==="shiny"&&e.jsx(fi,{}),n==="feebas"&&e.jsx(xi,{}),n==="guide"&&e.jsx(pi,{progress:ge,setProgress:ha,chapter:De,setChapter:ue,onPokemon:S,onLeaders:()=>B("leaders")}),n==="leaders"&&e.jsx(hi,{onPokemon:S,onGuideChapter:b=>{ue(b),B("guide")}}),n==="team"&&e.jsx(Ri,{team:ne,setTeam:He,caught:q,favorites:ae,onPokemon:S,flash:le}),n==="tools"&&e.jsx(yi,{}),n==="quiz"&&e.jsx(Si,{caught:q,quizBest:Na,setQuizBest:tn,onPokemon:S}),n==="trainer"&&e.jsx(Pi,{profile:ee,caught:q,favorites:ae,progress:ge,team:ne,quizBest:Na,nuzlocke:ln,setNuzlocke:dn,onPokemon:S,onOpenSettings:()=>G(!0)})]}),e.jsxs("footer",{className:"main-footer",children:[e.jsxs("span",{children:[e.jsx(Q,{size:15})," Criado por"," ",e.jsx("a",{href:"https://github.com/FilipeGoulart-dev",target:"_blank",rel:"noreferrer",children:"Filipe Goulart"})," ","· A sua próxima descoberta está logo ali."]}),e.jsxs("span",{children:["Feito por fãs, para treinadores."," ",e.jsxs("span",{className:"build-stamp",title:"Versão carregada no seu navegador",children:["build ","2026-12-12 02:12 UTC"]}),e.jsxs("button",{onClick:()=>k(!0),children:["Sobre & créditos ",e.jsx(X,{size:12})]})]})]})]})]}),y&&e.jsx(Wo,{still:fe,p:T[y],initialTab:A,onClose:()=>{S(null),L("about")},caught:q.includes(y),favorite:ae.includes(y),toggleCaught:()=>mn(y),toggleFavorite:()=>ga(y),onSelect:S,inTeam:ne.includes(y),teamFull:ne.length>=we,onToggleTeam:()=>cn(y),onOpenTeam:()=>{S(null),L("about"),B("team")}},y),E&&e.jsx(Ve,{onClose:()=>P(!1),label:"Personalizar treinador",className:"trainer-profile-modal",children:e.jsx(mo,{profile:ee,onCancel:()=>P(!1),onSave:(b,M)=>{Ge(b),qe(M),P(!1),le("Perfil do treinador atualizado!")}})}),H&&e.jsx(oi,{onClose:()=>G(!1),profile:ee,dark:Y,setDark:_e,reduced:fe,setReduced:sn,caught:q,favorites:ae,progress:ge,onEditProfile:()=>{G(!1),P(!0)},onReplayOnboarding:()=>{G(!1),ua(!0)},onReset:()=>{pa([]),va([]),ha([]),le("Seu progresso foi reiniciado. Uma nova aventura começa!")},flash:le}),w&&e.jsx(ii,{onClose:()=>k(!1)}),z&&e.jsxs("div",{className:"toast",role:"status",children:[e.jsx(ta,{size:19}),z,e.jsx("button",{"aria-label":"Fechar aviso",onClick:()=>re(""),children:e.jsx(ra,{size:15})})]})]})}Dn.createRoot(document.getElementById("root")).render(e.jsx(zi,{}));"serviceWorker"in navigator&&F(async()=>{const{registerSW:a}=await import("./virtual_pwa-register-BrKOmStx.js");return{registerSW:a}},__vite__mapDeps([22,1,3])).then(({registerSW:a})=>a({immediate:!0,onRegisteredSW(n,o){o&&setInterval(()=>o.update().catch(()=>{}),3600*1e3)}}));export{Di as A,J as B,Vi as C,K as D,Fi as E,$e as F,ze as G,oo as H,ao as I,ce as J,li as K,Va as L,we as M,Gi as N,Mi as O,_ as P,Je as S,Le as T,F as _,ea as a,T as b,Da as c,Te as d,Ba as e,on as f,_a as g,Ya as h,ro as i,se as j,so as k,ie as l,_i as m,ve as n,me as o,ja as p,Mo as q,Co as r,qi as s,Ia as t,W as u,Oi as v,U as w,Ti as x,$i as y,Ii as z};
