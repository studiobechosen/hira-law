(function(){var e=`1.3.32`;function t(e,t,n){return Math.max(e,Math.min(t,n))}function n(e,t,n){return(1-n)*e+n*t}function r(e,t,r,i){return n(e,t,1-Math.exp(-r*i))}function i(e,t){return(e%t+t)%t}var a=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(e){if(!this.isRunning)return;let n=!1;if(this.duration&&this.easing){this.currentTime+=e;let r=t(0,this.currentTime/this.duration,1);n=r>=1;let i=n?1:this.easing(r);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=r(this.value,this.to,this.lerp*60,e),Math.abs(this.to-this.value)<.05&&(this.value=this.to,n=!0)):(this.value=this.to,n=!0);n&&this.stop(),this.onUpdate?.(this.value,n)}stop(){this.isRunning=!1}fromTo(e,t,{lerp:n,duration:r,easing:i,onStart:a,onUpdate:o}){this.from=this.value=e,this.to=t,this.lerp=n,this.duration=r,this.easing=i,this.currentTime=0,this.isRunning=!0,a?.(),this.onUpdate=o}};function o(e,t){let n;return function(...r){clearTimeout(n),n=setTimeout(()=>{n=void 0,e.apply(this,r)},t)}}var s=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(e,t,{autoResize:n=!0,debounce:r=250}={}){this.wrapper=e,this.content=t,n&&(this.debouncedResize=o(this.resize,r),this.wrapper instanceof Window?window.addEventListener(`resize`,this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener(`resize`,this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},c=class{events={};emit(e,...t){let n=this.events[e]||[];for(let e=0,r=n.length;e<r;e++)n[e]?.(...t)}on(e,t){return this.events[e]?this.events[e].push(t):this.events[e]=[t],()=>{this.events[e]=this.events[e]?.filter(e=>t!==e)}}off(e,t){this.events[e]=this.events[e]?.filter(e=>t!==e)}destroy(){this.events={}}};let l=/* @__PURE__ */ new Set([`button`,`checkbox`,`image`,`reset`,`submit`]);function u(e,t){return e instanceof HTMLElement?e.matches(`button, summary`)||e instanceof HTMLInputElement&&l.has(e.type)?t===` `:e.isContentEditable||e.matches(`input, textarea, select, video, audio, embed, object`)||e.localName.includes(`-`)&&!e.shadowRoot:!1}function d({key:e,shiftKey:t},n,r,i){if(t&&e!==` `)return;let a=n*.875;if(e===`ArrowUp`)return{deltaX:0,deltaY:-40};if(e===`ArrowDown`)return{deltaX:0,deltaY:40};if(e===`ArrowLeft`)return{deltaX:-40,deltaY:0};if(e===`ArrowRight`)return{deltaX:40,deltaY:0};if(e===`PageUp`)return{deltaX:0,deltaY:-a};if(e===`PageDown`)return{deltaX:0,deltaY:a};if(e===` `)return{deltaX:0,deltaY:t?-a:a};if(e===`Home`)return{deltaX:0,deltaY:-r};if(e===`End`)return{deltaX:0,deltaY:i-r}}let f={passive:!1};function p(e,t){return e===1?16.666666666666668:e===2?t:1}var m=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new c;constructor(e,t={wheelMultiplier:1,touchMultiplier:1}){this.element=e,this.options=t,window.addEventListener(`resize`,this.onWindowResize),this.onWindowResize(),this.element.addEventListener(`wheel`,this.onWheel,f),this.element.addEventListener(`touchstart`,this.onTouchStart,f),this.element.addEventListener(`touchmove`,this.onTouchMove,f),this.element.addEventListener(`touchend`,this.onTouchEnd,f)}on(e,t){return this.emitter.on(e,t)}destroy(){this.emitter.destroy(),window.removeEventListener(`resize`,this.onWindowResize),this.element.removeEventListener(`wheel`,this.onWheel,f),this.element.removeEventListener(`touchstart`,this.onTouchStart,f),this.element.removeEventListener(`touchmove`,this.onTouchMove,f),this.element.removeEventListener(`touchend`,this.onTouchEnd,f)}onTouchStart=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit(`scroll`,{deltaX:0,deltaY:0,event:e})};onTouchMove=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e,r=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(n-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:r,y:i},this.emitter.emit(`scroll`,{deltaX:r,deltaY:i,event:e})};onTouchEnd=e=>{this.emitter.emit(`scroll`,{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:e})};onWheel=e=>{let{deltaMode:t}=e,{deltaX:n,deltaY:r}=e,i=p(t,this.window.width),a=p(t,this.window.height);n*=i,r*=a,n*=this.options.wheelMultiplier,r*=this.options.wheelMultiplier,this.emitter.emit(`scroll`,{deltaX:n,deltaY:r,event:e})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}};let h=e=>Math.min(1,1.001-2**(-10*e)),g=/* @__PURE__ */ new WeakMap;var _=class n{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=/* @__PURE__ */ new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia(`(prefers-reduced-motion: reduce)`);isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new a;emitter=new c;dimensions;virtualScroll;static get(e){return g.get(e)}constructor({wrapper:t=window,content:n=document.documentElement,eventsTarget:r=t,smoothWheel:i=!0,syncTouch:a=!1,syncTouchLerp:o=.075,touchInertiaExponent:c=1.7,duration:l,easing:u,lerp:d=.1,infinite:f=!1,orientation:p=`vertical`,gestureOrientation:_=p===`horizontal`?`both`:`vertical`,touchMultiplier:v=1,wheelMultiplier:y=1,autoResize:b=!0,prevent:x,virtualScroll:S,overscroll:C=!0,autoRaf:w=!1,anchors:T=!1,autoToggle:E=!1,allowNestedScroll:D=!1,__experimental__naiveDimensions:O=!1,naiveDimensions:k=O,stopInertiaOnNavigate:A=!1,respectReducedMotion:j=!0,smoothKeyboard:M=!1}={}){window.lenisVersion=e,window.lenis||(window.lenis={}),window.lenis.version=e,p===`horizontal`&&(window.lenis.horizontal=!0),a===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),t&&t!==document.documentElement||(t=window),typeof l==`number`&&typeof u!=`function`?u=h:typeof u==`function`&&typeof l!=`number`&&(l=1),this.options={wrapper:t,content:n,eventsTarget:r,smoothWheel:i,syncTouch:a,syncTouchLerp:o,touchInertiaExponent:c,duration:l,easing:u,lerp:d,infinite:f,gestureOrientation:_,orientation:p,touchMultiplier:v,wheelMultiplier:y,autoResize:b,prevent:x,virtualScroll:S,overscroll:C,autoRaf:w,anchors:T,autoToggle:E,allowNestedScroll:D,naiveDimensions:k,stopInertiaOnNavigate:A,respectReducedMotion:j,smoothKeyboard:M},this.dimensions=new s(t,n,{autoResize:b}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.addEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener(`click`,this.onClick),this.options.wrapper.addEventListener(`pointerdown`,this.onPointerDown),this.virtualScroll=new m(r,{touchMultiplier:v,wheelMultiplier:y}),this.virtualScroll.on(`scroll`,this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keydown`,this.onKeyDownCapture,{capture:!0}),window.addEventListener(`pointerdown`,this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener(`transitionend`,this.onTransitionEnd)),g.set(this.rootElement,this)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),g.get(this.rootElement)===this&&g.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.removeEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener(`pointerdown`,this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener(`click`,this.onClick),this.options.smoothKeyboard&&(window.removeEventListener(`keydown`,this.onKeyDown),window.removeEventListener(`keydown`,this.onKeyDownCapture,{capture:!0}),window.removeEventListener(`pointerdown`,this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener(`transitionend`,this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling===`smooth`||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent(`scrollend`,{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?`overflow-x`:`overflow-y`;return getComputedStyle(this.rootElement)[e]}checkOverflow(){[`hidden`,`clip`].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes(`overflow`)&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:`instant`}):this.options.wrapper.scrollTo({top:e,behavior:`instant`})}onClick=e=>{let t=e.composedPath().flatMap(e=>{if(!(e instanceof HTMLAnchorElement&&e.href))return[];try{return[new URL(e.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let e=t.find(e=>n.host===e.host&&n.pathname===e.pathname&&e.hash);if(e){let t=typeof this.options.anchors==`object`&&this.options.anchors?this.options.anchors:void 0,{hash:n}=e,r=document.getElementById(n.slice(1))?n:n.replace(/(?:%[\da-f]{2})+/gi,e=>{try{return decodeURIComponent(e)}catch{return e}});this.scrollTo(r,t);return}}this.options.stopInertiaOnNavigate&&t.some(e=>n.host===e.host&&n.pathname!==e.pathname)&&this.internalReset()};onPointerDown=e=>{e.button===1&&this.internalReset()};onPress=e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))};onKeyDownCapture=()=>{window.removeEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keydown`,this.onKeyDown)};onKeyDown=e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(u(t[0],e.key))return;let n=this._pressedNode?.deref();if(t[0]===document.body&&n?.isConnected){t=[];for(let e=n;e;e=e.parentNode??e.host??null)t.push(e)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let r=d(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?i(this.targetScroll,this.limit):this.targetScroll,this.limit);r&&this.onVirtualScroll({...r,event:e},t)};isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let r=t.getRangeAt(0).getClientRects();if(r.length===0)return!1;let i=r[0],a=r[r.length-1],o=Math.hypot(n.clientX-i.left,n.clientY-i.top)<=40,s=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=40;return o||s}onVirtualScroll=(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll==`function`&&this.options.virtualScroll(e)===!1)return;let{deltaX:n,deltaY:r,event:i}=e;if(this.emitter.emit(`virtual-scroll`,{deltaX:n,deltaY:r,event:i}),i.ctrlKey||i.lenisStopPropagation)return;let a=i.type.includes(`touch`),o=i.type.includes(`wheel`),s=i.type===`keydown`;if(a&&this.isIos&&(i.type===`touchstart`&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type===`touchend`&&(this._isDraggingSelection=!1);return}this.isTouching=i.type===`touchstart`||i.type===`touchmove`;let c=n===0&&r===0;if(this.options.syncTouch&&a&&i.type===`touchstart`&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation===`vertical`&&r===0||this.options.gestureOrientation===`horizontal`&&n===0,u=this.options.allowNestedScroll===`smooth`;if(c||l&&!u)return;let d=Math.abs(n)>=Math.abs(r)?`horizontal`:`vertical`;if(this._adopter&&d!==(this.isHorizontal?`horizontal`:`vertical`))return;let f=t.slice(0,t.indexOf(this.rootElement)),p=this.options.prevent,m=e=>typeof p==`function`&&p?.(e)||e.hasAttribute?.(`data-lenis-prevent`)||d===`vertical`&&e.hasAttribute?.(`data-lenis-prevent-vertical`)||d===`horizontal`&&e.hasAttribute?.(`data-lenis-prevent-horizontal`)||a&&e.hasAttribute?.(`data-lenis-prevent-touch`)||o&&e.hasAttribute?.(`data-lenis-prevent-wheel`)||s&&e.hasAttribute?.(`data-lenis-prevent-keyboard`),h=f.find(e=>e instanceof HTMLElement&&(m(e)||(this.options.allowNestedScroll||s)&&this.hasNestedScroll(e,{deltaX:n,deltaY:r})));if(h){u&&(o&&this.options.smoothWheel||a&&this.options.syncTouch)&&!f.slice(f.indexOf(h)).some(e=>e instanceof HTMLElement&&m(e))&&this.isNestedAdoptable(h)&&this.adoptNestedScroller(h,e);return}if(l)return;let g=this.options.syncTouch&&a||this.options.smoothWheel&&o||s,_=!g&&i.type===`touchmove`&&!i.cancelable;if(this.isStopped||this.isLocked&&!_){i.cancelable&&i.preventDefault();return}if(!g){this.isScrolling=`native`,this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let v=r;this.options.gestureOrientation===`both`?v=Math.abs(r)>Math.abs(n)?r:n:this.options.gestureOrientation===`horizontal`&&(v=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?v:r)>0||this.animatedScroll===this.limit&&(this._adopter?v:r)<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();let y=a&&this.options.syncTouch,b=a&&i.type===`touchend`;b&&(v=Math.sign(v)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+v,{programmatic:!1,...y?{lerp:b?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit(`scroll`,this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent)this._preventNextNativeScrollEvent=!1;else if(this.isScrolling===!1||this.isScrolling===`native`){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling=`native`),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!==`smooth`&&(this.isScrolling!==!1||this.velocity!==0)&&(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit())},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){this.isStopped&&(this.options.autoToggle?this.rootElement.style.removeProperty(`overflow`):this.internalStart())}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){this.isStopped||(this.options.autoToggle?this.rootElement.style.setProperty(`overflow`,`clip`):this.internalStop())}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();this.options.autoRaf&&this._rafId===null&&(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:n=0,immediate:r=!1,lock:i=!1,programmatic:a=!0,lerp:o=a?this.options.lerp:void 0,duration:s=a?this.options.duration:void 0,easing:c=a?this.options.easing:void 0,onStart:l,onComplete:u,force:d=!1,userData:f}={}){if(this.prefersReducedMotion&&(a?r=!0:(o=1,s=void 0,c=void 0)),(this.isStopped||this._isLocked)&&!d)return;let p=e,m=n;if(typeof p==`string`&&[`top`,`left`,`start`,`#`].includes(p))p=0;else if(typeof p==`string`&&[`bottom`,`right`,`end`].includes(p))p=this.limit;else{let e=null;if(typeof p==`string`?(e=p.startsWith(`#`)?document.getElementById(p.slice(1)):document.querySelector(p),e||(p===`#top`?p=0:console.warn(`Lenis: Target not found`,p))):p instanceof Element&&(e=p),e){if(this.options.wrapper!==window){let e=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?e.left:e.top}let t=e.getBoundingClientRect(),n=getComputedStyle(e),r=this.isHorizontal?Number.parseFloat(n.scrollMarginLeft):Number.parseFloat(n.scrollMarginTop),i=getComputedStyle(this.rootElement),a=this.isHorizontal?Number.parseFloat(i.scrollPaddingLeft):Number.parseFloat(i.scrollPaddingTop);p=(this.isHorizontal?t.left:t.top)+this.animatedScroll-(Number.isNaN(r)?0:r)-(Number.isNaN(a)?0:a)}}if(typeof p==`number`){if(p+=m,this.options.infinite){if(a){this.targetScroll=this.animatedScroll=this.scroll;let e=p-this.animatedScroll;e>this.limit/2?p-=this.limit:e<-this.limit/2&&(p+=this.limit)}}else p=t(0,p,this.limit);p===this.targetScroll?(l?.(this),u?.(this)):(this.userData=f??{},r?(this.animatedScroll=this.targetScroll=p,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()})):(a||(this.targetScroll=p),typeof s==`number`&&typeof c!=`function`?c=h:typeof c==`function`&&typeof s!=`number`&&(s=1),this.animate.fromTo(this.animatedScroll,p,{duration:s,easing:c,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling=`smooth`,l?.(this)},onUpdate:(e,t)=>{this.isScrolling=`smooth`,this.lastVelocity=this.velocity,this.velocity=e-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=e,this.setScroll(this.scroll),a&&(this.targetScroll=e),t||this.emit(),t&&(this.internalReset(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()))}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(g.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let r=getComputedStyle(e),i=[`auto`,`overlay`,`scroll`].includes(r.overflowX)&&e.scrollWidth>e.clientWidth,a=[`auto`,`overlay`,`scroll`].includes(r.overflowY)&&e.scrollHeight>e.clientHeight,o=i&&!a?`horizontal`:`vertical`,s=window.lenis?.horizontal,c=new n({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});c._adopter=this,window.lenis&&(window.lenis.horizontal=s),this.nestedInstances.add(c),t.event.type.includes(`touch`)&&(c.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,c.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,c.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,c.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),c.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){let r=Date.now();e._lenis||={};let i=e._lenis,a,o,s,c,l,u,d,f,p,m;if(r-(i.time??0)>2e3){i.time=Date.now();let t=window.getComputedStyle(e);if(i.computedStyle=t,a=[`auto`,`overlay`,`scroll`].includes(t.overflowX),o=[`auto`,`overlay`,`scroll`].includes(t.overflowY),l=[`auto`].includes(t.overscrollBehaviorX),u=[`auto`].includes(t.overscrollBehaviorY),i.hasOverflowX=a,i.hasOverflowY=o,!(a||o))return!1;d=e.scrollWidth,f=e.scrollHeight,p=e.clientWidth,m=e.clientHeight,s=d>p,c=f>m,i.isScrollableX=s,i.isScrollableY=c,i.scrollWidth=d,i.scrollHeight=f,i.clientWidth=p,i.clientHeight=m,i.hasOverscrollBehaviorX=l,i.hasOverscrollBehaviorY=u}else s=i.isScrollableX,c=i.isScrollableY,a=i.hasOverflowX,o=i.hasOverflowY,d=i.scrollWidth,f=i.scrollHeight,p=i.clientWidth,m=i.clientHeight,l=i.hasOverscrollBehaviorX,u=i.hasOverscrollBehaviorY;if(!(a&&s||o&&c))return!1;let h=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`,g,_,v,y,b,x;if(h===`horizontal`)g=Math.round(e.scrollLeft),_=d-p,v=t,y=a,b=s,x=l;else if(h===`vertical`)g=Math.round(e.scrollTop),_=f-m,v=n,y=o,b=c,x=u;else return!1;return!x&&(g>=_||g<=0)||(v>0?g<_:g>0)&&y&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?`x`:`y`]}get isHorizontal(){return this.options.orientation===`horizontal`}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?i(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling===`smooth`}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e=`lenis`;return this.options.autoToggle&&(e+=` lenis-autoToggle`),this.isStopped&&(e+=` lenis-stopped`),this.isLocked&&(e+=` lenis-locked`),this.isScrolling&&(e+=` lenis-scrolling`),this.isScrolling===`smooth`&&(e+=` lenis-smooth`),e}updateClassName(){this.cleanUpClassName(),this.className.split(` `).forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e===`lenis`||e.startsWith(`lenis-`))&&this.rootElement.classList.remove(e)}};globalThis.Lenis=_,globalThis.Lenis.prototype=_.prototype})();
//# sourceMappingURL=lenis.min.js.map
(function(){
'use strict';
var d=document,w=window,root=d.documentElement;
root.classList.remove('no-js');
var reduce=w.matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(s,c){return (c||d).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
var lenis=null;

/* smooth scroll */
if(!reduce&&w.Lenis){
  try{
    lenis=new w.Lenis({lerp:.085,wheelMultiplier:.9,smoothWheel:true});
    var raf=function(t){lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf);
  }catch(e){lenis=null}
}
var scrollTo=function(y){if(lenis)lenis.scrollTo(y,{duration:1.2});else w.scrollTo({top:y,behavior:reduce?'auto':'smooth'})};
$$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){
  var id=a.getAttribute('href').slice(1);if(!id)return;var t=d.getElementById(id);if(!t)return;
  e.preventDefault();scrollTo(t.getBoundingClientRect().top+w.scrollY-110);history.replaceState(null,'','#'+id);
})});

/* word split headings */
$$('[data-split]').forEach(function(el){
  var i=0;
  var walk=function(node){
    $$(':scope > *',node);
    Array.prototype.slice.call(node.childNodes).forEach(function(n){
      if(n.nodeType===3){
        var pm=n.textContent.match(/^[,.;:!?)\u201d\u2019]+/),pv=n.previousSibling;
        if(pm&&pv&&pv.nodeType===1){var lw=pv.querySelectorAll('.wd>span');if(lw.length){lw[lw.length-1].textContent+=pm[0];n.textContent=n.textContent.slice(pm[0].length);if(!n.textContent)return}}
        var frag=d.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function(tok){
          if(!tok)return;
          if(/^\s+$/.test(tok)){frag.appendChild(d.createTextNode(' '));return}
          var o=d.createElement('span');o.className='wd';var s=d.createElement('span');s.textContent=tok;s.style.setProperty('--i',i++);o.appendChild(s);frag.appendChild(o);
        });
        node.replaceChild(frag,n);
      }else if(n.nodeType===1&&!n.classList.contains('wd')){walk(n)}
    });
  };
  walk(el);
});

/* reveal on scroll */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.05});
$$('.rv,[data-split]').forEach(function(el){io.observe(el)});

/* header hide on scroll down */
var hdr=$('.hdr'),lastY=0;
w.addEventListener('scroll',function(){
  var y=w.scrollY;
  if(hdr){hdr.classList.toggle('hide',y>lastY&&y>400&&!$('.nav li.open'));}
  lastY=y;
  var mb=$('.mbar');if(mb)mb.classList.toggle('on',y>520);
},{passive:true});

/* mega menu */
var items=$$('.nav li.has-mega');
var closeAll=function(){items.forEach(function(li){li.classList.remove('open');var b=$('button.top',li);if(b)b.setAttribute('aria-expanded','false')})};
items.forEach(function(li){
  var b=$('button.top',li),t;
  b.addEventListener('click',function(){var o=li.classList.contains('open');closeAll();if(!o){li.classList.add('open');b.setAttribute('aria-expanded','true')}});
  li.addEventListener('mouseenter',function(){if(w.matchMedia('(hover:hover)').matches){clearTimeout(t);closeAll();li.classList.add('open');b.setAttribute('aria-expanded','true')}});
  li.addEventListener('mouseleave',function(){if(w.matchMedia('(hover:hover)').matches){t=setTimeout(closeAll,180)}});
});
d.addEventListener('keydown',function(e){if(e.key==='Escape'){closeAll();closeDrawer();closeSearch()}});
d.addEventListener('click',function(e){if(!e.target.closest('.nav'))closeAll()});

/* drawer */
var drawer=$('#drawer'),mbtn=$('.menu-btn');
function openDrawer(){drawer.classList.add('open');drawer.removeAttribute('inert');mbtn.setAttribute('aria-expanded','true');if(lenis)lenis.stop();else root.style.overflow='hidden';var c=$('.drawer-close',drawer);if(c)c.focus()}
function closeDrawer(){if(!drawer||!drawer.classList.contains('open'))return;drawer.classList.remove('open');drawer.setAttribute('inert','');mbtn.setAttribute('aria-expanded','false');if(lenis)lenis.start();else root.style.overflow='';mbtn.focus()}
if(drawer){drawer.setAttribute('inert','');mbtn.addEventListener('click',openDrawer);$('.drawer-close',drawer).addEventListener('click',closeDrawer);
  $$('.grp>button',drawer).forEach(function(b){b.addEventListener('click',function(){var g=b.parentNode;var o=g.classList.toggle('open');b.setAttribute('aria-expanded',o)})});
  $$('a',drawer).forEach(function(a){a.addEventListener('click',closeDrawer)});
  w.addEventListener('resize',function(){if(w.innerWidth>960)closeDrawer()});
}

/* search */
var sOverlay=$('#srch'),sIdx=null,sSel=-1;
function closeSearch(){if(sOverlay&&sOverlay.classList.contains('open')){sOverlay.classList.remove('open');if(lenis)lenis.start();var o=w.__sOpener;if(o)o.focus()}}
function openSearch(){
  if(!sOverlay)return;w.__sOpener=d.activeElement;sOverlay.classList.add('open');if(lenis)lenis.stop();
  var inp=$('input',sOverlay);inp.value='';inp.focus();render('');
  if(!sIdx){fetch('/search.json').then(function(r){return r.json()}).then(function(j){sIdx=j;render(inp.value)}).catch(function(){})}
}
function render(q){
  var ul=$('.srch-res',sOverlay);q=q.trim().toLowerCase();sSel=-1;
  var list=sIdx||[];var res;
  if(!q){res=list.filter(function(x){return x.f}).slice(0,8)}
  else{var terms=q.split(/\s+/);res=list.map(function(x){var hay=(x.t+' '+x.k+' '+x.d).toLowerCase(),s=0;
    for(var i=0;i<terms.length;i++){if(hay.indexOf(terms[i])<0)return null;if(x.t.toLowerCase().indexOf(terms[i])>-1)s+=5;if(x.k.toLowerCase().indexOf(terms[i])>-1)s+=2;s+=1}
    return {x:x,s:s}}).filter(Boolean).sort(function(a,b){return b.s-a.s}).slice(0,10).map(function(r){return r.x})}
  ul.innerHTML='';
  if(!res.length){ul.innerHTML='<li class="srch-empty">No results for that. Try “refused”, “partner”, “sponsor” or “fees”.</li>';return}
  res.forEach(function(x){var li=d.createElement('li');var a=d.createElement('a');a.href=x.u;a.innerHTML='<small></small><b></b><span></span>';a.children[0].textContent=x.c;a.children[1].textContent=x.t;a.children[2].textContent=x.d;li.appendChild(a);ul.appendChild(li)});
}
if(sOverlay){
  $$('[data-search]').forEach(function(b){b.addEventListener('click',openSearch)});
  $('input',sOverlay).addEventListener('input',function(e){render(e.target.value)});
  sOverlay.addEventListener('click',function(e){if(e.target===sOverlay)closeSearch()});
  $('input',sOverlay).addEventListener('keydown',function(e){
    var as=$$('.srch-res a',sOverlay);if(!as.length)return;
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sSel=clamp(sSel+(e.key==='ArrowDown'?1:-1),0,as.length-1);as.forEach(function(a,i){a.classList.toggle('sel',i===sSel)});as[sSel].scrollIntoView({block:'nearest'})}
    if(e.key==='Enter'){var t=as[sSel>=0?sSel:0];if(t)w.location.href=t.href}
  });
  d.addEventListener('keydown',function(e){if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}});
}

/* magnetic buttons */
if(!reduce&&w.matchMedia('(hover:hover)').matches){
  $$('.btn-brass,.btn-ink').forEach(function(b){
    b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.12)+'px,'+((e.clientY-r.top-r.height/2)*.22)+'px)'});
    b.addEventListener('mouseleave',function(){b.style.transform=''});
  });
}

/* parallax */
var par=$$('[data-par]');
function onScroll(){
  var vh=w.innerHeight;
  par.forEach(function(el){var r=el.parentNode.getBoundingClientRect();if(r.bottom<-100||r.top>vh+100)return;var p=(r.top+r.height/2-vh/2)/vh;el.style.transform='translate3d(0,'+(p*-8).toFixed(2)+'%,0)'});
  journey();strip();
}
/* pinned horizontal rails (journey + gallery) */
var rails=$$('.rail').map(function(sec){return {sec:sec,track:$('.rail-track',sec),barEl:$('.rail-bar i',sec),isJr:sec.classList.contains('journey'),stat:false}});
function railSetup(){
  var bar=parseFloat(getComputedStyle(root).getPropertyValue('--bar'))||30;
  rails.forEach(function(r){
    var small=reduce||(r.isJr&&w.innerWidth<900);
    r.stat=small;r.sec.classList.toggle(r.isJr?'jr-static':'rail-static',small);
    if(small){r.sec.style.height='';r.track.style.transform='';return}
    r.top=bar;r.pinH=w.innerHeight-bar;r.max=Math.max(0,r.track.scrollWidth-w.innerWidth);
    r.hold=r.pinH*.3;r.travel=r.max*1.3+60;
    r.sec.style.height=Math.round(r.pinH+r.travel+2*r.hold)+'px';
  });
}
function railUpdate(){
  rails.forEach(function(r){
    if(r.stat)return;
    var top=r.sec.getBoundingClientRect().top-r.top;
    var sc=clamp(-top,0,r.travel+2*r.hold),m=clamp((sc-r.hold)/r.travel,0,1),e=.5-.5*Math.cos(Math.PI*m);
    r.track.style.transform='translate3d('+(-e*r.max).toFixed(1)+'px,0,0)';
    if(r.barEl)r.barEl.style.transform='scaleX('+e.toFixed(3)+')';
  });
}
function journey(){railUpdate()}
function strip(){}
w.addEventListener('scroll',onScroll,{passive:true});
w.addEventListener('resize',function(){railSetup();onScroll()});
w.addEventListener('load',function(){railSetup();onScroll()});
if(d.fonts&&d.fonts.ready)d.fonts.ready.then(function(){railSetup();onScroll()});
railSetup();onScroll();

/* services hover peek */
var peek=$('.svc-peek');
if(peek&&w.matchMedia('(hover:hover)').matches){
  var imgs=$$('img',peek),px=0,py=0,tx=0,ty=0,running=false;
  var tick=function(){px+=(tx-px)*.16;py+=(ty-py)*.16;peek.style.left=px+'px';peek.style.top=py+'px';if(running)requestAnimationFrame(tick)};
  $$('.svc-row').forEach(function(row,i){
    row.addEventListener('mouseenter',function(e){tx=px=e.clientX+40;ty=py=e.clientY;peek.classList.add('on');imgs.forEach(function(im,j){im.classList.toggle('on',j===i)});if(!running){running=true;tick()}});
    row.addEventListener('mousemove',function(e){tx=e.clientX+(e.clientX>w.innerWidth*.6?-260:260);ty=e.clientY});
    row.addEventListener('mouseleave',function(){peek.classList.remove('on');running=false});
  });
}

/* faq animation */
$$('.faq details').forEach(function(dt){
  var s=$('summary',dt),a=$('.ans',dt);
  s.addEventListener('click',function(e){
    if(reduce)return;e.preventDefault();
    if(dt.open){a.style.height=a.scrollHeight+'px';requestAnimationFrame(function(){a.style.height='0px'});setTimeout(function(){dt.open=false;a.style.height=''},480)}
    else{dt.open=true;a.style.height='0px';requestAnimationFrame(function(){a.style.height=a.scrollHeight+'px'});setTimeout(function(){a.style.height=''},520)}
    s.setAttribute('aria-expanded',!dt.open);
  });
});

/* insights filters */
var fchips=$$('.chip[data-f]');
fchips.forEach(function(c){c.addEventListener('click',function(){
  fchips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});
  var f=c.getAttribute('data-f');
  $$('.card[data-cat]').forEach(function(k){k.hidden=!(f==='all'||k.getAttribute('data-cat')===f)});
  var n=$$('.card[data-cat]:not([hidden])').length,st=$('#fstat');if(st)st.textContent=n+(n===1?' guide':' guides')+' shown';
})});

/* route finder */
var fd=$('#finder');
if(fd){
  var cfg=JSON.parse($('#finder-data').textContent),state={},cur=0;
  var panes=$$('.pane',fd),prog=$$('.prog i',fd);
  var show=function(i){cur=i;panes.forEach(function(p,j){p.classList.toggle('on',j===i)});prog.forEach(function(p,j){p.classList.toggle('done',j<i||i===panes.length-1)});
    var h=$('h2',panes[i]);if(h&&state.started){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}};
  $$('.opt',fd).forEach(function(o){o.addEventListener('click',function(){
    state.started=true;var step=o.getAttribute('data-step'),val=o.getAttribute('data-v');state[step]=val;
    if(step==='who'){
      var out=cfg.outcomes.filter(function(x){return x.need===state.need})[0]||cfg.outcomes[0];
      var res=$('.res',fd);if(state.who==='employer'&&cfg.services['sponsor-licences']){out=Object.assign({},out,{service:'sponsor-licences',headline:'Employers have their own route: sponsor licences.',text:'To employ people from outside the UK you usually need a sponsor licence. We can explain how it works and what to prepare.'})}var svc=cfg.services[out.service];
      res.querySelector('.tag').textContent=svc.title;res.querySelector('h2').textContent=out.headline;res.querySelector('.tx').textContent=out.text;
      res.querySelector('.a1').href=svc.url;res.querySelector('.a2').href='/contact/?topic='+out.service+'&who='+encodeURIComponent(state.who||'');
      show(3);
    }else{show(cur+1)}
  })});
  $$('.back',fd).forEach(function(b){b.addEventListener('click',function(){show(Math.max(0,cur-1))})});
  show(0);
}

/* date helper + planner */
var dh=$('#datehelper'),dInputs=$$('[data-dsync]');
if(dh){
  var out=$('.tool-out',dh),pl=$('#planner');
  var fmt=function(dt){return dt.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'})};
  var sh=function(dt){return dt.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})};
  var addD=function(dt,n){var x=new Date(dt);x.setDate(x.getDate()+n);return x};
  var calc=function(v){
    if(!v){out.innerHTML='<div class="big">Pick a date</div><small>Enter the date your current permission ends, as shown on your visa, eVisa or decision letter.</small>';return}
    var end=new Date(v+'T00:00:00'),now=new Date();now.setHours(0,0,0,0);
    var days=Math.round((end-now)/864e5),early=addD(end,-28);
    var pct=days<=0?100:clamp(100-(days/90)*100,2,100);
    if(days<0){out.innerHTML='<div class="big">That date has passed</div><small>If your permission has ended, time can matter a great deal. Please <a style="color:#E3C07A" href="/contact/?topic=refusals-and-appeals">contact us promptly</a> or take advice today.</small>'}
    else{out.innerHTML='<div class="big">'+days+' day'+(days===1?'':'s')+' left</div><small>Many in-UK extension applications can be made from about 28 days before permission ends: <b style="color:#fff">'+(early<=now?'that window is already open':fmt(early))+'</b>. Your route may differ, so check the guidance for it on GOV.UK.</small><div class="tl" role="presentation"><i style="width:0"></i></div>';
      var bar=$('.tl i',out);requestAnimationFrame(function(){requestAnimationFrame(function(){bar.style.width=pct+'%'})})}
  };
  var plan=function(v){
    if(!pl)return;
    if(!v){pl.innerHTML='<p class="pl-empty">Choose a date to see your timeline.</p>';return}
    var end=new Date(v+'T00:00:00'),now=new Date();now.setHours(0,0,0,0);
    if(end<now){pl.innerHTML='<p class="pl-empty">That date has passed. Please speak to a regulated adviser promptly.</p>';return}
    var open=addD(end,-28),prep=addD(open,-14),ev=[{d:now,t:'Today',n:'Where you are now.'}];
    if(prep>now)ev.push({d:prep,t:'Start gathering',n:'A planning suggestion: begin collecting documents.'});
    if(open>now)ev.push({d:open,t:'Window may open',n:'Many in-UK extensions can be made from about now. Check your route.',e:0});
    ev.push({d:end,t:'Permission ends',n:'The date on your visa, eVisa or letter.',e:1});
    var span=Math.max(1,end-now);
    var li=ev.map(function(x,i){var p=((x.d-now)/span*100);p=clamp(p,0,100);
      var cls=(i%2?'down':'up')+(i===0?' first':'')+(i===ev.length-1?' last end':'');
      return '<li class="'+cls+'" style="--p:'+p.toFixed(1)+'%"><b>'+sh(x.d)+'</b><strong>'+x.t+'</strong><span>'+x.n+'</span></li>'}).join('');
    pl.innerHTML='<div class="pl-fill"></div><ol class="pl-list">'+li+'</ol>';
    var f=$('.pl-fill',pl);requestAnimationFrame(function(){requestAnimationFrame(function(){f.style.width='100%'})});
  };
  var upd=function(src){var v=src.value;dInputs.forEach(function(i){if(i!==src)i.value=v});calc(v);plan(v)};
  dInputs.forEach(function(i){i.addEventListener('input',function(){upd(i)})});
  calc('');plan('');
}

/* multi-step enquiry form */
$$('form[data-steps]').forEach(function(f){
  var ss=$$('.fstep',f),bars=$$('.steps i',f),i=0;
  var go=function(n){i=n;ss.forEach(function(s,j){s.classList.toggle('on',j===n)});bars.forEach(function(b,j){b.classList.toggle('on',j<=n)});var h=$('legend',ss[n]);if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}};
  var valid=function(s){var ok=true;$$('[required]',s).forEach(function(el){var good=el.type==='checkbox'?el.checked:el.value.trim()!==''&&(el.type!=='email'||/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value));el.classList.toggle('bad',!good);el.setAttribute('aria-invalid',!good);if(!good&&ok){ok=false;el.focus()}});return ok};
  $$('[data-next]',f).forEach(function(b){b.addEventListener('click',function(){if(valid(ss[i]))go(i+1)})});
  $$('[data-prev]',f).forEach(function(b){b.addEventListener('click',function(){go(i-1)})});
  f.addEventListener('submit',function(e){e.preventDefault();if(!valid(ss[i]))return;w.location.href='/thank-you/'});
  var q=new URLSearchParams(w.location.search),t=q.get('topic');if(t){var sel=$('select[name=topic]',f);if(sel)sel.value=t}
  go(0);
});

/* simple forms */
$$('form[data-simple]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var ok=true;$$('[required]',f).forEach(function(el){var good=el.type==='checkbox'?el.checked:el.value.trim()!=='';el.classList.toggle('bad',!good);if(!good&&ok){ok=false;el.focus()}});if(ok)w.location.href='/thank-you/'})});

/* toc highlight */
var toc=$$('.toc a');
if(toc.length){
  var secs=toc.map(function(a){return d.getElementById(a.getAttribute('href').slice(1))}).filter(Boolean);
  var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){toc.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-30% 0px -60% 0px'});
  secs.forEach(function(s){io2.observe(s)});
}

/* footer wordmark fit */
var wm=$('.wordmark');
function fit(){
  if(!wm)return;var sp=wm.firstElementChild,cw=wm.clientWidth;if(!cw)return;
  var F=clamp(cw*.15,40,200);wm.style.fontSize=F+'px';sp.style.letterSpacing='0px';sp.style.marginRight='0px';
  var tw=sp.getBoundingClientRect().width,n=(sp.getAttribute('data-t')||'Hira Law').length,ls=(cw-tw)/(n-1);
  sp.style.letterSpacing=ls.toFixed(2)+'px';sp.style.marginRight=(-ls).toFixed(2)+'px';
}
if(wm){fit();w.addEventListener('resize',fit);if(d.fonts&&d.fonts.ready)d.fonts.ready.then(fit)}
})();
