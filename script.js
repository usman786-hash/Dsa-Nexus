var viz=0,solved=0;
function el(id){return document.getElementById(id)}
function msg(t,e){el('msg').innerHTML='<div class="msg '+(e?'e':'')+'">'+t+'</div>';setTimeout(function(){el('msg').innerHTML=''},4500)}
function inc(){viz++;el('statViz').textContent=viz;el('statProg').textContent=Math.min(100,viz*4)+'%'}
function show(id){var p=document.querySelectorAll('.page');for(var i=0;i<p.length;i++)p[i].classList.remove('active');el('page-'+id).classList.add('active');window.scrollTo(0,0);inc()}
var NAV=[['dashboard','Dashboard'],['arrays','Arrays'],['lists','Lists'],['stack','Stack'],['queue','Queue'],['sorting','Sorting'],['searching','Searching'],['trees','Trees'],['graphs','Graphs'],['hashing','Hashing'],['learning','Learning Center'],['race','Algorithm Race Arena'],['complexity','Complexity Analysis'],['cheatsheets','Cheat Sheets'],['bookmarks','Bookmarks'],['settings','Settings'],['help','Help']];
var TD=[
['arrays','Arrays','Linear Data Structure','Traversal, Insertion, Deletion, Update, Search'],
['lists','Linked Lists','Nodes and Pointers','Singly, Doubly, Circular, Reverse'],
['stack','Stack','LIFO','PUSH, POP, PEEK, Overflow, Underflow'],
['queue','Queue','FIFO','Linear, Circular, FRONT, REAR'],
['sorting','Sorting','5 Algorithms','Bubble, Selection, Insertion, Merge, Quick'],
['searching','Searching','Linear and Binary','Linear O(n), Binary O(log n), LOW HIGH MID'],
['trees','Trees','BST and AVL Tree','LL, RR, LR, RL Rotations, Balance Factor, Traversals'],
['graphs','Graphs','Weighted and Unweighted','Directed, Undirected, BFS, DFS'],
['hashing','Hashing','Key to Index','Chaining, Linear Probing, Load Factor']];
function filterTopics(q){q=q.toLowerCase();var c=document.querySelectorAll('#topics .card');for(var i=0;i<c.length;i++)c[i].style.display=TD[i][1].toLowerCase().indexOf(q)>=0?'':'none'}

/* ARRAYS */
var arr=[10,20,30,40,50],arrCap=10,arrAct=-1;
function renderArr(){var h='';for(var i=0;i<arr.length;i++)h+='<div class="box"><div class="cell '+(i===arrAct?'a':'')+'">'+arr[i]+'</div><div class="idx">index '+i+'</div></div>';el('arrViz').innerHTML=h||'<p class="mut">Empty array</p>';el('arrSize').textContent=arr.length;el('arrCapShow').textContent=arrCap}
function arrOp(op){var v=parseInt(el('arrVal').value),idx=parseInt(el('arrIdx').value),cap=parseInt(el('arrCap').value);arrAct=-1;
if(!isNaN(cap)&&cap>=arr.length)arrCap=cap;else if(!isNaN(cap)&&cap<arr.length){msg('Capacity smaller than size',true);return}
if(op==='sample'){arr=[10,20,30,40,50];arrCap=10;el('arrCap').value=10;msg('Sample loaded')}
else if(op==='clear'){arr=[];msg('Array cleared')}
else if(op==='append'){if(isNaN(v)){msg('Enter value',true);return}if(arr.length>=arrCap){msg('Array is full',true);return}arr.push(v);arrAct=arr.length-1;msg('Appended '+v)}
else if(op==='insert'){if(isNaN(v)||isNaN(idx)){msg('Enter value and index',true);return}if(arr.length>=arrCap){msg('Array is full',true);return}if(idx<0||idx>arr.length){msg('Invalid index',true);return}arr.splice(idx,0,v);arrAct=idx;msg('Inserted '+v+' at '+idx+', shifted right')}
else if(op==='delete'){if(idx<0||idx>=arr.length){msg('Invalid index',true);return}msg('Deleted '+arr.splice(idx,1)[0]+', shifted left')}
else if(op==='update'){if(idx<0||idx>=arr.length||isNaN(v)){msg('Invalid index or value',true);return}arr[idx]=v;arrAct=idx;msg('Updated index '+idx+' to '+v)}
else if(op==='search'){var i=arr.indexOf(v);arrAct=i;if(i<0)msg('Not found',true);else{msg('Found '+v+' at index '+i);solved++;el('statSolved').textContent=solved}}
el('arrExp').textContent='Array: ['+arr.join(', ')+'] Size '+arr.length+' Capacity '+arrCap;renderArr();inc()}

/* LINKED LISTS */
function LNode(v){this.v=v;this.next=null;this.prev=null}
var llHead=null,llAct=null;
function llArr(){var a=[],c=llHead,g=0;while(c&&g<100){a.push(c.v);c=c.next;g++;if(c===llHead)break}return a}
function llBuild(a){llHead=null;var p=null,ty=el('llType').value;for(var i=0;i<a.length;i++){var n=new LNode(a[i]);if(!llHead)llHead=n;if(p){p.next=n;n.prev=p}p=n}if(ty==='circular'&&p&&llHead){p.next=llHead;llHead.prev=p}}
function renderLL(){var ty=el('llType').value,a=llArr(),h='';
if(ty==='circular'){
if(!a.length)h='<p class="mut">Empty circular list</p>';
else{h='<div class="circ"><svg width="360" height="360" style="position:absolute;left:0;top:0"><circle cx="180" cy="180" r="132" fill="none" stroke="#20E5F2" stroke-width="3" stroke-dasharray="7 7"/></svg>';
for(var i=0;i<a.length;i++){var an=i/a.length*2*Math.PI-Math.PI/2,x=180+Math.cos(an)*132,y=180+Math.sin(an)*132;h+='<div class="cslot '+(a[i]===llAct?'a':'')+'" style="left:'+x+'px;top:'+y+'px">'+a[i]+'<small>'+(i===0?'HEAD':'node '+i)+'</small></div>'}
h+='<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center"><b>HEAD</b><br><span class="mut">last to HEAD<br>no NULL</span></div></div>'}
}else{
if(!a.length)h='<p class="mut">Empty list, HEAD = NULL</p>';
else{h='<b>HEAD</b> &rarr; ';for(var j=0;j<a.length;j++){h+='<div class="box"><div class="circle '+(a[j]===llAct?'a':'')+'">'+a[j]+'</div><div class="idx">'+(ty==='doubly'?'prev | data | next':'data | next')+'</div></div>';h+=j<a.length-1?(ty==='doubly'?' &harr; ':' &rarr; '):' &rarr; <b>NULL</b>'}}
}
el('llViz').innerHTML=h;el('llExp').textContent=ty+' linked list | Size '+a.length+' | '+(a.join(' -> ')||'empty')+(ty==='circular'&&a.length?' -> HEAD':'')}
function llOp(op){var v=parseInt(el('llVal').value),pos=parseInt(el('llPos').value),a=llArr();llAct=null;
if(op==='sample'){llBuild([10,20,30,40]);msg('Sample loaded');renderLL();return}
if(op==='clear'){llHead=null;msg('Cleared');renderLL();return}
if(op==='insBegin'||op==='insEnd'||op==='insPos'){if(isNaN(v)){msg('Enter value',true);return}if(op==='insBegin')a.unshift(v);else if(op==='insEnd')a.push(v);else{if(pos<0||pos>a.length){msg('Invalid position',true);return}a.splice(pos,0,v)}llBuild(a);llAct=v;msg('Inserted '+v)}
else if(op==='delBegin'||op==='delEnd'||op==='delPos'){if(!a.length){msg('List empty',true);return}var r;if(op==='delBegin')r=a.shift();else if(op==='delEnd')r=a.pop();else{if(pos<0||pos>=a.length){msg('Invalid position',true);return}r=a.splice(pos,1)[0]}llBuild(a);msg('Deleted '+r)}
else if(op==='search'){var i=a.indexOf(v);llAct=v;msg(i<0?'Not found':'Found '+v+' at position '+i,i<0)}
else if(op==='reverse'){a.reverse();llBuild(a);msg('Reversed')}
else if(op==='traverse'){msg('Traversal: '+(a.join(' -> ')||'empty'))}
renderLL();inc()}

/* STACK */
var stack=[10,20,30,40],stackCap=6;
function renderStack(){var h='';
if(!stack.length)h='<p class="mut">Empty stack, TOP = NULL. PUSH dabao, value upar aayegi.</p>';
else{h='<div style="max-width:260px;margin:auto;text-align:center"><b style="color:#F13B9D">TOP</b><div style="font-size:24px;color:#F13B9D">&#8595;</div>';
for(var i=stack.length-1;i>=0;i--)h+='<div class="cell '+(i===stack.length-1?'a':'')+'" style="width:220px;margin:6px auto">'+stack[i]+(i===stack.length-1?' &nbsp;<small>TOP</small>':'')+'</div>';
h+='<div class="mut">BOTTOM</div></div>'}
el('stackViz').innerHTML=h;el('stackSize').textContent=stack.length+' / '+stackCap;el('stackTop').textContent=stack.length?stack[stack.length-1]:'NULL'}
function stackOp(op){var v=parseInt(el('stackVal').value),cap=parseInt(el('stackCap').value);
if(!isNaN(cap)&&cap>=stack.length)stackCap=cap;else if(!isNaN(cap)&&cap<stack.length){msg('Capacity smaller than size',true);return}
if(op==='sample'){stack=[10,20,30,40];msg('Sample stack loaded, TOP = 40')}
else if(op==='clear'){stack=[];msg('Stack cleared')}
else if(op==='push'){if(isNaN(v)){msg('Enter value',true);return}if(stack.length>=stackCap){msg('Stack Overflow',true);return}stack.push(v);msg('PUSH '+v+', new TOP = '+v)}
else if(op==='pop'){if(!stack.length){msg('Stack Underflow',true);return}var r=stack.pop();msg('POP removed '+r+', new TOP = '+(stack.length?stack[stack.length-1]:'NULL'))}
else if(op==='peek'){if(!stack.length){msg('Stack empty',true);return}msg('PEEK: TOP = '+stack[stack.length-1]+' (not removed)')}
el('stackExp').textContent='Stack bottom to top: ['+stack.join(', ')+'] | LIFO: jo sab se akhir me gaya, wohi sab se pehle niklega.';
renderStack();inc()}

/* QUEUE */
var qArr=[10,20,30,40],qFront=0,qSize=4,qCap=6;
function renderQ(){var ty=el('qType').value,h='';
if(ty==='circular'){
h='<div class="circ"><svg width="360" height="360" style="position:absolute;left:0;top:0"><circle cx="180" cy="180" r="132" fill="none" stroke="#20E5F2" stroke-width="3" stroke-dasharray="7 7"/></svg>';
for(var i=0;i<qCap;i++){var an=i/qCap*2*Math.PI-Math.PI/2,x=180+Math.cos(an)*132,y=180+Math.sin(an)*132;var pos=(i-qFront+qCap)%qCap;var occ=qSize>0&&pos<qSize;var val=occ?qArr[i]:'empty';var lab='index '+i;if(occ&&i===qFront)lab+=' FRONT';if(occ&&pos===qSize-1)lab+=' REAR';h+='<div class="cslot '+(occ&&(i===qFront||pos===qSize-1)?'a':'')+'" style="left:'+x+'px;top:'+y+'px;'+(occ?'':'opacity:.45;border-style:dashed')+'">'+val+'<small>'+lab+'</small></div>'}
h+='</div><p class="mut" style="text-align:center">FRONT '+(qSize?qFront:'-')+' | REAR '+(qSize?(qFront+qSize-1)%qCap:'-')+' | Size '+qSize+' | Capacity '+qCap+'</p>';
el('qExp').textContent='Circular queue wraparound: rear = (rear + 1) % '+qCap;
}else{
if(!qArr.length)h='<p class="mut">Empty queue</p>';
else for(var j=0;j<qArr.length;j++)h+='<div class="box"><div class="cell '+(j===0||j===qArr.length-1?'a':'')+'">'+qArr[j]+'</div><div class="idx">index '+j+(j===0?' FRONT':'')+(j===qArr.length-1?' REAR':'')+'</div></div>';
el('qExp').textContent='Linear queue FRONT='+(qArr.length?qArr[0]:'-')+', REAR='+(qArr.length?qArr[qArr.length-1]:'-');
}
el('qViz').innerHTML=h}
function qOp(op){var v=parseInt(el('qVal').value),cap=parseInt(el('qCap').value),ty=el('qType').value;
if(op==='sample'){if(ty==='circular'){qArr=[10,20,30,40,0,0];qFront=0;qSize=4;qCap=6;el('qCap').value=6}else{qArr=[10,20,30,40];qSize=4}msg('Sample loaded');renderQ();return}
if(op==='clear'){qArr=ty==='circular'?[0,0,0,0,0,0]:[];qFront=0;qSize=0;msg('Cleared');renderQ();return}
if(ty==='circular'){
if(!isNaN(cap)&&cap>=qSize&&cap!==qCap){var old=[];for(var i=0;i<qSize;i++)old.push(qArr[(qFront+i)%qCap]);qCap=cap;qArr=[];for(var k=0;k<qCap;k++)qArr.push(0);qFront=0;for(var m=0;m<old.length;m++)qArr[m]=old[m]}
else if(!isNaN(cap)&&cap<qSize){msg('Capacity smaller than size',true);return}
if(op==='enq'){if(isNaN(v)){msg('Enter value',true);return}if(qSize>=qCap){msg('Queue full',true);return}var r=(qFront+qSize)%qCap;qArr[r]=v;qSize++;msg('ENQUEUE '+v+' at index '+r)}
else if(op==='deq'){if(!qSize){msg('Queue empty',true);return}var d=qArr[qFront];qArr[qFront]=0;qFront=(qFront+1)%qCap;qSize--;msg('DEQUEUE removed '+d)}
else if(op==='peekF')msg(qSize?'FRONT = '+qArr[qFront]:'Queue empty',!qSize);
else if(op==='peekR')msg(qSize?'REAR = '+qArr[(qFront+qSize-1)%qCap]:'Queue empty',!qSize);
}else{
if(op==='enq'){if(isNaN(v)){msg('Enter value',true);return}if(qArr.length>=cap){msg('Queue full',true);return}qArr.push(v);msg('ENQUEUE '+v)}
else if(op==='deq'){if(!qArr.length){msg('Queue empty',true);return}msg('DEQUEUE removed '+qArr.shift())}
else if(op==='peekF')msg(qArr.length?'FRONT = '+qArr[0]:'Queue empty',!qArr.length);
else if(op==='peekR')msg(qArr.length?'REAR = '+qArr[qArr.length-1]:'Queue empty',!qArr.length);
qSize=qArr.length;
}
renderQ();inc()}

/* SORTING */
var sortArr=[64,25,12,22,11],sortSteps=[],sortIdx=0,sortTimer=null,sortComp=0,sortSwap=0;
function genSort(){var algo=el('sortAlgo').value,a=sortArr.slice();sortSteps=[{arr:a.slice(),act:[],done:[],exp:'Start'}];sortComp=0;sortSwap=0;
function push(act,done,exp){sortSteps.push({arr:a.slice(),act:act,done:done,exp:exp})}
if(algo==='Bubble Sort'){for(var i=0;i<a.length;i++){for(var j=0;j<a.length-i-1;j++){sortComp++;if(a[j]>a[j+1]){var t=a[j];a[j]=a[j+1];a[j+1]=t;sortSwap++;push([j,j+1],[],'Swap')}else push([j,j+1],[],'Compare, no swap')}push([],[a.length-1-i],'Pass '+(i+1)+' complete')}}
else if(algo==='Selection Sort'){for(var i2=0;i2<a.length;i2++){var m=i2;for(var j2=i2+1;j2<a.length;j2++){sortComp++;if(a[j2]<a[m])m=j2;push([j2,m],[],'Minimum so far '+a[m])}if(m!==i2){var t2=a[i2];a[i2]=a[m];a[m]=t2;sortSwap++}push([i2],[],'Place minimum '+a[i2])}}
else if(algo==='Insertion Sort'){for(var i3=1;i3<a.length;i3++){var key=a[i3],j3=i3-1;push([i3],[],'Key = '+key);while(j3>=0&&a[j3]>key){sortComp++;a[j3+1]=a[j3];sortSwap++;push([j3,j3+1],[],'Shift right');j3--}a[j3+1]=key;push([j3+1],[],'Insert '+key)}}
else if(algo==='Merge Sort'){function ms(l,r){if(l>=r)return;var mid=Math.floor((l+r)/2);push([l,r],[],'Split');ms(l,mid);ms(mid+1,r);var L=a.slice(l,mid+1),R=a.slice(mid+1,r+1),x=0,y=0,k=l;while(x<L.length&&y<R.length){sortComp++;if(L[x]<=R[y])a[k++]=L[x++];else a[k++]=R[y++];sortSwap++;push([k-1],[],'Merge write '+a[k-1])}while(x<L.length)a[k++]=L[x++];while(y<R.length)a[k++]=R[y++];push([],[],'Merged')}ms(0,a.length-1)}
else{function qs(l,r){if(l>=r)return;var p=a[r],i4=l-1;push([r],[],'Pivot = '+p);for(var j4=l;j4<r;j4++){sortComp++;if(a[j4]<p){i4++;var t4=a[i4];a[i4]=a[j4];a[j4]=t4;sortSwap++}push([j4,r],[],'Compare with pivot')}var t5=a[i4+1];a[i4+1]=a[r];a[r]=t5;sortSwap++;push([i4+1],[],'Pivot placed');qs(l,i4);qs(i4+2,r)}qs(0,a.length-1)}
sortSteps.push({arr:a.slice(),act:[],done:a.map(function(_,i){return i}),exp:'Sorted: ['+a.join(', ')+']'});
el('sortPseudo').textContent=algo}
function renderSort(){var s=sortSteps[sortIdx];if(!s)return;var mx=Math.max.apply(null,s.arr.concat([1]));var h='<div class="bars">';for(var i=0;i<s.arr.length;i++){var cls=s.act.indexOf(i)>=0?'a':(s.done.indexOf(i)>=0?'d':'');h+='<div class="barcol"><div class="bar '+cls+'" style="height:'+Math.max(24,s.arr[i]/mx*190)+'px"></div><div class="barlabel">'+s.arr[i]+'</div><div class="idx">['+i+']</div></div>'}el('sortViz').innerHTML=h+'</div>';el('sortExp').textContent=s.exp;el('sortStepN').textContent=sortIdx+' / '+(sortSteps.length-1);el('sortComp').textContent=sortComp;el('sortSwap').textContent=sortSwap}
function sortSetup(){var a=el('sortInput').value.split(',').map(function(x){return parseInt(x.trim())}).filter(function(x){return !isNaN(x)});sortArr=a.length?a:[64,25,12,22,11];genSort();sortIdx=0;sortPause();renderSort()}
function sortRandom(){sortArr=[];for(var i=0;i<8;i++)sortArr.push(Math.floor(Math.random()*90)+5);el('sortInput').value=sortArr.join(',');genSort();sortIdx=0;renderSort()}
function sortStep(d){sortIdx=Math.max(0,Math.min(sortSteps.length-1,sortIdx+d));renderSort()}
function sortPlay(){sortPause();sortTimer=setInterval(function(){if(sortIdx>=sortSteps.length-1){sortPause();msg('Sorting complete');return}sortIdx++;renderSort()},parseInt(el('sortSpeed').value))}
function sortPause(){if(sortTimer)clearInterval(sortTimer);sortTimer=null}

/* SEARCHING */
var searchSteps=[],searchIdx=0;
function runSearch(){var a=el('searchArr').value.split(',').map(function(x){return parseInt(x.trim())}).filter(function(x){return !isNaN(x)}),t=parseInt(el('searchTarget').value),algo=el('searchAlgo').value;searchSteps=[];
if(algo==='Binary Search'){var sorted=a.slice().sort(function(x,y){return x-y});if(JSON.stringify(a)!==JSON.stringify(sorted)){msg('Binary Search needs sorted data. Sort First dabao.',true);return}
var lo=0,hi=a.length-1,found=false;while(lo<=hi){var mid=Math.floor((lo+hi)/2);searchSteps.push({arr:a.slice(),act:[mid],lo:lo,hi:hi,mid:mid,exp:'LOW='+lo+', HIGH='+hi+', MID='+mid+', arr[MID]='+a[mid]});
if(a[mid]===t){searchSteps.push({arr:a.slice(),act:[mid],lo:lo,hi:hi,mid:mid,exp:'FOUND '+t+' at index '+mid});found=true;break}
else if(a[mid]<t){lo=mid+1;searchSteps.push({arr:a.slice(),act:[],lo:lo,hi:hi,mid:mid,exp:'LOW = MID + 1 = '+lo})}
else{hi=mid-1;searchSteps.push({arr:a.slice(),act:[],lo:lo,hi:hi,mid:mid,exp:'HIGH = MID - 1 = '+hi})}}
if(!found)searchSteps.push({arr:a.slice(),act:[],lo:lo,hi:hi,mid:-1,exp:'NOT FOUND'});
}else{var f=false;for(var i=0;i<a.length;i++){searchSteps.push({arr:a.slice(),act:[i],lo:-1,hi:-1,mid:i,exp:'Check index '+i+': '+a[i]});if(a[i]===t){searchSteps.push({arr:a.slice(),act:[i],lo:-1,hi:-1,mid:i,exp:'FOUND '+t+' at index '+i});f=true;break}}if(!f)searchSteps.push({arr:a.slice(),act:[],lo:-1,hi:-1,mid:-1,exp:'NOT FOUND'})}
searchIdx=0;renderSearch();inc()}
function renderSearch(){var s=searchSteps[searchIdx];if(!s)return;var h='';for(var i=0;i<s.arr.length;i++){var lab='index '+i;if(i===s.lo)lab+=' LOW';if(i===s.hi)lab+=' HIGH';if(i===s.mid)lab+=' MID';h+='<div class="box"><div class="cell '+(s.act.indexOf(i)>=0?'a':'')+'">'+s.arr[i]+'</div><div class="idx">'+lab+'</div></div>'}el('searchViz').innerHTML=h;el('searchExp').textContent='Step '+(searchIdx+1)+' / '+searchSteps.length+': '+s.exp}
function searchStepBtn(){if(searchIdx<searchSteps.length-1){searchIdx++;renderSearch()}else msg('Search finished')}
function searchPrevBtn(){if(searchIdx>0){searchIdx--;renderSearch()}}
function sortFirst(){var a=el('searchArr').value.split(',').map(function(x){return parseInt(x.trim())}).filter(function(x){return !isNaN(x)}).sort(function(x,y){return x-y});el('searchArr').value=a.join(',');msg('Sorted: '+a.join(', '))}

/* TREES + AVL LL RR LR RL VISUAL ROTATION */
var treeRoot=null,treeAct=null,rotationSteps=[];
function TN(v){return{v:v,left:null,right:null}}
function height(n){return n?1+Math.max(height(n.left),height(n.right)):0}
function bf(n){return n?height(n.left)-height(n.right):0}
function cloneTree(n){return n?{v:n.v,left:cloneTree(n.left),right:cloneTree(n.right)}:null}
function rightRotate(y){var x=y.left,t=x.right;x.right=y;y.left=t;return x}
function leftRotate(x){var y=x.right,t=y.left;y.left=x;x.right=t;return y}
function avlInsert(r,v){
 if(!r)return TN(v);
 if(v<r.v)r.left=avlInsert(r.left,v);
 else if(v>r.v)r.right=avlInsert(r.right,v);
 else{msg('Duplicate not inserted',true);return r}
 var b=bf(r);
 if(b>1&&v<r.left.v){rotationSteps.push({tree:cloneTree(r),act:[r.v,r.left.v],text:'LL Case: BF of '+r.v+' = '+b+'. RIGHT ROTATION: '+r.left.v+' upar aayega, '+r.v+' us ka right child banega.'});return rightRotate(r)}
 if(b<-1&&v>r.right.v){rotationSteps.push({tree:cloneTree(r),act:[r.v,r.right.v],text:'RR Case: BF of '+r.v+' = '+b+'. LEFT ROTATION: '+r.right.v+' upar aayega, '+r.v+' us ka left child banega.'});return leftRotate(r)}
 if(b>1&&v>r.left.v){rotationSteps.push({tree:cloneTree(r),act:[r.v,r.left.v,r.left.right.v],text:'LR Case: pehle LEFT rotation on '+r.left.v+', phir RIGHT rotation on '+r.v+'. '+r.left.right.v+' upar aayega.'});r.left=leftRotate(r.left);rotationSteps.push({tree:cloneTree(r),act:[r.v,r.left.v],text:'LR Step 2: ab RIGHT rotation on '+r.v});return rightRotate(r)}
 if(b<-1&&v<r.right.v){rotationSteps.push({tree:cloneTree(r),act:[r.v,r.right.v,r.right.left.v],text:'RL Case: pehle RIGHT rotation on '+r.right.v+', phir LEFT rotation on '+r.v+'. '+r.right.left.v+' upar aayega.'});r.right=rightRotate(r.right);rotationSteps.push({tree:cloneTree(r),act:[r.v,r.right.v],text:'RL Step 2: ab LEFT rotation on '+r.v});return leftRotate(r)}
 return r;
}
function tIns(r,v){if(!r)return TN(v);if(v<r.v)r.left=tIns(r.left,v);else if(v>r.v)r.right=tIns(r.right,v);else msg('Duplicate not inserted',true);return r}
function tInsBT(r,v){if(!r)return TN(v);var q=[r];while(q.length){var n=q.shift();if(!n.left){n.left=TN(v);return r}q.push(n.left);if(!n.right){n.right=TN(v);return r}q.push(n.right)}return r}
function tMin(n){while(n.left)n=n.left;return n}
function tDel(r,v){if(!r)return null;if(v<r.v)r.left=tDel(r.left,v);else if(v>r.v)r.right=tDel(r.right,v);else{if(!r.left)return r.right;if(!r.right)return r.left;var s=tMin(r.right);r.v=s.v;r.right=tDel(r.right,s.v)}return r}
function tSearch(r,v){if(!r)return false;if(v===r.v)return true;return v<r.v?tSearch(r.left,v):tSearch(r.right,v)}
function trav(r,o,out){if(!r)return;if(o==='preorder')out.push(r.v);trav(r.left,o,out);if(o==='inorder')out.push(r.v);trav(r.right,o,out);if(o==='postorder')out.push(r.v)}
function renderTreeCustom(root,act){
 if(!root){el('treeViz').innerHTML='<p class="mut">Empty tree</p>';return}
 var pos=[],edges=[],isAVL=el('treeType').value==='avl';
 function walk(n,d,x,spread,parent){if(!n)return;var it={node:n,x:x,y:55+d*82};pos.push(it);if(parent)edges.push([parent,it]);walk(n.left,d+1,x-spread,spread/2,it);walk(n.right,d+1,x+spread,spread/2,it)}
 walk(root,0,380,190,null);
 var h='<div class="tree"><svg width="760" height="400" style="position:absolute;left:0;top:0">';
 for(var i=0;i<edges.length;i++)h+='<line x1="'+edges[i][0].x+'" y1="'+edges[i][0].y+'" x2="'+edges[i][1].x+'" y2="'+edges[i][1].y+'" stroke="#20E5F2" stroke-width="3"/>';
 h+='</svg>';
 for(var j=0;j<pos.length;j++){var n=pos[j].node;var rot=act&&act.indexOf(n.v)>=0;
  h+='<div class="tnode '+(rot?'rotating a':(n.v===treeAct?'a':''))+'" style="left:'+pos[j].x+'px;top:'+pos[j].y+'px">'+n.v+(isAVL?'<small>BF='+bf(n)+'</small>':'')+'</div>'}
 h+='<div class="mut" style="position:absolute;left:10px;bottom:0">Left = smaller | Right = greater | Root sab se upar'+(isAVL?' | BF = left height - right height':'')+'</div></div>';
 el('treeViz').innerHTML=h;
}
function renderTree(){renderTreeCustom(treeRoot,[])}
function playRotations(finalTree){
 if(!rotationSteps.length){treeRoot=finalTree;renderTree();el('treeSteps').textContent='Tree balanced hai, rotation ki zaroorat nahi. Har node ka BF -1, 0 ya 1 hai.';return}
 var i=0;
 function next(){
  if(i<rotationSteps.length){var s=rotationSteps[i];renderTreeCustom(s.tree,s.act);el('treeExp').textContent='ROTATION HO RAHA HAI, ghoomte hue nodes dekho...';el('treeSteps').textContent=s.text;i++;setTimeout(next,1700)}
  else{treeRoot=finalTree;renderTree();el('treeExp').textContent='Rotation complete. Tree ab balanced hai.';el('treeSteps').textContent='Final root = '+(treeRoot?treeRoot.v:'none')+'. Saare BF ab -1, 0 ya 1 hain.';msg('AVL rotation complete')}
 }
 next();
}
function avlDemoCase(kind){
 el('treeType').value='avl';treeRoot=null;rotationSteps=[];treeAct=null;
 var seq=kind==='LL'?[30,20,10]:kind==='RR'?[10,20,30]:kind==='LR'?[30,10,20]:[10,30,20];
 var root=null;seq.forEach(function(v){root=avlInsert(root,v)});
 el('treeExp').textContent=kind+' Demo: insert '+seq.join(', ');
 playRotations(root);inc();
}
function treeOp(op){var v=parseInt(el('treeVal').value),ty=el('treeType').value;
if(op==='sample'){treeRoot=null;[50,30,70,20,40,60,80].forEach(function(x){treeRoot=tIns(treeRoot,x)});treeAct=null;msg('Sample BST loaded');el('treeExp').textContent='Root 50, left 30, right 70.';el('treeSteps').textContent=''}
else if(op==='clear'){treeRoot=null;treeAct=null;msg('Tree cleared');el('treeSteps').textContent=''}
else if(op==='insert'){if(isNaN(v)){msg('Enter value',true);return}
 if(ty==='avl'){rotationSteps=[];var nt=avlInsert(cloneTree(treeRoot),v);treeAct=v;el('treeExp').textContent='AVL insert '+v;playRotations(nt);inc();return}
 treeRoot=ty==='bst'?tIns(treeRoot,v):tInsBT(treeRoot,v);treeAct=v;msg('Inserted '+v)}
else if(op==='delete'){if(isNaN(v)||!tSearch(treeRoot,v)){msg('Not found',true);return}treeRoot=tDel(treeRoot,v);treeAct=null;msg('Deleted '+v)}
else if(op==='search'){var f=tSearch(treeRoot,v);treeAct=f?v:null;msg(f?'Found '+v:v+' not found',!f);renderTree();return}
else if(op==='min'||op==='max'){if(!treeRoot){msg('Tree empty',true);return}var n=treeRoot;if(op==='min'){while(n.left)n=n.left}else{while(n.right)n=n.right}treeAct=n.v;msg((op==='min'?'Minimum':'Maximum')+' = '+n.v)}
else{var out=[];if(op==='level'){var q=treeRoot?[treeRoot]:[];while(q.length){var c=q.shift();out.push(c.v);if(c.left)q.push(c.left);if(c.right)q.push(c.right)}}else trav(treeRoot,op,out);el('treeExp').textContent=op+' traversal: '+out.join(' -> ');msg(op+' complete');renderTree();return}
renderTree();inc()}

/* GRAPHS WEIGHTED + UNWEIGHTED */
var graph={A:['B','C'],B:['A','C','D'],C:['A','B','D','E'],D:['B','C','E'],E:['C','D']};
var gWeights={'A-B':4,'A-C':2,'B-C':1,'B-D':5,'C-D':8,'C-E':10,'D-E':2};
var gActive={};
function renderGraph(){var vs=Object.keys(graph).sort();var weighted=el('gWeightType').value==='weighted';
if(!vs.length){el('graphViz').innerHTML='<p class="mut">Empty graph</p>';el('graphAdj').textContent='';return}
var coords={};for(var i=0;i<vs.length;i++){var an=i/vs.length*2*Math.PI-Math.PI/2;coords[vs[i]]={x:320+Math.cos(an)*230,y:200+Math.sin(an)*145}}
var h='<div style="position:relative;width:680px;height:420px;margin:auto"><svg width="680" height="420" style="position:absolute;left:0;top:0">';
var drawn={};
vs.forEach(function(u){(graph[u]||[]).forEach(function(v){var key=[u,v].sort().join('-');if(drawn[key])return;drawn[key]=true;var a=coords[u],b=coords[v];
h+='<line x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" stroke="#20E5F2" stroke-width="3"/>';
if(weighted){
h+='<circle cx="'+((a.x+b.x)/2)+'" cy="'+((a.y+b.y)/2)+'" r="14" fill="#05060B" stroke="#A3F000"/>';
h+='<text x="'+((a.x+b.x)/2)+'" y="'+((a.y+b.y)/2+5)+'" fill="#A3F000" font-size="13" font-weight="bold" text-anchor="middle">'+(gWeights[key]!==undefined?gWeights[key]:'')+'</text>'}})});
h+='</svg>';
vs.forEach(function(v){h+='<div class="cslot '+(gActive[v]?'a':'')+'" style="left:'+coords[v].x+'px;top:'+coords[v].y+'px;width:72px;height:72px;font-size:22px">'+v+'<small>vertex</small></div>'});
h+='</div>';
el('graphViz').innerHTML=h;
el('graphAdj').textContent=(weighted?'WEIGHTED GRAPH: har edge par cost/weight hai.\n':'UNWEIGHTED GRAPH: har edge barabar hai, weight nahi hai.\n')+'Adjacency List:\n'+vs.map(function(v){return v+' -> '+(graph[v].map(function(n){return weighted?n+'('+gWeights[[v,n].sort().join('-')]+')':n}).join(', ')||'none')}).join('\n')}
function animateGraph(order,label){gActive={};renderGraph();var i=0;
var timer=setInterval(function(){if(i>=order.length){clearInterval(timer);msg(label+' complete: '+order.join(' -> '));return}
gActive[order[i]]=true;el('graphExp').textContent=label+' visiting '+order[i]+' | Visited: '+order.slice(0,i+1).join(' -> ');
renderGraph();i++},650)}
function graphOp(op){var v=el('gVertex').value.trim().toUpperCase(),f=el('gFrom').value.trim().toUpperCase(),t=el('gTo').value.trim().toUpperCase(),w=parseInt(el('gW').value),st=el('gStart').value.trim().toUpperCase()||'A';
if(op==='sample'){graph={A:['B','C'],B:['A','C','D'],C:['A','B','D','E'],D:['B','C','E'],E:['C','D']};gWeights={'A-B':4,'A-C':2,'B-C':1,'B-D':5,'C-D':8,'C-E':10,'D-E':2};gActive={};msg('Sample graph loaded');el('graphExp').textContent='Weighted/Unweighted badal kar dekho, phir BFS ya DFS dabao.';renderGraph();return}
if(op==='clear'){graph={};gWeights={};gActive={};msg('Graph cleared');renderGraph();return}
if(op==='addV'){if(!v){msg('Enter vertex',true);return}if(!graph[v])graph[v]=[];msg('Vertex '+v+' added')}
else if(op==='addE'){if(!graph[f]||!graph[t]){msg('Vertex does not exist',true);return}if(graph[f].indexOf(t)<0)graph[f].push(t);if(el('gDir').value==='undirected'&&graph[t].indexOf(f)<0)graph[t].push(f);gWeights[[f,t].sort().join('-')]=isNaN(w)?1:w;graph[f].sort();graph[t].sort();msg('Edge '+f+'-'+t+' added'+(el('gWeightType').value==='weighted'?' weight '+gWeights[[f,t].sort().join('-')]:''))}
else if(op==='bfs'){if(!graph[st]){msg('Start vertex does not exist',true);return}var q=[st],vis={},order=[];vis[st]=true;while(q.length){var c=q.shift();order.push(c);var nb=(graph[c]||[]).slice().sort();for(var i=0;i<nb.length;i++)if(!vis[nb[i]]){vis[nb[i]]=true;q.push(nb[i])}}animateGraph(order,'BFS using Queue');return}
else if(op==='dfs'){if(!graph[st]){msg('Start vertex does not exist',true);return}var vis2={},order2=[],stack2=[st];while(stack2.length){var c2=stack2.pop();if(vis2[c2])continue;vis2[c2]=true;order2.push(c2);var nb2=(graph[c2]||[]).slice().sort().reverse();for(var j=0;j<nb2.length;j++)if(!vis2[nb2[j]])stack2.push(nb2[j])}animateGraph(order2,'DFS using Stack');return}
renderGraph();inc()}

/* HASHING */
var hashCap=7,hashChains={},hashTable=[null,null,null,null,null,null,null];
function hFn(k){return ((k%hashCap)+hashCap)%hashCap}
function renderHash(){var mode=el('hashMode').value,h='',lf=0;
if(mode==='chaining'){var tot=0;Object.keys(hashChains).forEach(function(k){tot+=hashChains[k].length});lf=(tot/hashCap).toFixed(2);
for(var i=0;i<hashCap;i++){h+='<div class="row"><b style="width:55px">['+i+']</b>';var chain=hashChains[i]||[];if(!chain.length)h+='<span class="mut">empty</span>';else for(var j=0;j<chain.length;j++)h+='<div class="cell" style="min-width:48px;height:48px">'+chain[j]+'</div>'+(j<chain.length-1?' &rarr; ':'');h+='</div>'}
}else{var cnt=hashTable.filter(function(x){return x!==null&&x!=='DELETED'}).length;lf=(cnt/hashCap).toFixed(2);
for(var i2=0;i2<hashCap;i2++)h+='<div class="box"><div class="cell '+(hashTable[i2]==='DELETED'?'a':'')+'">'+(hashTable[i2]===null?'empty':hashTable[i2])+'</div><div class="idx">index '+i2+'</div></div>'}
el('hashViz').innerHTML=h;el('hashLF').textContent=lf+' | Table size '+hashCap}
function hashOp(op){var k=parseInt(el('hashKey').value),cap=parseInt(el('hashCap').value),mode=el('hashMode').value;
if(!isNaN(cap)&&cap>0&&cap!==hashCap){hashCap=cap;hashChains={};hashTable=[];for(var i=0;i<hashCap;i++)hashTable.push(null)}
if(op==='sample'){hashChains={};hashTable=[];for(var a=0;a<hashCap;a++)hashTable.push(null);[15,22,8,29].forEach(function(x){var idx=hFn(x);if(mode==='chaining'){if(!hashChains[idx])hashChains[idx]=[];hashChains[idx].push(x)}else{var p=idx;while(hashTable[p]!==null)p=(p+1)%hashCap;hashTable[p]=x}});el('hashExp').textContent='15 % '+hashCap+' = '+(15%hashCap);msg('Sample loaded');renderHash();return}
if(op==='clear'){hashChains={};hashTable=[];for(var b=0;b<hashCap;b++)hashTable.push(null);msg('Cleared');renderHash();return}
if(isNaN(k)){msg('Enter key',true);return}
var idx=hFn(k);
if(op==='insert'){
if(mode==='chaining'){if(!hashChains[idx])hashChains[idx]=[];if(hashChains[idx].indexOf(k)>=0){msg('Already exists',true);return}hashChains[idx].push(k);msg('Inserted '+k+' at chain '+idx)}
else{var p2=idx,steps=0;while(hashTable[p2]!==null&&hashTable[p2]!=='DELETED'&&hashTable[p2]!==k&&steps<hashCap){p2=(p2+1)%hashCap;steps++}if(hashTable[p2]===k){msg('Already exists',true);return}if(steps>=hashCap){msg('Table full',true);return}hashTable[p2]=k;msg('Inserted '+k+' at index '+p2)}
}
else if(op==='search'){
if(mode==='chaining'){var f=(hashChains[idx]||[]).indexOf(k)>=0;msg(f?'Found '+k+' in chain '+idx:k+' not found',!f)}
else{var p3=idx,s3=0,found=false;while(hashTable[p3]!==null&&s3<hashCap){if(hashTable[p3]===k){found=true;break}p3=(p3+1)%hashCap;s3++}msg(found?'Found '+k+' at index '+p3:k+' not found',!found)}
}
else if(op==='delete'){
if(mode==='chaining'){var chain=hashChains[idx]||[],pos=chain.indexOf(k);if(pos<0){msg('Not found',true);return}chain.splice(pos,1);msg('Deleted '+k)}
else{var p4=idx,s4=0,done=false;while(hashTable[p4]!==null&&s4<hashCap){if(hashTable[p4]===k){hashTable[p4]='DELETED';done=true;break}p4=(p4+1)%hashCap;s4++}if(!done){msg('Not found',true);return}msg('Deleted '+k+', tombstone at '+p4)}
}
renderHash();inc()}

/* VISUAL RACE ARENA - ALL IN ONE SCREEN */
var raceTimer=null;
function raceRandom(){var a=[];for(var i=0;i<10;i++)a.push(Math.floor(Math.random()*90)+5);el('raceInput').value=a.join(',');msg('Random input ready')}
function raceSnapshots(input,algo){
 var a=input.slice(),steps=[{arr:a.slice(),act:[],c:0,s:0}],c=0,s=0;
 function snap(act){steps.push({arr:a.slice(),act:act,c:c,s:s})}
 if(algo==='Bubble Sort'){for(var i=0;i<a.length;i++)for(var j=0;j<a.length-i-1;j++){c++;if(a[j]>a[j+1]){var t=a[j];a[j]=a[j+1];a[j+1]=t;s++}snap([j,j+1])}}
 else if(algo==='Selection Sort'){for(var i2=0;i2<a.length;i2++){var m=i2;for(var j2=i2+1;j2<a.length;j2++){c++;if(a[j2]<a[m])m=j2;snap([j2,m])}if(m!==i2){var t2=a[i2];a[i2]=a[m];a[m]=t2;s++;snap([i2,m])}}}
 else if(algo==='Insertion Sort'){for(var i3=1;i3<a.length;i3++){var key=a[i3],j3=i3-1;while(j3>=0&&a[j3]>key){c++;a[j3+1]=a[j3];s++;snap([j3,j3+1]);j3--}a[j3+1]=key;snap([j3+1])}}
 else if(algo==='Merge Sort'){function ms(l,r){if(l>=r)return;var mid=Math.floor((l+r)/2);ms(l,mid);ms(mid+1,r);var L=a.slice(l,mid+1),R=a.slice(mid+1,r+1),x=0,y=0,k=l;while(x<L.length&&y<R.length){c++;if(L[x]<=R[y])a[k++]=L[x++];else a[k++]=R[y++];s++;snap([k-1])}while(x<L.length){a[k++]=L[x++];snap([k-1])}while(y<R.length){a[k++]=R[y++];snap([k-1])}}ms(0,a.length-1)}
 else{function qs(l,r){if(l>=r)return;var p=a[r],i4=l-1;for(var j4=l;j4<r;j4++){c++;if(a[j4]<p){i4++;var t4=a[i4];a[i4]=a[j4];a[j4]=t4;s++}snap([j4,r])}var t5=a[i4+1];a[i4+1]=a[r];a[r]=t5;s++;snap([i4+1]);qs(l,i4);qs(i4+2,r)}qs(0,a.length-1)}
 steps.push({arr:a.slice(),act:[],c:c,s:s,done:true});
 return steps;
}
function stopRace(){if(raceTimer)clearInterval(raceTimer);raceTimer=null}
function startVisualRace(){
 stopRace();
 var inp=el('raceInput').value.split(',').map(function(x){return parseInt(x.trim())}).filter(function(x){return !isNaN(x)});
 if(!inp.length){msg('Input likho',true);return}
 var algos=['Bubble Sort','Selection Sort','Insertion Sort','Merge Sort','Quick Sort'];
 var racers=algos.map(function(algo){return{algo:algo,steps:raceSnapshots(inp,algo),i:0}});
 var mx=Math.max.apply(null,inp);
 el('raceOut').innerHTML='';
 el('raceTrack').innerHTML='<div class="raceGrid">'+racers.map(function(r,i){return '<div class="racePanel" id="racePanel'+i+'"></div>'}).join('')+'</div>';
 function draw(){
  racers.forEach(function(r,i){
   var st=r.steps[Math.min(r.i,r.steps.length-1)];
   var done=r.i>=r.steps.length-1;
   var bars=st.arr.map(function(v,j){return '<div class="raceBar '+(done?'d':(st.act.indexOf(j)>=0?'a':''))+'" style="height:'+Math.max(14,v/mx*140)+'px"></div>'}).join('');
   var panel=el('racePanel'+i);
   panel.className='racePanel'+(done?' finished':'');
   panel.innerHTML='<h4>'+r.algo+'</h4><div class="raceBars">'+bars+'</div>'+
   '<div class="raceInfo">['+st.arr.join(', ')+']<br>Comparisons: '+st.c+'<br>Swaps/Writes: '+st.s+'<br>'+
   (done?'<b style="color:#A3F000">FINISHED</b>':'Running step '+r.i+' / '+(r.steps.length-1))+'</div>';
  });
 }
 draw();
 raceTimer=setInterval(function(){
  var allDone=true;
  racers.forEach(function(r){if(r.i<r.steps.length-1){r.i++;allDone=false}});
  draw();
  if(allDone){
   stopRace();
   var ranked=racers.slice().sort(function(a,b){return a.steps.length-b.steps.length});
   el('raceOut').innerHTML='<div class="card winner"><h3>Winner: '+ranked[0].algo+'</h3><p class="mut">Sab ko ek hi input mila: ['+inp.join(', ')+']<br>'+
   ranked.map(function(r,i){var last=r.steps[r.steps.length-1];return (i+1)+'. '+r.algo+' - steps '+(r.steps.length-1)+', comparisons '+last.c+', swaps/writes '+last.s}).join('<br>')+'</p></div>';
   msg('Race complete, winner '+ranked[0].algo);
   solved++;el('statSolved').textContent=solved;inc();
  }
 },420);
}
function runSearchRace(){var a=el('raceSearchArr').value.split(',').map(function(x){return parseInt(x.trim())}).filter(function(x){return !isNaN(x)});
var t=parseInt(el('raceSearchTarget').value);
if(!a.length||isNaN(t)){msg('Array aur target likho',true);return}
var linIdx=a.indexOf(t),linComp=linIdx>=0?linIdx+1:a.length;
var sorted=a.slice().sort(function(x,y){return x-y});
var lo=0,hi=sorted.length-1,binComp=0,binIdx=-1,steps=[];
while(lo<=hi){var mid=Math.floor((lo+hi)/2);binComp++;steps.push('LOW='+lo+' HIGH='+hi+' MID='+mid+' value='+sorted[mid]);
if(sorted[mid]===t){binIdx=mid;break}else if(sorted[mid]<t)lo=mid+1;else hi=mid-1}
var winner=binComp<linComp?'Binary Search':(linComp<binComp?'Linear Search':'Tie');
el('raceSearchOut').innerHTML='<p><b>Array:</b> ['+a.join(', ')+'] <b>Target:</b> '+t+'</p>'+
'<table><tr><th>Algorithm</th><th>Comparisons</th><th>Result</th><th>Complexity</th></tr>'+
'<tr class="'+(winner==='Linear Search'?'winner':'')+'"><td>Linear Search</td><td>'+linComp+'</td><td>'+(linIdx>=0?'Found at index '+linIdx:'Not found')+'</td><td>O(n)</td></tr>'+
'<tr class="'+(winner==='Binary Search'?'winner':'')+'"><td>Binary Search (sorted copy)</td><td>'+binComp+'</td><td>'+(binIdx>=0?'Found at sorted index '+binIdx:'Not found')+'</td><td>O(log n)</td></tr></table>'+
'<div class="pseudo">Binary steps:\n'+steps.join('\n')+'</div><p class="mut">Winner: <b>'+winner+'</b></p>';
solved++;el('statSolved').textContent=solved;inc()}

/* LEARNING CENTER */
var bookmarks=[];
function addBookmark(name){var v=name||el('bmInput').value.trim();if(!v)return;if(bookmarks.indexOf(v)<0)bookmarks.push(v);el('bmList').innerHTML=bookmarks.map(function(b){return '<div>Bookmark: '+b+'</div>'}).join('');msg('Bookmarked '+v)}
function renderLearn(){
var data=[
['Arrays','Array linear structure hai, elements contiguous memory me hote hain, index 0 se start hota hai.','[10,20,30,40,50] me arr[2]=30, access O(1).','Beech me insert/delete par shifting hoti hai, O(n).','Access O(1) | Search O(n) | Insert O(n) | Space O(n)','Marks, pixels, products list.','Index 0 se kyun? Array vs Linked List?'],
['Linked Lists','Nodes ka group, har node me data aur next ka address. Singly, Doubly, Circular teen types.','HEAD -> 10 -> 20 -> 30 -> NULL. Circular me last -> HEAD.','HEAD par insert O(1), search O(n).','Search O(n) | Insert HEAD O(1) | Space O(n)','Playlist, browser history.','Singly, Doubly, Circular me farq?'],
['Stack','LIFO: Last In First Out, sirf TOP accessible hai.','PUSH 10,20,30 ke baad TOP=30, POP par 30 niklega.','Overflow full par, Underflow empty par. PEEK remove nahi karta.','PUSH/POP/PEEK O(1)','Undo, browser back, function calls.','LIFO kya hai?'],
['Queue','FIFO: First In First Out, ENQUEUE REAR se, DEQUEUE FRONT se.','Circular me rear=(rear+1)%capacity, wraparound hota hai.','Size variable full aur empty me farq batata hai.','ENQUEUE/DEQUEUE O(1)','Printer, tickets, BFS.','Circular Linear se behtar kyun?'],
['Sorting','Data ko order me lagana. Bubble, Selection, Insertion, Merge, Quick.','[64,25,12,22,11] sort hokar [11,12,22,25,64].','Merge divide-merge, Quick pivot partition karta hai.','Bubble/Selection/Insertion O(n^2) | Merge/Quick O(n log n)','Names, marks, price sort.','Pivot kya hai?'],
['Searching','Linear ek ek check karta hai, Binary sorted ko aadha kaat-ta hai.','LOW, HIGH, MID. MID chhota ho to LOW=MID+1.','Binary sirf sorted data par chalta hai.','Linear O(n) | Binary O(log n)','Contact, roll number dhundna.','Binary sorted par hi kyun?'],
['Trees and AVL Rotations','BST me left chhota, right bara. AVL self-balancing BST hai, har node ka Balance Factor -1, 0 ya 1 hona chahiye. BF = left height - right height.',
'LL: 30,20,10 insert, Right Rotation, 20 root. RR: 10,20,30, Left Rotation. LR: 30,10,20, pehle Left phir Right. RL: 10,30,20, pehle Right phir Left. Har case me akhir me root 20.',
'Inorder traversal sorted order deta hai. Delete ke 3 cases: leaf, one child, two children (inorder successor).',
'BST average O(log n) worst O(n) | AVL hamesha O(log n) | Space O(n)',
'Folders, database index, family tree.',
'LL, RR, LR, RL me farq? BF kaise calculate hota hai?'],
['Graphs Weighted and Unweighted','Vertices aur edges ka network. Weighted me har edge par cost/weight hota hai, Unweighted me har edge barabar hoti hai.',
'BFS Queue se level by level, DFS Stack se gehra jata hai. A se BFS: A-B-C-D-E.',
'Adjacency list har vertex ke neighbours dikhati hai. Directed me arrow ek taraf, Undirected me dono taraf.',
'BFS/DFS O(V+E) | Space O(V)',
'Maps routes (weighted), friends network (unweighted), metro.',
'Weighted aur Unweighted me farq? BFS Queue kyun?'],
['Hashing','index = key % tableSize, search tez ho jata hai.','Table 7, key 15 ka index 1. 22,8,29 ka bhi 1, ye collision hai.','Chaining me chain, Probing me agli jagah, delete par tombstone.','Average O(1) | Worst O(n)','Student record, cache, dictionary.','Collision kya hai?']
];
el('learnContent').innerHTML=data.map(function(d){
return '<div class="card learnCard"><h2>'+d[0]+'</h2><h4>Definition</h4><p>'+d[1]+'</p><h4>Example and Working</h4><p>'+d[2]+'</p><h4>Important Points</h4><p>'+d[3]+'</p><h4>Complexity</h4><p>'+d[4]+'</p><h4>Applications</h4><p>'+d[5]+'</p><h4>Viva Questions</h4><p>'+d[6]+'</p><button onclick="addBookmark(\''+d[0]+'\')">Bookmark</button></div>'}).join('')}

/* INIT */
window.addEventListener('DOMContentLoaded',function(){
el('nav').innerHTML=NAV.map(function(n){return '<button onclick="show(\''+n[0]+'\')">'+n[1]+'</button>'}).join('');
el('topics').innerHTML=TD.map(function(t){return '<div class="card topicCard"><h3>'+t[1]+'</h3><p class="mut"><b>'+t[2]+'</b></p><p class="subs">'+t[3]+'</p><button class="bc" onclick="show(\''+t[0]+'\')">Open Visualizer</button></div>'}).join('');
renderArr();el('arrExp').textContent='Sample array ready hai.';
llBuild([10,20,30,40]);renderLL();
renderStack();el('stackExp').textContent='Sample stack ready hai, TOP = 40.';
renderQ();sortSetup();
el('searchViz').innerHTML='<p class="mut">Search dabao, phir Next Step.</p>';
el('searchExp').textContent='Binary Search ke liye Binary select karo.';
treeRoot=null;[50,30,70,20,40,60,80].forEach(function(x){treeRoot=tIns(treeRoot,x)});renderTree();
el('treeExp').textContent='Sample BST ready hai. AVL rotations ke liye LL, RR, LR, RL Demo dabao.';
el('treeSteps').textContent='';
renderGraph();el('graphExp').textContent='Sample graph ready hai. Weighted/Unweighted badal kar dekho.';
hashOp('sample');renderLearn();
el('bmList').innerHTML='<p class="mut">No bookmarks yet.</p>';
});