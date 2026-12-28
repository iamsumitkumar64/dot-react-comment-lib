'use strict';var react=require('react'),jsxRuntime=require('react/jsx-runtime');typeof document<"u"&&(Tn="drc-style-e46adb",document.getElementById(Tn)||(rn=document.createElement("style"),rn.id=Tn,rn.textContent=`.drc_btn_e46adb {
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
`,document.head.appendChild(rn)));var Tn,rn,on={btn:"drc_btn_e46adb",sm:"drc_sm_e46adb",md:"drc_md_e46adb",primary:"drc_primary_e46adb",secondary:"drc_secondary_e46adb",ghost:"drc_ghost_e46adb",danger:"drc_danger_e46adb"};var I=({children:e,onClick:n,disabled:r,type:t="button",variant:o="ghost",size:l="sm",title:i,ariaLabel:a,className:s,style:m})=>jsxRuntime.jsx("button",{type:t,onClick:n,disabled:r,title:i,"aria-label":a,style:m,className:[on.btn,on[o],on[l],s].filter(Boolean).join(" "),children:e});typeof document<"u"&&(Rn="drc-style-dd1dc8",document.getElementById(Rn)||(an=document.createElement("style"),an.id=Rn,an.textContent=`.drc_backdrop_dd1dc8 {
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
`,document.head.appendChild(an)));var Rn,an,je={backdrop:"drc_backdrop_dd1dc8",dialog:"drc_dialog_dd1dc8",title:"drc_title_dd1dc8",description:"drc_description_dd1dc8",actions:"drc_actions_dd1dc8"};var gt=({open:e,title:n,description:r,confirmLabel:t,cancelLabel:o,onConfirm:l,onCancel:i})=>(react.useEffect(()=>{if(!e)return;let a=s=>{s.key==="Escape"&&i();};return document.addEventListener("keydown",a),()=>document.removeEventListener("keydown",a)},[e,i]),e?jsxRuntime.jsx("div",{className:je.backdrop,role:"dialog","aria-modal":"true",onClick:i,children:jsxRuntime.jsxs("div",{className:je.dialog,onClick:a=>a.stopPropagation(),children:[jsxRuntime.jsx("h3",{className:je.title,children:n}),jsxRuntime.jsx("p",{className:je.description,children:r}),jsxRuntime.jsxs("div",{className:je.actions,children:[jsxRuntime.jsx(I,{variant:"secondary",size:"sm",onClick:i,children:o}),jsxRuntime.jsx(I,{variant:"danger",size:"sm",onClick:l,children:t})]})]})}):null);var vt=({size:e=14})=>jsxRuntime.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[jsxRuntime.jsx("polyline",{points:"9 17 4 12 9 7"}),jsxRuntime.jsx("path",{d:"M20 18v-2a4 4 0 0 0-4-4H4"})]}),bt=({size:e=14})=>jsxRuntime.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[jsxRuntime.jsx("path",{d:"M12 20h9"}),jsxRuntime.jsx("path",{d:"M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"})]}),yt=({size:e=14})=>jsxRuntime.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[jsxRuntime.jsx("polyline",{points:"3 6 5 6 21 6"}),jsxRuntime.jsx("path",{d:"M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"}),jsxRuntime.jsx("path",{d:"M10 11v6"}),jsxRuntime.jsx("path",{d:"M14 11v6"})]}),dn=({size:e=14})=>jsxRuntime.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[jsxRuntime.jsx("path",{d:"M12 17v5"}),jsxRuntime.jsx("path",{d:"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"})]}),xt=({size:e=14})=>jsxRuntime.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[jsxRuntime.jsx("path",{d:"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"}),jsxRuntime.jsx("line",{x1:"4",y1:"22",x2:"4",y2:"15"})]}),sn=({size:e=15})=>jsxRuntime.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[jsxRuntime.jsx("circle",{cx:"12",cy:"12",r:"10"}),jsxRuntime.jsx("path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}),jsxRuntime.jsx("line",{x1:"9",y1:"9",x2:"9.01",y2:"9"}),jsxRuntime.jsx("line",{x1:"15",y1:"9",x2:"15.01",y2:"9"})]}),_t=({size:e=14})=>jsxRuntime.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[jsxRuntime.jsx("line",{x1:"22",y1:"2",x2:"11",y2:"13"}),jsxRuntime.jsx("polygon",{points:"22 2 15 22 11 13 2 9 22 2"})]}),Qe=({size:e=14})=>jsxRuntime.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[jsxRuntime.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),jsxRuntime.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]}),Ct=({size:e=14})=>jsxRuntime.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[jsxRuntime.jsx("circle",{cx:"11",cy:"11",r:"8"}),jsxRuntime.jsx("line",{x1:"21",y1:"21",x2:"16.65",y2:"16.65"})]}),wt=({size:e=14})=>jsxRuntime.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:jsxRuntime.jsx("polyline",{points:"6 9 12 15 18 9"})}),kt=({size:e=14})=>jsxRuntime.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:jsxRuntime.jsx("polyline",{points:"18 15 12 9 6 15"})}),Tt=({size:e=24})=>jsxRuntime.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.6,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:jsxRuntime.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})}),Rt=({size:e=14})=>jsxRuntime.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:jsxRuntime.jsx("polyline",{points:"18 15 12 9 6 15"})}),Nt=({size:e=14})=>jsxRuntime.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:jsxRuntime.jsx("polyline",{points:"6 9 12 15 18 9"})}),It=({size:e=15})=>jsxRuntime.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:jsxRuntime.jsx("path",{d:"M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"})}),At=({size:e=14})=>jsxRuntime.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[jsxRuntime.jsx("path",{d:"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"}),jsxRuntime.jsx("path",{d:"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"})]}),cn=({size:e=14})=>jsxRuntime.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[jsxRuntime.jsx("path",{d:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}),jsxRuntime.jsx("polyline",{points:"14 2 14 8 20 8"})]}),Bt=({size:e=14})=>jsxRuntime.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:jsxRuntime.jsx("polyline",{points:"20 6 9 17 4 12"})});var Nn={enableNesting:true,maxDepth:1/0,maxDepthBehavior:"hide-reply",indentMode:"capped",maxVisualDepth:4,showReplyToContext:"deep",continueThreadDepth:1/0,indentSize:28,showAvatars:true,avatarShape:"circle",showThreadLines:true,collapsible:true,defaultExpanded:true,initialVisibleReplies:1/0,enableReactions:true,quickReactions:["\u{1F44D}","\u2764\uFE0F","\u{1F525}","\u{1F389}","\u{1F680}","\u{1F440}"],enableEmojiPicker:true,voteMode:"none",enableAttachments:false,maxAttachments:5,acceptedFileTypes:"image/*,.pdf,.txt",persistDrafts:false,draftKey:"default",showCharacterCount:false,softDeleteHandling:"placeholder",composerPosition:"top",showSortControl:true,sortBy:"newest",minContentLength:1,maxContentLength:5e3,autoFocusOnReply:true,enableMentions:false,linkifyUrls:true,enableBasicFormatting:false,showSearchControl:false,optimistic:false};var In={title:"Comments",writeCommentPlaceholder:"Write a thoughtful comment...",writeReplyPlaceholder:"Write a reply...",postButton:"Comment",replyButton:"Reply",cancelButton:"Cancel",saveButton:"Save changes",editAction:"Edit",deleteAction:"Delete",replyAction:"Reply",pinAction:"Pin to top",unpinAction:"Unpin",reportAction:"Report",copyLinkAction:"Copy link",copiedLinkTag:"Copied!",attachFileAction:"Attach file",uploadingAttachment:"Uploading...",editedTag:"edited",pinnedTag:"Pinned",deletedMessage:"This comment has been deleted.",replyingTo:e=>`Replying to @${e}`,continueThread:"Continue this thread \u2192",backToFullThread:"\u2190 Back to full thread",loadMoreReplies:"Load more replies",loadMoreComments:"Load more comments",loadingMore:"Loading...",hideReplies:"Hide replies",viewReplies:e=>e===1?"1 reply":`${e} replies`,showMoreReplies:e=>e===1?"Show 1 more reply":`Show ${e} more replies`,noComments:"No comments yet. Start the conversation!",searchPlaceholder:"Search comments...",noSearchResults:"No comments match your search.",sortNewest:"Newest first",sortOldest:"Oldest first",sortPopular:"Most upvoted",confirmDeleteTitle:"Delete Comment",confirmDeleteBody:"Are you sure you want to delete this comment? This action cannot be undone.",validationRequired:"Comment cannot be empty.",validationMinLength:e=>`Comment must be at least ${e} characters.`,validationMaxLength:e=>`Comment cannot exceed ${e} characters.`};function An(e){if(!e)return "";let n=e instanceof Date?e:new Date(e);if(isNaN(n.getTime()))return String(e);let r=new Date,t=Math.floor((r.getTime()-n.getTime())/1e3);if(t<30)return "Just now";if(t<60)return `${t}s ago`;let o=Math.floor(t/60);if(o<60)return `${o}m ago`;let l=Math.floor(o/60);if(l<24)return `${l}h ago`;let i=Math.floor(l/24);return i===1?"Yesterday":i<7?`${i}d ago`:i<30?`${Math.floor(i/7)}w ago`:n.toLocaleDateString(void 0,{month:"short",day:"numeric",year:n.getFullYear()!==r.getFullYear()?"numeric":void 0})}function Mt(e,n,r){e.depth=Math.min(n,r),e.replies&&e.replies.length>0&&e.replies.forEach(t=>Mt(t,e.depth+1,r));}function Ge(e,n=1/0){let r=new Map,t=new Map,o=[];e.forEach(i=>{r.set(i.id,{...i,replies:i.replies?i.replies.map(a=>({...a})):[],depth:0});});let l=(i,a)=>{if(i===a)return  true;let s=new Set([a]),m=i;for(;m;){if(s.has(m))return  true;s.add(m),m=t.get(m);}return  false};return r.forEach(i=>{if(i.parentId&&r.has(i.parentId)&&!l(i.parentId,i.id)){let a=r.get(i.parentId);a.replies||(a.replies=[]),t.set(i.id,i.parentId),a.replies.push(i);}else t.set(i.id,null),o.push(i);}),o.forEach(i=>Mt(i,0,n)),o}function Yt(e){let n=[];function r(t){t.forEach(o=>{n.push(o),o.replies&&o.replies.length>0&&r(o.replies);});}return r(e),n}function X(e,n){for(let r of e){if(r.id===n)return r;if(r.replies&&r.replies.length>0){let t=X(r.replies,n);if(t)return t}}return null}function Bn(e,n,r=null,t=1/0){if(!r)return [{...n,parentId:null,depth:0},...e];let o=false,l=a=>a.map(s=>s.id===r?(o=true,{...s,replies:[...s.replies||[],{...n,depth:Math.min(s.depth+1,t)}]}):s.replies&&s.replies.length>0?{...s,replies:l(s.replies)}:s),i=l(e);return o?i:[{...n,parentId:null,depth:0},...e]}function Re(e,n,r){return e.map(t=>t.id===n?r(t):t.replies&&t.replies.length>0?{...t,replies:Re(t.replies,n,r)}:t)}function ln(e,n,r=true){return r?Re(e,n,t=>({...t,deletedAt:new Date,content:""})):e.filter(t=>t.id!==n).map(t=>t.replies&&t.replies.length>0?{...t,replies:ln(t.replies,n,false)}:t)}function Mn(e,n,r=[]){for(let t of e){if(t.id===n)return r;if(t.replies&&t.replies.length>0){let o=Mn(t.replies,n,[...r,t.id]);if(o)return o}}return null}var Lt=react.createContext(null);function Ln({children:e,comments:n,currentUser:r,config:t,permissions:o={},labels:l,styles:i={},classes:a={},renderers:s={},formatDate:m=An,sortBy:d,onSortChange:p,searchQuery:v,onSearchChange:U,highlightedCommentId:P,hasMore:Q,isLoadingMore:B,onLoadMore:M,onLoadReplies:O,onContinueThread:j,mentionUsers:z,onSearchMentions:k,onMentionClick:G,onUploadAttachment:b,getCommentUrl:u,onCopyLink:x,onSubmitComment:_,onEditComment:$,onDeleteComment:L,onReactComment:F,onVoteComment:S,onPinComment:K,onReportComment:E}){let W=react.useMemo(()=>({...Nn,...t}),[t]),ie=react.useMemo(()=>({...In,...l}),[l]),[fe,ye]=react.useState(d||W.sortBy),ne=d||fe,de=react.useCallback(f=>{ye(f),p?.(f);},[p]),[_e,te]=react.useState(""),he=v!==void 0?v:_e,ge=react.useCallback(f=>{te(f),U?.(f);},[U]),[Be,ve]=react.useState(null),[Ce,we]=react.useState(null),[De,Oe]=react.useState(null),[se,ke]=react.useState(new Set),Te=react.useMemo(()=>{let f=new Set;if(!P)return f;let g=Mn(n,P);return g&&g.forEach(T=>f.add(T)),f},[P,n]),ee=react.useCallback(f=>{ke(g=>{let T=new Set(g);return T.has(f)?T.delete(f):T.add(f),T});},[]),N=react.useCallback(f=>{if(!W.collapsible||Te.has(f)&&!se.has(f))return  false;let g=se.has(f);return W.defaultExpanded?g:!g},[W.collapsible,W.defaultExpanded,se,Te]),c=react.useCallback(async(f,g=null,T)=>{try{let ce=g,Le=ce?X(n,ce)??void 0:void 0;return Le&&W.maxDepthBehavior==="flatten"&&Le.depth>=W.maxDepth&&(ce=Le.parentId,Le=ce?X(n,ce)??void 0:void 0),await _?.({content:f,parentId:ce,parentComment:Le,attachments:T}),ve(null),!0}catch(ce){return console.error("[dot-react-comment-lib] Error submitting comment:",ce),false}},[n,W.maxDepth,W.maxDepthBehavior,_]),y=react.useCallback(async(f,g)=>{try{let T=X(n,f);return T?(await $?.({id:f,content:g,comment:T}),we(null),!0):!1}catch(T){return console.error("[dot-react-comment-lib] Error editing comment:",T),false}},[n,$]),R=react.useCallback(async f=>{try{let g=X(n,f);return g?(await L?.({id:f,comment:g}),!0):!1}catch(g){return console.error("[dot-react-comment-lib] Error deleting comment:",g),false}},[n,L]),re=react.useCallback(async(f,g)=>{try{let T=X(n,f);if(!T)return !1;let Le=T.reactions?.find(qt=>qt.emoji===g)?.hasReacted?"remove":"add";return await F?.({id:f,emoji:g,comment:T,action:Le}),!0}catch(T){return console.error("[dot-react-comment-lib] Error reacting to comment:",T),false}},[n,F]),Y=react.useCallback(async f=>{try{let g=X(n,f);return g?(await K?.({id:f,isPinned:!g.isPinned,comment:g}),!0):!1}catch(g){return console.error("[dot-react-comment-lib] Error pinning comment:",g),false}},[n,K]),Me=react.useCallback(async f=>{try{let g=X(n,f);return g?(await E?.({id:f,comment:g}),!0):!1}catch(g){return console.error("[dot-react-comment-lib] Error reporting comment:",g),false}},[n,E]),Ve=react.useCallback(async(f,g)=>{try{let T=X(n,f);return T?(await S?.({id:f,direction:g,comment:T}),!0):!1}catch(T){return console.error("[dot-react-comment-lib] Error voting on comment:",T),false}},[n,S]),$e=react.useCallback(async f=>{let g=X(n,f);if(!g)return null;let T=u?u(g):`#comment-${f}`;try{return typeof navigator<"u"&&navigator.clipboard?.writeText&&await navigator.clipboard.writeText(T),x?.({id:f,url:T,comment:g}),T}catch(ce){return console.error("[dot-react-comment-lib] Error copying comment link:",ce),null}},[n,u,x]),He=react.useMemo(()=>({comments:n,currentUser:r,config:W,permissions:o,labels:ie,styles:i,classes:a,renderers:s,sortBy:ne,setSortBy:de,searchQuery:he,setSearchQuery:ge,highlightedCommentId:P,focusedCommentId:De,setFocusedCommentId:Oe,activeReplyId:Be,setActiveReplyId:ve,activeEditId:Ce,setActiveEditId:we,collapsedIds:se,toggleCollapse:ee,isCollapsed:N,hasMore:Q,isLoadingMore:B,onLoadMore:M,onLoadReplies:O,onContinueThread:j,mentionUsers:z,onSearchMentions:k,onMentionClick:G,onUploadAttachment:b,getCommentUrl:u,hasCopyLink:!!(u||x),handleSubmitComment:c,handleEditComment:y,handleDeleteComment:R,handleReactComment:re,handleVoteComment:Ve,handlePinComment:Y,handleReportComment:Me,handleCopyLink:$e,formatDate:m}),[n,r,W,o,ie,i,a,s,ne,de,he,ge,P,De,Be,Ce,se,ee,N,Q,B,M,O,j,z,k,G,b,u,x,c,y,R,re,Ve,Y,Me,$e,m]);return jsxRuntime.jsx(Lt.Provider,{value:He,children:e})}function J(){let e=react.useContext(Lt);if(!e)throw new Error("useCommentContext must be used within a <CommentProvider>");return e}typeof document<"u"&&(Sn="drc-style-05776d",document.getElementById(Sn)||(pn=document.createElement("style"),pn.id=Sn,pn.textContent=`.drc_actions_05776d {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  margin-top: 6px;
}

.drc_voteGroup_05776d {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 1px 4px;
  border-radius: 999px;
  border: 1px solid var(--drc-border);
  background-color: var(--drc-surface-subtle);
  margin-right: 4px;
}

.drc_voteBtn_05776d {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  color: var(--drc-text-muted);
  cursor: pointer;
  padding: 2px 4px;
  border-radius: 999px;
  transition: color 120ms, background-color 120ms;
}

.drc_voteBtn_05776d:hover {
  background-color: var(--drc-surface-hover);
  color: var(--drc-text);
}

.drc_voteBtnActive_05776d {
  color: var(--drc-accent);
  background-color: var(--drc-accent-soft);
}

.drc_voteScore_05776d {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--drc-text);
  padding: 0 3px;
  font-variant-numeric: tabular-nums;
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
`,document.head.appendChild(pn)));var Sn,pn,Ne={actions:"drc_actions_05776d",voteGroup:"drc_voteGroup_05776d",voteBtn:"drc_voteBtn_05776d",voteBtnActive:"drc_voteBtnActive_05776d",voteScore:"drc_voteScore_05776d"};function Pn({comment:e,canReply:n,canEdit:r,canDelete:t,canPin:o,canReport:l}){let{config:i,labels:a,styles:s,classes:m,activeReplyId:d,setActiveReplyId:p,activeEditId:v,setActiveEditId:U,hasCopyLink:P,handleDeleteComment:Q,handlePinComment:B,handleReportComment:M,handleVoteComment:O,handleCopyLink:j}=J(),[z,k]=react.useState(false),[G,b]=react.useState(false);if(e.deletedAt)return null;let u=i.voteMode!=="none";return !u&&!n&&!r&&!t&&!o&&!l&&!P?null:jsxRuntime.jsxs("div",{className:[Ne.actions,m.actions].filter(Boolean).join(" "),style:s.actionsContainer,children:[u&&jsxRuntime.jsxs("div",{className:Ne.voteGroup,style:s.voteContainer,children:[jsxRuntime.jsx("button",{type:"button","aria-label":"Upvote","aria-pressed":e.userVote==="up",onClick:()=>O(e.id,"up"),style:s.voteButton,className:[Ne.voteBtn,e.userVote==="up"?Ne.voteBtnActive:""].filter(Boolean).join(" "),children:jsxRuntime.jsx(Rt,{size:13})}),jsxRuntime.jsx("span",{className:Ne.voteScore,children:e.voteScore??0}),i.voteMode==="updown"&&jsxRuntime.jsx("button",{type:"button","aria-label":"Downvote","aria-pressed":e.userVote==="down",onClick:()=>O(e.id,"down"),style:s.voteButton,className:[Ne.voteBtn,e.userVote==="down"?Ne.voteBtnActive:""].filter(Boolean).join(" "),children:jsxRuntime.jsx(Nt,{size:13})})]}),n&&jsxRuntime.jsxs(I,{variant:"ghost",size:"sm",onClick:()=>p(d===e.id?null:e.id),style:s.replyButton,children:[jsxRuntime.jsx(vt,{size:14}),jsxRuntime.jsx("span",{children:a.replyAction})]}),r&&jsxRuntime.jsxs(I,{variant:"ghost",size:"sm",onClick:()=>U(v===e.id?null:e.id),style:s.editButton,children:[jsxRuntime.jsx(bt,{size:14}),jsxRuntime.jsx("span",{children:a.editAction})]}),o&&jsxRuntime.jsxs(I,{variant:"ghost",size:"sm",onClick:()=>B(e.id),style:s.pinButton,children:[jsxRuntime.jsx(dn,{size:14}),jsxRuntime.jsx("span",{children:e.isPinned?a.unpinAction:a.pinAction})]}),P&&jsxRuntime.jsxs(I,{variant:"ghost",size:"sm",onClick:async()=>{await j(e.id)&&(b(true),setTimeout(()=>b(false),1800));},children:[G?jsxRuntime.jsx(Bt,{size:14}):jsxRuntime.jsx(At,{size:14}),jsxRuntime.jsx("span",{children:G?a.copiedLinkTag:a.copyLinkAction})]}),l&&jsxRuntime.jsxs(I,{variant:"ghost",size:"sm",onClick:()=>M(e.id),children:[jsxRuntime.jsx(xt,{size:14}),jsxRuntime.jsx("span",{children:a.reportAction})]}),t&&jsxRuntime.jsxs(I,{variant:"ghost",size:"sm",onClick:()=>k(true),style:s.deleteButton,children:[jsxRuntime.jsx(yt,{size:14}),jsxRuntime.jsx("span",{children:a.deleteAction})]}),jsxRuntime.jsx(gt,{open:z,title:a.confirmDeleteTitle,description:a.confirmDeleteBody,confirmLabel:a.deleteAction,cancelLabel:a.cancelButton,onCancel:()=>k(false),onConfirm:()=>{k(false),Q(e.id);}})]})}function zn(e){if(!e)return "?";let n=e.trim().split(/\s+/);return n.length===1?n[0].substring(0,2).toUpperCase():(n[0][0]+n[n.length-1][0]).toUpperCase()}function En(e){if(!e)return "#64748b";let n=0;for(let t=0;t<e.length;t++)n=e.charCodeAt(t)+((n<<5)-n);return `hsl(${Math.abs(n)%360}, 65%, 45%)`}typeof document<"u"&&(Dn="drc-style-c2eb6a",document.getElementById(Dn)||(un=document.createElement("style"),un.id=Dn,un.textContent=`.drc_avatar_c2eb6a {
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
`,document.head.appendChild(un)));var Dn,un,Ye={avatar:"drc_avatar_c2eb6a",avatarImage:"drc_avatarImage_c2eb6a",circle:"drc_circle_c2eb6a",rounded:"drc_rounded_c2eb6a",square:"drc_square_c2eb6a"};function Se({author:e,comment:n,size:r=32}){let{config:t,renderers:o,styles:l,classes:i}=J();if(!t.showAvatars)return null;if(o.avatar&&n)return jsxRuntime.jsx(jsxRuntime.Fragment,{children:o.avatar(e,n)});let a=zn(e.name),s=En(e.name||e.id),m=Ye[t.avatarShape]??Ye.circle;return jsxRuntime.jsx("span",{className:[Ye.avatar,m,i.avatar].filter(Boolean).join(" "),style:{width:r,height:r,backgroundColor:e.avatarUrl?"transparent":s,...l.avatar},children:e.avatarUrl?jsxRuntime.jsx("img",{src:e.avatarUrl,alt:e.name,className:Ye.avatarImage}):a})}function Pt(e,n,r){let t=e.trim();return t.length<n.minContentLength?{valid:false,error:n.minContentLength<=1?r.validationRequired:r.validationMinLength(n.minContentLength)}:t.length>n.maxContentLength?{valid:false,error:r.validationMaxLength(n.maxContentLength)}:{valid:true}}typeof document<"u"&&(Fn="drc-style-74e6b1",document.getElementById(Fn)||(fn=document.createElement("style"),fn.id=Fn,fn.textContent=`.drc_composer_74e6b1 {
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

.drc_attachmentsRow_74e6b1 {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}

.drc_attachmentChip_74e6b1 {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border-radius: var(--drc-radius-sm);
  border: 1px solid var(--drc-border);
  background-color: var(--drc-surface-subtle);
  font-size: 0.76rem;
  color: var(--drc-text);
  max-width: 100%;
}

.drc_attachmentThumb_74e6b1 {
  width: 24px;
  height: 24px;
  object-fit: cover;
  border-radius: 4px;
  flex-shrink: 0;
}

.drc_attachmentName_74e6b1 {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 140px;
}

.drc_attachmentRemove_74e6b1 {
  border: none;
  background: transparent;
  color: var(--drc-text-muted);
  cursor: pointer;
  padding: 0 2px;
  display: inline-flex;
  align-items: center;
}

.drc_attachmentRemove_74e6b1:hover {
  color: var(--drc-danger);
}

.drc_hiddenInput_74e6b1 {
  display: none;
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

.drc_toolbarLeft_74e6b1 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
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

.drc_charCount_74e6b1 {
  font-size: 0.72rem;
  color: var(--drc-text-muted);
  font-variant-numeric: tabular-nums;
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
`,document.head.appendChild(fn)));var Fn,fn,q={composer:"drc_composer_74e6b1",row:"drc_row_74e6b1",fieldWrap:"drc_fieldWrap_74e6b1",textarea:"drc_textarea_74e6b1",error:"drc_error_74e6b1",attachmentsRow:"drc_attachmentsRow_74e6b1",attachmentChip:"drc_attachmentChip_74e6b1",attachmentThumb:"drc_attachmentThumb_74e6b1",attachmentName:"drc_attachmentName_74e6b1",attachmentRemove:"drc_attachmentRemove_74e6b1",hiddenInput:"drc_hiddenInput_74e6b1",toolbar:"drc_toolbar_74e6b1",toolbarLeft:"drc_toolbarLeft_74e6b1",emojiWrap:"drc_emojiWrap_74e6b1",emojiPopover:"drc_emojiPopover_74e6b1",emojiLoading:"drc_emojiLoading_74e6b1",charCount:"drc_charCount_74e6b1",actions:"drc_actions_74e6b1"};typeof document<"u"&&(Kn="drc-style-cfabcf",document.getElementById(Kn)||(hn=document.createElement("style"),hn.id=Kn,hn.textContent=`.drc_popover_cfabcf {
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
`,document.head.appendChild(hn)));var Kn,hn,xe={popover:"drc_popover_cfabcf",empty:"drc_empty_cfabcf",item:"drc_item_cfabcf",itemActive:"drc_itemActive_cfabcf",meta:"drc_meta_cfabcf",name:"drc_name_cfabcf",handle:"drc_handle_cfabcf"};var Un=({users:e,activeIndex:n,loading:r,onSelect:t})=>jsxRuntime.jsx("div",{className:xe.popover,role:"listbox","aria-label":"Mention suggestions",children:r&&e.length===0?jsxRuntime.jsx("div",{className:xe.empty,children:"Searching..."}):e.length===0?jsxRuntime.jsx("div",{className:xe.empty,children:"No matching users"}):e.map((o,l)=>{let i=o.handle||o.name.toLowerCase().replace(/\s+/g,"");return jsxRuntime.jsxs("button",{type:"button",role:"option","aria-selected":l===n,onClick:()=>t(o),className:[xe.item,l===n?xe.itemActive:""].filter(Boolean).join(" "),children:[jsxRuntime.jsx(Se,{author:{id:o.id,name:o.name,avatarUrl:o.avatarUrl},size:24}),jsxRuntime.jsxs("div",{className:xe.meta,children:[jsxRuntime.jsx("div",{className:xe.name,children:o.name}),jsxRuntime.jsxs("div",{className:xe.handle,children:["@",i]})]})]},o.id)})});var or=react.lazy(()=>import('emoji-picker-react')),$n=[];function ar(e,n){return `drc-draft:${e}:${n??"root"}`}var Pe=({parentId:e=null,initialValue:n="",isEdit:r=false,isReply:t=false,placeholder:o,autoFocus:l=false,onCancel:i,onSuccess:a,onSubmitOverride:s})=>{let{currentUser:m,config:d,labels:p,styles:v,classes:U,renderers:P,mentionUsers:Q=$n,onSearchMentions:B,onUploadAttachment:M,handleSubmitComment:O}=J(),[j,z]=react.useState(n),[k,G]=react.useState([]),[b,u]=react.useState(false),[x,_]=react.useState(null),[$,L]=react.useState(false),[F,S]=react.useState(false),[K,E]=react.useState(null),[W,ie]=react.useState(-1),[fe,ye]=react.useState([]),[ne,de]=react.useState(false),[_e,te]=react.useState(0),he=react.useRef(null),ge=react.useRef(null),Be=react.useRef(null),ve=ar(d.draftKey,e);react.useEffect(()=>{if(!(!d.persistDrafts||r||n))try{let c=window.localStorage.getItem(ve);c&&z(c);}catch{}},[d.persistDrafts,r,n,ve]);let Ce=c=>{if(!(!d.persistDrafts||r))try{c.trim()?window.localStorage.setItem(ve,c):window.localStorage.removeItem(ve);}catch{}},we=()=>{if(!(!d.persistDrafts||r))try{window.localStorage.removeItem(ve);}catch{}};react.useEffect(()=>{if(!F)return;let c=R=>{ge.current&&!ge.current.contains(R.target)&&S(false);},y=R=>{R.key==="Escape"&&S(false);};return document.addEventListener("mousedown",c),document.addEventListener("keydown",y),()=>{document.removeEventListener("mousedown",c),document.removeEventListener("keydown",y);}},[F]),react.useEffect(()=>{if(!d.enableMentions||K===null||!B)return;let c=false;return Promise.resolve(B(K)).then(y=>{c||(ye(y.slice(0,6)),te(0),de(false));}).catch(()=>{c||(ye([]),de(false));}),()=>{c=true;}},[d.enableMentions,K,B]);let De=react.useMemo(()=>{if(!d.enableMentions||K===null||B)return $n;let c=K.toLowerCase();return Q.filter(y=>{let R=(y.handle||y.name.replace(/\s+/g,"")).toLowerCase();return y.name.toLowerCase().includes(c)||R.includes(c)}).slice(0,6)},[d.enableMentions,K,Q,B]);if(P.composer&&!r)return jsxRuntime.jsx(jsxRuntime.Fragment,{children:P.composer({parentId:e,placeholder:o||(t?p.writeReplyPlaceholder:p.writeCommentPlaceholder),isReply:t,autoFocus:l,onCancel:i,onSubmit:async(c,y)=>{let R=s?await s(c):await O(c,e,y);return R!==false&&(we(),a?.()),R}})});let Oe=(c,y)=>{if(!d.enableMentions)return;let R=y??c.length,re=c.slice(0,R),Y=/(^|\s)@([a-zA-Z0-9_.-]*)$/.exec(re);Y?(ie(re.length-Y[2].length-1),E(Y[2]),te(0),B&&de(true)):(E(null),ie(-1),de(false));},se=c=>{let y=c.handle||c.name.toLowerCase().replace(/\s+/g,""),R=j.slice(0,Math.max(0,W)),re=W+1+(K?.length||0),Y=j.slice(re),Me=`@${y} `,Ve=`${R}${Me}${Y}`,$e=R.length+Me.length;z(Ve),Ce(Ve),_(null),E(null),ie(-1),setTimeout(()=>{let He=he.current;He&&(He.focus(),He.setSelectionRange($e,$e));},0);},ke=async c=>{if(!c||!d.enableAttachments||r)return;let y=Math.max(0,d.maxAttachments-k.length),R=Array.from(c).slice(0,y);if(R.length!==0){u(true);try{let re=[];for(let Y of R)if(M)re.push(await M(Y));else {let Me=Y.type.startsWith("image/");re.push({id:`att-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,url:URL.createObjectURL(Y),name:Y.name,mimeType:Y.type,size:Y.size,type:Me?"image":"file"});}G(Y=>[...Y,...re]);}catch{_("Failed to attach file.");}finally{u(false);}}},Te=async c=>{c?.preventDefault();let y=Pt(j,d,p);if(!y.valid){_(y.error||p.validationRequired);return}_(null),L(true);try{let R=j.trim();(s?await s(R):await O(R,e,k))!==!1?(z(""),G([]),E(null),we(),a?.()):_("Unable to submit comment. Please try again.");}finally{L(false);}},ee=d.enableMentions&&K!==null?B?fe:De:$n,N=d.enableMentions&&K!==null&&(ne||ee.length>0);return jsxRuntime.jsx("form",{onSubmit:Te,onDragOver:c=>{d.enableAttachments&&!r&&c.preventDefault();},onDrop:c=>{d.enableAttachments&&!r&&c.dataTransfer.files?.length&&(c.preventDefault(),ke(c.dataTransfer.files));},className:[q.composer,U.composer].filter(Boolean).join(" "),style:v.composer,children:jsxRuntime.jsxs("div",{className:q.row,children:[!r&&m&&jsxRuntime.jsx(Se,{author:m,size:32}),jsxRuntime.jsxs("div",{className:q.fieldWrap,children:[jsxRuntime.jsx("textarea",{ref:he,value:j,onChange:c=>{let y=c.target.value;z(y),Ce(y),x&&_(null),Oe(y,c.target.selectionStart??y.length);},onPaste:c=>{d.enableAttachments&&!r&&c.clipboardData.files?.length&&ke(c.clipboardData.files);},onKeyDown:c=>{if(N&&ee.length>0){if(c.key==="ArrowDown"){c.preventDefault(),te(y=>(y+1)%ee.length);return}if(c.key==="ArrowUp"){c.preventDefault(),te(y=>(y-1+ee.length)%ee.length);return}if(c.key==="Enter"||c.key==="Tab"){c.preventDefault(),se(ee[_e]||ee[0]);return}if(c.key==="Escape"){c.preventDefault(),E(null);return}}(c.metaKey||c.ctrlKey)&&c.key==="Enter"&&(c.preventDefault(),Te());},placeholder:o||(t?p.writeReplyPlaceholder:p.writeCommentPlaceholder),autoFocus:l,disabled:$,rows:3,maxLength:d.maxContentLength,"aria-label":t?"Write a reply":"Write a comment",className:q.textarea,style:v.composerInput}),N&&jsxRuntime.jsx(Un,{users:ee,activeIndex:_e,loading:ne,onSelect:se}),k.length>0&&jsxRuntime.jsx("div",{className:q.attachmentsRow,children:k.map(c=>jsxRuntime.jsxs("div",{className:q.attachmentChip,children:[c.type==="image"?jsxRuntime.jsx("img",{src:c.url,alt:c.name,className:q.attachmentThumb}):jsxRuntime.jsx(cn,{size:14}),jsxRuntime.jsx("span",{className:q.attachmentName,children:c.name}),jsxRuntime.jsx("button",{type:"button","aria-label":`Remove ${c.name}`,onClick:()=>G(y=>y.filter(R=>R.id!==c.id)),className:q.attachmentRemove,children:jsxRuntime.jsx(Qe,{size:12})})]},c.id))}),x&&jsxRuntime.jsx("div",{className:q.error,children:x}),jsxRuntime.jsxs("div",{className:q.toolbar,style:v.composerToolbar,children:[jsxRuntime.jsxs("div",{className:q.toolbarLeft,children:[jsxRuntime.jsxs("div",{ref:ge,className:q.emojiWrap,children:[d.enableEmojiPicker&&jsxRuntime.jsx(I,{variant:"ghost",size:"sm",ariaLabel:"Insert emoji",title:"Insert emoji",onClick:()=>S(c=>!c),style:v.composerEmojiButton,children:jsxRuntime.jsx(sn,{size:16})}),F&&jsxRuntime.jsx("div",{className:q.emojiPopover,children:jsxRuntime.jsx(react.Suspense,{fallback:jsxRuntime.jsx("div",{className:q.emojiLoading,children:"Loading emoji picker..."}),children:jsxRuntime.jsx(or,{width:300,height:340,onEmojiClick:c=>{z(y=>{let R=`${y}${c.emoji}`;return Ce(R),R}),_(null),S(false);}})})})]}),d.enableAttachments&&!r&&jsxRuntime.jsxs(jsxRuntime.Fragment,{children:[jsxRuntime.jsx("input",{ref:Be,type:"file",multiple:true,accept:d.acceptedFileTypes,className:q.hiddenInput,onChange:c=>{ke(c.target.files),c.target.value="";}}),jsxRuntime.jsxs(I,{variant:"ghost",size:"sm",ariaLabel:p.attachFileAction,title:p.attachFileAction,disabled:b||k.length>=d.maxAttachments,onClick:()=>Be.current?.click(),children:[jsxRuntime.jsx(It,{size:15}),b&&jsxRuntime.jsx("span",{children:p.uploadingAttachment})]})]}),P.composerToolbarExtra?.({parentId:e,isEdit:r})]}),jsxRuntime.jsxs("div",{className:q.actions,children:[d.showCharacterCount&&jsxRuntime.jsxs("span",{className:q.charCount,children:[j.length," / ",d.maxContentLength]}),i&&jsxRuntime.jsxs(I,{variant:"secondary",size:"sm",onClick:()=>{we(),i();},disabled:$,style:v.composerCancelButton,children:[jsxRuntime.jsx(Qe,{size:14}),jsxRuntime.jsx("span",{children:p.cancelButton})]}),jsxRuntime.jsxs(I,{type:"submit",variant:"primary",size:"sm",disabled:$||b,style:v.composerSubmitButton,children:[jsxRuntime.jsx(_t,{size:14}),jsxRuntime.jsx("span",{children:r?p.saveButton:t?p.replyButton:p.postButton})]})]})]})]})]})})};var ir=/(https?:\/\/[^\s<]+)/g,dr=/(^|\s)(@[a-zA-Z0-9_.-]+)/g,sr=/(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`\n]+`)/g;function cr(e){let n=e,r="";for(;n.length>0;){let t=n[n.length-1];if(/[.,:;"'!?\]>]/.test(t))r=t+r,n=n.slice(0,-1);else if(t===")"){let o=(n.match(/\(/g)||[]).length;if((n.match(/\)/g)||[]).length>o)r=t+r,n=n.slice(0,-1);else break}else break}return {url:n,trailing:r}}function gn(e,n,r){if(!n||!e)return e?[{type:"text",value:e}]:[];let t=[],o=0,l=new RegExp(dr.source,"g"),i;for(;(i=l.exec(e))!==null;){let a=i[1],s=i[2],m=i.index+a.length;m>o&&t.push({type:"text",value:e.slice(o,m)});let d=s.slice(1).toLowerCase(),p=r.find(v=>v.handle?.toLowerCase()===d||v.name.toLowerCase().replace(/\s+/g,"")===d);t.push({type:"mention",raw:s,handle:s.slice(1),user:p}),o=m+s.length;}return o<e.length&&t.push({type:"text",value:e.slice(o)}),t}function Et(e,n){let{enableBasicFormatting:r,enableMentions:t,mentionUsers:o=[]}=n;if(!r)return gn(e,t,o);let l=[],i=e.split(sr);for(let a of i)a&&(a.startsWith("**")&&a.endsWith("**")&&a.length>4?l.push({type:"bold",children:gn(a.slice(2,-2),t,o)}):a.startsWith("*")&&a.endsWith("*")&&a.length>2?l.push({type:"italic",children:gn(a.slice(1,-1),t,o)}):a.startsWith("`")&&a.endsWith("`")&&a.length>2?l.push({type:"code",value:a.slice(1,-1)}):l.push(...gn(a,t,o)));return l}function Hn(e,n={}){let{linkifyUrls:r=true,enableBasicFormatting:t=false,enableMentions:o=false,mentionUsers:l=[]}=n;if(!e)return [];if(!r&&!t&&!o)return [{type:"text",value:e}];let i=[],a=r?e.split(ir):[e];for(let s of a)if(s)if(r&&/^https?:\/\//.test(s)){let{url:m,trailing:d}=cr(s);m&&i.push({type:"url",value:m}),d&&i.push(...Et(d,{enableBasicFormatting:t,enableMentions:o,mentionUsers:l}));}else i.push(...Et(s,{enableBasicFormatting:t,enableMentions:o,mentionUsers:l}));return i}function qn(e,n,r){switch(e.type){case "text":return e.value;case "url":return jsxRuntime.jsx("a",{href:e.value,target:"_blank",rel:"noopener noreferrer",className:r.linkClassName,children:e.value},n);case "bold":return jsxRuntime.jsx("strong",{children:e.children.map((t,o)=>qn(t,`${n}-b-${o}`,r))},n);case "italic":return jsxRuntime.jsx("em",{children:e.children.map((t,o)=>qn(t,`${n}-i-${o}`,r))},n);case "code":return jsxRuntime.jsx("code",{className:r.codeClassName,children:e.value},n);case "mention":return jsxRuntime.jsx("button",{type:"button",onClick:()=>r.onMentionClick?.(e.user||e.handle),className:r.mentionClassName,children:e.raw},n);default:return null}}function Qn(e,n={}){return Hn(e,n).map((t,o)=>qn(t,o,n))}typeof document<"u"&&(Gn="drc-style-d8561b",document.getElementById(Gn)||(vn=document.createElement("style"),vn.id=Gn,vn.textContent=`.drc_container_d8561b {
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
`,document.head.appendChild(vn)));var Gn,vn,pe={container:"drc_container_d8561b",chip:"drc_chip_d8561b",chipInteractive:"drc_chipInteractive_d8561b",chipActive:"drc_chipActive_d8561b",triggerWrap:"drc_triggerWrap_d8561b",popover:"drc_popover_d8561b",quickRow:"drc_quickRow_d8561b",quickRowWithPicker:"drc_quickRowWithPicker_d8561b",quickBtn:"drc_quickBtn_d8561b",pickerLoading:"drc_pickerLoading_d8561b"};var hr=react.lazy(()=>import('emoji-picker-react'));function Yn({comment:e,canReact:n}){let{config:r,styles:t,classes:o,handleReactComment:l}=J(),[i,a]=react.useState(false),s=react.useRef(null);if(react.useEffect(()=>{if(!i)return;let d=v=>{s.current&&!s.current.contains(v.target)&&a(false);},p=v=>{v.key==="Escape"&&a(false);};return document.addEventListener("mousedown",d),document.addEventListener("keydown",p),()=>{document.removeEventListener("mousedown",d),document.removeEventListener("keydown",p);}},[i]),!r.enableReactions)return null;let m=e.reactions||[];return m.length===0&&!n?null:jsxRuntime.jsxs("div",{ref:s,className:[pe.container,o.reactions].filter(Boolean).join(" "),style:t.reactionsContainer,children:[m.map(d=>{let p=[pe.chip,n?pe.chipInteractive:"",d.hasReacted?pe.chipActive:""].filter(Boolean).join(" "),v=d.hasReacted?t.activeReactionChip:t.reactionChip;return n?jsxRuntime.jsxs("button",{type:"button",onClick:()=>l(e.id,d.emoji),className:p,style:v,children:[jsxRuntime.jsx("span",{children:d.emoji}),jsxRuntime.jsx("span",{children:d.count})]},d.emoji):jsxRuntime.jsxs("span",{className:p,style:v,children:[jsxRuntime.jsx("span",{children:d.emoji}),jsxRuntime.jsx("span",{children:d.count})]},d.emoji)}),n&&jsxRuntime.jsxs("div",{className:pe.triggerWrap,children:[jsxRuntime.jsx(I,{variant:"ghost",size:"sm",ariaLabel:"Add reaction",title:"Add reaction",onClick:()=>a(d=>!d),style:t.addReactionButton,children:jsxRuntime.jsx(sn,{size:15})}),i&&jsxRuntime.jsxs("div",{className:pe.popover,children:[jsxRuntime.jsx("div",{className:[pe.quickRow,r.enableEmojiPicker?pe.quickRowWithPicker:""].filter(Boolean).join(" "),children:r.quickReactions.map(d=>jsxRuntime.jsx("button",{type:"button",onClick:()=>{l(e.id,d),a(false);},className:pe.quickBtn,children:d},d))}),r.enableEmojiPicker&&jsxRuntime.jsx(react.Suspense,{fallback:jsxRuntime.jsx("div",{className:pe.pickerLoading,children:"Loading emoji picker..."}),children:jsxRuntime.jsx(hr,{width:300,height:340,onEmojiClick:d=>{l(e.id,d.emoji),a(false);}})})]})]})]})}typeof document<"u"&&(Xn="drc-style-0d314a",document.getElementById(Xn)||(bn=document.createElement("style"),bn.id=Xn,bn.textContent=`.drc_line_0d314a {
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
`,document.head.appendChild(bn)));var Xn,bn,Zn={line:"drc_line_0d314a",lineInteractive:"drc_lineInteractive_0d314a"};var Jn=({onClick:e})=>{let{config:n,styles:r,classes:t}=J();return n.showThreadLines?jsxRuntime.jsx("div",{role:e?"button":void 0,tabIndex:e?0:void 0,"aria-label":e?"Toggle thread":void 0,onClick:e,onKeyDown:o=>{e&&(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),e());},className:[Zn.line,e?Zn.lineInteractive:"",t.threadLine].filter(Boolean).join(" "),style:r.threadLine}):null};function ze(e,n,r,t){return typeof e=="function"?e(n,r):typeof e=="boolean"?e:t}typeof document<"u"&&(et="drc-style-dde7bd",document.getElementById(et)||(yn=document.createElement("style"),yn.id=et,yn.textContent=`.drc_item_dde7bd {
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

.drc_attachments_dde7bd {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}

.drc_attachmentImageLink_dde7bd {
  display: inline-block;
  border-radius: var(--drc-radius-sm);
  overflow: hidden;
  border: 1px solid var(--drc-border);
  max-width: 220px;
}

.drc_attachmentImage_dde7bd {
  display: block;
  max-width: 100%;
  max-height: 160px;
  object-fit: cover;
}

.drc_attachmentFile_dde7bd {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: var(--drc-radius-sm);
  border: 1px solid var(--drc-border);
  background-color: var(--drc-surface-subtle);
  color: var(--drc-text);
  font-size: 0.78rem;
  text-decoration: none;
}

.drc_attachmentFile_dde7bd:hover {
  background-color: var(--drc-surface-hover);
}

.drc_footer_dde7bd {
  margin-top: 6px;
}

.drc_replyingToTag_dde7bd {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--drc-accent);
  background-color: var(--drc-accent-soft);
  padding: 1px 7px;
  border-radius: 999px;
  margin-bottom: 4px;
}

.drc_threadWrapFlat_dde7bd {
  padding-left: 0;
  border-top: 1px dashed var(--drc-border);
  padding-top: 6px;
}

.drc_continueThreadWrap_dde7bd {
  margin-top: 8px;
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
`,document.head.appendChild(yn)));var et,yn,w={item:"drc_item_dde7bd",itemHighlighted:"drc_itemHighlighted_dde7bd",row:"drc_row_dde7bd",main:"drc_main_dde7bd",header:"drc_header_dde7bd",authorName:"drc_authorName_dde7bd",chip:"drc_chip_dde7bd",chipActive:"drc_chipActive_dde7bd",pinnedLabel:"drc_pinnedLabel_dde7bd",timestamp:"drc_timestamp_dde7bd",body:"drc_body_dde7bd",deletedText:"drc_deletedText_dde7bd",link:"drc_link_dde7bd",mention:"drc_mention_dde7bd",code:"drc_code_dde7bd",replyComposerWrap:"drc_replyComposerWrap_dde7bd",collapseWrap:"drc_collapseWrap_dde7bd",threadWrap:"drc_threadWrap_dde7bd",loadMoreWrap:"drc_loadMoreWrap_dde7bd",attachments:"drc_attachments_dde7bd",attachmentImageLink:"drc_attachmentImageLink_dde7bd",attachmentImage:"drc_attachmentImage_dde7bd",attachmentFile:"drc_attachmentFile_dde7bd",footer:"drc_footer_dde7bd",replyingToTag:"drc_replyingToTag_dde7bd",threadWrapFlat:"drc_threadWrapFlat_dde7bd",continueThreadWrap:"drc_continueThreadWrap_dde7bd"};function en({comment:e,depth:n=0,parentAuthorName:r}){let{currentUser:t,config:o,permissions:l,labels:i,styles:a,classes:s,renderers:m,activeReplyId:d,setActiveReplyId:p,activeEditId:v,setActiveEditId:U,setFocusedCommentId:P,isCollapsed:Q,toggleCollapse:B,highlightedCommentId:M,mentionUsers:O,onMentionClick:j,onLoadReplies:z,onContinueThread:k,handleEditComment:G,formatDate:b}=J(),[u,x]=react.useState(false),[_,$]=react.useState(false),L=react.useRef(null),F=!!(M&&M===e.id),S=!!e.deletedAt,K=Q(e.id),E=react.useMemo(()=>e.replies||[],[e.replies]),W=E.length>0,ie=o.enableNesting&&(n<o.maxDepth||o.maxDepthBehavior==="flatten"),fe=o.indentMode==="step"?true:o.indentMode==="flat-replies"?n===0:n<o.maxVisualDepth,ye=W&&Number.isFinite(o.continueThreadDepth)&&n>=o.continueThreadDepth,ne=!!r&&n>0&&(o.showReplyToContext==="always"||o.showReplyToContext==="deep"&&(o.indentMode==="flat-replies"&&n>1||o.indentMode==="capped"&&n>=o.maxVisualDepth)),de=react.useMemo(()=>{if(!M||!Number.isFinite(o.initialVisibleReplies))return  false;let N=E.slice(o.initialVisibleReplies);return N.length>0&&!!X(N,M)},[M,E,o.initialVisibleReplies]),_e=_||de?E.length:o.initialVisibleReplies,te=E.slice(0,_e),he=Math.max(0,E.length-te.length);if(react.useEffect(()=>{F&&L.current&&L.current.scrollIntoView({behavior:"smooth",block:"center"});},[F]),S&&o.softDeleteHandling==="hide")return null;let ge=ie&&ze(l.canReply,e,t,true),Be=ze(l.canEdit,e,t,!!(t&&t.id===e.author.id)),ve=ze(l.canDelete,e,t,!!(t&&t.id===e.author.id)),Ce=ze(l.canReact,e,t,true),we=ze(l.canPin,e,t,false),De=ze(l.canReport,e,t,false),Oe=(()=>{let N=e.createdAt instanceof Date?e.createdAt:new Date(e.createdAt);return isNaN(N.getTime())?void 0:N.toLocaleString()})(),se=jsxRuntime.jsxs("div",{className:[w.header,s.commentHeader].filter(Boolean).join(" "),style:a.commentHeader,children:[jsxRuntime.jsx("span",{className:[w.authorName,s.authorName].filter(Boolean).join(" "),style:a.authorName,children:e.author.name}),m.authorBadge?m.authorBadge(e.author,e):(e.author.badge||e.author.role)&&jsxRuntime.jsx("span",{className:[w.chip,s.authorBadge].filter(Boolean).join(" "),style:a.authorBadge,children:e.author.badge||e.author.role}),e.isPinned&&jsxRuntime.jsx("span",{className:[w.chip,w.chipActive].join(" "),style:a.pinnedBadge,children:jsxRuntime.jsxs("span",{className:w.pinnedLabel,children:[jsxRuntime.jsx(dn,{size:12})," ",i.pinnedTag]})}),jsxRuntime.jsx("span",{className:w.timestamp,style:a.timestamp,title:Oe,suppressHydrationWarning:true,children:b(e.createdAt)}),e.updatedAt&&e.updatedAt!==e.createdAt&&!S&&jsxRuntime.jsx("span",{className:w.timestamp,style:a.editedTag,children:i.editedTag})]}),ke=S?jsxRuntime.jsx("div",{className:w.deletedText,style:a.deletedCommentText,children:i.deletedMessage}):jsxRuntime.jsxs(jsxRuntime.Fragment,{children:[ne&&r&&jsxRuntime.jsxs("div",{className:w.replyingToTag,children:["\u21B3 ",i.replyingTo(r)]}),jsxRuntime.jsx("div",{className:[w.body,s.commentBody].filter(Boolean).join(" "),style:a.commentBody,children:Qn(e.content,{linkifyUrls:o.linkifyUrls,enableBasicFormatting:o.enableBasicFormatting,enableMentions:o.enableMentions,mentionUsers:O,onMentionClick:j,linkClassName:w.link,mentionClassName:w.mention,codeClassName:w.code})}),e.attachments&&e.attachments.length>0&&jsxRuntime.jsx("div",{className:[w.attachments,s.attachments].filter(Boolean).join(" "),style:a.attachmentsContainer,children:e.attachments.map(N=>N.type==="image"?jsxRuntime.jsx("a",{href:N.url,target:"_blank",rel:"noopener noreferrer",className:w.attachmentImageLink,children:jsxRuntime.jsx("img",{src:N.url,alt:N.name,className:w.attachmentImage})},N.id):jsxRuntime.jsxs("a",{href:N.url,target:"_blank",rel:"noopener noreferrer",download:N.name,className:w.attachmentFile,children:[jsxRuntime.jsx(cn,{size:14}),jsxRuntime.jsx("span",{children:N.name})]},N.id))})]}),Te=jsxRuntime.jsx(Pn,{comment:e,canReply:ge,canEdit:Be,canDelete:ve,canPin:we,canReport:De}),ee=Math.max(0,(e.replyCount||0)-E.length);return jsxRuntime.jsx("div",{ref:L,className:[w.item,F?w.itemHighlighted:"",s.commentItem,F?s.highlightedComment:""].filter(Boolean).join(" "),style:{...a.commentItem,...F?a.highlightedComment:void 0},children:jsxRuntime.jsxs("div",{className:w.row,children:[jsxRuntime.jsx(Se,{author:e.author,comment:e,size:34}),jsxRuntime.jsxs("div",{className:w.main,children:[m.header?m.header(e,se):se,v===e.id?jsxRuntime.jsx(Pe,{isEdit:true,initialValue:e.content,autoFocus:true,onCancel:()=>U(null),onSubmitOverride:N=>G(e.id,N),onSuccess:()=>U(null)}):m.body?m.body(e,ke):ke,!S&&jsxRuntime.jsx(Yn,{comment:e,canReact:Ce}),m.actions?m.actions(e,Te):Te,m.footer&&jsxRuntime.jsx("div",{className:[w.footer,s.footer].filter(Boolean).join(" "),style:a.footer,children:m.footer(e)}),d===e.id&&jsxRuntime.jsx("div",{className:w.replyComposerWrap,children:jsxRuntime.jsx(Pe,{parentId:e.id,isReply:true,autoFocus:o.autoFocusOnReply,onCancel:()=>p(null),onSuccess:()=>p(null)})}),W&&ye?jsxRuntime.jsx("div",{className:w.continueThreadWrap,children:jsxRuntime.jsx(I,{variant:"secondary",size:"sm",onClick:()=>{k?k(e):P(e.id);},children:i.continueThread})}):jsxRuntime.jsxs(jsxRuntime.Fragment,{children:[W&&o.collapsible&&jsxRuntime.jsx("div",{className:w.collapseWrap,children:jsxRuntime.jsxs(I,{variant:"ghost",size:"sm",onClick:()=>B(e.id),style:a.collapseButton,children:[K?jsxRuntime.jsx(wt,{size:14}):jsxRuntime.jsx(kt,{size:14}),jsxRuntime.jsx("span",{children:K?i.viewReplies(E.length):i.hideReplies})]})}),W&&!K&&jsxRuntime.jsxs("div",{className:[w.threadWrap,fe?"":w.threadWrapFlat,s.replies].filter(Boolean).join(" "),style:{paddingLeft:fe?`var(--drc-indent-responsive, ${o.indentSize}px)`:0,...a.repliesContainer},children:[fe&&jsxRuntime.jsx(Jn,{onClick:o.collapsible?()=>B(e.id):void 0}),te.map(N=>jsxRuntime.jsx(en,{comment:N,depth:n+1,parentAuthorName:e.author.name},N.id)),he>0&&jsxRuntime.jsx("div",{className:w.loadMoreWrap,children:jsxRuntime.jsx(I,{variant:"ghost",size:"sm",onClick:()=>$(true),style:a.loadMoreButton,children:i.showMoreReplies(he)})})]})]}),ee>0&&z&&jsxRuntime.jsx("div",{className:w.loadMoreWrap,children:jsxRuntime.jsx(I,{variant:"secondary",size:"sm",disabled:u,style:a.loadMoreButton,onClick:async()=>{x(true);try{await z(e);}finally{x(false);}},children:u?i.loadingMore:i.loadMoreReplies})})]})]})})}typeof document<"u"&&(nt="drc-style-284a12",document.getElementById(nt)||(xn=document.createElement("style"),xn.id=nt,xn.textContent=`.drc_wrap_284a12 {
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
`,document.head.appendChild(xn)));var nt,xn,Ae={wrap:"drc_wrap_284a12",trigger:"drc_trigger_284a12",chevron:"drc_chevron_284a12",chevronOpen:"drc_chevronOpen_284a12",menu:"drc_menu_284a12",option:"drc_option_284a12",optionActive:"drc_optionActive_284a12"};var Kt=({value:e,onChange:n,options:r,ariaLabel:t,className:o,style:l})=>{let[i,a]=react.useState(false),s=react.useRef(null),m=r.find(d=>d.value===e)??r[0];return react.useEffect(()=>{if(!i)return;let d=v=>{s.current&&!s.current.contains(v.target)&&a(false);},p=v=>{v.key==="Escape"&&a(false);};return document.addEventListener("mousedown",d),document.addEventListener("keydown",p),()=>{document.removeEventListener("mousedown",d),document.removeEventListener("keydown",p);}},[i]),jsxRuntime.jsxs("div",{ref:s,className:[Ae.wrap,o].filter(Boolean).join(" "),style:l,children:[jsxRuntime.jsxs("button",{type:"button","aria-label":t,"aria-haspopup":"listbox","aria-expanded":i,onClick:()=>a(d=>!d),className:Ae.trigger,children:[jsxRuntime.jsx("span",{children:m?.label}),jsxRuntime.jsx("svg",{width:13,height:13,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",className:[Ae.chevron,i?Ae.chevronOpen:""].filter(Boolean).join(" "),children:jsxRuntime.jsx("polyline",{points:"6 9 12 15 18 9"})})]}),i&&jsxRuntime.jsx("div",{className:Ae.menu,role:"listbox","aria-label":t,children:r.map(d=>{let p=d.value===e;return jsxRuntime.jsxs("button",{type:"button",role:"option","aria-selected":p,onClick:()=>{n(d.value),a(false);},className:[Ae.option,p?Ae.optionActive:""].filter(Boolean).join(" "),children:[jsxRuntime.jsx("span",{children:d.label}),p&&jsxRuntime.jsx("span",{"aria-hidden":"true",children:"\u2713"})]},d.value)})})]})};function rt(e,n){let r=n.trim().toLowerCase();if(!r)return e;let t=[];for(let o of e){let l=o.content.toLowerCase().includes(r)||o.author.name.toLowerCase().includes(r),i=o.replies?rt(o.replies,r):[];(l||i.length>0)&&t.push({...o,replies:l?o.replies:i});}return t}function ot(e,n="placeholder"){let r=0;for(let t of e)t.deletedAt&&n==="hide"||(t.deletedAt||(r+=1),t.replies&&(r+=ot(t.replies,n)));return r}typeof document<"u"&&(at="drc-style-753fc4",document.getElementById(at)||(_n=document.createElement("style"),_n.id=at,_n.textContent=`.drc_header_753fc4 {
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

.drc_focusedBar_753fc4 {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  margin-bottom: 12px;
  border-radius: var(--drc-radius-sm);
  border: 1px solid var(--drc-border);
  background-color: var(--drc-surface-subtle);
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
`,document.head.appendChild(_n)));var at,_n,Z={header:"drc_header_753fc4",headerLeft:"drc_headerLeft_753fc4",headerRight:"drc_headerRight_753fc4",title:"drc_title_753fc4",countBadge:"drc_countBadge_753fc4",searchWrap:"drc_searchWrap_753fc4",searchIcon:"drc_searchIcon_753fc4",searchInput:"drc_searchInput_753fc4",searchClear:"drc_searchClear_753fc4",empty:"drc_empty_753fc4",emptyIcon:"drc_emptyIcon_753fc4",emptyText:"drc_emptyText_753fc4",loadMoreWrap:"drc_loadMoreWrap_753fc4",bottomComposerWrap:"drc_bottomComposerWrap_753fc4",focusedBar:"drc_focusedBar_753fc4"};var dt=()=>{let{comments:e,config:n,labels:r,styles:t,classes:o,renderers:l,sortBy:i,setSortBy:a,searchQuery:s,setSearchQuery:m,focusedCommentId:d,setFocusedCommentId:p,hasMore:v,isLoadingMore:U,onLoadMore:P}=J(),Q=react.useMemo(()=>ot(e,n.softDeleteHandling),[e,n.softDeleteHandling]),B=react.useMemo(()=>rt(e,s),[e,s]),M=react.useMemo(()=>d?X(e,d):null,[e,d]),O=[{value:"newest",label:r.sortNewest},{value:"oldest",label:r.sortOldest},{value:"mostUpvoted",label:r.sortPopular}],j=n.composerPosition==="top"||n.composerPosition==="both",z=n.composerPosition==="bottom"||n.composerPosition==="both";return jsxRuntime.jsxs("div",{children:[jsxRuntime.jsxs("header",{className:[Z.header,o.header].filter(Boolean).join(" "),style:t.header,children:[jsxRuntime.jsxs("div",{className:Z.headerLeft,children:[jsxRuntime.jsx("h2",{className:[Z.title,o.title].filter(Boolean).join(" "),style:t.title,children:r.title}),jsxRuntime.jsx("span",{className:[Z.countBadge,o.countBadge].filter(Boolean).join(" "),style:t.countBadge,children:Q})]}),jsxRuntime.jsxs("div",{className:Z.headerRight,children:[n.showSearchControl&&jsxRuntime.jsxs("div",{className:Z.searchWrap,children:[jsxRuntime.jsx("span",{className:Z.searchIcon,children:jsxRuntime.jsx(Ct,{size:14})}),jsxRuntime.jsx("input",{type:"text",value:s,onChange:k=>m(k.target.value),placeholder:r.searchPlaceholder,"aria-label":r.searchPlaceholder,className:[Z.searchInput,o.searchInput].filter(Boolean).join(" "),style:t.searchInput}),s&&jsxRuntime.jsx("span",{className:Z.searchClear,children:jsxRuntime.jsx(I,{variant:"ghost",size:"sm",ariaLabel:"Clear search",onClick:()=>m(""),children:jsxRuntime.jsx(Qe,{size:13})})})]}),n.showSortControl&&jsxRuntime.jsx(Kt,{value:i,onChange:k=>a(k),options:O,ariaLabel:"Sort comments",style:t.sortSelect})]})]}),j&&jsxRuntime.jsx(Pe,{}),M?jsxRuntime.jsxs("div",{children:[jsxRuntime.jsx("div",{className:Z.focusedBar,children:jsxRuntime.jsx(I,{variant:"ghost",size:"sm",onClick:()=>p(null),children:r.backToFullThread})}),jsxRuntime.jsx(en,{comment:M,depth:0},M.id)]}):B.length===0?l.emptyState?jsxRuntime.jsx(jsxRuntime.Fragment,{children:l.emptyState()}):jsxRuntime.jsxs("div",{className:[Z.empty,o.emptyState].filter(Boolean).join(" "),style:t.emptyState,children:[jsxRuntime.jsx("div",{className:Z.emptyIcon,children:jsxRuntime.jsx(Tt,{size:24})}),jsxRuntime.jsx("div",{className:Z.emptyText,children:s.trim()?r.noSearchResults:r.noComments})]}):jsxRuntime.jsx("div",{children:B.map(k=>jsxRuntime.jsx(en,{comment:k,depth:0},k.id))}),v&&P&&jsxRuntime.jsx("div",{className:Z.loadMoreWrap,children:jsxRuntime.jsx(I,{variant:"secondary",size:"md",disabled:U,onClick:()=>P(),className:o.loadMoreButton,style:t.loadMoreButton,children:U?r.loadingMore:r.loadMoreComments})}),z&&jsxRuntime.jsx("div",{className:Z.bottomComposerWrap,children:jsxRuntime.jsx(Pe,{})})]})};var st={idKey:e=>String(e.id||e._id||e.uuid||""),parentIdKey:e=>e.parentId??e.parent_id??e.message_parent_uuid??null,contentKey:e=>String(e.content??e.message??e.text??e.body??""),createdAtKey:e=>e.createdAt??e.created_at??e.timestamp??new Date,updatedAtKey:e=>e.updatedAt??e.updated_at??void 0,deletedAtKey:e=>e.deletedAt??e.deleted_at??void 0,authorKey:e=>{if(e.author&&typeof e.author=="object")return e.author;if(e.user&&typeof e.user=="object"){let n=e.user;return {id:String(n.id||n.uuid||"anonymous"),name:String(n.name||n.username||"Anonymous"),avatarUrl:n.avatarUrl||n.avatar||n.image,role:n.role,email:n.email,badge:n.badge}}return {id:String(e.authorId||e.userId||e.user_id||"anonymous"),name:String(e.authorName||e.userName||e.user_name||"Anonymous"),avatarUrl:e.authorAvatar||e.userAvatar||e.avatar_url,role:e.authorRole||e.role,email:e.authorEmail||e.email}},reactionsKey:e=>Array.isArray(e.reactions)?e.reactions:[],voteScoreKey:e=>typeof(e.voteScore??e.vote_score)=="number"?Number(e.voteScore??e.vote_score):void 0,userVoteKey:e=>e.userVote??e.user_vote,attachmentsKey:e=>Array.isArray(e.attachments)?e.attachments:void 0,isPinnedKey:e=>!!(e.isPinned??e.is_pinned??e.pinned),replyCountKey:e=>{let n=e._count;return e.replyCount??e.reply_count??n?.replies},repliesKey:e=>e.replies??e.children},nn={idKey:"uuid",parentIdKey:"message_parent_uuid",contentKey:"message",createdAtKey:"created_at",updatedAtKey:"updated_at",deletedAtKey:"deleted_at",authorKey:e=>{let n=e,r=e.user;return r?{id:String(r.uuid||r.id||e.author_id||"user-1"),name:r.name||r.username||e.author_name||"User",avatarUrl:r.avatarUrl||r.avatar||e.author_avatar,role:r.role||e.author_role}:{id:String(e.author_id||n.user_id||n.authorId||e.uuid||"user-1"),name:String(e.author_name||n.user_name||n.authorName||"User"),avatarUrl:e.author_avatar||n.avatar_url||n.avatar,role:e.author_role||n.role}},reactionsKey:"reactions",isPinnedKey:"is_pinned",replyCountKey:"reply_count"},ct={idKey:"id",parentIdKey:"parentId",contentKey:"content",createdAtKey:"createdAt",updatedAtKey:"updatedAt",deletedAtKey:"deletedAt",authorKey:e=>{let n=e.author||e.user;return {id:String(n?.id||e.authorId||"anonymous"),name:n?.name||"Anonymous",avatarUrl:n?.avatarUrl??n?.image??void 0,role:n?.role??void 0}},reactionsKey:"reactions",isPinnedKey:"isPinned",replyCountKey:e=>e._count?.replies,repliesKey:"replies"},lt={idKey:"id",parentIdKey:"parent_id",contentKey:e=>e.content??e.body??"",createdAtKey:"created_at",updatedAtKey:"updated_at",deletedAtKey:"deleted_at",authorKey:e=>{let n=e.profiles;return {id:String(n?.id||e.user_id||e.author_id||"anonymous"),name:n?.full_name||n?.name||n?.username||"Anonymous",avatarUrl:n?.avatar_url??void 0,role:n?.role??void 0}},reactionsKey:"reactions",isPinnedKey:"is_pinned",replyCountKey:"reply_count"},mt={idKey:"id",parentIdKey:"parent_id",contentKey:"content",createdAtKey:"created_at",updatedAtKey:"updated_at",deletedAtKey:"deleted_at",authorKey:e=>({id:String(e.author_id||"anonymous"),name:e.author_name||"Anonymous",avatarUrl:e.author_avatar??void 0,role:e.author_role??void 0}),reactionsKey:"reactions",isPinnedKey:"is_pinned",replyCountKey:"reply_count"},Wt=nn,wr=Wt;var Ut=false;function tn(e){if(!(!e||e==="default")){if(typeof e=="string")switch(e){case "room-chat":return !Ut&&typeof process<"u"&&process.env?.NODE_ENV!=="production"&&(Ut=true,console.warn('[dot-react-comment-lib] schema="room-chat" is deprecated. Use schema="chat" or schema="typeorm" instead.')),nn;case "chat":case "typeorm":return nn;case "prisma":return ct;case "supabase":return lt;case "snake-case":return mt;default:return}return e}}function V(e,n,r){if(n==null)return r;if(typeof n=="function")return n(e);if(typeof n=="string"&&typeof e=="object"&&e!==null){let t=e[n];return t??r}return r}function We(e,n,r=0){let t=n||st,o=V(e,t.idKey,"")??"",l=V(e,t.parentIdKey,null)??null,i=V(e,t.contentKey,"")??"",a=V(e,t.createdAtKey,new Date)??new Date,s=V(e,t.updatedAtKey,void 0),m=V(e,t.deletedAtKey,void 0),d,p=V(e,t.authorKey,void 0);if(p&&typeof p=="object")d=p;else {let z=V(e,t.authorIdKey,"anonymous")||"anonymous",k=V(e,t.authorNameKey,"Anonymous")||"Anonymous",G=V(e,t.authorAvatarKey,void 0),b=V(e,t.authorRoleKey,void 0);d={id:String(z),name:String(k),avatarUrl:G,role:b};}let v=V(e,t.reactionsKey,[])||[],U=V(e,t.voteScoreKey,void 0),P=V(e,t.userVoteKey,void 0),Q=V(e,t.attachmentsKey,void 0),B=!!V(e,t.isPinnedKey,false),M=V(e,t.replyCountKey,void 0),O=V(e,t.repliesKey,void 0),j;return Array.isArray(O)&&O.length>0&&(j=O.map(z=>We(z,n,r+1))),{id:String(o),parentId:l?String(l):null,content:String(i),createdAt:a,updatedAt:s||null,deletedAt:m||null,author:d,reactions:v,voteScore:typeof U=="number"?U:void 0,userVote:P??void 0,attachments:Array.isArray(Q)?Q:void 0,isPinned:B,depth:r,replyCount:typeof M=="number"?M:void 0,replies:j,raw:e}}function Ot(e){return [...e].sort((n,r)=>new Date(n.createdAt).getTime()-new Date(r.createdAt).getTime()).map(n=>n.replies&&n.replies.length>0?{...n,replies:Ot(n.replies)}:n)}function Ue(e,n="newest"){return [...e].sort((t,o)=>{if(t.isPinned&&!o.isPinned)return  -1;if(!t.isPinned&&o.isPinned)return 1;let l=new Date(t.createdAt).getTime(),i=new Date(o.createdAt).getTime();switch(n){case "oldest":return l-i;case "mostUpvoted":{let a=(t.reactions||[]).reduce((m,d)=>m+d.count,0),s=(o.reactions||[]).reduce((m,d)=>m+d.count,0);return s!==a?s-a:i-l}case "mostReplies":{let a=t.replies?.length||0,s=o.replies?.length||0;return s!==a?s-a:i-l}default:return i-l}}).map(t=>t.replies&&t.replies.length>0?{...t,replies:Ot(t.replies)}:t)}typeof document<"u"&&(pt="drc-style-85b38e",document.getElementById(pt)||(Cn=document.createElement("style"),Cn.id=pt,Cn.textContent=`:where(.drcThemeRoot) {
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
}`,document.head.appendChild(Cn)));var pt,Cn;typeof document<"u"&&(ut="drc-style-074a71",document.getElementById(ut)||(wn=document.createElement("style"),wn.id=ut,wn.textContent=`.drc_root_074a71 {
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
`,document.head.appendChild(wn)));var ut,wn,Vt={root:"drc_root_074a71"};function kr({comments:e=[],schema:n,currentUser:r,config:t,permissions:o,labels:l,styles:i={},classes:a={},renderers:s,onSubmitComment:m,onEditComment:d,onDeleteComment:p,onReactComment:v,onVoteComment:U,onPinComment:P,onReportComment:Q,onUploadAttachment:B,getCommentUrl:M,onCopyLink:O,onSortChange:j,hasMore:z,isLoadingMore:k,onLoadMore:G,onLoadReplies:b,onContinueThread:u,mentionUsers:x,onSearchMentions:_,onMentionClick:$,searchQuery:L,onSearchChange:F,highlightedCommentId:S,formatDate:K,className:E,style:W}){let ie=react.useMemo(()=>tn(n),[n]),fe=t?.enableNesting!==false,ye=t?.maxDepth??1/0,ne=t?.sortBy??"newest",de=react.useMemo(()=>{let te=e.map(ge=>We(ge,ie,0));if(!fe)return Ue(te,ne);let he=Ge(te,ye);return Ue(he,ne)},[e,ie,fe,ye,ne]),_e=["drcThemeRoot",Vt.root,E,a.root].filter(Boolean).join(" ");return jsxRuntime.jsx("div",{className:_e,style:{...i.root,...W},children:jsxRuntime.jsx(Ln,{comments:de,currentUser:r,config:t,permissions:o,labels:l,styles:i,classes:a,renderers:s,formatDate:K,sortBy:ne,onSortChange:j,searchQuery:L,onSearchChange:F,highlightedCommentId:S,hasMore:z,isLoadingMore:k,onLoadMore:G,onLoadReplies:b,onContinueThread:u,mentionUsers:x,onSearchMentions:_,onMentionClick:$,onSubmitComment:m,onEditComment:d,onDeleteComment:p,onReactComment:v,onVoteComment:U,onPinComment:P,onReportComment:Q,onUploadAttachment:B,getCommentUrl:M,onCopyLink:O,children:jsxRuntime.jsx(dt,{})})})}function Ir({initialData:e=[],schema:n,enableNesting:r=true,maxDepth:t=1/0,sortBy:o="newest",currentUser:l,onError:i}){let a=react.useMemo(()=>tn(n),[n]),s=react.useMemo(()=>{let b=e.map(u=>We(u,a,0));return r?Ge(b,t):b},[e,a,r,t]),[m,d]=react.useState(s),[p,v]=react.useState(o),U=react.useRef(m);react.useEffect(()=>{U.current=m;},[m]);let P=react.useCallback(async(b,u)=>{let x=U.current;if(b(),!!u)try{return await u()}catch(_){throw d(x),i?.(_),_}},[i]),Q=react.useMemo(()=>Ue(m,p),[m,p]),B=(b,u=null,x=l||{id:"anonymous",name:"Anonymous"},_)=>{let $={id:typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`cmt-${Date.now()}-${Math.random().toString(36).substring(2,7)}`,parentId:u,content:b,createdAt:new Date,author:x,reactions:[],voteScore:0,userVote:null,attachments:_&&_.length>0?_:void 0,depth:0,replies:[]};return d(L=>Bn(L,$,u,t)),$},M=(b,u)=>{d(x=>Re(x,b,_=>({..._,content:u,updatedAt:new Date})));},O=(b,u=true)=>{d(x=>ln(x,b,u));},j=(b,u,x=l||{id:"current",name:"You"})=>{d(_=>Re(_,b,$=>{let L=[...$.reactions||[]],F=L.findIndex(S=>S.emoji===u);if(F>=0){let S=L[F];if(S.hasReacted){let K=S.count-1;K<=0?L.splice(F,1):L[F]={...S,count:K,hasReacted:false,users:(S.users||[]).filter(E=>typeof E=="string"?E!==x.id:E.id!==x.id)};}else L[F]={...S,count:S.count+1,hasReacted:true,users:[...S.users||[],x]};}else L.push({emoji:u,count:1,hasReacted:true,users:[x]});return {...$,reactions:L}}));},z=b=>{d(u=>Re(u,b,x=>({...x,isPinned:!x.isPinned})));},k=(b,u)=>{d(x=>Re(x,b,_=>{let $=_.voteScore??0,L=_.userVote??null;return L===u?{..._,userVote:null,voteScore:$+(u==="up"?-1:1)}:{..._,userVote:u,voteScore:$+(L===null?u==="up"?1:-1:u==="up"?2:-2)}}));},G=react.useMemo(()=>{function b(u){return u.reduce((x,_)=>x+1+(_.replies?b(_.replies):0),0)}return b(m)},[m]);return {comments:Q,rawTree:m,setTree:d,sortBy:p,setSortBy:v,addComment:B,editComment:M,deleteComment:O,reactToComment:j,voteComment:k,pinComment:z,runOptimistic:P,totalComments:G}}exports.CommentActions=Pn;exports.CommentAvatar=Se;exports.CommentComposer=Pe;exports.CommentItem=en;exports.CommentList=dt;exports.CommentProvider=Ln;exports.EmojiReactionPicker=Yn;exports.MentionPopover=Un;exports.NestedComments=kr;exports.ThreadConnector=Jn;exports.buildCommentTree=Ge;exports.chatSchemaMapping=Wt;exports.defaultConfig=Nn;exports.defaultFieldMapping=st;exports.defaultLabels=In;exports.deleteCommentInTree=ln;exports.findCommentInTree=X;exports.flattenCommentTree=Yt;exports.formatRelativeTime=An;exports.getInitials=zn;exports.insertCommentInTree=Bn;exports.normalizeComment=We;exports.parseCommentTokens=Hn;exports.prismaSchemaMapping=ct;exports.renderCommentTokens=Qn;exports.resolveSchemaMapping=tn;exports.resolveValue=V;exports.roomChatSchemaMapping=wr;exports.snakeCaseSchemaMapping=mt;exports.sortCommentTree=Ue;exports.stringToColor=En;exports.supabaseSchemaMapping=lt;exports.typeOrmSchemaMapping=nn;exports.updateCommentInTree=Re;exports.useCommentContext=J;exports.useCommentTree=Ir;