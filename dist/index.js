'use strict';var react=require('react'),jsxRuntime=require('react/jsx-runtime');typeof document<"u"&&(mn="drc-style-e46adb",document.getElementById(mn)||(Ue=document.createElement("style"),Ue.id=mn,Ue.textContent=`.drc_btn_e46adb {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-family: inherit;
  font-weight: 500;
  border-radius: var(--drc-radius-sm);
  border: 1px solid transparent;
  cursor: pointer;
  transition: background-color 150ms, border-color 150ms, color 150ms, opacity 150ms;
  line-height: 1.25;
  white-space: nowrap;
}

.drc_btn_e46adb:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.drc_sm_e46adb {
  font-size: 0.78rem;
  padding: 4px 10px;
}

.drc_md_e46adb {
  font-size: 0.85rem;
  padding: 7px 14px;
}

.drc_primary_e46adb {
  background-color: var(--drc-accent);
  color: var(--drc-accent-contrast);
}

.drc_primary_e46adb:hover:not(:disabled) {
  filter: brightness(1.06);
}

.drc_secondary_e46adb {
  background-color: var(--drc-surface);
  color: var(--drc-text);
  border-color: var(--drc-border);
}

.drc_secondary_e46adb:hover:not(:disabled) {
  background-color: var(--drc-surface-hover);
}

.drc_ghost_e46adb {
  background-color: transparent;
  color: var(--drc-text-muted);
}

.drc_ghost_e46adb:hover:not(:disabled) {
  background-color: var(--drc-surface-hover);
  color: var(--drc-text);
}

.drc_danger_e46adb {
  background-color: var(--drc-danger);
  color: #ffffff;
}

.drc_danger_e46adb:hover:not(:disabled) {
  filter: brightness(1.06);
}

@media (max-width: 480px) {
  .drc_sm_e46adb {
    font-size: 0.74rem;
    padding: 4px 8px;
    gap: 4px;
  }

  .drc_md_e46adb {
    font-size: 0.82rem;
    padding: 6px 12px;
  }
}

@media (max-width: 360px) {
  .drc_sm_e46adb {
    font-size: 0.72rem;
    padding: 3px 6px;
    gap: 4px;
  }
}
`,document.head.appendChild(Ue)));var mn,Ue,Oe={btn:"drc_btn_e46adb",sm:"drc_sm_e46adb",md:"drc_md_e46adb",primary:"drc_primary_e46adb",secondary:"drc_secondary_e46adb",ghost:"drc_ghost_e46adb",danger:"drc_danger_e46adb"};var I=({children:e,onClick:n,disabled:r,type:t="button",variant:a="ghost",size:c="sm",title:o,ariaLabel:i,className:s,style:l})=>jsxRuntime.jsx("button",{type:t,onClick:n,disabled:r,title:o,"aria-label":i,style:l,className:[Oe.btn,Oe[a],Oe[c],s].filter(Boolean).join(" "),children:e});typeof document<"u"&&(pn="drc-style-dd1dc8",document.getElementById(pn)||(qe=document.createElement("style"),qe.id=pn,qe.textContent=`.drc_backdrop_dd1dc8 {
  position: fixed;
  inset: 0;
  z-index: 100;
  background-color: rgba(15, 23, 42, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.drc_dialog_dd1dc8 {
  width: 100%;
  max-width: 400px;
  box-sizing: border-box;
  background-color: var(--drc-surface);
  color: var(--drc-text);
  border-radius: var(--drc-radius);
  border: 1px solid var(--drc-border);
  padding: 20px;
  box-shadow: var(--drc-shadow);
}

.drc_title_dd1dc8 {
  margin: 0 0 8px;
  font-size: 1rem;
  font-weight: 700;
}

.drc_description_dd1dc8 {
  margin: 0 0 16px;
  font-size: 0.875rem;
  color: var(--drc-text-muted);
}

.drc_actions_dd1dc8 {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
}

@media (max-width: 480px) {
  .drc_backdrop_dd1dc8 {
    padding: 12px;
  }

  .drc_dialog_dd1dc8 {
    padding: 16px;
  }
}

@media (max-width: 360px) {
  .drc_actions_dd1dc8 {
    flex-direction: column-reverse;
    align-items: stretch;
  }
}
`,document.head.appendChild(qe)));var pn,qe,Ce={backdrop:"drc_backdrop_dd1dc8",dialog:"drc_dialog_dd1dc8",title:"drc_title_dd1dc8",description:"drc_description_dd1dc8",actions:"drc_actions_dd1dc8"};var Jn=({open:e,title:n,description:r,confirmLabel:t,cancelLabel:a,onConfirm:c,onCancel:o})=>(react.useEffect(()=>{if(!e)return;let i=s=>{s.key==="Escape"&&o();};return document.addEventListener("keydown",i),()=>document.removeEventListener("keydown",i)},[e,o]),e?jsxRuntime.jsx("div",{className:Ce.backdrop,role:"dialog","aria-modal":"true",onClick:o,children:jsxRuntime.jsxs("div",{className:Ce.dialog,onClick:i=>i.stopPropagation(),children:[jsxRuntime.jsx("h3",{className:Ce.title,children:n}),jsxRuntime.jsx("p",{className:Ce.description,children:r}),jsxRuntime.jsxs("div",{className:Ce.actions,children:[jsxRuntime.jsx(I,{variant:"secondary",size:"sm",onClick:o,children:a}),jsxRuntime.jsx(I,{variant:"danger",size:"sm",onClick:c,children:t})]})]})}):null);var et=({size:e=14})=>jsxRuntime.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[jsxRuntime.jsx("polyline",{points:"9 17 4 12 9 7"}),jsxRuntime.jsx("path",{d:"M20 18v-2a4 4 0 0 0-4-4H4"})]}),nt=({size:e=14})=>jsxRuntime.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[jsxRuntime.jsx("path",{d:"M12 20h9"}),jsxRuntime.jsx("path",{d:"M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"})]}),tt=({size:e=14})=>jsxRuntime.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[jsxRuntime.jsx("polyline",{points:"3 6 5 6 21 6"}),jsxRuntime.jsx("path",{d:"M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"}),jsxRuntime.jsx("path",{d:"M10 11v6"}),jsxRuntime.jsx("path",{d:"M14 11v6"})]}),He=({size:e=14})=>jsxRuntime.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[jsxRuntime.jsx("path",{d:"M12 17v5"}),jsxRuntime.jsx("path",{d:"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"})]}),rt=({size:e=14})=>jsxRuntime.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[jsxRuntime.jsx("path",{d:"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"}),jsxRuntime.jsx("line",{x1:"4",y1:"22",x2:"4",y2:"15"})]}),$e=({size:e=15})=>jsxRuntime.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[jsxRuntime.jsx("circle",{cx:"12",cy:"12",r:"10"}),jsxRuntime.jsx("path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}),jsxRuntime.jsx("line",{x1:"9",y1:"9",x2:"9.01",y2:"9"}),jsxRuntime.jsx("line",{x1:"15",y1:"9",x2:"15.01",y2:"9"})]}),ot=({size:e=14})=>jsxRuntime.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[jsxRuntime.jsx("line",{x1:"22",y1:"2",x2:"11",y2:"13"}),jsxRuntime.jsx("polygon",{points:"22 2 15 22 11 13 2 9 22 2"})]}),Ve=({size:e=14})=>jsxRuntime.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[jsxRuntime.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),jsxRuntime.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]}),at=({size:e=14})=>jsxRuntime.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[jsxRuntime.jsx("circle",{cx:"11",cy:"11",r:"8"}),jsxRuntime.jsx("line",{x1:"21",y1:"21",x2:"16.65",y2:"16.65"})]}),it=({size:e=14})=>jsxRuntime.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:jsxRuntime.jsx("polyline",{points:"6 9 12 15 18 9"})}),dt=({size:e=14})=>jsxRuntime.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:jsxRuntime.jsx("polyline",{points:"18 15 12 9 6 15"})}),st=({size:e=24})=>jsxRuntime.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.6,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:jsxRuntime.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})});var un={enableNesting:true,maxDepth:1/0,indentSize:28,showAvatars:true,avatarShape:"circle",showThreadLines:true,collapsible:true,defaultExpanded:true,enableReactions:true,quickReactions:["\u{1F44D}","\u2764\uFE0F","\u{1F525}","\u{1F389}","\u{1F680}","\u{1F440}"],enableEmojiPicker:true,softDeleteHandling:"placeholder",composerPosition:"top",showSortControl:true,sortBy:"newest",minContentLength:1,maxContentLength:5e3,autoFocusOnReply:true,enableMentions:false,linkifyUrls:true,enableBasicFormatting:false,showSearchControl:false,optimistic:false};var fn={title:"Comments",writeCommentPlaceholder:"Write a thoughtful comment...",writeReplyPlaceholder:"Write a reply...",postButton:"Comment",replyButton:"Reply",cancelButton:"Cancel",saveButton:"Save changes",editAction:"Edit",deleteAction:"Delete",replyAction:"Reply",pinAction:"Pin to top",unpinAction:"Unpin",reportAction:"Report",editedTag:"edited",pinnedTag:"Pinned",deletedMessage:"This comment has been deleted.",loadMoreReplies:"Load more replies",loadMoreComments:"Load more comments",loadingMore:"Loading...",hideReplies:"Hide replies",viewReplies:e=>e===1?"1 reply":`${e} replies`,noComments:"No comments yet. Start the conversation!",searchPlaceholder:"Search comments...",noSearchResults:"No comments match your search.",sortNewest:"Newest first",sortOldest:"Oldest first",sortPopular:"Most upvoted",confirmDeleteTitle:"Delete Comment",confirmDeleteBody:"Are you sure you want to delete this comment? This action cannot be undone.",validationRequired:"Comment cannot be empty.",validationMinLength:e=>`Comment must be at least ${e} characters.`,validationMaxLength:e=>`Comment cannot exceed ${e} characters.`};function hn(e){if(!e)return "";let n=e instanceof Date?e:new Date(e);if(isNaN(n.getTime()))return String(e);let r=new Date,t=Math.floor((r.getTime()-n.getTime())/1e3);if(t<30)return "Just now";if(t<60)return `${t}s ago`;let a=Math.floor(t/60);if(a<60)return `${a}m ago`;let c=Math.floor(a/60);if(c<24)return `${c}h ago`;let o=Math.floor(c/24);return o===1?"Yesterday":o<7?`${o}d ago`:o<30?`${Math.floor(o/7)}w ago`:n.toLocaleDateString(void 0,{month:"short",day:"numeric",year:n.getFullYear()!==r.getFullYear()?"numeric":void 0})}function ct(e,n,r){e.depth=Math.min(n,r),e.replies&&e.replies.length>0&&e.replies.forEach(t=>ct(t,e.depth+1,r));}function Be(e,n=1/0){let r=new Map,t=new Map,a=[];e.forEach(o=>{r.set(o.id,{...o,replies:o.replies?o.replies.map(i=>({...i})):[],depth:0});});let c=(o,i)=>{if(o===i)return  true;let s=new Set([i]),l=o;for(;l;){if(s.has(l))return  true;s.add(l),l=t.get(l);}return  false};return r.forEach(o=>{if(o.parentId&&r.has(o.parentId)&&!c(o.parentId,o.id)){let i=r.get(o.parentId);i.replies||(i.replies=[]),t.set(o.id,o.parentId),i.replies.push(o);}else t.set(o.id,null),a.push(o);}),a.forEach(o=>ct(o,0,n)),a}function Pt(e){let n=[];function r(t){t.forEach(a=>{n.push(a),a.replies&&a.replies.length>0&&r(a.replies);});}return r(e),n}function ie(e,n){for(let r of e){if(r.id===n)return r;if(r.replies&&r.replies.length>0){let t=ie(r.replies,n);if(t)return t}}return null}function gn(e,n,r=null,t=1/0){if(!r)return [{...n,parentId:null,depth:0},...e];let a=false,c=i=>i.map(s=>s.id===r?(a=true,{...s,replies:[...s.replies||[],{...n,depth:Math.min(s.depth+1,t)}]}):s.replies&&s.replies.length>0?{...s,replies:c(s.replies)}:s),o=c(e);return a?o:[{...n,parentId:null,depth:0},...e]}function fe(e,n,r){return e.map(t=>t.id===n?r(t):t.replies&&t.replies.length>0?{...t,replies:fe(t.replies,n,r)}:t)}function Qe(e,n,r=true){return r?fe(e,n,t=>({...t,deletedAt:new Date,content:""})):e.filter(t=>t.id!==n).map(t=>t.replies&&t.replies.length>0?{...t,replies:Qe(t.replies,n,false)}:t)}function yn(e,n,r=[]){for(let t of e){if(t.id===n)return r;if(t.replies&&t.replies.length>0){let a=yn(t.replies,n,[...r,t.id]);if(a)return a}}return null}var lt=react.createContext(null);function xn({children:e,comments:n,currentUser:r,config:t,permissions:a={},labels:c,styles:o={},classes:i={},renderers:s={},formatDate:l=hn,sortBy:d,onSortChange:m,searchQuery:u,onSearchChange:E,highlightedCommentId:w,hasMore:L,isLoadingMore:k,onLoadMore:P,onLoadReplies:_,mentionUsers:F,onSearchMentions:q,onMentionClick:K,onSubmitComment:v,onEditComment:x,onDeleteComment:h,onReactComment:C,onPinComment:T,onReportComment:R}){let S=react.useMemo(()=>({...un,...t}),[t]),A=react.useMemo(()=>({...fn,...c}),[c]),[Q,$]=react.useState(d||S.sortBy),V=d||Q,Y=react.useCallback(f=>{$(f),m?.(f);},[m]),[ce,X]=react.useState(""),te=u!==void 0?u:ce,Z=react.useCallback(f=>{X(f),E?.(f);},[E]),[ue,ve]=react.useState(null),[re,Me]=react.useState(null),[H,De]=react.useState(new Set),p=react.useMemo(()=>{let f=new Set;if(!w)return f;let g=yn(n,w);return g&&g.forEach(B=>f.add(B)),f},[w,n]),y=react.useCallback(f=>{De(g=>{let B=new Set(g);return B.has(f)?B.delete(f):B.add(f),B});},[]),W=react.useCallback(f=>{if(!S.collapsible||p.has(f)&&!H.has(f))return  false;let g=H.has(f);return S.defaultExpanded?g:!g},[S.collapsible,S.defaultExpanded,H,p]),le=react.useCallback(async(f,g=null)=>{try{let B=g?ie(n,g)??void 0:void 0;return await v?.({content:f,parentId:g,parentComment:B}),ve(null),!0}catch(B){return console.error("[dot-react-comment-lib] Error submitting comment:",B),false}},[n,v]),me=react.useCallback(async(f,g)=>{try{let B=ie(n,f);return B?(await x?.({id:f,content:g,comment:B}),Me(null),!0):!1}catch(B){return console.error("[dot-react-comment-lib] Error editing comment:",B),false}},[n,x]),Pe=react.useCallback(async f=>{try{let g=ie(n,f);return g?(await h?.({id:f,comment:g}),!0):!1}catch(g){return console.error("[dot-react-comment-lib] Error deleting comment:",g),false}},[n,h]),Fe=react.useCallback(async(f,g)=>{try{let B=ie(n,f);if(!B)return !1;let Tt=B.reactions?.find(Rt=>Rt.emoji===g)?.hasReacted?"remove":"add";return await C?.({id:f,emoji:g,comment:B,action:Tt}),!0}catch(B){return console.error("[dot-react-comment-lib] Error reacting to comment:",B),false}},[n,C]),Se=react.useCallback(async f=>{try{let g=ie(n,f);return g?(await T?.({id:f,isPinned:!g.isPinned,comment:g}),!0):!1}catch(g){return console.error("[dot-react-comment-lib] Error pinning comment:",g),false}},[n,T]),be=react.useCallback(async f=>{try{let g=ie(n,f);return g?(await R?.({id:f,comment:g}),!0):!1}catch(g){return console.error("[dot-react-comment-lib] Error reporting comment:",g),false}},[n,R]),kt=react.useMemo(()=>({comments:n,currentUser:r,config:S,permissions:a,labels:A,styles:o,classes:i,renderers:s,sortBy:V,setSortBy:Y,searchQuery:te,setSearchQuery:Z,highlightedCommentId:w,activeReplyId:ue,setActiveReplyId:ve,activeEditId:re,setActiveEditId:Me,collapsedIds:H,toggleCollapse:y,isCollapsed:W,hasMore:L,isLoadingMore:k,onLoadMore:P,onLoadReplies:_,mentionUsers:F,onSearchMentions:q,onMentionClick:K,handleSubmitComment:le,handleEditComment:me,handleDeleteComment:Pe,handleReactComment:Fe,handlePinComment:Se,handleReportComment:be,formatDate:l}),[n,r,S,a,A,o,i,s,V,Y,te,Z,w,ue,re,H,y,W,L,k,P,_,F,q,K,le,me,Pe,Fe,Se,be,l]);return jsxRuntime.jsx(lt.Provider,{value:kt,children:e})}function U(){let e=react.useContext(lt);if(!e)throw new Error("useCommentContext must be used within a <CommentProvider>");return e}typeof document<"u"&&(vn="drc-style-05776d",document.getElementById(vn)||(Xe=document.createElement("style"),Xe.id=vn,Xe.textContent=`.drc_actions_05776d {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  margin-top: 6px;
}

@media (max-width: 480px) {
  .drc_actions_05776d {
    gap: 2px;
  }
}

@media (max-width: 360px) {
  .drc_actions_05776d {
    gap: 2px;
    margin-top: 4px;
  }
}
`,document.head.appendChild(Xe)));var vn,Xe,mt={actions:"drc_actions_05776d"};function bn({comment:e,canReply:n,canEdit:r,canDelete:t,canPin:a,canReport:c}){let{labels:o,styles:i,classes:s,activeReplyId:l,setActiveReplyId:d,activeEditId:m,setActiveEditId:u,handleDeleteComment:E,handlePinComment:w,handleReportComment:L}=U(),[k,P]=react.useState(false);return e.deletedAt||!n&&!r&&!t&&!a&&!c?null:jsxRuntime.jsxs("div",{className:[mt.actions,s.actions].filter(Boolean).join(" "),style:i.actionsContainer,children:[n&&jsxRuntime.jsxs(I,{variant:"ghost",size:"sm",onClick:()=>d(l===e.id?null:e.id),style:i.replyButton,children:[jsxRuntime.jsx(et,{size:14}),jsxRuntime.jsx("span",{children:o.replyAction})]}),r&&jsxRuntime.jsxs(I,{variant:"ghost",size:"sm",onClick:()=>u(m===e.id?null:e.id),style:i.editButton,children:[jsxRuntime.jsx(nt,{size:14}),jsxRuntime.jsx("span",{children:o.editAction})]}),a&&jsxRuntime.jsxs(I,{variant:"ghost",size:"sm",onClick:()=>w(e.id),style:i.pinButton,children:[jsxRuntime.jsx(He,{size:14}),jsxRuntime.jsx("span",{children:e.isPinned?o.unpinAction:o.pinAction})]}),c&&jsxRuntime.jsxs(I,{variant:"ghost",size:"sm",onClick:()=>L(e.id),children:[jsxRuntime.jsx(rt,{size:14}),jsxRuntime.jsx("span",{children:o.reportAction})]}),t&&jsxRuntime.jsxs(I,{variant:"ghost",size:"sm",onClick:()=>P(true),style:i.deleteButton,children:[jsxRuntime.jsx(tt,{size:14}),jsxRuntime.jsx("span",{children:o.deleteAction})]}),jsxRuntime.jsx(Jn,{open:k,title:o.confirmDeleteTitle,description:o.confirmDeleteBody,confirmLabel:o.deleteAction,cancelLabel:o.cancelButton,onCancel:()=>P(false),onConfirm:()=>{P(false),E(e.id);}})]})}function Cn(e){if(!e)return "?";let n=e.trim().split(/\s+/);return n.length===1?n[0].substring(0,2).toUpperCase():(n[0][0]+n[n.length-1][0]).toUpperCase()}function _n(e){if(!e)return "#64748b";let n=0;for(let t=0;t<e.length;t++)n=e.charCodeAt(t)+((n<<5)-n);return `hsl(${Math.abs(n)%360}, 65%, 45%)`}typeof document<"u"&&(wn="drc-style-c2eb6a",document.getElementById(wn)||(Ze=document.createElement("style"),Ze.id=wn,Ze.textContent=`.drc_avatar_c2eb6a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
  font-weight: 700;
  font-size: 0.78rem;
  color: #ffffff;
  user-select: none;
}

.drc_avatarImage_c2eb6a {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.drc_circle_c2eb6a {
  border-radius: 9999px;
}

.drc_rounded_c2eb6a {
  border-radius: 8px;
}

.drc_square_c2eb6a {
  border-radius: 2px;
}

@media (max-width: 480px) {
  .drc_avatar_c2eb6a {
    max-width: 28px;
    max-height: 28px;
    font-size: 0.7rem;
  }
}

@media (max-width: 360px) {
  .drc_avatar_c2eb6a {
    max-width: 24px;
    max-height: 24px;
    font-size: 0.65rem;
  }
}
`,document.head.appendChild(Ze)));var wn,Ze,Le={avatar:"drc_avatar_c2eb6a",avatarImage:"drc_avatarImage_c2eb6a",circle:"drc_circle_c2eb6a",rounded:"drc_rounded_c2eb6a",square:"drc_square_c2eb6a"};function he({author:e,comment:n,size:r=32}){let{config:t,renderers:a,styles:c,classes:o}=U();if(!t.showAvatars)return null;if(a.avatar&&n)return jsxRuntime.jsx(jsxRuntime.Fragment,{children:a.avatar(e,n)});let i=Cn(e.name),s=_n(e.name||e.id),l=Le[t.avatarShape]??Le.circle;return jsxRuntime.jsx("span",{className:[Le.avatar,l,o.avatar].filter(Boolean).join(" "),style:{width:r,height:r,backgroundColor:e.avatarUrl?"transparent":s,...c.avatar},children:e.avatarUrl?jsxRuntime.jsx("img",{src:e.avatarUrl,alt:e.name,className:Le.avatarImage}):i})}function pt(e,n,r){let t=e.trim();return t.length<n.minContentLength?{valid:false,error:n.minContentLength<=1?r.validationRequired:r.validationMinLength(n.minContentLength)}:t.length>n.maxContentLength?{valid:false,error:r.validationMaxLength(n.maxContentLength)}:{valid:true}}typeof document<"u"&&(Tn="drc-style-74e6b1",document.getElementById(Tn)||(Ge=document.createElement("style"),Ge.id=Tn,Ge.textContent=`.drc_composer_74e6b1 {
  background-color: var(--drc-surface);
  border: 1px solid var(--drc-border);
  border-radius: var(--drc-radius);
  padding: 12px;
  box-sizing: border-box;
  min-width: 0;
  transition: border-color 150ms, box-shadow 150ms;
}

.drc_composer_74e6b1:focus-within {
  border-color: var(--drc-border-focus);
  box-shadow: 0 0 0 3px var(--drc-accent-soft);
}

.drc_row_74e6b1 {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  min-width: 0;
}

.drc_fieldWrap_74e6b1 {
  flex: 1;
  min-width: 0;
  position: relative;
}

.drc_textarea_74e6b1 {
  width: 100%;
  box-sizing: border-box;
  border: none;
  outline: none;
  resize: vertical;
  background: transparent;
  color: var(--drc-text);
  font-family: inherit;
  font-size: 0.9rem;
  line-height: 1.5;
  min-height: 64px;
}

.drc_textarea_74e6b1::placeholder {
  color: var(--drc-text-muted);
}

.drc_error_74e6b1 {
  color: var(--drc-danger);
  font-size: 0.78rem;
  margin-top: 4px;
}

.drc_toolbar_74e6b1 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--drc-border);
  gap: 8px;
}

.drc_emojiWrap_74e6b1 {
  position: relative;
  display: inline-flex;
}

.drc_emojiPopover_74e6b1 {
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 50;
  margin-top: 6px;
  padding: 6px;
  max-width: calc(100vw - 24px);
  overflow-x: auto;
  background-color: var(--drc-surface);
  border: 1px solid var(--drc-border);
  border-radius: var(--drc-radius);
  box-shadow: var(--drc-shadow);
}

.drc_emojiLoading_74e6b1 {
  padding: 12px;
  font-size: 0.78rem;
  color: var(--drc-text-muted);
}

.drc_actions_74e6b1 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
}

@media (max-width: 480px) {
  .drc_composer_74e6b1 {
    padding: 10px;
  }

  .drc_row_74e6b1 {
    gap: 8px;
  }

  .drc_textarea_74e6b1 {
    font-size: 0.86rem;
    min-height: 56px;
  }

  .drc_emojiPopover_74e6b1 {
    position: fixed;
    left: 12px;
    right: 12px;
    top: auto;
    bottom: 12px;
    width: auto;
    max-width: calc(100vw - 24px);
    display: flex;
    justify-content: center;
  }
}

@media (max-width: 360px) {
  .drc_composer_74e6b1 {
    padding: 8px;
  }

  .drc_row_74e6b1 {
    gap: 6px;
  }

  .drc_toolbar_74e6b1 {
    gap: 6px;
    margin-top: 6px;
    padding-top: 6px;
  }
}
`,document.head.appendChild(Ge)));var Tn,Ge,J={composer:"drc_composer_74e6b1",row:"drc_row_74e6b1",fieldWrap:"drc_fieldWrap_74e6b1",textarea:"drc_textarea_74e6b1",error:"drc_error_74e6b1",toolbar:"drc_toolbar_74e6b1",emojiWrap:"drc_emojiWrap_74e6b1",emojiPopover:"drc_emojiPopover_74e6b1",emojiLoading:"drc_emojiLoading_74e6b1",actions:"drc_actions_74e6b1"};typeof document<"u"&&(Rn="drc-style-cfabcf",document.getElementById(Rn)||(Je=document.createElement("style"),Je.id=Rn,Je.textContent=`.drc_popover_cfabcf {
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 60;
  margin-top: 4px;
  min-width: 220px;
  max-width: min(320px, calc(100vw - 24px));
  max-height: 220px;
  overflow-y: auto;
  background-color: var(--drc-surface);
  border: 1px solid var(--drc-border);
  border-radius: var(--drc-radius);
  box-shadow: var(--drc-shadow);
  padding: 4px;
}

.drc_empty_cfabcf {
  padding: 8px 10px;
  font-size: 0.78rem;
  color: var(--drc-text-muted);
}

.drc_item_cfabcf {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 6px 8px;
  border: none;
  border-radius: var(--drc-radius-sm);
  background: transparent;
  color: var(--drc-text);
  font-family: inherit;
  text-align: left;
  cursor: pointer;
}

.drc_item_cfabcf:hover,
.drc_itemActive_cfabcf {
  background-color: var(--drc-accent-soft);
}

.drc_meta_cfabcf {
  min-width: 0;
  flex: 1;
}

.drc_name_cfabcf {
  font-size: 0.8rem;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.drc_handle_cfabcf {
  font-size: 0.72rem;
  color: var(--drc-text-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@media (max-width: 480px) {
  .drc_popover_cfabcf {
    min-width: 0;
    width: min(280px, calc(100vw - 32px));
    max-height: 180px;
  }
}

@media (max-width: 360px) {
  .drc_popover_cfabcf {
    width: calc(100vw - 28px);
  }

  .drc_item_cfabcf {
    padding: 5px 6px;
    gap: 6px;
  }
}
`,document.head.appendChild(Je)));var Rn,Je,de={popover:"drc_popover_cfabcf",empty:"drc_empty_cfabcf",item:"drc_item_cfabcf",itemActive:"drc_itemActive_cfabcf",meta:"drc_meta_cfabcf",name:"drc_name_cfabcf",handle:"drc_handle_cfabcf"};var Mn=({users:e,activeIndex:n,loading:r,onSelect:t})=>jsxRuntime.jsx("div",{className:de.popover,role:"listbox","aria-label":"Mention suggestions",children:r&&e.length===0?jsxRuntime.jsx("div",{className:de.empty,children:"Searching..."}):e.length===0?jsxRuntime.jsx("div",{className:de.empty,children:"No matching users"}):e.map((a,c)=>{let o=a.handle||a.name.toLowerCase().replace(/\s+/g,"");return jsxRuntime.jsxs("button",{type:"button",role:"option","aria-selected":c===n,onClick:()=>t(a),className:[de.item,c===n?de.itemActive:""].filter(Boolean).join(" "),children:[jsxRuntime.jsx(he,{author:{id:a.id,name:a.name,avatarUrl:a.avatarUrl},size:24}),jsxRuntime.jsxs("div",{className:de.meta,children:[jsxRuntime.jsx("div",{className:de.name,children:a.name}),jsxRuntime.jsxs("div",{className:de.handle,children:["@",o]})]})]},a.id)})});var Kt=react.lazy(()=>import('emoji-picker-react')),Pn=[],ye=({parentId:e=null,initialValue:n="",isEdit:r=false,isReply:t=false,placeholder:a,autoFocus:c=false,onCancel:o,onSuccess:i,onSubmitOverride:s})=>{let{currentUser:l,config:d,labels:m,styles:u,classes:E,renderers:w,mentionUsers:L=Pn,onSearchMentions:k,handleSubmitComment:P}=U(),[_,F]=react.useState(n),[q,K]=react.useState(null),[v,x]=react.useState(false),[h,C]=react.useState(false),[T,R]=react.useState(null),[S,A]=react.useState(-1),[Q,$]=react.useState([]),[V,Y]=react.useState(false),[ce,X]=react.useState(0),te=react.useRef(null),Z=react.useRef(null);react.useEffect(()=>{if(!h)return;let p=W=>{Z.current&&!Z.current.contains(W.target)&&C(false);},y=W=>{W.key==="Escape"&&C(false);};return document.addEventListener("mousedown",p),document.addEventListener("keydown",y),()=>{document.removeEventListener("mousedown",p),document.removeEventListener("keydown",y);}},[h]),react.useEffect(()=>{if(!d.enableMentions||T===null||!k)return;let p=false;return Promise.resolve(k(T)).then(y=>{p||($(y.slice(0,6)),X(0),Y(false));}).catch(()=>{p||($([]),Y(false));}),()=>{p=true;}},[d.enableMentions,T,k]);let ue=react.useMemo(()=>{if(!d.enableMentions||T===null||k)return Pn;let p=T.toLowerCase();return L.filter(y=>{let W=(y.handle||y.name.replace(/\s+/g,"")).toLowerCase();return y.name.toLowerCase().includes(p)||W.includes(p)}).slice(0,6)},[d.enableMentions,T,L,k]);if(w.composer&&!r)return jsxRuntime.jsx(jsxRuntime.Fragment,{children:w.composer({parentId:e,placeholder:a||(t?m.writeReplyPlaceholder:m.writeCommentPlaceholder),isReply:t,autoFocus:c,onCancel:o,onSubmit:async p=>{let y=s?await s(p):await P(p,e);return y!==false&&i?.(),y}})});let ve=(p,y)=>{if(!d.enableMentions)return;let W=y??p.length,le=p.slice(0,W),me=/(^|\s)@([a-zA-Z0-9_.-]*)$/.exec(le);me?(A(le.length-me[2].length-1),R(me[2]),X(0),k&&Y(true)):(R(null),A(-1),Y(false));},re=p=>{let y=p.handle||p.name.toLowerCase().replace(/\s+/g,""),W=_.slice(0,Math.max(0,S)),le=S+1+(T?.length||0),me=_.slice(le),Pe=`@${y} `,Fe=`${W}${Pe}${me}`,Se=W.length+Pe.length;F(Fe),K(null),R(null),A(-1),setTimeout(()=>{let be=te.current;be&&(be.focus(),be.setSelectionRange(Se,Se));},0);},Me=async p=>{p?.preventDefault();let y=pt(_,d,m);if(!y.valid){K(y.error||m.validationRequired);return}K(null),x(true);try{let W=_.trim();(s?await s(W):await P(W,e))!==!1?(F(""),R(null),i?.()):K("Unable to submit comment. Please try again.");}finally{x(false);}},H=d.enableMentions&&T!==null?k?Q:ue:Pn,De=d.enableMentions&&T!==null&&(V||H.length>0);return jsxRuntime.jsx("form",{onSubmit:Me,className:[J.composer,E.composer].filter(Boolean).join(" "),style:u.composer,children:jsxRuntime.jsxs("div",{className:J.row,children:[!r&&l&&jsxRuntime.jsx(he,{author:l,size:32}),jsxRuntime.jsxs("div",{className:J.fieldWrap,children:[jsxRuntime.jsx("textarea",{ref:te,value:_,onChange:p=>{let y=p.target.value;F(y),q&&K(null),ve(y,p.target.selectionStart??y.length);},onKeyDown:p=>{if(De&&H.length>0){if(p.key==="ArrowDown"){p.preventDefault(),X(y=>(y+1)%H.length);return}if(p.key==="ArrowUp"){p.preventDefault(),X(y=>(y-1+H.length)%H.length);return}if(p.key==="Enter"||p.key==="Tab"){p.preventDefault(),re(H[ce]||H[0]);return}if(p.key==="Escape"){p.preventDefault(),R(null);return}}(p.metaKey||p.ctrlKey)&&p.key==="Enter"&&(p.preventDefault(),Me());},placeholder:a||(t?m.writeReplyPlaceholder:m.writeCommentPlaceholder),autoFocus:c,disabled:v,rows:3,maxLength:d.maxContentLength,"aria-label":t?"Write a reply":"Write a comment",className:J.textarea,style:u.composerInput}),De&&jsxRuntime.jsx(Mn,{users:H,activeIndex:ce,loading:V,onSelect:re}),q&&jsxRuntime.jsx("div",{className:J.error,children:q}),jsxRuntime.jsxs("div",{className:J.toolbar,style:u.composerToolbar,children:[jsxRuntime.jsxs("div",{ref:Z,className:J.emojiWrap,children:[d.enableEmojiPicker&&jsxRuntime.jsx(I,{variant:"ghost",size:"sm",ariaLabel:"Insert emoji",title:"Insert emoji",onClick:()=>C(p=>!p),style:u.composerEmojiButton,children:jsxRuntime.jsx($e,{size:16})}),h&&jsxRuntime.jsx("div",{className:J.emojiPopover,children:jsxRuntime.jsx(react.Suspense,{fallback:jsxRuntime.jsx("div",{className:J.emojiLoading,children:"Loading emoji picker..."}),children:jsxRuntime.jsx(Kt,{width:300,height:340,onEmojiClick:p=>{F(y=>`${y}${p.emoji}`),K(null),C(false);}})})})]}),jsxRuntime.jsxs("div",{className:J.actions,children:[o&&jsxRuntime.jsxs(I,{variant:"secondary",size:"sm",onClick:o,disabled:v,style:u.composerCancelButton,children:[jsxRuntime.jsx(Ve,{size:14}),jsxRuntime.jsx("span",{children:m.cancelButton})]}),jsxRuntime.jsxs(I,{type:"submit",variant:"primary",size:"sm",disabled:v,style:u.composerSubmitButton,children:[jsxRuntime.jsx(ot,{size:14}),jsxRuntime.jsx("span",{children:r?m.saveButton:t?m.replyButton:m.postButton})]})]})]})]})]})})};var Dt=/(https?:\/\/[^\s<]+)/g,Ft=/(^|\s)(@[a-zA-Z0-9_.-]+)/g,Ut=/(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`\n]+`)/g;function Ot(e){let n=e,r="";for(;n.length>0;){let t=n[n.length-1];if(/[.,:;"'!?\]>]/.test(t))r=t+r,n=n.slice(0,-1);else if(t===")"){let a=(n.match(/\(/g)||[]).length;if((n.match(/\)/g)||[]).length>a)r=t+r,n=n.slice(0,-1);else break}else break}return {url:n,trailing:r}}function en(e,n,r){if(!n||!e)return e?[{type:"text",value:e}]:[];let t=[],a=0,c=new RegExp(Ft.source,"g"),o;for(;(o=c.exec(e))!==null;){let i=o[1],s=o[2],l=o.index+i.length;l>a&&t.push({type:"text",value:e.slice(a,l)});let d=s.slice(1).toLowerCase(),m=r.find(u=>u.handle?.toLowerCase()===d||u.name.toLowerCase().replace(/\s+/g,"")===d);t.push({type:"mention",raw:s,handle:s.slice(1),user:m}),a=l+s.length;}return a<e.length&&t.push({type:"text",value:e.slice(a)}),t}function ht(e,n){let{enableBasicFormatting:r,enableMentions:t,mentionUsers:a=[]}=n;if(!r)return en(e,t,a);let c=[],o=e.split(Ut);for(let i of o)i&&(i.startsWith("**")&&i.endsWith("**")&&i.length>4?c.push({type:"bold",children:en(i.slice(2,-2),t,a)}):i.startsWith("*")&&i.endsWith("*")&&i.length>2?c.push({type:"italic",children:en(i.slice(1,-1),t,a)}):i.startsWith("`")&&i.endsWith("`")&&i.length>2?c.push({type:"code",value:i.slice(1,-1)}):c.push(...en(i,t,a)));return c}function Sn(e,n={}){let{linkifyUrls:r=true,enableBasicFormatting:t=false,enableMentions:a=false,mentionUsers:c=[]}=n;if(!e)return [];if(!r&&!t&&!a)return [{type:"text",value:e}];let o=[],i=r?e.split(Dt):[e];for(let s of i)if(s)if(r&&/^https?:\/\//.test(s)){let{url:l,trailing:d}=Ot(s);l&&o.push({type:"url",value:l}),d&&o.push(...ht(d,{enableBasicFormatting:t,enableMentions:a,mentionUsers:c}));}else o.push(...ht(s,{enableBasicFormatting:t,enableMentions:a,mentionUsers:c}));return o}function An(e,n,r){switch(e.type){case "text":return e.value;case "url":return jsxRuntime.jsx("a",{href:e.value,target:"_blank",rel:"noopener noreferrer",className:r.linkClassName,children:e.value},n);case "bold":return jsxRuntime.jsx("strong",{children:e.children.map((t,a)=>An(t,`${n}-b-${a}`,r))},n);case "italic":return jsxRuntime.jsx("em",{children:e.children.map((t,a)=>An(t,`${n}-i-${a}`,r))},n);case "code":return jsxRuntime.jsx("code",{className:r.codeClassName,children:e.value},n);case "mention":return jsxRuntime.jsx("button",{type:"button",onClick:()=>r.onMentionClick?.(e.user||e.handle),className:r.mentionClassName,children:e.raw},n);default:return null}}function Bn(e,n={}){return Sn(e,n).map((t,a)=>An(t,a,n))}typeof document<"u"&&(In="drc-style-d8561b",document.getElementById(In)||(nn=document.createElement("style"),nn.id=In,nn.textContent=`.drc_container_d8561b {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
}

.drc_chip_d8561b {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 500;
  border: 1px solid var(--drc-border);
  background-color: var(--drc-surface-subtle);
  color: var(--drc-text-muted);
  cursor: default;
  transition: background-color 120ms, border-color 120ms, color 120ms;
}

.drc_chipInteractive_d8561b {
  cursor: pointer;
}

.drc_chipInteractive_d8561b:hover {
  background-color: var(--drc-surface-hover);
  color: var(--drc-text);
}

.drc_chipActive_d8561b {
  background-color: var(--drc-accent-soft);
  border-color: var(--drc-accent);
  color: var(--drc-accent);
}

.drc_triggerWrap_d8561b {
  position: relative;
  display: inline-flex;
}

.drc_popover_d8561b {
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 50;
  margin-top: 6px;
  padding: 8px;
  max-width: calc(100vw - 24px);
  overflow-x: auto;
  background-color: var(--drc-surface);
  border: 1px solid var(--drc-border);
  border-radius: var(--drc-radius);
  box-shadow: var(--drc-shadow);
}

.drc_quickRow_d8561b {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.drc_quickRowWithPicker_d8561b {
  margin-bottom: 6px;
}

.drc_quickBtn_d8561b {
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 1.1rem;
  padding: 4px 6px;
  border-radius: 6px;
}

.drc_quickBtn_d8561b:hover {
  background-color: var(--drc-surface-hover);
}

.drc_pickerLoading_d8561b {
  padding: 12px;
  font-size: 0.78rem;
  color: var(--drc-text-muted);
}

@media (max-width: 480px) {
  .drc_container_d8561b {
    gap: 4px;
  }

  .drc_chip_d8561b {
    padding: 2px 7px;
    font-size: 0.72rem;
  }

  .drc_popover_d8561b {
    position: fixed;
    left: 12px;
    right: 12px;
    top: auto;
    bottom: 12px;
    width: auto;
    max-width: calc(100vw - 24px);
  }
}

@media (max-width: 360px) {
  .drc_quickBtn_d8561b {
    font-size: 1rem;
    padding: 3px 5px;
  }
}
`,document.head.appendChild(nn)));var In,nn,ee={container:"drc_container_d8561b",chip:"drc_chip_d8561b",chipInteractive:"drc_chipInteractive_d8561b",chipActive:"drc_chipActive_d8561b",triggerWrap:"drc_triggerWrap_d8561b",popover:"drc_popover_d8561b",quickRow:"drc_quickRow_d8561b",quickRowWithPicker:"drc_quickRowWithPicker_d8561b",quickBtn:"drc_quickBtn_d8561b",pickerLoading:"drc_pickerLoading_d8561b"};var Yt=react.lazy(()=>import('emoji-picker-react'));function Ln({comment:e,canReact:n}){let{config:r,styles:t,classes:a,handleReactComment:c}=U(),[o,i]=react.useState(false),s=react.useRef(null);if(react.useEffect(()=>{if(!o)return;let d=u=>{s.current&&!s.current.contains(u.target)&&i(false);},m=u=>{u.key==="Escape"&&i(false);};return document.addEventListener("mousedown",d),document.addEventListener("keydown",m),()=>{document.removeEventListener("mousedown",d),document.removeEventListener("keydown",m);}},[o]),!r.enableReactions)return null;let l=e.reactions||[];return l.length===0&&!n?null:jsxRuntime.jsxs("div",{ref:s,className:[ee.container,a.reactions].filter(Boolean).join(" "),style:t.reactionsContainer,children:[l.map(d=>{let m=[ee.chip,n?ee.chipInteractive:"",d.hasReacted?ee.chipActive:""].filter(Boolean).join(" "),u=d.hasReacted?t.activeReactionChip:t.reactionChip;return n?jsxRuntime.jsxs("button",{type:"button",onClick:()=>c(e.id,d.emoji),className:m,style:u,children:[jsxRuntime.jsx("span",{children:d.emoji}),jsxRuntime.jsx("span",{children:d.count})]},d.emoji):jsxRuntime.jsxs("span",{className:m,style:u,children:[jsxRuntime.jsx("span",{children:d.emoji}),jsxRuntime.jsx("span",{children:d.count})]},d.emoji)}),n&&jsxRuntime.jsxs("div",{className:ee.triggerWrap,children:[jsxRuntime.jsx(I,{variant:"ghost",size:"sm",ariaLabel:"Add reaction",title:"Add reaction",onClick:()=>i(d=>!d),style:t.addReactionButton,children:jsxRuntime.jsx($e,{size:15})}),o&&jsxRuntime.jsxs("div",{className:ee.popover,children:[jsxRuntime.jsx("div",{className:[ee.quickRow,r.enableEmojiPicker?ee.quickRowWithPicker:""].filter(Boolean).join(" "),children:r.quickReactions.map(d=>jsxRuntime.jsx("button",{type:"button",onClick:()=>{c(e.id,d),i(false);},className:ee.quickBtn,children:d},d))}),r.enableEmojiPicker&&jsxRuntime.jsx(react.Suspense,{fallback:jsxRuntime.jsx("div",{className:ee.pickerLoading,children:"Loading emoji picker..."}),children:jsxRuntime.jsx(Yt,{width:300,height:340,onEmojiClick:d=>{c(e.id,d.emoji),i(false);}})})]})]})]})}typeof document<"u"&&(zn="drc-style-0d314a",document.getElementById(zn)||(tn=document.createElement("style"),tn.id=zn,tn.textContent=`.drc_line_0d314a {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 2px;
  background-color: var(--drc-border);
  border-radius: 2px;
  transition: background-color 150ms;
}

.drc_lineInteractive_0d314a {
  cursor: pointer;
}

.drc_lineInteractive_0d314a:hover {
  background-color: var(--drc-accent);
}
`,document.head.appendChild(tn)));var zn,tn,En={line:"drc_line_0d314a",lineInteractive:"drc_lineInteractive_0d314a"};var jn=({onClick:e})=>{let{config:n,styles:r,classes:t}=U();return n.showThreadLines?jsxRuntime.jsx("div",{role:e?"button":void 0,tabIndex:e?0:void 0,"aria-label":e?"Toggle thread":void 0,onClick:e,onKeyDown:a=>{e&&(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),e());},className:[En.line,e?En.lineInteractive:"",t.threadLine].filter(Boolean).join(" "),style:r.threadLine}):null};function xe(e,n,r,t){return typeof e=="function"?e(n,r):typeof e=="boolean"?e:t}typeof document<"u"&&(Kn="drc-style-dde7bd",document.getElementById(Kn)||(rn=document.createElement("style"),rn.id=Kn,rn.textContent=`.drc_item_dde7bd {
  padding: 12px 0;
  border-radius: var(--drc-radius-sm);
  transition: background-color 250ms;
  min-width: 0;
}

.drc_itemHighlighted_dde7bd {
  background-color: var(--drc-accent-soft);
  padding: 12px;
  border-left: 3px solid var(--drc-accent);
}

.drc_row_dde7bd {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  min-width: 0;
}

.drc_main_dde7bd {
  flex: 1;
  min-width: 0;
}

.drc_header_dde7bd {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.drc_authorName_dde7bd {
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--drc-text);
  word-break: break-word;
}

.drc_chip_dde7bd {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 500;
  border: 1px solid var(--drc-border);
  background-color: var(--drc-surface-subtle);
  color: var(--drc-text-muted);
}

.drc_chipActive_dde7bd {
  background-color: var(--drc-accent-soft);
  border-color: var(--drc-accent);
  color: var(--drc-accent);
}

.drc_pinnedLabel_dde7bd {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

.drc_timestamp_dde7bd {
  font-size: 0.75rem;
  color: var(--drc-text-muted);
}

.drc_body_dde7bd {
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--drc-text);
  white-space: pre-wrap;
  word-break: break-word;
  overflow-wrap: anywhere;
}

.drc_deletedText_dde7bd {
  font-size: 0.85rem;
  font-style: italic;
  color: var(--drc-text-muted);
}

.drc_link_dde7bd {
  color: var(--drc-accent);
  text-decoration: underline;
  word-break: break-all;
}

.drc_mention_dde7bd {
  display: inline;
  padding: 0 4px;
  border-radius: 4px;
  border: none;
  background-color: var(--drc-accent-soft);
  color: var(--drc-accent);
  font-weight: 600;
  font-size: inherit;
  font-family: inherit;
  cursor: pointer;
}

.drc_code_dde7bd {
  padding: 1px 5px;
  border-radius: 4px;
  background-color: var(--drc-surface-hover);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.84em;
  word-break: break-word;
}

.drc_replyComposerWrap_dde7bd {
  margin-top: 10px;
}

.drc_collapseWrap_dde7bd {
  margin-top: 6px;
}

.drc_threadWrap_dde7bd {
  position: relative;
  margin-top: 8px;
  min-width: 0;
}

.drc_loadMoreWrap_dde7bd {
  margin-top: 6px;
}

@media (max-width: 640px) {
  .drc_item_dde7bd {
    padding: 10px 0;
  }

  .drc_row_dde7bd {
    gap: 10px;
  }

  .drc_header_dde7bd {
    gap: 6px;
  }
}

@media (max-width: 480px) {
  .drc_itemHighlighted_dde7bd {
    padding: 10px;
  }

  .drc_row_dde7bd {
    gap: 8px;
  }

  .drc_authorName_dde7bd {
    font-size: 0.85rem;
  }

  .drc_body_dde7bd {
    font-size: 0.86rem;
    line-height: 1.5;
  }

  .drc_chip_dde7bd {
    font-size: 0.68rem;
    padding: 1px 6px;
  }
}

@media (max-width: 360px) {
  .drc_item_dde7bd {
    padding: 8px 0;
  }

  .drc_row_dde7bd {
    gap: 6px;
  }

  .drc_header_dde7bd {
    gap: 4px;
  }

  .drc_timestamp_dde7bd {
    font-size: 0.7rem;
  }

  .drc_body_dde7bd {
    font-size: 0.83rem;
  }
}
`,document.head.appendChild(rn)));var Kn,rn,M={item:"drc_item_dde7bd",itemHighlighted:"drc_itemHighlighted_dde7bd",row:"drc_row_dde7bd",main:"drc_main_dde7bd",header:"drc_header_dde7bd",authorName:"drc_authorName_dde7bd",chip:"drc_chip_dde7bd",chipActive:"drc_chipActive_dde7bd",pinnedLabel:"drc_pinnedLabel_dde7bd",timestamp:"drc_timestamp_dde7bd",body:"drc_body_dde7bd",deletedText:"drc_deletedText_dde7bd",link:"drc_link_dde7bd",mention:"drc_mention_dde7bd",code:"drc_code_dde7bd",replyComposerWrap:"drc_replyComposerWrap_dde7bd",collapseWrap:"drc_collapseWrap_dde7bd",threadWrap:"drc_threadWrap_dde7bd",loadMoreWrap:"drc_loadMoreWrap_dde7bd"};function on({comment:e,depth:n=0}){let{currentUser:r,config:t,permissions:a,labels:c,styles:o,classes:i,renderers:s,activeReplyId:l,setActiveReplyId:d,activeEditId:m,setActiveEditId:u,isCollapsed:E,toggleCollapse:w,highlightedCommentId:L,mentionUsers:k,onMentionClick:P,onLoadReplies:_,handleEditComment:F,formatDate:q}=U(),[K,v]=react.useState(false),x=react.useRef(null),h=!!(L&&L===e.id),C=!!e.deletedAt,T=E(e.id),R=e.replies||[],S=R.length>0,A=t.enableNesting&&n<t.maxDepth;if(react.useEffect(()=>{h&&x.current&&x.current.scrollIntoView({behavior:"smooth",block:"center"});},[h]),C&&t.softDeleteHandling==="hide")return null;let Q=A&&xe(a.canReply,e,r,true),$=xe(a.canEdit,e,r,!!(r&&r.id===e.author.id)),V=xe(a.canDelete,e,r,!!(r&&r.id===e.author.id)),Y=xe(a.canReact,e,r,true),ce=xe(a.canPin,e,r,false),X=xe(a.canReport,e,r,false),te=jsxRuntime.jsxs("div",{className:[M.header,i.commentHeader].filter(Boolean).join(" "),style:o.commentHeader,children:[jsxRuntime.jsx("span",{className:[M.authorName,i.authorName].filter(Boolean).join(" "),style:o.authorName,children:e.author.name}),(e.author.badge||e.author.role)&&jsxRuntime.jsx("span",{className:[M.chip,i.authorBadge].filter(Boolean).join(" "),style:o.authorBadge,children:e.author.badge||e.author.role}),e.isPinned&&jsxRuntime.jsx("span",{className:[M.chip,M.chipActive].join(" "),style:o.pinnedBadge,children:jsxRuntime.jsxs("span",{className:M.pinnedLabel,children:[jsxRuntime.jsx(He,{size:12})," ",c.pinnedTag]})}),jsxRuntime.jsx("span",{className:M.timestamp,style:o.timestamp,suppressHydrationWarning:true,children:q(e.createdAt)}),e.updatedAt&&e.updatedAt!==e.createdAt&&!C&&jsxRuntime.jsx("span",{className:M.timestamp,style:o.editedTag,children:c.editedTag})]}),Z=C?jsxRuntime.jsx("div",{className:M.deletedText,style:o.deletedCommentText,children:c.deletedMessage}):jsxRuntime.jsx("div",{className:[M.body,i.commentBody].filter(Boolean).join(" "),style:o.commentBody,children:Bn(e.content,{linkifyUrls:t.linkifyUrls,enableBasicFormatting:t.enableBasicFormatting,enableMentions:t.enableMentions,mentionUsers:k,onMentionClick:P,linkClassName:M.link,mentionClassName:M.mention,codeClassName:M.code})}),ue=jsxRuntime.jsx(bn,{comment:e,canReply:Q,canEdit:$,canDelete:V,canPin:ce,canReport:X}),ve=Math.max(0,(e.replyCount||0)-R.length);return jsxRuntime.jsx("div",{ref:x,className:[M.item,h?M.itemHighlighted:"",i.commentItem,h?i.highlightedComment:""].filter(Boolean).join(" "),style:{...o.commentItem,...h?o.highlightedComment:void 0},children:jsxRuntime.jsxs("div",{className:M.row,children:[jsxRuntime.jsx(he,{author:e.author,comment:e,size:34}),jsxRuntime.jsxs("div",{className:M.main,children:[s.header?s.header(e,te):te,m===e.id?jsxRuntime.jsx(ye,{isEdit:true,initialValue:e.content,autoFocus:true,onCancel:()=>u(null),onSubmitOverride:re=>F(e.id,re),onSuccess:()=>u(null)}):s.body?s.body(e,Z):Z,!C&&jsxRuntime.jsx(Ln,{comment:e,canReact:Y}),s.actions?s.actions(e,ue):ue,l===e.id&&jsxRuntime.jsx("div",{className:M.replyComposerWrap,children:jsxRuntime.jsx(ye,{parentId:e.id,isReply:true,autoFocus:t.autoFocusOnReply,onCancel:()=>d(null),onSuccess:()=>d(null)})}),S&&t.collapsible&&jsxRuntime.jsx("div",{className:M.collapseWrap,children:jsxRuntime.jsxs(I,{variant:"ghost",size:"sm",onClick:()=>w(e.id),style:o.collapseButton,children:[T?jsxRuntime.jsx(it,{size:14}):jsxRuntime.jsx(dt,{size:14}),jsxRuntime.jsx("span",{children:T?c.viewReplies(R.length):c.hideReplies})]})}),S&&!T&&jsxRuntime.jsxs("div",{className:[M.threadWrap,i.replies].filter(Boolean).join(" "),style:{paddingLeft:`var(--drc-indent-responsive, ${t.indentSize}px)`,...o.repliesContainer},children:[jsxRuntime.jsx(jn,{onClick:t.collapsible?()=>w(e.id):void 0}),R.map(re=>jsxRuntime.jsx(on,{comment:re,depth:n+1},re.id))]}),ve>0&&_&&jsxRuntime.jsx("div",{className:M.loadMoreWrap,children:jsxRuntime.jsx(I,{variant:"secondary",size:"sm",disabled:K,style:o.loadMoreButton,onClick:async()=>{v(true);try{await _(e);}finally{v(false);}},children:K?c.loadingMore:c.loadMoreReplies})})]})]})})}typeof document<"u"&&(Wn="drc-style-284a12",document.getElementById(Wn)||(an=document.createElement("style"),an.id=Wn,an.textContent=`.drc_wrap_284a12 {
  position: relative;
  display: inline-block;
  max-width: 100%;
}

.drc_trigger_284a12 {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-width: 140px;
  max-width: 100%;
  padding: 5px 10px;
  border: 1px solid var(--drc-border);
  border-radius: var(--drc-radius-sm);
  background-color: var(--drc-surface);
  color: var(--drc-text);
  font-family: inherit;
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 150ms, background-color 150ms;
}

.drc_trigger_284a12:hover {
  background-color: var(--drc-surface-subtle);
}

.drc_trigger_284a12:focus {
  outline: none;
  border-color: var(--drc-border-focus);
}

.drc_chevron_284a12 {
  transition: transform 150ms;
  flex-shrink: 0;
}

.drc_chevronOpen_284a12 {
  transform: rotate(180deg);
}

.drc_menu_284a12 {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 4px;
  min-width: 100%;
  max-width: calc(100vw - 24px);
  z-index: 60;
  background-color: var(--drc-surface);
  border: 1px solid var(--drc-border);
  border-radius: var(--drc-radius-sm);
  box-shadow: var(--drc-shadow);
  padding: 4px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.drc_option_284a12 {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  padding: 6px 10px;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--drc-text);
  font-family: inherit;
  font-size: 0.8rem;
  text-align: left;
  cursor: pointer;
}

.drc_option_284a12:hover {
  background-color: var(--drc-surface-hover);
}

.drc_optionActive_284a12 {
  background-color: var(--drc-accent-soft);
  color: var(--drc-accent);
  font-weight: 600;
}

@media (max-width: 480px) {
  .drc_wrap_284a12 {
    width: 100%;
  }

  .drc_trigger_284a12 {
    width: 100%;
    min-width: 0;
  }

  .drc_menu_284a12 {
    left: 0;
    right: 0;
  }
}
`,document.head.appendChild(an)));var Wn,an,pe={wrap:"drc_wrap_284a12",trigger:"drc_trigger_284a12",chevron:"drc_chevron_284a12",chevronOpen:"drc_chevronOpen_284a12",menu:"drc_menu_284a12",option:"drc_option_284a12",optionActive:"drc_optionActive_284a12"};var gt=({value:e,onChange:n,options:r,ariaLabel:t,className:a,style:c})=>{let[o,i]=react.useState(false),s=react.useRef(null),l=r.find(d=>d.value===e)??r[0];return react.useEffect(()=>{if(!o)return;let d=u=>{s.current&&!s.current.contains(u.target)&&i(false);},m=u=>{u.key==="Escape"&&i(false);};return document.addEventListener("mousedown",d),document.addEventListener("keydown",m),()=>{document.removeEventListener("mousedown",d),document.removeEventListener("keydown",m);}},[o]),jsxRuntime.jsxs("div",{ref:s,className:[pe.wrap,a].filter(Boolean).join(" "),style:c,children:[jsxRuntime.jsxs("button",{type:"button","aria-label":t,"aria-haspopup":"listbox","aria-expanded":o,onClick:()=>i(d=>!d),className:pe.trigger,children:[jsxRuntime.jsx("span",{children:l?.label}),jsxRuntime.jsx("svg",{width:13,height:13,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",className:[pe.chevron,o?pe.chevronOpen:""].filter(Boolean).join(" "),children:jsxRuntime.jsx("polyline",{points:"6 9 12 15 18 9"})})]}),o&&jsxRuntime.jsx("div",{className:pe.menu,role:"listbox","aria-label":t,children:r.map(d=>{let m=d.value===e;return jsxRuntime.jsxs("button",{type:"button",role:"option","aria-selected":m,onClick:()=>{n(d.value),i(false);},className:[pe.option,m?pe.optionActive:""].filter(Boolean).join(" "),children:[jsxRuntime.jsx("span",{children:d.label}),m&&jsxRuntime.jsx("span",{"aria-hidden":"true",children:"\u2713"})]},d.value)})})]})};function Fn(e,n){let r=n.trim().toLowerCase();if(!r)return e;let t=[];for(let a of e){let c=a.content.toLowerCase().includes(r)||a.author.name.toLowerCase().includes(r),o=a.replies?Fn(a.replies,r):[];(c||o.length>0)&&t.push({...a,replies:c?a.replies:o});}return t}function Un(e,n="placeholder"){let r=0;for(let t of e)t.deletedAt&&n==="hide"||(t.deletedAt||(r+=1),t.replies&&(r+=Un(t.replies,n)));return r}typeof document<"u"&&(On="drc-style-753fc4",document.getElementById(On)||(dn=document.createElement("style"),dn.id=On,dn.textContent=`.drc_header_753fc4 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 12px;
  margin-bottom: 14px;
  border-bottom: 1px solid var(--drc-border);
}

.drc_headerLeft_753fc4 {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.drc_headerRight_753fc4 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.drc_title_753fc4 {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--drc-text);
}

.drc_countBadge_753fc4 {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 7px;
  border-radius: 999px;
  background-color: var(--drc-accent-soft);
  color: var(--drc-accent);
  font-size: 0.75rem;
  font-weight: 700;
}

.drc_searchWrap_753fc4 {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-width: 0;
}

.drc_searchIcon_753fc4 {
  position: absolute;
  left: 9px;
  display: inline-flex;
  color: var(--drc-text-muted);
  pointer-events: none;
}

.drc_searchInput_753fc4 {
  border: 1px solid var(--drc-border);
  border-radius: var(--drc-radius-sm);
  padding: 5px 28px 5px 30px;
  font-family: inherit;
  font-size: 0.8rem;
  color: var(--drc-text);
  background-color: var(--drc-surface);
  max-width: 100%;
  box-sizing: border-box;
  transition: border-color 150ms;
}

.drc_searchInput_753fc4:focus {
  outline: none;
  border-color: var(--drc-border-focus);
}

.drc_searchClear_753fc4 {
  position: absolute;
  right: 4px;
  display: inline-flex;
}

.drc_empty_753fc4 {
  text-align: center;
  padding: 36px 16px;
  border: 1px dashed var(--drc-border);
  border-radius: var(--drc-radius);
  background-color: var(--drc-surface-subtle);
  color: var(--drc-text-muted);
}

.drc_emptyIcon_753fc4 {
  margin-bottom: 6px;
}

.drc_emptyText_753fc4 {
  font-size: 0.875rem;
  font-weight: 500;
}

.drc_loadMoreWrap_753fc4 {
  display: flex;
  justify-content: center;
  margin-top: 14px;
}

.drc_bottomComposerWrap_753fc4 {
  margin-top: 14px;
}

@media (max-width: 640px) {
  .drc_header_753fc4 {
    gap: 10px;
  }

  .drc_headerRight_753fc4 {
    width: 100%;
  }

  .drc_searchWrap_753fc4 {
    flex: 1 1 160px;
  }

  .drc_searchInput_753fc4 {
    width: 100%;
  }
}

@media (max-width: 480px) {
  .drc_header_753fc4 {
    padding-bottom: 10px;
    margin-bottom: 12px;
  }

  .drc_headerRight_753fc4 {
    flex-direction: column;
    align-items: stretch;
  }

  .drc_searchWrap_753fc4 {
    width: 100%;
    flex: none;
  }

  .drc_empty_753fc4 {
    padding: 28px 12px;
  }
}

@media (max-width: 360px) {
  .drc_title_753fc4 {
    font-size: 0.98rem;
  }

  .drc_empty_753fc4 {
    padding: 22px 10px;
  }
}
`,document.head.appendChild(dn)));var On,dn,O={header:"drc_header_753fc4",headerLeft:"drc_headerLeft_753fc4",headerRight:"drc_headerRight_753fc4",title:"drc_title_753fc4",countBadge:"drc_countBadge_753fc4",searchWrap:"drc_searchWrap_753fc4",searchIcon:"drc_searchIcon_753fc4",searchInput:"drc_searchInput_753fc4",searchClear:"drc_searchClear_753fc4",empty:"drc_empty_753fc4",emptyIcon:"drc_emptyIcon_753fc4",emptyText:"drc_emptyText_753fc4",loadMoreWrap:"drc_loadMoreWrap_753fc4",bottomComposerWrap:"drc_bottomComposerWrap_753fc4"};var qn=()=>{let{comments:e,config:n,labels:r,styles:t,classes:a,renderers:c,sortBy:o,setSortBy:i,searchQuery:s,setSearchQuery:l,hasMore:d,isLoadingMore:m,onLoadMore:u}=U(),E=react.useMemo(()=>Un(e,n.softDeleteHandling),[e,n.softDeleteHandling]),w=react.useMemo(()=>Fn(e,s),[e,s]),L=[{value:"newest",label:r.sortNewest},{value:"oldest",label:r.sortOldest},{value:"mostUpvoted",label:r.sortPopular}],k=n.composerPosition==="top"||n.composerPosition==="both",P=n.composerPosition==="bottom"||n.composerPosition==="both";return jsxRuntime.jsxs("div",{children:[jsxRuntime.jsxs("header",{className:[O.header,a.header].filter(Boolean).join(" "),style:t.header,children:[jsxRuntime.jsxs("div",{className:O.headerLeft,children:[jsxRuntime.jsx("h2",{className:[O.title,a.title].filter(Boolean).join(" "),style:t.title,children:r.title}),jsxRuntime.jsx("span",{className:[O.countBadge,a.countBadge].filter(Boolean).join(" "),style:t.countBadge,children:E})]}),jsxRuntime.jsxs("div",{className:O.headerRight,children:[n.showSearchControl&&jsxRuntime.jsxs("div",{className:O.searchWrap,children:[jsxRuntime.jsx("span",{className:O.searchIcon,children:jsxRuntime.jsx(at,{size:14})}),jsxRuntime.jsx("input",{type:"text",value:s,onChange:_=>l(_.target.value),placeholder:r.searchPlaceholder,"aria-label":r.searchPlaceholder,className:[O.searchInput,a.searchInput].filter(Boolean).join(" "),style:t.searchInput}),s&&jsxRuntime.jsx("span",{className:O.searchClear,children:jsxRuntime.jsx(I,{variant:"ghost",size:"sm",ariaLabel:"Clear search",onClick:()=>l(""),children:jsxRuntime.jsx(Ve,{size:13})})})]}),n.showSortControl&&jsxRuntime.jsx(gt,{value:o,onChange:_=>i(_),options:L,ariaLabel:"Sort comments",style:t.sortSelect})]})]}),k&&jsxRuntime.jsx(ye,{}),w.length===0?c.emptyState?jsxRuntime.jsx(jsxRuntime.Fragment,{children:c.emptyState()}):jsxRuntime.jsxs("div",{className:[O.empty,a.emptyState].filter(Boolean).join(" "),style:t.emptyState,children:[jsxRuntime.jsx("div",{className:O.emptyIcon,children:jsxRuntime.jsx(st,{size:24})}),jsxRuntime.jsx("div",{className:O.emptyText,children:s.trim()?r.noSearchResults:r.noComments})]}):jsxRuntime.jsx("div",{children:w.map(_=>jsxRuntime.jsx(on,{comment:_,depth:0},_.id))}),d&&u&&jsxRuntime.jsx("div",{className:O.loadMoreWrap,children:jsxRuntime.jsx(I,{variant:"secondary",size:"md",disabled:m,onClick:()=>u(),className:a.loadMoreButton,style:t.loadMoreButton,children:m?r.loadingMore:r.loadMoreComments})}),P&&jsxRuntime.jsx("div",{className:O.bottomComposerWrap,children:jsxRuntime.jsx(ye,{})})]})};var Hn={idKey:e=>String(e.id||e._id||e.uuid||""),parentIdKey:e=>e.parentId??e.parent_id??e.message_parent_uuid??null,contentKey:e=>String(e.content??e.message??e.text??e.body??""),createdAtKey:e=>e.createdAt??e.created_at??e.timestamp??new Date,updatedAtKey:e=>e.updatedAt??e.updated_at??void 0,deletedAtKey:e=>e.deletedAt??e.deleted_at??void 0,authorKey:e=>{if(e.author&&typeof e.author=="object")return e.author;if(e.user&&typeof e.user=="object"){let n=e.user;return {id:String(n.id||n.uuid||"anonymous"),name:String(n.name||n.username||"Anonymous"),avatarUrl:n.avatarUrl||n.avatar||n.image,role:n.role,email:n.email,badge:n.badge}}return {id:String(e.authorId||e.userId||e.user_id||"anonymous"),name:String(e.authorName||e.userName||e.user_name||"Anonymous"),avatarUrl:e.authorAvatar||e.userAvatar||e.avatar_url,role:e.authorRole||e.role,email:e.authorEmail||e.email}},reactionsKey:e=>Array.isArray(e.reactions)?e.reactions:[],isPinnedKey:e=>!!(e.isPinned??e.is_pinned??e.pinned),replyCountKey:e=>{let n=e._count;return e.replyCount??e.reply_count??n?.replies},repliesKey:e=>e.replies??e.children},Ke={idKey:"uuid",parentIdKey:"message_parent_uuid",contentKey:"message",createdAtKey:"created_at",updatedAtKey:"updated_at",deletedAtKey:"deleted_at",authorKey:e=>{let n=e,r=e.user;return r?{id:String(r.uuid||r.id||e.author_id||"user-1"),name:r.name||r.username||e.author_name||"User",avatarUrl:r.avatarUrl||r.avatar||e.author_avatar,role:r.role||e.author_role}:{id:String(e.author_id||n.user_id||n.authorId||e.uuid||"user-1"),name:String(e.author_name||n.user_name||n.authorName||"User"),avatarUrl:e.author_avatar||n.avatar_url||n.avatar,role:e.author_role||n.role}},reactionsKey:"reactions",isPinnedKey:"is_pinned",replyCountKey:"reply_count"},$n={idKey:"id",parentIdKey:"parentId",contentKey:"content",createdAtKey:"createdAt",updatedAtKey:"updatedAt",deletedAtKey:"deletedAt",authorKey:e=>{let n=e.author||e.user;return {id:String(n?.id||e.authorId||"anonymous"),name:n?.name||"Anonymous",avatarUrl:n?.avatarUrl??n?.image??void 0,role:n?.role??void 0}},reactionsKey:"reactions",isPinnedKey:"isPinned",replyCountKey:e=>e._count?.replies,repliesKey:"replies"},Vn={idKey:"id",parentIdKey:"parent_id",contentKey:e=>e.content??e.body??"",createdAtKey:"created_at",updatedAtKey:"updated_at",deletedAtKey:"deleted_at",authorKey:e=>{let n=e.profiles;return {id:String(n?.id||e.user_id||e.author_id||"anonymous"),name:n?.full_name||n?.name||n?.username||"Anonymous",avatarUrl:n?.avatar_url??void 0,role:n?.role??void 0}},reactionsKey:"reactions",isPinnedKey:"is_pinned",replyCountKey:"reply_count"},Qn={idKey:"id",parentIdKey:"parent_id",contentKey:"content",createdAtKey:"created_at",updatedAtKey:"updated_at",deletedAtKey:"deleted_at",authorKey:e=>({id:String(e.author_id||"anonymous"),name:e.author_name||"Anonymous",avatarUrl:e.author_avatar??void 0,role:e.author_role??void 0}),reactionsKey:"reactions",isPinnedKey:"is_pinned",replyCountKey:"reply_count"},xt=Ke,or=xt;var vt=false;function We(e){if(!(!e||e==="default")){if(typeof e=="string")switch(e){case "room-chat":return !vt&&typeof process<"u"&&process.env?.NODE_ENV!=="production"&&(vt=true,console.warn('[dot-react-comment-lib] schema="room-chat" is deprecated. Use schema="chat" or schema="typeorm" instead.')),Ke;case "chat":case "typeorm":return Ke;case "prisma":return $n;case "supabase":return Vn;case "snake-case":return Qn;default:return}return e}}function j(e,n,r){if(n==null)return r;if(typeof n=="function")return n(e);if(typeof n=="string"&&typeof e=="object"&&e!==null){let t=e[n];return t??r}return r}function Re(e,n,r=0){let t=n||Hn,a=j(e,t.idKey,"")??"",c=j(e,t.parentIdKey,null)??null,o=j(e,t.contentKey,"")??"",i=j(e,t.createdAtKey,new Date)??new Date,s=j(e,t.updatedAtKey,void 0),l=j(e,t.deletedAtKey,void 0),d,m=j(e,t.authorKey,void 0);if(m&&typeof m=="object")d=m;else {let P=j(e,t.authorIdKey,"anonymous")||"anonymous",_=j(e,t.authorNameKey,"Anonymous")||"Anonymous",F=j(e,t.authorAvatarKey,void 0),q=j(e,t.authorRoleKey,void 0);d={id:String(P),name:String(_),avatarUrl:F,role:q};}let u=j(e,t.reactionsKey,[])||[],E=!!j(e,t.isPinnedKey,false),w=j(e,t.replyCountKey,void 0),L=j(e,t.repliesKey,void 0),k;return Array.isArray(L)&&L.length>0&&(k=L.map(P=>Re(P,n,r+1))),{id:String(a),parentId:c?String(c):null,content:String(o),createdAt:i,updatedAt:s||null,deletedAt:l||null,author:d,reactions:u,isPinned:E,depth:r,replyCount:typeof w=="number"?w:void 0,replies:k,raw:e}}function bt(e){return [...e].sort((n,r)=>new Date(n.createdAt).getTime()-new Date(r.createdAt).getTime()).map(n=>n.replies&&n.replies.length>0?{...n,replies:bt(n.replies)}:n)}function Ne(e,n="newest"){return [...e].sort((t,a)=>{if(t.isPinned&&!a.isPinned)return  -1;if(!t.isPinned&&a.isPinned)return 1;let c=new Date(t.createdAt).getTime(),o=new Date(a.createdAt).getTime();switch(n){case "oldest":return c-o;case "mostUpvoted":{let i=(t.reactions||[]).reduce((l,d)=>l+d.count,0),s=(a.reactions||[]).reduce((l,d)=>l+d.count,0);return s!==i?s-i:o-c}case "mostReplies":{let i=t.replies?.length||0,s=a.replies?.length||0;return s!==i?s-i:o-c}default:return o-c}}).map(t=>t.replies&&t.replies.length>0?{...t,replies:bt(t.replies)}:t)}typeof document<"u"&&(Yn="drc-style-85b38e",document.getElementById(Yn)||(sn=document.createElement("style"),sn.id=Yn,sn.textContent=`:where(.drcThemeRoot) {
  --drc-bg: transparent;
  --drc-surface: #ffffff;
  --drc-surface-subtle: #f8fafc;
  --drc-surface-hover: #f1f5f9;
  --drc-border: #e2e8f0;
  --drc-border-focus: #6366f1;
  --drc-text: #0f172a;
  --drc-text-muted: #64748b;
  --drc-accent: #4f46e5;
  --drc-accent-contrast: #ffffff;
  --drc-accent-soft: rgba(79, 70, 229, 0.1);
  --drc-danger: #dc2626;
  --drc-danger-soft: rgba(220, 38, 38, 0.08);
  --drc-radius: 10px;
  --drc-radius-sm: 6px;
  --drc-font: inherit;
  --drc-shadow: 0 8px 24px rgba(15, 23, 42, 0.12);
}`,document.head.appendChild(sn)));var Yn,sn;typeof document<"u"&&(Xn="drc-style-074a71",document.getElementById(Xn)||(cn=document.createElement("style"),cn.id=Xn,cn.textContent=`.drc_root_074a71 {
  width: 100%;
  max-width: 820px;
  margin: 0 auto;
  box-sizing: border-box;
  min-width: 0;
  overflow-x: clip;
  font-family: var(--drc-font);
  color: var(--drc-text);
  background-color: var(--drc-bg);
}

@media (max-width: 768px) {
  .drc_root_074a71 {
    --drc-indent-responsive: 20px;
  }
}

@media (max-width: 640px) {
  .drc_root_074a71 {
    --drc-indent-responsive: 14px;
  }
}

@media (max-width: 480px) {
  .drc_root_074a71 {
    --drc-indent-responsive: 10px;
    font-size: 0.94rem;
  }
}

@media (max-width: 360px) {
  .drc_root_074a71 {
    --drc-indent-responsive: 8px;
    font-size: 0.9rem;
  }
}
`,document.head.appendChild(cn)));var Xn,cn,Ct={root:"drc_root_074a71"};function ar({comments:e=[],schema:n,currentUser:r,config:t,permissions:a,labels:c,styles:o={},classes:i={},renderers:s,onSubmitComment:l,onEditComment:d,onDeleteComment:m,onReactComment:u,onPinComment:E,onReportComment:w,onSortChange:L,hasMore:k,isLoadingMore:P,onLoadMore:_,onLoadReplies:F,mentionUsers:q,onSearchMentions:K,onMentionClick:v,searchQuery:x,onSearchChange:h,highlightedCommentId:C,formatDate:T,className:R,style:S}){let A=react.useMemo(()=>We(n),[n]),Q=t?.enableNesting!==false,$=t?.maxDepth??1/0,V=t?.sortBy??"newest",Y=react.useMemo(()=>{let X=e.map(Z=>Re(Z,A,0));if(!Q)return Ne(X,V);let te=Be(X,$);return Ne(te,V)},[e,A,Q,$,V]),ce=["drcThemeRoot",Ct.root,R,i.root].filter(Boolean).join(" ");return jsxRuntime.jsx("div",{className:ce,style:{...o.root,...S},children:jsxRuntime.jsx(xn,{comments:Y,currentUser:r,config:t,permissions:a,labels:c,styles:o,classes:i,renderers:s,formatDate:T,sortBy:V,onSortChange:L,searchQuery:x,onSearchChange:h,highlightedCommentId:C,hasMore:k,isLoadingMore:P,onLoadMore:_,onLoadReplies:F,mentionUsers:q,onSearchMentions:K,onMentionClick:v,onSubmitComment:l,onEditComment:d,onDeleteComment:m,onReactComment:u,onPinComment:E,onReportComment:w,children:jsxRuntime.jsx(qn,{})})})}function cr({initialData:e=[],schema:n,enableNesting:r=true,maxDepth:t=1/0,sortBy:a="newest",currentUser:c,onError:o}){let i=react.useMemo(()=>We(n),[n]),s=react.useMemo(()=>{let v=e.map(x=>Re(x,i,0));return r?Be(v,t):v},[e,i,r,t]),[l,d]=react.useState(s),[m,u]=react.useState(a),E=react.useRef(l);react.useEffect(()=>{E.current=l;},[l]);let w=react.useCallback(async(v,x)=>{let h=E.current;if(v(),!!x)try{return await x()}catch(C){throw d(h),o?.(C),C}},[o]),L=react.useMemo(()=>Ne(l,m),[l,m]),k=(v,x=null,h=c||{id:"anonymous",name:"Anonymous"})=>{let C={id:typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`cmt-${Date.now()}-${Math.random().toString(36).substring(2,7)}`,parentId:x,content:v,createdAt:new Date,author:h,reactions:[],depth:0,replies:[]};return d(T=>gn(T,C,x,t)),C},P=(v,x)=>{d(h=>fe(h,v,C=>({...C,content:x,updatedAt:new Date})));},_=(v,x=true)=>{d(h=>Qe(h,v,x));},F=(v,x,h=c||{id:"current",name:"You"})=>{d(C=>fe(C,v,T=>{let R=[...T.reactions||[]],S=R.findIndex(A=>A.emoji===x);if(S>=0){let A=R[S];if(A.hasReacted){let Q=A.count-1;Q<=0?R.splice(S,1):R[S]={...A,count:Q,hasReacted:false,users:(A.users||[]).filter($=>typeof $=="string"?$!==h.id:$.id!==h.id)};}else R[S]={...A,count:A.count+1,hasReacted:true,users:[...A.users||[],h]};}else R.push({emoji:x,count:1,hasReacted:true,users:[h]});return {...T,reactions:R}}));},q=v=>{d(x=>fe(x,v,h=>({...h,isPinned:!h.isPinned})));},K=react.useMemo(()=>{function v(x){return x.reduce((h,C)=>h+1+(C.replies?v(C.replies):0),0)}return v(l)},[l]);return {comments:L,rawTree:l,setTree:d,sortBy:m,setSortBy:u,addComment:k,editComment:P,deleteComment:_,reactToComment:F,pinComment:q,runOptimistic:w,totalComments:K}}exports.CommentActions=bn;exports.CommentAvatar=he;exports.CommentComposer=ye;exports.CommentItem=on;exports.CommentList=qn;exports.CommentProvider=xn;exports.EmojiReactionPicker=Ln;exports.MentionPopover=Mn;exports.NestedComments=ar;exports.ThreadConnector=jn;exports.buildCommentTree=Be;exports.chatSchemaMapping=xt;exports.defaultConfig=un;exports.defaultFieldMapping=Hn;exports.defaultLabels=fn;exports.deleteCommentInTree=Qe;exports.findCommentInTree=ie;exports.flattenCommentTree=Pt;exports.formatRelativeTime=hn;exports.getInitials=Cn;exports.insertCommentInTree=gn;exports.normalizeComment=Re;exports.parseCommentTokens=Sn;exports.prismaSchemaMapping=$n;exports.renderCommentTokens=Bn;exports.resolveSchemaMapping=We;exports.resolveValue=j;exports.roomChatSchemaMapping=or;exports.snakeCaseSchemaMapping=Qn;exports.sortCommentTree=Ne;exports.stringToColor=_n;exports.supabaseSchemaMapping=Vn;exports.typeOrmSchemaMapping=Ke;exports.updateCommentInTree=fe;exports.useCommentContext=U;exports.useCommentTree=cr;