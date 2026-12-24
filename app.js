const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T={S1:{t:125,a:[8,125,1],b:[8,175,0]},S2:{t:125,a:[8,125,1],b:[8,175,0]},S3:{t:125,a:[8,150,0],b:[8,175,0]},S4:{t:125,a:[8,150,0],b:[8,175,0]},
S5:{t:175,a:[10,125,1],b:[10,125,1]},S6:{t:150,a:[8,150,1],b:[8,175,0]},S7:{t:125,a:[8,150,0],b:[8,175,0]},S8:{t:125,a:[8,125,1],b:[8,175,0]},
S9:{t:125,a:[8,125,1],b:[8,125,1]},S10:{t:150,a:[10,125,1],b:[8,150,0]},S11:{t:150,a:[10,150,1],b:[8,150,0]},S12:{t:125,a:[8,175,0],b:[8,125,1]},
S13:{t:125,a:[8,150,0],b:[8,175,0]},S14:{t:125,a:[8,125,1],b:[8,175,0]},S15:{t:125,a:[8,100,0],b:[8,150,0]},ST1:{t:150,a:[8,150,0],b:[10,125,0]},
PIT:{t:200,a:[10,175,0],b:[10,175,0],x:2}};
const R=(id,Ls,Ll,n,nm,fnd)=>({id,Ls,Ll,n,nm:nm||id,fnd:!!fnd});
const BEAMS=[{"id":"B1","b":200,"d":600,"bl":"2-T16","bm":"2-T16+2-T12","br":"2-T16","tl":"2-T12","tm":"2-T12","tr":"2-T12","sl":"2L-T8@150","sm":"2L-T8@150","sr":"2L-T8@150","L":4.9,"n":1,"est":true},{"id":"B3","b":200,"d":600,"bl":"2-T12","bm":"2-T12","br":"2-T12","tl":"2-T12","tm":"2-T12+2-T12","tr":"2-T12","sl":"2L-T8@100","sm":"2L-T8@100","sr":"2L-T8@100","L":1.2,"n":1,"est":true},{"id":"B4","b":200,"d":600,"bl":"2-T12","bm":"2-T12","br":"2-T12","tl":"2-T12+2-T12","tm":"2-T12","tr":"2-T12","sl":"2L-T8@150","sm":"2L-T8@200","sr":"2L-T8@150","L":3.6,"n":1,"est":true},{"id":"B9","b":200,"d":600,"bl":"3-T12","bm":"3-T12","br":"3-T12","tl":"2-T12","tm":"2-T12","tr":"2-T12","sl":"2L-T8@150","sm":"2L-T8@150","sr":"2L-T8@150","L":2.3,"n":1,"est":true},{"id":"B10","b":200,"d":600,"bl":"3-T12","bm":"3-T12","br":"3-T12","tl":"2-T12","tm":"2-T12","tr":"2-T12","sl":"2L-T8@150","sm":"2L-T8@150","sr":"2L-T8@150","L":1.4,"n":1,"est":true},{"id":"B11","b":200,"d":600,"bl":"2-T12","bm":"2-T12","br":"2-T12","tl":"2-T16","tm":"2-T16","tr":"2-T16","sl":"2L-T8@100","sm":"2L-T8@100","sr":"2L-T8@100","L":0.9,"n":1,"est":true},{"id":"B12","b":200,"d":600,"bl":"2-T12","bm":"2-T12","br":"2-T12","tl":"2-T16","tm":"2-T16","tr":"2-T16","sl":"2L-T8@100","sm":"2L-T8@100","sr":"2L-T8@100","L":1.5,"n":1,"est":true},{"id":"B13","b":200,"d":600,"bl":"2-T12","bm":"2-T12","br":"2-T12","tl":"2-T16","tm":"2-T16","tr":"2-T16","sl":"2L-T8@150","sm":"2L-T8@150","sr":"2L-T8@150","L":1.3,"n":1,"est":true},{"id":"B14","b":200,"d":600,"bl":"2-T16","bm":"2-T16","br":"2-T16","tl":"2-T16+2-T16","tm":"2-T16+2-T16","tr":"2-T16+2-T16","sl":"2L-T8@100","sm":"2L-T8@100","sr":"2L-T8@100","L":1.1,"n":1,"est":true},{"id":"B15","b":200,"d":600,"bl":"2-T16","bm":"2-T16","br":"2-T16","tl":"2-T16","tm":"2-T16","tr":"2-T16","sl":"2L-T8@100","sm":"2L-T8@100","sr":"2L-T8@100","L":1.3,"n":1,"est":true},{"id":"MB16","b":200,"d":600,"bl":"2-T16","bm":"2-T16","br":"2-T16","tl":"2-T16+2-T12","tm":"2-T16+2-T12","tr":"2-T16","sl":"2L-T8@100","sm":"2L-T8@100","sr":"2L-T8@100","L":0.8,"n":1,"est":true},{"id":"MB19","b":200,"d":600,"bl":"2-T16","bm":"2-T16","br":"2-T16","tl":"2-T16+2-T12","tm":"2-T16+2-T12","tr":"2-T16+2-T12","sl":"2L-T8@100","sm":"2L-T8@100","sr":"2L-T8@100","L":0.8,"n":1,"est":true},{"id":"B20","b":200,"d":600,"bl":"3-T16","bm":"3-T16","br":"3-T16","tl":"3-T16+3-T16","tm":"3-T16+3-T16","tr":"3-T16+3-T16","sl":"2L-T8@100","sm":"2L-T8@100","sr":"2L-T8@100","L":2.0,"n":1,"est":true},{"id":"B21","b":200,"d":600,"bl":"3-T16","bm":"3-T16","br":"3-T16","tl":"3-T16+3-T16","tm":"3-T16+3-T16","tr":"3-T16+3-T16","sl":"2L-T10@100","sm":"2L-T10@100","sr":"2L-T10@100","L":1.4,"n":1,"est":true},{"id":"B22","b":200,"d":600,"bl":"2-T16","bm":"2-T16","br":"2-T16","tl":"2-T16","tm":"2-T16","tr":"2-T16","sl":"2L-T8@100","sm":"2L-T8@100","sr":"2L-T8@100","L":1.6,"n":1,"est":true},{"id":"B24","b":200,"d":600,"bl":"2-T16","bm":"2-T16","br":"2-T16","tl":"2-T12","tm":"2-T12","tr":"2-T12","sl":"2L-T8@150","sm":"2L-T8@150","sr":"2L-T8@150","L":3.3,"n":1,"est":true},{"id":"B25","b":200,"d":600,"bl":"2-T12","bm":"2-T16","br":"2-T16+2-T12","tl":"2-T12","tm":"2-T12","tr":"2-T12","sl":"2L-T8@150","sm":"2L-T8@150","sr":"2L-T8@150","L":5.8,"n":1,"est":true},{"id":"B26","b":200,"d":600,"bl":"2-T16","bm":"2-T16","br":"2-T16","tl":"3-T16+2-T16","tm":"3-T16+2-T16","tr":"3-T16+2-T16","sl":"2L-T8@100","sm":"2L-T8@100","sr":"2L-T8@100","L":1.1,"n":1,"est":true},{"id":"B27","b":300,"d":600,"bl":"3-T20","bm":"3-T20","br":"3-T20","tl":"4-T20+3-T20","tm":"4-T20+3-T20","tr":"4-T20+3-T20","sl":"2L-T10@100","sm":"2L-T10@100","sr":"2L-T10@100","L":1.6,"n":1,"est":true},{"id":"B28","b":300,"d":600,"bl":"3-T20+3-T16","bm":"3-T20+3-T16","br":"3-T20+3-T16","tl":"3-T20","tm":"3-T20","tr":"3-T20","sl":"2L-T10@100","sm":"2L-T10@150","sr":"2L-T10@100","L":6.0,"n":1,"est":true},{"id":"B29","b":300,"d":600,"bl":"3-T20","bm":"3-T20","br":"3-T20","tl":"4-T20+3-T20","tm":"4-T20+3-T20","tr":"4-T20+3-T20","sl":"2L-T10@100","sm":"2L-T10@100","sr":"2L-T10@100","L":1.3,"n":1,"est":true},{"id":"B30","b":200,"d":600,"bl":"3-T12","bm":"3-T12","br":"3-T12","tl":"2-T12","tm":"2-T12","tr":"2-T12","sl":"2L-T8@200","sm":"2L-T8@200","sr":"2L-T8@200","L":3.2,"n":1,"est":true},{"id":"B31","b":200,"d":600,"bl":"2-T12","bm":"2-T12+2-T12","br":"2-T12","tl":"2-T12","tm":"2-T12","tr":"2-T12","sl":"2L-T8@200","sm":"2L-T8@200","sr":"2L-T8@200","L":3.2,"n":1,"est":true},{"id":"B32","b":200,"d":275,"bl":"3-T10","bm":"3-T10","br":"3-T10","tl":"3-T10","tm":"3-T10","tr":"3-T10","sl":"2L-T8@150","sm":"2L-T8@150","sr":"2L-T8@150","L":3.5,"n":2,"est":true},{"id":"B36","b":200,"d":400,"bl":"2-T16","bm":"2-T16+2-T12","br":"2-T16","tl":"2-T12","tm":"2-T12","tr":"2-T12","sl":"2L-T8@150","sm":"2L-T8@150","sr":"2L-T8@150","L":3.2,"n":1,"est":true},{"id":"B38","b":200,"d":600,"bl":"3-T12","bm":"3-T12","br":"3-T12","tl":"2-T12","tm":"2-T12","tr":"2-T12","sl":"2L-T8@200","sm":"2L-T8@200","sr":"2L-T8@200","L":3.5,"n":2,"est":true},{"id":"B39","b":200,"d":600,"bl":"3-T12+2-T16","bm":"3-T12+2-T16","br":"3-T12+2-T16","tl":"2-T12+2-T16+2-T16","tm":"2-T12+2-T16+2-T16","tr":"2-T12+2-T16+2-T16","sl":"2L-T8@200","sm":"2L-T8@200","sr":"2L-T8@200","L":3.2,"n":1,"est":true},{"id":"B44","b":200,"d":600,"bl":"2-T16+2-T16+2-T12","bm":"2-T16+2-T16+2-T12","br":"2-T16+2-T16+2-T12","tl":"2-T16+2-T16+2-T12","tm":"2-T16+2-T12","tr":"2-T16+2-T12","sl":"2L-T8@150","sm":"2L-T8@200","sr":"2L-T8@150","L":2.9,"n":1,"est":true},{"id":"B45","b":200,"d":600,"bl":"2-T12","bm":"2-T12","br":"2-T12","tl":"2-T12","tm":"2-T12","tr":"2-T12","sl":"2L-T8@200","sm":"2L-T8@200","sr":"2L-T8@200","L":2.1,"n":1,"est":true},{"id":"MB46","b":200,"d":600,"bl":"2-T16","bm":"2-T16","br":"2-T16","tl":"2-T12","tm":"2-T12","tr":"2-T12","sl":"2L-T8@150","sm":"2L-T8@150","sr":"2L-T8@150","L":2.4,"n":1,"est":true},{"id":"B47","b":200,"d":400,"bl":"2-T16+2-T16","bm":"2-T16+2-T16","br":"2-T16","tl":"2-T12","tm":"2-T12","tr":"2-T12","sl":"2L-T8@150","sm":"2L-T8@150","sr":"2L-T8@150","L":1.9,"n":1,"est":true},{"id":"B48","b":200,"d":600,"bl":"2-T16","bm":"2-T16","br":"2-T16","tl":"2-T12+2-T12","tm":"2-T12+2-T12","tr":"2-T12+2-T12","sl":"2L-T8@100","sm":"2L-T8@100","sr":"2L-T8@100","L":3.4,"n":1,"est":true},{"id":"B51","b":200,"d":400,"bl":"2-T12","bm":"2-T12","br":"2-T12","tl":"2-T12","tm":"2-T12","tr":"2-T12","sl":"2L-T8@150","sm":"2L-T8@150","sr":"2L-T8@150","L":1.6,"n":1,"est":true},{"id":"B54","b":200,"d":600,"bl":"2-T16","bm":"2-T16","br":"2-T16","tl":"2-T12","tm":"2-T12","tr":"2-T12","sl":"2L-T8@150","sm":"2L-T8@150","sr":"2L-T8@150","L":2.1,"n":1,"est":true},{"id":"B55","b":200,"d":600,"bl":"3-T16+3-T12","bm":"3-T16+3-T12","br":"3-T16+3-T12","tl":"3-T12","tm":"3-T12","tr":"3-T12","sl":"2L-T8@150","sm":"2L-T8@150","sr":"2L-T8@150","L":2.85,"n":1,"est":true},{"id":"B56","b":200,"d":600,"bl":"2-T16","bm":"2-T16","br":"2-T16","tl":"","tm":"","tr":"2-T12","sl":"2L-T8@150","sm":"2L-T8@150","sr":"2L-T8@150","L":2.4,"n":1,"est":true},{"id":"B57","b":200,"d":600,"bl":"2-T16+2-T16","bm":"2-T16+2-T16","br":"2-T16+2-T16","tl":"2-T16+2-T16+2-T16","tm":"2-T16+2-T16","tr":"2-T16","sl":"2L-T8@100","sm":"2L-T8@100","sr":"2L-T8@100","L":4.5,"n":2,"est":true},{"id":"B58","b":200,"d":450,"bl":"2-T12","bm":"2-T12","br":"2-T12","tl":"2-T16+2-T12","tm":"2-T16","tr":"2-T16+2-T12","sl":"2L-T8@100","sm":"2L-T8@100","sr":"2L-T8@100","L":1.85,"n":1,"est":true},{"id":"B59","b":200,"d":400,"bl":"3-T12","bm":"3-T12","br":"3-T12","tl":"2-T12","tm":"2-T12","tr":"2-T12","sl":"2L-T8@150","sm":"2L-T8@150","sr":"2L-T8@150","L":2.6,"n":1,"est":true},{"id":"B60","b":200,"d":600,"bl":"2-T12","bm":"2-T12","br":"2-T12","tl":"2-T12","tm":"2-T12","tr":"2-T12","sl":"2L-T8@100","sm":"2L-T8@100","sr":"2L-T8@100","L":1.0,"n":1,"est":true},{"id":"B61","b":200,"d":600,"bl":"2-T16+2-T12","bm":"2-T16+2-T12","br":"2-T16+2-T12","tl":"2-T12","tm":"2-T12","tr":"2-T12","sl":"2L-T8@100","sm":"2L-T8@200","sr":"2L-T8@100","L":4.4,"n":1,"est":true},{"id":"B62","b":200,"d":600,"bl":"3-T16+3-T12","bm":"3-T16+3-T12","br":"3-T12","tl":"3-T16","tm":"3-T16","tr":"3-T16","sl":"2L-T8@100","sm":"2L-T8@100","sr":"2L-T8@100","L":2.1,"n":1,"est":true},{"id":"B63","b":200,"d":600,"bl":"2-T16","bm":"2-T16","br":"2-T16","tl":"3-T16+2-T16","tm":"3-T16+2-T16","tr":"3-T16+2-T16","sl":"2L-T10@100","sm":"2L-T10@100","sr":"2L-T10@100","L":2.5,"n":1,"est":true},{"id":"B64","b":200,"d":275,"bl":"3-T10","bm":"3-T10","br":"3-T10","tl":"3-T10","tm":"3-T10","tr":"3-T10","sl":"2L-T8@150","sm":"2L-T8@150","sr":"2L-T8@150","L":2.1,"n":1,"est":true},{"id":"B71","b":200,"d":600,"bl":"3-T12","bm":"3-T12","br":"3-T12","tl":"2-T12","tm":"2-T12","tr":"2-T12","sl":"2L-T8@150","sm":"2L-T8@150","sr":"2L-T8@150","L":2.85,"n":1,"est":true},{"id":"B72","b":200,"d":600,"bl":"3-T16","bm":"3-T16","br":"3-T16","tl":"3-T12","tm":"3-T12","tr":"3-T12","sl":"2L-T8@150","sm":"2L-T8@150","sr":"2L-T8@150","L":6.0,"n":1,"est":true},{"id":"B73","b":200,"d":600,"bl":"3-T16+2-T16","bm":"3-T16+2-T16","br":"3-T16+2-T16","tl":"3-T12","tm":"3-T12","tr":"3-T12","sl":"2L-T8@150","sm":"2L-T8@150","sr":"2L-T8@150","L":2.1,"n":1,"est":true},{"id":"B74","b":200,"d":600,"bl":"2-T16","bm":"2-T16","br":"2-T16","tl":"2-T16+2-T16","tm":"2-T16+2-T16","tr":"2-T16+2-T16","sl":"2L-T8@100","sm":"2L-T8@100","sr":"2L-T8@100","L":2.6,"n":1,"est":true},{"id":"SB1","b":750,"d":900,"bl":"7-T25","bm":"7-T25","br":"7-T25","tl":"7-T25+7-T25","tm":"7-T25+7-T25","tr":"7-T25+7-T25","sl":"6L-T12@100","sm":"6L-T12@100","sr":"6L-T12@100","sb":"6-T12","L":3.7,"n":1,"est":true,"fnd":true},{"id":"SB2","b":750,"d":900,"bl":"8-T25","bm":"8-T25","br":"8-T25","tl":"8-T25+8-T25","tm":"8-T25+8-T25","tr":"8-T25+8-T25","sl":"6L-T12@100","sm":"6L-T12@100","sr":"6L-T12@100","L":3.95,"n":1,"est":true,"fnd":true}];
const F=(id,L,B,D,pl,pb,sx,sl,top,ecc)=>({id,L,B,D,pl,pb,sx,sl,top,ecc,n:1,lk:id,lb:false,bl:300,lt:false,bt:300});
const C=(id,b,D,bars,Df,ol,m2,o2)=>({id,b,D,bars,H:4.5,Df,m1:100,o1:100,m2:m2||150,o2:o2||m2||150,td:8,ol,n:1,stg:false,so:1000,jt:'foot',tj:'lap',key:id});

/* Staircase sections as per drawing. Bar row: [name, spec, length formula, run width, shape] */
const FL=[
['F1','ST1 · 1st flight (plinth PB21 → 1st mid landing)',[['Bottom main','T10@115','S+b+2*a','W'],['Top at PB21','T10@230','600+2*a','W'],['Landing bottom bar → flight top','T10@115','600+b+a','W'],['Distribution','T8@150','W','S'],['Landing cross (ST2 main), top + bottom','T10@125','W','2*b']]],
['F2','ST1 · 2nd flight (1st → 2nd mid landing)',[['Main: flight bottom → upper landing top','T10@115','a+D+S+b+a','W'],['Riser extra (L-bar)','T10@230','600+D','W'],['Lower landing top (ST2)','T10@115','A+2*a','W'],['Upper landing bottom → flight top','T10@115','600+b+a','W'],['Distribution','T8@150','W','S+D'],['Upper landing cross (ST3), top + bottom','T8@150','W','2*b'],['Lower landing bottom → riser → flight top','T10@115','a+A+D+600','W']]],
['F4','ST1 · 4th flight (2nd → 3rd mid landing)',[['Main: flight bottom → upper landing top','T10@115','a+A+S+b+a','W'],['Lower landing top extra (ST2)','T10@115','A+600+a','W'],['Upper landing bottom → flight top','T10@115','600+b+a','W'],['Distribution','T8@150','W','S'],['Upper landing cross (ST2), top + bottom','T10@125','W','2*b']]],
['F5','ST1 · 5th flight (mid landing → 1st slab)',[['Main bottom (riser → flight → slab beam)','T10@115','a+D+S+a','W'],['Top at slab beam','T10@230','600+2*a','W'],['Riser extra (L-bar)','T10@230','600+D','W'],['Landing top main','T10@115','A+2*a','W'],['Distribution','T8@150','W','S+D'],['Landing cross (ST2), top + bottom','T10@125','W','2*A'],['Lower landing bottom → riser → flight top','T10@115','a+A+D+600','W']]],
['3A','ST2 · 3rd flight, detail A (landing–riser–landing)',[['Upper landing top → down riser','T10@115','b+D+2*a','W'],['Lower landing bottom → up riser','T10@125','A+D+2*a','W'],['Upper landing bottom','T10@125','b+a','W'],['Lower cross, top + bottom','T8@150','W','2*A'],['Upper cross, top + bottom','T10@115','W','2*b'],['Riser cross','T8@150','W','D'],['Lower landing top','T10@115','A+a','W']]],
['3B','ST2 · 3rd flight, detail B (landing–riser–landing)',[['Upper landing top → down riser','T10@125','b+D+2*a','W'],['Lower landing bottom → up riser','T10@125','A+D+2*a','W'],['Lower landing cross, top','T10@115','W','A'],['Lower landing cross, bottom','T8@150','W','A'],['Upper cross, top + bottom','T10@115','W','2*b'],['Riser extra','T8@150','W','D'],['Lower landing top','T10@125','A+a','W'],['Upper landing bottom','T10@125','b+a','W']]]];
const DR=()=>FL.map(([f,nm,bars])=>({f,id:'ST-'+f,nm,W:1200,G:f[0]==='3'?0:2250,H:f[0]==='3'?0:1500,A:f==='F1'?0:1200,b:f==='F5'?0:1200,D:/F2|F5|3/.test(f)?450:0,wt:140,a:150,fl:1,n:1,est:true,bars:bars.map(x=>x[1])}));
const flDef=q=>FL.find(x=>x[0]===q.f)[2];
/* Bar paths from the drawing: each leg = [length mm, direction x, direction y, isEndBend] */
function drgPath(q,i){const a=+q.a,A=+q.A,b=+q.b,D=+q.D,S_=Math.hypot(q.G,q.H),pd=q.pd??400,u=[q.G/S_,q.H/S_],
 R=l=>[l,1,0],L=l=>[l,-1,0],U=l=>[l,0,1],I=l=>[l,u[0],u[1]],up=[a,0,1,1],dn=[a,0,-1,1],hook=[a,-1,0,1],start=[a,0,-1,1],startUp=[a,0,1,1];
 const h=Math.max(+q.wt-2*+S.sc,50),
 down3=[[a,0,1,1],L(b),[D,0,-1],R(a),[h,0,1]],up3=[[a,0,-1,1],R(A),U(D),L(a),[h,0,-1]],low3=[startUp,R(A)],top3=[R(b),up];
 const F={'3A':{0:down3,1:up3,2:top3,6:low3},'3B':{0:down3,1:up3,6:low3,7:top3},F1:{0:[hook,U(pd),I(S_),R(b),dn],1:[hook,U(pd),I(600),[a,1,0,1]],2:[I(600),R(b),up]},
  F2:{0:[hook,U(D),I(S_),R(b),dn],1:[U(D),R(600)],2:[startUp,R(A),dn],3:[I(600),R(b),up],6:[start,R(A),U(D),I(600)]},
  F4:{0:[start,R(A),I(S_),R(b),dn],1:[startUp,R(A),I(600)],2:[I(600),R(b),up]},
  F5:{0:[hook,U(D),I(S_),up],1:[[a,.5,.87,1],I(600),dn],2:[U(D),R(600)],3:[startUp,R(A),dn],6:[start,R(A),U(D),I(600)]}};
 let m=F[q.f]&&F[q.f][i];if(!m)return null;if(q.lb===false)m=m.filter(x=>!x[3]);
 let x=0,y=0,len=0,bends=0;const P=[[0,0]];m.forEach(([l,dx,dy],j)=>{x+=l*dx;y-=l*dy;P.push([x,y]);len+=l;if(j&&m[j-1][1]*dx+m[j-1][2]*dy<.5)bends++});
 return{len:len-2*+pTs(q.bars[i]).d*bends,sh:{t:'path',P,l:m.map(v=>Math.round(v[0]))}}}
function drgItems(q){const c=+S.sc,v={W:q.W,A:q.A,b:q.b,D:q.D,a:q.a,S:Math.hypot(q.G,q.H)},ev=e=>Function(...Object.keys(v),'return '+e)(...Object.values(v));
 return flDef(q).map(([nm,,L,R],i)=>{const p=pTs(q.bars[i]);if(!p)return null;const cross=L==='W',len=cross?q.W-2*c:ev(L);
  const ex=drgPath(q,i),b=ex?{...ex,tag:''}:drgBend(q,L,len,p.d);
  return{k:`${nm} T${p.d}@${p.sp}${b.tag}`,d:p.d,n:((z,m)=>m*(Math.ceil(Math.max(0,ev(R)/m-(cross?0:2*c))/z)+1))(p.sp,R.startsWith('2*')?2:1),len:b.len,sh:b.sh}}).filter(Boolean)}
/* 90° end bends: each "a" in the length formula is one bend leg; 2d deducted per bend */
function drgBend(q,L,len,d){const a=+q.a,str={len,sh:{t:'str',A:len},tag:''};
 if(L==='W')return q.xh?{len:len+2*a-4*d,sh:{t:'hk2',A:len,E:a},tag:' – L-bend both ends'}:str;
 if(q.lb===false)return str;
 if(L==='600+D')return{len:len-2*d,sh:{t:'hk1',A:600,E:+q.D},tag:' – L-bar'};
 const n=/2\*a/.test(L)?2:(L.match(/\ba\b/g)||[]).length;
 if(n===2)return{len:len-4*d,sh:{t:'hk2',A:len-2*a,E:a},tag:' – L-bend both ends'};
 if(n===1)return{len:len-2*d,sh:{t:'hk1',A:len-a,E:a},tag:' – L-bend one end'};
 return str}
const drgVol=q=>q.W*(q.wt)*(Math.hypot(q.G,q.H)+q.A+q.b+q.D)/1e9;
function drgSection(q){const f=q.f,riser=f==='F2'||f==='F5',mir=riser,
 x1=f==='F1'?45:riser?122:100,y1=f==='F1'?165:riser?150:165,x2=f==='F5'?305:240,y2=f==='F5'?45:70,sl=(y1-y2)/(x2-x1),yb=x=>y1-(x-x1)*sl,
 X=x=>mir?340-x:x,yl=riser?180:y1,cx=x2+14/sl,ux=x2-14/sl,T=[];
 const line=(pts,c,n,w,d)=>`<path ${d?'':'class="bar" pathLength="1"'} d="M${pts.map(p=>X(p[0]).toFixed(1)+' '+p[1].toFixed(1)).join('L')}" fill="none" stroke="${c}" stroke-width="${w||2}" ${d?'stroke-dasharray="4 3"':''} style="animation-delay:${n*.35}s"/>`;
 const box=(x,y,t)=>`<rect x="${Math.min(X(x),X(x+22))}" y="${y}" width="22" height="34" fill="none" stroke="var(--mut)"/>`+tx(X(x+11),y+43,t,{f:6.5,a:'middle'});
 const bottom=riser?[[20,yl],[x1,yl],[x1,y1]]:[[x1,y1]],top=riser?[[20,yl-24],[100,yl-24],[100,yb(100)-24]]:f==='F4'?[[20,y1-24],[x1,y1-24]]:[[x1,y1-24]];
 if(f==='F4')bottom.unshift([20,y1]);
 bottom.push([x2,y2]);top.push([x2,y2-24]);if(f!=='F5'){bottom.push([324,y2]);top.push([324,y2-24])}
 let o=line(bottom,'var(--mut)',0,1,0)+line(top,'var(--mut)',0,1,0);
 if(f==='F1')o+=box(30,y1-12,'PB21');else o+=box(6,yl-20,f==='F4'?'2nd beam':'MB26');
 o+=box(f==='F5'?296:310,y2-22,f==='F5'?'Slab beam':f==='F2'?'2nd beam':'MB26');
 const red='var(--pri)',blue='#1e88e5',pur='#8e24aa',ora='#fb8c00',tea='#00897b',on=q.lb!==false,
  end=(p,q_)=>on?[p,...q_]:q_,tail=(q_,p)=>on?[...q_,p]:q_;
 const bar=(i,pts,c,d)=>{T.push([i,c]);o+=line(pts,c,T.length,2,d)};
 if(f==='F1'){
  bar(0,tail(end([56,y1+18],[[38,y1+18],[38,yb(38)-5],[cx,y2-19],[318,y2-19]]),[318,y2-5]),red);
  bar(1,tail(end([56,y1+14],[[42,y1+14],[42,yb(42)-19],[105,yb(105)-19]]),[120,yb(120)-5]),ora);
  bar(2,tail([[x2-62,yb(x2-62)-19],[ux,y2-5],[314,y2-5]],[314,y2-18]),blue)}
 if(f==='F4'){
  bar(0,tail(end([24,y1-17],[[24,y1-5],[x1,y1-5],[cx,y2-19],[318,y2-19]]),[318,y2-5]),red);
  bar(1,end([22,y1-7],[[22,y1-19],[x1,y1-19],[x1+62,yb(x1+62)-19]]),ora);
  bar(2,tail([[x2-62,yb(x2-62)-19],[ux,y2-5],[314,y2-5]],[314,y2-18]),blue)}
 if(riser){
  const hk=end([x1+14,yl-5],[[x1-5,yl-5],[x1-5,yb(x1-5)-5]]);
  bar(6,end([22,yl-17],[[22,yl-5],[105,yl-5],[105,yb(105)-19],[x1+62,yb(x1+62)-19]]),tea);
  if(f==='F2'){bar(0,tail([...hk,[cx,y2-19],[318,y2-19]],[318,y2-5]),red);
   bar(3,tail([[x2-62,yb(x2-62)-19],[ux,y2-5],[314,y2-5]],[314,y2-18]),blue)}
  else{bar(0,tail([...hk,[302,yb(302)-5]],[302,yb(302)-20]),red);
   bar(1,tail(end([x2-90,yb(x2-90)-5],[[x2-78,yb(x2-78)-19],[298,yb(298)-19]]),[298,yb(298)-7]),blue)}
  const li=f==='F2'?2:3;bar(li,tail(end([26,yl-7],[[26,yl-19],[112,yl-19]]),[112,yl-7]),ora);
  bar(f==='F2'?1:2,[[x1-11,yl-3],[x1-11,yb(x1-11)-19],[x1+52,yb(x1-11)-19]],pur,1)}
 for(let j=1;j<8;j++){const x=x1+(x2-x1)*j/8;o+=`<circle cx="${X(x)}" cy="${yb(x)-9}" r="1.8" fill="var(--ok)"/>`}
 [[30,x1-10,yl],[x2+12,306,y2]].forEach(([p,r,y],k)=>{if((k&&f==='F5')||(!k&&f==='F1'))return;for(let j=0;j<5;j++){const x=X(p+(r-p)*j/4);o+=`<circle cx="${x}" cy="${y-9}" r="1.8" fill="var(--ok)"/><circle cx="${x}" cy="${y-15}" r="1.8" fill="var(--ok)"/>`}});
 const l=barLegend(q,T,232);o+=l.o+tx(10,12,q.nm,{b:1,f:8});
 return`<svg viewBox="0 0 340 ${l.h+4}" class="dgs">${o}</svg>`}
function barLegend(q,T,h){let o='';const it=drgItems(q);
 T.sort((a,b)=>a[0]-b[0]).forEach(([i,c])=>{const r=it[i],p=pTs(q.bars[i]);o+=`<rect x="10" y="${h-7}" width="8" height="8" fill="${c}"/>`+tx(22,h,`${flDef(q)[i][0]} – ${q.bars[i]}`,{f:7.5,b:1})+tx(22,h+10,`${r.n} nos × ${Math.round(r.len)} mm  (legs ${r.sh.l?r.sh.l.join(' + '):Math.round(r.len)})`,{f:7});h+=23});
 o+=tx(10,h,'Green dots = distribution / cross bars:',{f:7.5,b:1});h+=11;
 it.forEach((r,i)=>{if(flDef(q)[i][2]!=='W')return;o+=tx(22,h,`${flDef(q)[i][0]} – ${q.bars[i]}: ${r.n} nos × ${Math.round(r.len)} mm`,{f:7});h+=10});
 return{o,h}}
function drgThird(q){const T=[];let o=tx(10,12,q.nm,{b:1,f:8});
 const line=(pts,c,n,w)=>`<polyline ${n?'class="bar" pathLength="1" style="animation-delay:'+(n*.35)+'s"':''} points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}"/>`,
 bar=(i,pts,c)=>{T.push([i,c]);o+=line(pts,c,T.length,2)},top2=q.f==='3A'?2:7;
 o+=line([[16,174],[182,174],[182,90],[324,90]],'var(--mut)',0,1)+line([[16,150],[158,150],[158,66],[324,66]],'var(--mut)',0,1)+line([[16,150],[16,174]],'var(--mut)',0,1)+line([[324,66],[324,90]],'var(--mut)',0,1);
 const on=q.lb!==false,end=(p,r)=>on?[p,...r]:r;
 bar(0,end([314,83],[[314,71],[163,71],[163,164],[175,164],[175,157]]),'var(--pri)');
 bar(1,end([24,157],[[24,169],[177,169],[177,76],[166,76],[166,83]]),'#1e88e5');
 bar(6,end([21,167],[[21,155],[171,155]]),'#fb8c00');
 bar(top2,on?[[170,85],[319,85],[319,73]]:[[170,85],[319,85]],'#8e24aa');
 for(let k=0;k<8;k++){const x=30+k*18;o+=`<circle cx="${x}" cy="159" r="1.8" fill="var(--ok)"/><circle cx="${x}" cy="165" r="1.8" fill="var(--ok)"/>`;const u=187+k*17;o+=`<circle cx="${u}" cy="75" r="1.8" fill="var(--ok)"/><circle cx="${u}" cy="81" r="1.8" fill="var(--ok)"/>`}
 [100,120,140].forEach(y=>o+=`<circle cx="167" cy="${y}" r="1.8" fill="var(--ok)"/><circle cx="173" cy="${y}" r="1.8" fill="var(--ok)"/>`);
 o+=tx(20,190,'Lower mid landing',{f:7})+tx(250,105,'Upper mid landing',{f:7});
 const l=barLegend(q,T,212);return`<svg viewBox="0 0 340 ${l.h+4}" class="dgs">${o}${l.o}</svg>`}
function drgDiagram(q){if(q.f[0]==='3')return drgThird(q);return drgSection(q);const inc=q.G>0,A=inc?(q.f==='F1'?0:80):120,x1=A?A:40,y1=inc?150:120,x2=inc?250:170,y2=inc?60:q.D?60:120,xe=q.b?330:x2+14;
 const fold=q.D>0&&inc,low=fold?y1+30:y1;
 let top=inc?(fold?[[10,low],[x1+20,low],[x1+20,y1-22],[x2,y2],[xe,y2]]:[[x1-(A?70:0),y1],[x1,y1],[x2,y2],[xe,y2]]):[[10,y1],[x2,y1],[x2,y2],[330,y2]];
 const P=(o,col,w,d)=>`<polyline points="${top.map(p=>p[0]+','+(p[1]+o)).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}"${d?' stroke-dasharray="4 3"':''}/>`;
 let o=tx(10,12,q.nm,{b:1,f:8})+P(0,'var(--tx)',1)+P(18,'var(--tx)',1)+P(14,'var(--pri)',2.2);
 o+=P(4,'#1e88e5',1.4,1);
 if(q.lb!==false){const s0=top[0],e=top[top.length-1];[s0,e].forEach(p=>o+=ln(p[0],p[1]+14,p[0],p[1]+4,'var(--pri)',2.2))}
 top.slice(1).forEach((p,i)=>{const a=top[i],n=Math.max(2,Math.round(Math.hypot(p[0]-a[0],p[1]-a[1])/16));for(let j=1;j<n;j++)o+=`<circle cx="${a[0]+(p[0]-a[0])*j/n}" cy="${a[1]+(p[1]-a[1])*j/n+11}" r="1.8" fill="var(--ok)"/>`});
 if(!inc||fold){const sx=inc?30:40,sy=low;o+=`<path d="M${sx} ${sy}h70v-12h-30v-10h-40z" fill="var(--pc)" stroke="var(--mut)"/>`+tx(sx,sy-26,'brick / Siporex step',{f:7})}
 if(inc){let st='M'+(fold?x1+20:x1)+' '+(fold?y1-22:y1);const sx=fold?x1+20:x1,sy=fold?y1-22:y1;for(let i=1;i<=6;i++)st+=`V${sy-(sy-y2)*i/6}H${sx+(x2-sx)*i/6}`;o+=`<path d="${st}" fill="none" stroke="var(--mut)"/>`}
 const beam=(x,y,t)=>`<rect x="${x}" y="${y}" width="16" height="34" fill="none" stroke="var(--tx)"/>`+tx(Math.min(x-8,300),y+44,t,{f:7});
 if(inc){o+=beam(q.f==='F1'?x1-16:10,low,q.f==='F1'?'PB21':q.f==='F4'?'2nd beam':'MB26');o+=beam(314,y2,q.f==='F5'?'Slab beam':q.f==='F2'?'2nd beam':'MB26')}
 o+=tx(10,28,`${q.wt} thk waist · red = main, blue dashed = top/extra, green = cross bars`,{f:7});
 flDef(q).forEach(([nm],i)=>o+=tx(10,212+i*11,`${i+1}. ${nm} — ${q.bars[i]} c/c`,{f:7.5}));
 return`<svg viewBox="0 0 340 ${214+flDef(q).length*11}" class="dgs">${o}</svg>`}
function drgCard(q,i){const cb=()=>chg('t',i),g=v=>f=>{q[v]=f;q.est=false;cb()},p=(t,v,st,max)=>stp(t,q[v],st,0,max,g(v));
 return`<div class="card"><div class="hd"><div style="flex:1">${nameIn(q.id,v=>{q.id=v;cb()})}<div class="sub">${q.nm} ${q.est?'<span class="est">· sizes ≈ assumed – edit</span>':''}</div></div><div class="w"><span id="tw${i}"></span> <button class="x" onclick="delSt(${i})">✕</button></div></div><div id="tdg${i}"></div>
 <details><summary>Edit sizes (mm) and bars</summary>${G(p('Width','W',50,4000),p('Flight going','G',50,6000),p('Flight rise','H',50,4000),p('Lower landing','A',50,4000),p('Upper landing','b',50,4000),p('Riser drop','D',25,1500),p('Waist','wt',5,300),p('L-bend leg / anchorage','a',25,1000),p('Floors','fl',1,60),p('Nos','n',1,20),q.f==='F1'?stp('Bar drop into PB21',q.pd??400,25,0,900,g('pd')):'')}
 ${tog('L-bend at ends of main and top bars',q.lb!==false,v=>{q.lb=v;cb()})}${tog('L-bend at both ends of cross / distribution bars too',q.xh,v=>{q.xh=v;cb()})}
 ${flDef(q).map(([nm],j)=>spEd(nm,()=>q.bars[j],v=>q.bars[j]=v,cb)).join('')}</details><div class="d" id="td${i}"></div></div>`}
function fixStairs(){S.stairs.forEach(q=>{if(q.f&&q.bars)flDef(q).forEach((x,i)=>{if(!q.bars[i])q.bars[i]=x[1]});if(q.f==='3A'&&!q.v3&&q.bars[2]==='T10@115')q.bars[2]='T10@125';q.v3=1});const o=S.stairs[0];if(S.stairs.length===1&&o.id==='ST1'&&o.est&&!o.f)S.stairs=DR();
 if(!S.blank)S.slabs=S.slabs.filter(x=>!(x.id==='ST1'&&x.nm==='ST1 (2 flights)'))}
const def=()=>({grade:'M25',topLap:false,fl:7,sc:20,bc:25,cc:40,fc:50,an:12,lap:45,fb:300,wst:0,rate:65,stock:12,hook:false,
beams:JSON.parse(JSON.stringify(BEAMS)),
foot:[F('C1',2600,1800,900,2750,1950,'T12@125','T12@125','T10@200',1),F('C2',2750,2000,500,3050,2300,'T10@125','T10@125','',0),
F('C3',3900,2900,900,4200,3050,'T12@125','T12@125','T10@200',1),F('C6',3900,3500,850,4200,3800,'T12@100','T12@100','',0),
F('SW7',2650,1900,650,2950,2200,'T10@100','T10@100','',0),F('SW8',2550,1850,550,2850,2150,'T10@125','T10@125','',0),
F('C10',3500,3000,800,3800,3300,'T12@125','T12@125','',0),F('C11',4100,3200,850,4400,3500,'T12@100','T12@100','',0),
F('C12',4000,3400,850,4300,3700,'T12@100','T12@100','',0),F('C15',3900,3500,850,4200,3800,'T12@100','T12@100','',0)],
cols:[C('C1',600,600,'4-T20+14-T16',900,1),C('C2',450,1000,'8-T20+18-T16',500,2),C('C3',500,1000,'14-T20+12-T16',900,2),
C('C4',600,450,'4-T20+14-T16',600,1),C('SW5',300,1200,'16-T16+8-T12',600,3,125),C('C6',1000,600,'4-T20+18-T16',850,2),
C('SW7',1000,250,'16-T16+8-T12',650,1),C('SW8',1000,250,'8-T16+14-T12',550,1),C('C10',900,450,'4-T20+18-T16',800,2),
C('C11',1000,600,'8-T20+16-T16',850,2),C('C12',530,1200,'28-T16',850,3),C('C15',530,1200,'28-T16',850,3),
C('LSW1',2200,200,'8-T20+8-T16+12-T12',200,4,200),C('LSW2',2200,200,'16-T20+12-T16',200,4,200)],
slabs:[R('S1',2.5,4.7,1),R('S2',3.4,5.2,1),R('S3',1.4,2.0,1,'S3 (left of S5)'),R('S3',1.55,1.6,1,'S3 (below S5)'),R('S3',1.0,1.45,2,'S3 (small ×2)'),R('S3',1.5,3.2,1,'S3 (with HB)'),
R('S4',1.5,1.85,1),R('S5',4.7,7.6,1),R('S6',1.65,2.4,1),R('S7',1.55,1.9,1),R('S8',2.85,5.8,1),R('S9',2.85,3.3,1),
R('S10',1.5,20,1,'S10 cantilever ≈ verify'),R('S11',1.5,20,1,'S11 cantilever ≈ verify'),R('S12',1.1,2.85,1,'S12 (right strip)'),R('S12',1.3,3.55,2,'S12 (bottom ×2)'),
R('S13',2.6,3.2,1),R('S14',3.5,4.5,2,'S14 (×2)'),R('S15',0.7,1.8,1,'S15 (left upper)'),R('S15',0.7,1.6,1,'S15 (left lower)'),R('S15',0.5,0.6,2,'S15 (bottom ×2)'),
R('ST1',1.2,2.9,2,'ST1 (2 flights)'),R('PIT',6.6,6.8,1,'Parking pit raft S1 (T10@175 top+bottom) ≈ verify',true)],
stairs:DR(),
chajjas:[{id:'CH1',Lc:1.5,P:0.6,t1:100,t2:75,anc:450,mb:'T8@150',db:'T8@200',tb:true,tbl:50,bb:true,bm:'T8@200',bdd:'T8@200',up:false,hu:300,tu:75,ub:'T8@150',fl:1,n:1,est:true}]});
let S=def();
try{const x=localStorage.getItem('sukhad_fnd');if(x)S=Object.assign(def(),JSON.parse(x))}catch(e){}
fixStairs();
const save=()=>{try{localStorage.setItem('sukhad_fnd',JSON.stringify(S))}catch(e){}};

const pBars=s=>[...String(s||'').matchAll(/(\d+)\s*-\s*T?\s*(\d+)/g)].map(m=>[+m[1],+m[2]]);
const pSt=s=>{const m=String(s||'').match(/(\d)\s*L?\s*-?\s*T(\d+)\s*@\s*(\d+)/);return m?{legs:+m[1],d:+m[2],sp:+m[3]}:null};
const pTs=s=>{const m=String(s||'').match(/T(\d+)\s*@\s*(\d+)/);return m?{d:+m[1],sp:+m[2]}:null};
const lnk=(b,D,c,d)=>2*((b-2*c)+(D-2*c))+10*d;

/* IS 456:2000 cl. 26.2.1 & 26.2.5.1 – Fe500 deformed bars, flexural tension: lap = Ld or 30d, whichever is more */
const TAU={M20:1.2,M25:1.4,M30:1.5,M35:1.7,M40:1.9},STOCK=12000;
const ldF=()=>Math.ceil(.87*500/(4*(TAU[S.grade]||1.4)*1.6));
const beamLap=(d,top)=>Math.ceil(Math.max(ldF(),30)*d*(top&&S.topLap&&+S.bc+8<2*d?1.4:1)/5)*5;
function lapped(it){it.forEach(i=>{if(i.len<=STOCK)return;const lp=beamLap(i.d,/^Top/.test(i.k)),k=Math.ceil((i.len-lp)/(STOCK-lp)),tot=i.len+(k-1)*lp;
 i.segs=[...Array(k-1).fill(STOCK),tot-(k-1)*STOCK];i.len=tot;i.k+=` · ${k-1} lap × ${lp} mm`});return it}
/* Framed/non-framed and end/continuous supports, per drawing Figs 300, 301, 304. L = clear span. */
function beamInfo(b){const L=b.L*1000,framed=b.fr!==false,endL=b.sL!=='c',endR=b.sR!=='c',sw=+b.sw||300,
 z=Math.min(framed?Math.max(2*b.d,L/4):L/4,L/2);return{L,framed,endL,endR,sw,z}}
/* Cantilever: L = projection from support face. Main steel on top, 150 bend down at the free tip. */
function cantInfo(b){const L=b.L*1000,c=+S.bc,tie=b.back==='t',top={},bot={};
 const max=(keys,o)=>keys.forEach(k=>{const m={};pBars(b[k]).forEach(([n,d])=>m[d]=(m[d]||0)+n);for(const d in m)o[d]=Math.max(o[d]||0,m[d])});
 max(['tl','tm','tr'],top);max(['bl','bm','br'],bot);
 const dm=Math.max(0,...Object.keys(top).map(Number)),anc=+b.anc||ldF()*dm;return{L,c,tie,top,bot,anc}}
function cantItems(b){const{L,c,tie,top,bot,anc}=cantInfo(b),it=[],HK=150;
 const add=(k,d,n,A,h)=>it.push({k,d,n,len:A+h*(HK-2*d),sh:h===2?{t:'hk2',A,E:HK}:h===1?{t:'hk1',A,E:HK}:{t:'str',A}});
 for(const d in top)add(`Top main (cantilever)`,+d,top[d],L-c+(+b.anc||ldF()*d),tie?1:2);
 for(const d in bot)add('Bottom (cantilever)',+d,bot[d],L-c+ldF()*d,0);
 pBars(b.sb).forEach(([n,d])=>add('Side bars (mid-depth)',d,n,L-c+ldF()*d,0));
 const p=pSt(b.sl);if(p)it.push({k:`Stirrup full length, ${p.legs}L-T${p.d}@${p.sp}`,d:p.d,n:(Math.ceil((L-c)/p.sp)+1)*p.legs/2,len:lnk(b.b,b.d,c,p.d),sh:{t:'link',A:b.b-2*c,B:b.d-2*c,H:9*p.d}});
 return lapped(it)}
function beamItems(b){if(b.cant)return cantItems(b);const{L,framed,endL,endR,sw,z}=beamInfo(b),c=+S.bc,it=[],m={},HK=150;
 /* Beyond the support face. End support: Ld + hook.
    Continuous support, bottom: Ld or the support width, whichever is more (never both).
    Continuous support, top: support width + L/3 of the beam on that side. */
 const nb=[(+b.La||b.L)*1000,(+b.Lb||b.L)*1000];
 const tail=(side,d,bottom)=>(side?endR:endL)?{x:ldF()*d,hk:1}:{x:bottom?Math.max(ldF()*d,sw):sw+nb[side]/3,hk:0};
 const bar=(k,d,n,span,ends)=>{const A=span+ends.reduce((a,t)=>a+t.x,0),h=ends.reduce((a,t)=>a+t.hk,0),len=A+h*(HK-2*d);
  it.push({k,d,n,len,sh:h===2?{t:'hk2',A,E:HK}:h===1?{t:'hk1',A,E:HK}:{t:'str',A}})};
 [['bl','B',0],['bm','B',1],['br','B',2],['tl','T',0],['tm','T',1],['tr','T',2]].forEach(([k,f,i])=>pBars(b[k]).forEach(([n,d])=>{(m[f+d]=m[f+d]||{f,d,a:[0,0,0]}).a[i]+=n}));
 Object.values(m).forEach(g=>{const [l,mi,r]=g.a,mn=Math.min(l,mi,r),bot=g.f==='B',fc=bot?'Bottom':'Top',d=g.d;
  if(mn)bar(`${fc} full`,d,mn,L,[tail(0,d,bot),tail(1,d,bot)]);
  if(l>mn)bar(`${fc} extra left`,d,l-mn,L/(endL?4:3),[tail(0,d,bot)]);
  if(r>mn)bar(`${fc} extra right`,d,r-mn,L/(endR?4:3),[tail(1,d,bot)]);
  if(mi>mn){const len=bot?Math.max(L-600,0):Math.max(L/3,0);it.push({k:`${fc} extra mid${bot?' (stops 300 from supports)':' (stops L/3 from each support face)'}`,d,n:mi-mn,len,sh:{t:'str',A:len}})}});
 pBars(b.sb).forEach(([n,d])=>bar('Side bars (mid-depth)',d,n,L,[{x:endL?ldF()*d:sw/2,hk:0},{x:endR?ldF()*d:sw/2,hk:0}]));
 [[b.sl,z,'left'],[b.sm,L-2*z,'mid'],[b.sr,z,'right']].forEach(([s,len,nm],i)=>{const p=pSt(s);if(!p||len<=0)return;
  it.push({k:`Stirrup ${nm} ${r0(len)} mm, ${p.legs}L-T${p.d}@${p.sp}`,d:p.d,n:(Math.ceil(len/p.sp)+(i===0?1:0))*p.legs/2,len:lnk(b.b,b.d,c,p.d),sh:{t:'link',A:b.b-2*c,B:b.d-2*c,H:9*p.d}})});
 return lapped(it)}
function beamSupports(b){const cb=()=>{save();render()},{framed,endL,endR,sw}=beamInfo(b);
 const type=`<label>Beam type</label>${seg([['1','Framed'],['0','Non-framed'],['c','Cantilever']],b.cant?'c':framed?'1':'0',v=>{b.cant=v==='c';if(!b.cant)b.fr=v==='1';cb()})}`;
 if(b.cant){const k=cantInfo(b);return type+`<label>Top bars at the back go into</label>${seg([['e','Column / wall'],['t','Tie-back beam']],k.tie?'t':'e',v=>{b.back=v;cb()})}${stp('Length behind support face mm',r0(k.anc),50,100,8000,v=>{b.anc=v;chg('b',S.beams.indexOf(b))})}<div class="sub">Length above = projection from the support face. Top bars come from the Top fields, bottom bars from the Bottom fields, stirrups from the left spacing. Camber 13 (drawing remark) is a site item and adds no steel.</div>`}
 return type+`<div class="row"><div><label>Left support</label>${seg([['e','End'],['c','Continuous']],endL?'e':'c',v=>{b.sL=v;cb()})}</div></div><label>Right support</label>${seg([['e','End'],['c','Continuous']],endR?'e':'c',v=>{b.sR=v;cb()})}${endL&&endR?'':stp('Support width mm',sw,25,100,1500,v=>{b.sw=v;chg('b',S.beams.indexOf(b))})+(endL?'':stp('Left side beam span m',+b.La||b.L,.05,.3,30,v=>{b.La=v;chg('b',S.beams.indexOf(b))}))+(endR?'':stp('Right side beam span m',+b.Lb||b.L,.05,.3,30,v=>{b.Lb=v;chg('b',S.beams.indexOf(b))}))}`}
function slabItems(r){const P=T[r.id],it=[],x=P.x||1;
 [[P.a,r.Ls,r.Ll,'Short'],[P.b,r.Ll,r.Ls,'Long']].forEach(([[d,sp,bt],X,W,k])=>{
  const n=(Math.ceil((W*1000-2*S.sc)/sp)+1)*x,len=X*1000-2*S.sc+(S.hook?300:0),h=Math.max(P.t-2*S.sc-d,0);
  if(bt){const nc=Math.floor(n/2);it.push({k:`${k} T${d}@${sp} straight`,d,n:n-nc,len,sh:{t:'str',A:len}});it.push({k:`${k} T${d}@${sp} cranked`,d,n:nc,len:len+.84*h,sh:{t:'crk',L:len,h}})}
  else it.push({k:`${k} T${d}@${sp}${x>1?' (top+bot)':''}`,d,n,len,sh:{t:'str',A:len}})});
 return it}
function footItems(f){const c=+S.fc,it=[],a=pTs(f.sx),b=pTs(f.sl),t=pTs(f.top);
 const bl=+f.bl||300,bt=+f.bt||300,P=(k,d,n,A,bend,dn)=>bend?it.push({k:k+' (L-bend)',d,n,len:A+2*bend-4*d,sh:{t:'lb2',A,E:bend,dn}}):it.push({k,d,n,len:A,sh:{t:'str',A}});
 const sh=(p,tag)=>P(`${tag} along short span T${p.d}@${p.sp}`,p.d,Math.ceil((f.L-2*c)/p.sp)+1,f.B-2*c,tag==='Bottom'?(f.lb?bl:0):(f.lt?bt:0),tag!=='Bottom');
 const lg=(p,tag)=>P(`${tag} along long span T${p.d}@${p.sp}`,p.d,Math.ceil((f.B-2*c)/p.sp)+1,f.L-2*c,tag==='Bottom'?(f.lb?bl:0):(f.lt?bt:0),tag!=='Bottom');
 if(a)sh(a,'Bottom');if(b)lg(b,'Bottom');if(t){sh(t,'Top extra');lg(t,'Top extra')}
 return it}
function colItems(c){const it=[],cv=+S.cc,H=c.H*1000,z1=Math.max(c.b,c.D,H/6,450),z2=Math.max(H-2*z1,0);
 const jt=c.jt||'foot',cpl=jt==='cpl'||(jt==='foot'&&c.tj==='cpl'),fb=+S.fb,so=+c.so||1000,tg=jt==='foot'?'starter'+(cpl?'+coupler':'+lap'):jt==='lap'?'lap':'coupler';
 pBars(c.bars).forEach(([n,d])=>{const emb=jt==='foot'?Math.max(c.Df-100,0)+fb:0,len=H+emb+(cpl?0:S.lap*d),shp=l=>jt==='foot'?{t:'colL',V:l-fb,F:fb}:{t:'str',A:l};
  if(c.stg&&n>1){const a=Math.ceil(n/2);it.push({k:`Main bar T${d} – short (staggered, ${tg})`,d,n:a,len,sh:shp(len)});it.push({k:`Main bar T${d} – long (+${so} staggered)`,d,n:n-a,len:len+so,sh:shp(len+so)})}
  else it.push({k:`Main bar T${d} (${tg})`,d,n,len,sh:shp(len)});
  if(cpl)it.push({k:`Coupler T${d} (mechanical)`,d,n,len:0,cp:true,sh:{t:'cpl'}})});
 const lk=(sp1,sp2,len,tag,mult,sh)=>{if(!mult)return;
  it.push({k:tag+' zone Z1 T'+c.td+'@'+sp1,d:c.td,n:Math.ceil(z1/sp1)*2*mult,len,sh});
  it.push({k:tag+' mid Z2 T'+c.td+'@'+sp2,d:c.td,n:(Math.ceil(z2/sp2)+1)*mult,len,sh})};
 lk(c.m1,c.m2,lnk(c.b,c.D,cv,c.td),'Main link',1,{t:'link',A:c.b-2*cv,B:c.D-2*cv,H:9*c.td});
 lk(c.o1,c.o2,2*((c.b-2*cv)+(c.D-2*cv)*.5)+10*c.td,'Other links',c.ol,{t:'link',A:c.b-2*cv,B:(c.D-2*cv)*.5,H:9*c.td});
 return it}

/* ---- bar shape geometry (shared by screen, PDF and Excel) ---- */
const r0=v=>Math.round(v);
function dimText(s){switch(s.t){case'path':return'legs '+s.l.join(' + ');case'str':return`A=${r0(s.A)}`;case'hk2':return`A=${r0(s.A)}, hooks E=${r0(s.E)} ×2`;case'hk1':return`A=${r0(s.A)}, hook E=${r0(s.E)}`;
 case'crk':return`L=${r0(s.L)}, crank rise h=${r0(s.h)}`;case'link':return`A=${r0(s.A)} × B=${r0(s.B)}, hooks ${r0(s.H)}`;case'colL':return`V=${r0(s.V)}, foot F=${r0(s.F)}`;case'cpl':return'mechanical coupler joint';case'lb2':return`A=${r0(s.A)}, L-bends E=${r0(s.E)} ×2 (cut = A+2E−4d)`;case'stair':return`lower A=${r0(s.A)}, inclined=${r0(s.I)}, upper C=${r0(s.C)}, rise h=${r0(s.h)}`}return''}
function geom(s,W,H,pad){let P=[],X=[],L=[];
 switch(s.t){
 case'str':P=[[0,0],[s.A,0]];L=[{p:[s.A/2,0],t:r0(s.A),dy:-1}];break;
 case'hk2':{const e=Math.max(s.E,s.A*.1);P=[[0,e],[0,0],[s.A,0],[s.A,e]];L=[{p:[s.A/2,0],t:r0(s.A),dy:-1},{p:[0,e/2],t:r0(s.E),dx:-1},{p:[s.A,e/2],t:r0(s.E),dx:1}];break}
 case'hk1':{const e=Math.max(s.E,s.A*.1);P=[[0,0],[s.A,0],[s.A,e]];L=[{p:[s.A/2,0],t:r0(s.A),dy:-1},{p:[s.A,e/2],t:r0(s.E),dx:1}];break}
 case'crk':{const q=s.L,h=Math.max(s.h,q*.08);P=[[0,-h],[q*.12,-h],[q*.12+h,0],[q-q*.12-h,0],[q-q*.12,-h],[q,-h]];L=[{p:[q/2,0],t:'L='+r0(s.L),dy:1},{p:[q*.12,-h/2],t:'h='+r0(s.h),dx:-1}];break}
 case'link':{const k=Math.max(s.H,.12*Math.max(s.A,s.B));P=[[0,0],[s.A,0],[s.A,s.B],[0,s.B],[0,0]];X=[[[0,0],[k,k]]];L=[{p:[s.A/2,0],t:r0(s.A),dy:-1},{p:[s.A,s.B/2],t:r0(s.B),dx:1}];break}
 case'colL':{const f=Math.max(s.F,s.V*.1);P=[[0,0],[0,s.V],[f,s.V]];L=[{p:[0,s.V/2],t:r0(s.V),dx:-1},{p:[f/2,s.V],t:r0(s.F),dy:1}];break}
 case'lb2':{const e=Math.max(s.E,s.A*.12);if(s.dn){P=[[0,e],[0,0],[s.A,0],[s.A,e]];L=[{p:[s.A/2,0],t:r0(s.A),dy:-1},{p:[0,e/2],t:r0(s.E),dx:-1},{p:[s.A,e/2],t:r0(s.E),dx:1}]}else{P=[[0,0],[0,e],[s.A,e],[s.A,0]];L=[{p:[s.A/2,e],t:r0(s.A),dy:1},{p:[0,e/2],t:r0(s.E),dx:-1},{p:[s.A,e/2],t:r0(s.E),dx:1}]}break}
 case'stair':P=[[0,0],[s.A,0],[s.A+s.gx,-s.h],[s.A+s.gx+s.C,-s.h]];L=[{p:[s.A/2,0],t:r0(s.A),dy:1},{p:[s.A+s.gx/2,-s.h/2],t:r0(s.I),dx:-1},{p:[s.A+s.gx+s.C/2,-s.h],t:r0(s.C),dy:-1}];break;
 case'path':{P=s.P;const big=Math.max(...s.l);L=s.l.map((v,j)=>({p:[(P[j][0]+P[j+1][0])/2,(P[j][1]+P[j+1][1])/2],t:v,dy:v<big*.2?0:-1,dx:v<big*.2?(j?1:-1):0}));break}
 case'cpl':P=[[0,0],[42,0]];X=[[[42,-7],[58,-7],[58,7],[42,7],[42,-7]],[[58,0],[100,0]]];L=[{p:[50,-7],t:'coupler',dy:-1}];break;
 default:P=[[0,0],[1,0]]}
 const all=[P,...X].flat(),xs=all.map(a=>a[0]),ys=all.map(a=>a[1]),x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(Math.max(...xs)-x0,1),h=Math.max(Math.max(...ys)-y0,1);
 const k=Math.min((W-2*pad)/w,(H-2*pad)/h),ox=(W-w*k)/2,oy=(H-h*k)/2,m=a=>[ox+(a[0]-x0)*k,oy+(a[1]-y0)*k];
 return{lines:[P,...X].map(l=>l.map(m)),labels:L.map(l=>({p:m(l.p),t:l.t,dx:l.dx||0,dy:l.dy||0}))}}
function shapeSvg(s,W,H){const g=geom(s,W,H,12),fs=Math.max(6,Math.min(9,H/5));
 return`<svg viewBox="0 0 ${W} ${H}" style="width:${W}px;height:${H}px;flex:none">`+g.lines.map(l=>`<polyline points="${l.map(a=>a.map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="var(--pri)" stroke-width="2" stroke-linejoin="round"/>`).join('')+
 g.labels.map(l=>`<text x="${(l.p[0]+l.dx*4).toFixed(1)}" y="${(l.p[1]+l.dy*(fs+2)+(l.dy?0:fs/3)).toFixed(1)}" font-size="${fs}" fill="var(--tx)" text-anchor="${l.dx<0?'end':l.dx>0?'start':'middle'}">${l.t}</text>`).join('')+'</svg>'}
function shapePng(s,W,H){const k=(s.t+r0(s.A||s.L||s.V)+'_'+r0(s.B||s.E||s.h||s.F||0)+'_'+r0(s.H||0))+(s.P?JSON.stringify(s.P):'');shapePng.c=shapePng.c||{};if(shapePng.c[k])return shapePng.c[k];
 const cv=document.createElement('canvas');cv.width=W*2;cv.height=H*2;const x=cv.getContext('2d');x.scale(2,2);x.fillStyle='#fff';x.fillRect(0,0,W,H);
 const g=geom(s,W,H,14);x.strokeStyle='#d84315';x.lineWidth=2;x.lineJoin='round';g.lines.forEach(l=>{x.beginPath();l.forEach((a,i)=>i?x.lineTo(a[0],a[1]):x.moveTo(a[0],a[1]));x.stroke()});
 x.fillStyle='#000';x.font='9px sans-serif';g.labels.forEach(l=>{x.textAlign=l.dx<0?'right':l.dx>0?'left':'center';x.fillText(String(l.t),l.p[0]+l.dx*4,l.p[1]+l.dy*11+(l.dy?0:3))});
 return shapePng.c[k]=cv.toDataURL('image/png')}
function shapePdf(doc,s,X,Y,W,H){const g=geom(s,W,H,8);doc.setDrawColor(216,67,21);doc.setLineWidth(1);
 g.lines.forEach(l=>{for(let i=1;i<l.length;i++)doc.line(X+l[i-1][0],Y+l[i-1][1],X+l[i][0],Y+l[i][1])});
 doc.setFontSize(5.5);doc.setTextColor(0);g.labels.forEach(l=>doc.text(String(l.t),X+l.p[0]+l.dx*3,Y+l.p[1]+l.dy*6+(l.dy?0:2),{align:l.dx<0?'right':l.dx>0?'left':'center'}))}

const stairGeo=s=>{const rise=s.fh*1000/s.fn,nr=Math.max(1,Math.round(rise/s.R)),R=rise/nr,going=(nr-1)*s.Tr,Li=Math.hypot(going,rise);return{rise,nr,R,going,Li}};
const stairVol=s=>{if(s.ty==='sp')return spVol(s);if(s.f)return drgVol(s);const g=stairGeo(s);return s.W*(g.Li/1000)*(s.wt/1000)*s.fn+.5*(g.R/1000)*(s.Tr/1000)*g.nr*s.W*s.fn+s.Ll*s.Wl*(s.wt/1000)*s.nl};
function stairItems(s){if(s.ty==='sp')return spItems(s);if(s.f)return drgItems(s);const c=+S.sc,g=stairGeo(s),it=[],mb=pTs(s.mb),db=pTs(s.db),ts=s.top?pTs(s.ts):null,w=s.W*1000-2*c,nF=s.fn;
 if(mb&&s.bm)it.push({k:`${s.nl?'Flight + landing':'Flight'} main T${mb.d}@${mb.sp}, L-bend ${(s.bd||450)-2*c} at both beams`,d:mb.d,n:(Math.ceil(w/mb.sp)+1)*nF,len:s.anc*2+g.Li+(s.nl?s.Ll*1000:0)+2*((s.bd||450)-2*c),sh:{t:'stair',A:s.anc,I:g.Li,C:s.Ll*1000+s.anc,gx:g.going,h:g.rise}});
 else if(mb)it.push({k:`Flight main T${mb.d}@${mb.sp}`,d:mb.d,n:(Math.ceil(w/mb.sp)+1)*nF,len:s.anc*2+g.Li,sh:{t:'stair',A:s.anc,I:g.Li,C:s.anc,gx:g.going,h:g.rise}});
 if(db)it.push({k:`Flight distribution T${db.d}@${db.sp}`,d:db.d,n:(Math.ceil(g.Li/db.sp)+1)*nF,len:w,sh:{t:'str',A:w}});
 if(ts){const len=g.Li/4+s.anc+12*ts.d;it.push({k:`Top steel at supports T${ts.d}@${ts.sp}`,d:ts.d,n:(Math.ceil(w/ts.sp)+1)*2*nF,len,sh:{t:'hk1',A:len-12*ts.d,E:12*ts.d}})}
 if(s.sb&&db)it.push({k:`Step bars T${db.d} (1 per step)`,d:db.d,n:g.nr*nF,len:w,sh:{t:'str',A:w}});
 const lm=pTs(s.lm||s.mb),ld=pTs(s.ld||s.db),m=s.lt?2:1,tb=s.lt?', top + bottom':'';
 if(s.nl>0&&s.Ll>0){const Ll=s.Ll*1000,Wl=s.Wl*1000;
  if(lm&&(!s.bm||s.lt))it.push({k:`Landing main T${lm.d}@${lm.sp}${s.bm?', top':tb}`,d:lm.d,n:(Math.ceil((Wl-2*c)/lm.sp)+1)*s.nl*(s.bm?1:m),len:Ll-2*c,sh:{t:'str',A:Ll-2*c}});
  if(ld)it.push({k:`Landing cross T${ld.d}@${ld.sp}${tb}`,d:ld.d,n:(Math.ceil((Ll-2*c)/ld.sp)+1)*s.nl*m,len:Wl-2*c,sh:{t:'str',A:Wl-2*c}})}
 return it}
const chajjaVol=c=>c.Lc*(c.P*((c.t1+c.t2)/2)/1000+(c.up?(c.hu/1000)*(c.tu/1000):0));
function chajjaItems(c){const cv=+S.sc,it=[],mb=pTs(c.mb),db=pTs(c.db),Lm=c.Lc*1000,Pm=c.P*1000,ub=c.up?pTs(c.ub):null;
 if(mb){const n=Math.ceil((Lm-2*cv)/mb.sp)+1,A=c.anc+Pm-cv,E=c.tb?(+c.tbl||50):0;
  it.push(E?{k:`TOP main (cantilever) T${mb.d}@${mb.sp} – tip L-bend`,d:mb.d,n,len:A+E-2*mb.d,sh:{t:'hk1',A,E}}:{k:`TOP main (cantilever) T${mb.d}@${mb.sp}`,d:mb.d,n,len:A,sh:{t:'str',A}})}
 if(db){const n=Math.ceil((Pm-2*cv)/db.sp)+1,len=Lm-2*cv;it.push({k:`TOP distribution T${db.d}@${db.sp}`,d:db.d,n,len,sh:{t:'str',A:len}})}
 if(c.bb){const bm=pTs(c.bm),bd=pTs(c.bdd);
  if(bm){const n=Math.ceil((Lm-2*cv)/bm.sp)+1,len=c.anc+Math.hypot(Pm,c.t1-c.t2)-cv;it.push({k:`BOTTOM main T${bm.d}@${bm.sp}`,d:bm.d,n,len,sh:{t:'str',A:len}})}
  if(bd){const n=Math.ceil((Pm-2*cv)/bd.sp)+1,len=Lm-2*cv;it.push({k:`BOTTOM distribution T${bd.d}@${bd.sp}`,d:bd.d,n,len,sh:{t:'str',A:len}})}}
 if(ub){const n=Math.ceil((Lm-2*cv)/ub.sp)+1,A=c.hu+c.t2-2*cv,E=150;
  it.push({k:`Upstand vertical T${ub.d}@${ub.sp}`,d:ub.d,n,len:A+E-2*ub.d,sh:{t:'hk1',A,E}});
  it.push({k:`Upstand horizontal 2-T${ub.d}`,d:ub.d,n:2,len:Lm-2*cv,sh:{t:'str',A:Lm-2*cv}})}
 return it}
const kgOf=(i,q)=>i.n*q*i.len/1000*i.d*i.d/162;
const sum=(it,q)=>it.reduce((a,i)=>a+kgOf(i,q),0);
const fm=x=>x.fnd?1:S.fl;

function rows(){const o=[],add=(ty,mk,it,q,mult)=>it.forEach(i=>o.push({ty,mk,k:i.k,d:i.d,n:i.n*q,len:i.len,sh:i.sh||{t:'str',A:i.len},segs:i.segs,cp:i.cp,mult,m:i.n*q*i.len/1000*mult,kg:kgOf(i,q)*mult}));
 S.foot.forEach(f=>add('Footing',f.id,footItems(f),f.n,1));
 S.cols.forEach(c=>add('Column',c.id,colItems(c),c.n,1));
 S.beams.forEach(b=>add('Beam',b.id,beamItems(b),b.n,fm(b)));
 S.slabs.forEach(r=>add('Slab',r.nm,slabItems(r),r.n,fm(r)));
 S.stairs.forEach(s=>add('Stair',s.id,stairItems(s),s.n,s.fl));
 S.chajjas.forEach(c=>add('Chajja',c.id,chajjaItems(c),c.n,c.fl));return o}

function cutting(R_){const st=S.stock*1000,lap=S.lap,G={},out={};
 R_.forEach(r=>{const cnt=r.n*r.mult;if(!cnt||r.len<=0)return;let segs=[],L=r.len;
  if(r.segs)segs=r.segs;else if(L>st){const l=lap*r.d,k=Math.ceil((L-l)/(st-l));for(let i=0;i<k-1;i++)segs.push(st);segs.push(L+(k-1)*l-(k-1)*st)}else segs=[L];
  segs.forEach(s=>(G[r.d]=G[r.d]||[]).push({len:Math.max(1,Math.round(s)),cnt,mk:r.mk}))});
 Object.keys(G).forEach(d=>{const gs=G[d].sort((a,b)=>b.len-a.len),bins=[];let net=0;
  gs.forEach(g=>{let c=g.cnt;net+=g.len*c;
   for(let i=0;i<bins.length&&c>0;i++){const b=bins[i];if(b.rem<g.len)continue;const k=Math.min(c,Math.floor(b.rem/g.len));b.rem-=k*g.len;b.p.push([g.len,g.mk,k]);c-=k}
   if(c>0){const per=Math.max(1,Math.floor(st/g.len));while(c>0){const k=Math.min(c,per);bins.push({rem:st-k*g.len,p:[[g.len,g.mk,k]]});c-=k}}});
  const pat={};bins.forEach(b=>{const key=b.p.map(x=>`${x[1]} ${(x[0]/1000).toFixed(2)}m×${x[2]}`).join(' + ')+' | waste '+(b.rem/1000).toFixed(2)+'m';pat[key]=(pat[key]||0)+1});
  const w=d*d/162/1000,waste=bins.reduce((a,b)=>a+b.rem,0);
  out[d]={n:bins.length,netKg:net*w,buyKg:bins.length*st*w,wasteKg:waste*w,wastePct:bins.length?waste/(bins.length*st)*100:0,pat:Object.entries(pat).sort((a,b)=>b[1]-a[1])}});
 return out}

function totals(){const R_=rows(),w=1+S.wst/100,m={},cp={},ty={Footing:0,Column:0,Beam:0,Slab:0,Stair:0,Chajja:0};
 R_.forEach(r=>{const e=m[r.d]||(m[r.d]={L:0});e[r.ty]=(e[r.ty]||0)+r.kg;e.L+=r.m;ty[r.ty]+=r.kg;if(r.cp)cp[r.d]=(cp[r.d]||0)+r.n*r.mult});
 const cu=cutting(R_),V={f:0,p:0,c:0,b:0,s:0,t:0,j:0};
 S.foot.forEach(f=>{V.f+=f.L*f.B*f.D*f.n/1e9;V.p+=f.pl*f.pb*150*f.n/1e9});
 S.cols.forEach(c=>V.c+=c.b*c.D*c.H*1000*c.n/1e9);
 S.beams.forEach(b=>V.b+=b.b*b.d*b.L*b.n*fm(b)/1e6);
 S.slabs.forEach(r=>V.s+=r.Ls*r.Ll*r.n*T[r.id].t/1000*fm(r));
 S.stairs.forEach(q=>V.t+=stairVol(q)*q.n*q.fl);
 S.chajjas.forEach(q=>V.j+=chajjaVol(q)*q.n*q.fl);
 return{R_,w,m,ty,cu,V,cp}}

/* ================= interactive UI: steppers + live exact diagrams ================= */
const DIA=[6,8,10,12,16,20,25,32];
let HX=[];const GE={};
const serB=g=>g.map(x=>x[0]+'-T'+x[1]).join('+');
function stp(label,val,step,min,max,fn,opt){opt=opt||{};const k=HX.length;let cur=+val;
 HX.push((dir,raw)=>{let v=cur;
  if(dir===0)v=+raw||0;
  else if(opt.list){let i=opt.list.indexOf(cur);if(i<0){i=opt.list.findIndex(x=>x>=cur);if(i<0)i=opt.list.length-1}v=opt.list[Math.min(opt.list.length-1,Math.max(0,i+dir))]}
  else v=Math.round((cur+dir*step)*1000)/1000;
  v=Math.min(max,Math.max(min,v));cur=v;const el=document.getElementById('sv'+k);if(el)el.value=v;fn(v)});
 return`<div class="stp"><label>${label}</label><div class="sc"><button onclick="HX[${k}](-1)">−</button><input id="sv${k}" value="${val}" inputmode="decimal" onchange="HX[${k}](0,this.value)"><button onclick="HX[${k}](1)">+</button></div></div>`}
function tog(label,val,fn){const k=HX.length;HX.push(v=>fn(v));return`<label class="tg"><input type="checkbox" ${val?'checked':''} onchange="HX[${k}](this.checked)"><span>${label}</span></label>`}
function act(fn){HX.push(fn);return HX.length-1}
function nameIn(v,fn){const k=HX.length;HX.push(x=>fn((x||'').trim()||v));return`<input class="nmi" value="${esc(v)}" onchange="HX[${k}](this.value)">`}
function seg(opts,val,fn){const k=HX.length;HX.push(fn);return`<div class="seg">${opts.map(([v,t])=>`<button class="${val===v?'on':''}" onclick="HX[${k}]('${v}')">${t}</button>`).join('')}</div>`}
function grp(cid,get,set,cb){GE[cid]={get,set,cb};return`<div id="${cid}">${grpIn(cid)}</div>`}
function grpIn(cid){const{get,set,cb}=GE[cid],g=pBars(get());
 return g.map((x,j)=>`<div class="gr">${stp('Bars',x[0],1,0,80,v=>{g[j][0]=v;set(serB(g));cb()})}<span class="tm">× T</span>${stp('Dia mm',x[1],0,6,32,v=>{g[j][1]=v;set(serB(g));cb()},{list:DIA})}<button class="x" onclick="gDel('${cid}',${j})">✕</button></div>`).join('')+`<button class="s" onclick="gAdd('${cid}')">+ bar group</button>`}
function gDel(cid,j){const e=GE[cid],g=pBars(e.get());g.splice(j,1);e.set(serB(g));$(cid).innerHTML=grpIn(cid);e.cb()}
function gAdd(cid){const e=GE[cid],g=pBars(e.get());g.push([2,16]);e.set(serB(g));$(cid).innerHTML=grpIn(cid);e.cb()}
function spEd(label,get,set,cb,rm){const p=pTs(get())||{d:12,sp:150},w=()=>set(`T${p.d}@${p.sp}`);
 return`<div class="gr"><b class="tm">${label}</b>${stp('Dia mm',p.d,0,6,32,v=>{p.d=v;w();cb()},{list:DIA})}${stp('Spacing mm',p.sp,25,50,400,v=>{p.sp=v;w();cb()})}${rm?`<button class="x" onclick="HX[${act(rm)}]()">✕</button>`:''}</div>`}
function stEd(label,get,set,cb){const p=pSt(get())||{legs:2,d:8,sp:150},w=()=>set(`${p.legs}L-T${p.d}@${p.sp}`);
 return`<div class="gr"><b class="tm">${label}</b>${stp('Legs',p.legs,0,2,8,v=>{p.legs=v;w();cb()},{list:[2,4,6,8]})}${stp('Dia mm',p.d,0,6,32,v=>{p.d=v;w();cb()},{list:DIA})}${stp('Spacing mm',p.sp,25,50,300,v=>{p.sp=v;w();cb()})}</div>`}

/* ---- exact diagrams ---- */
const dH=(x1,x2,y,t)=>`<g stroke="var(--mut)" stroke-width=".7"><line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/><line x1="${x1}" y1="${y-2}" x2="${x1}" y2="${y+2}"/><line x1="${x2}" y1="${y-2}" x2="${x2}" y2="${y+2}"/></g><text x="${(x1+x2)/2}" y="${y+8}" text-anchor="middle" font-size="7" fill="var(--tx)">${t}</text>`;
const dV=(x,y1,y2,t)=>`<g stroke="var(--mut)" stroke-width=".7"><line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}"/><line x1="${x-2}" y1="${y1}" x2="${x+2}" y2="${y1}"/><line x1="${x-2}" y1="${y2}" x2="${x+2}" y2="${y2}"/></g><text transform="translate(${x+8},${(y1+y2)/2}) rotate(90)" text-anchor="middle" font-size="7" fill="var(--tx)">${t}</text>`;
const tx=(x,y,t,o)=>`<text x="${x}" y="${y}" font-size="${o&&o.f||7}" fill="var(--tx)" ${o&&o.b?'font-weight="bold"':''} ${o&&o.a?`text-anchor="${o.a}"`:''}>${t}</text>`;
const ln=(x1,y1,x2,y2,c,w,d)=>`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-width="${w}" ${d?'stroke-dasharray="3 2"':''}/>`;

function footDiagram(f){const c=+S.fc,col=S.cols.find(x=>(x.key||x.id)===(f.lk||f.id)),sx=pTs(f.sx),sl=pTs(f.sl),tp=pTs(f.top);
 const sc=Math.min(140/f.pl,100/f.pb),ox=12+(140-f.pl*sc)/2,oy=24+(100-f.pb*sc)/2,fx=ox+(f.pl-f.L)/2*sc,fy=oy+(f.pb-f.B)/2*sc,fw=f.L*sc,fh=f.B*sc;
 let s=tx(12,11,'PLAN',{b:1})+`<rect x="${ox}" y="${oy}" width="${f.pl*sc}" height="${f.pb*sc}" fill="none" stroke="var(--mut)" stroke-dasharray="3 2"/><rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" fill="none" stroke="var(--tx)" stroke-width="1.2"/>`;
 const vb=(p,col_,d)=>{if(!p)return'';const n=Math.ceil((f.L-2*c)/p.sp)+1;let o='';for(let i=0;i<n;i++){const x=fx+(c+i*(f.L-2*c)/Math.max(n-1,1))*sc;o+=ln(x,fy+c*sc,x,fy+(f.B-c)*sc,col_,Math.max(.5,p.d*sc*.9),d)}return o};
 const hb=(p,col_,d)=>{if(!p)return'';const n=Math.ceil((f.B-2*c)/p.sp)+1;let o='';for(let i=0;i<n;i++){const y=fy+(c+i*(f.B-2*c)/Math.max(n-1,1))*sc;o+=ln(fx+c*sc,y,fx+(f.L-c)*sc,y,col_,Math.max(.5,p.d*sc*.9),d)}return o};
 s+=vb(sx,'var(--pri)')+hb(sl,'var(--ok)')+(tp?vb(tp,'#1e88e5',1)+hb(tp,'#1e88e5',1):'');
 if(col){const cw=col.b*sc,ch=col.D*sc,cx=f.ecc?fx+3:fx+(fw-cw)/2,cy=fy+(fh-ch)/2;s+=`<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" fill="var(--pc)" fill-opacity=".8" stroke="var(--tx)"/>`}
 s+=dH(fx,fx+fw,oy+f.pb*sc+8,f.L)+dV(ox+f.pl*sc+4,fy,fy+fh,f.B);
 /* section */
 const s2=Math.min(130/f.L,70/f.D),sx0=192+(130-f.L*s2)/2,top=72,fb_=top+f.D*s2;
 s+=tx(192,11,'SECTION',{b:1})+`<rect x="${sx0}" y="${top}" width="${f.L*s2}" height="${f.D*s2}" fill="none" stroke="var(--tx)" stroke-width="1.2"/>`;
 const cb2=(col?col.b:300)*s2,cx2=f.ecc?sx0+3:sx0+(f.L*s2-cb2)/2;s+=`<rect x="${cx2}" y="${top-34}" width="${cb2}" height="34" fill="var(--pc)" stroke="var(--tx)"/>`;
 if(sx){const n=Math.ceil((f.L-2*c)/sx.sp)+1;for(let i=0;i<n;i++){const x=sx0+(c+i*(f.L-2*c)/Math.max(n-1,1))*s2;s+=`<circle cx="${x.toFixed(1)}" cy="${(fb_-(c+sx.d/2)*s2).toFixed(1)}" r="${Math.max(1.4,sx.d/2*s2)}" fill="var(--pri)"/>`}}
 if(sl){const yy=fb_-(c+(sx?sx.d:0)+sl.d/2)*s2,w_=Math.max(1,sl.d*s2);s+=ln(sx0+c*s2,yy,sx0+(f.L-c)*s2,yy,'var(--ok)',w_);if(f.lb){const e=Math.min(+f.bl||300,f.D-2*c)*s2;s+=ln(sx0+c*s2,yy,sx0+c*s2,yy-e,'var(--ok)',w_)+ln(sx0+(f.L-c)*s2,yy,sx0+(f.L-c)*s2,yy-e,'var(--ok)',w_)}}
 if(tp){const yt=top+(c+tp.d/2)*s2,w2=Math.max(1,tp.d*s2);s+=ln(sx0+c*s2,yt,sx0+(f.L-c)*s2,yt,'#1e88e5',w2);if(f.lt){const e=Math.min(+f.bt||300,f.D-2*c)*s2;s+=ln(sx0+c*s2,yt,sx0+c*s2,yt+e,'#1e88e5',w2)+ln(sx0+(f.L-c)*s2,yt,sx0+(f.L-c)*s2,yt+e,'#1e88e5',w2)}}
 [cx2+2,cx2+cb2-2].forEach(x=>{s+=ln(x,top-34,x,fb_-c*s2,'var(--pri)',1.6);});
 s+=dH(sx0,sx0+f.L*s2,fb_+8,f.L)+dV(sx0+f.L*s2+4,top,fb_,'D '+f.D);
 s+=tx(12,182,`Bottom: ${f.sx||'-'} (short) · ${f.sl||'-'} (long)${tp?' · Top '+f.top:''}${f.lb?' · L-bend '+(f.bl||300)+' mm':''}${f.lt?' · top L-bend '+(f.bt||300)+' mm':''}`);
 return`<svg viewBox="0 0 340 190" class="dgs">${s}</svg>`}

function colPositions(c){const cv=+S.cc,g=pBars(c.bars).sort((a,b)=>b[1]-a[1]),dl=[];g.forEach(x=>{for(let i=0;i<x[0];i++)dl.push(x[1])});
 return{dl,N:dl.length,cv}}
function colDiagram(c){const{dl,N,cv}=colPositions(c),td=c.td,sc=Math.min(150/c.b,130/c.D),w=c.b*sc,h=c.D*sc,x0=12+(150-w)/2,y0=24+(130-h)/2;
 let s=tx(12,11,'SECTION',{b:1})+`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="none" stroke="var(--tx)" stroke-width="1.3"/>`+
 `<rect x="${x0+cv*sc}" y="${y0+cv*sc}" width="${Math.max(w-2*cv*sc,1)}" height="${Math.max(h-2*cv*sc,1)}" fill="none" stroke="var(--ok)" stroke-width="${Math.max(.8,td*sc)}"/>`;
 for(let i=1;i<=c.ol;i++){const yy=y0+cv*sc+(h-2*cv*sc)*i/(c.ol+1);s+=ln(x0+cv*sc,yy,x0+w-cv*sc,yy,'var(--ok)',.8,1)}
 if(N){const dm=dl[0],r0_=dm/2*sc,ins=(cv+td)*sc+r0_,px0=x0+ins,py0=y0+ins,px1=Math.max(x0+w-ins,px0),py1=Math.max(y0+h-ins,py0),pw=px1-px0,ph=py1-py0,seq=[];
  const m=Math.max(N-4,0),L=[pw,ph,pw,ph],sum_=L.reduce((a,b)=>a+b,0)||1,cnt=L.map(l=>Math.floor(m*l/sum_));let rem=m-cnt.reduce((a,b)=>a+b,0);
  const ord=L.map((l,i)=>[m*l/sum_-cnt[i],i]).sort((a,b)=>b[0]-a[0]);for(let k=0;rem>0;k++,rem--)cnt[ord[k%4][1]]++;
  if(N<4){for(let i=0;i<N;i++)seq.push([px0+pw*(i%2),py0+ph*(i>1?1:0)])}
  else{const cr=[[px0,py0],[px1,py0],[px1,py1],[px0,py1]];for(let sd=0;sd<4;sd++){seq.push(cr[sd]);const a=cr[sd],b=cr[(sd+1)%4];for(let j=1;j<=cnt[sd];j++){const t=j/(cnt[sd]+1);seq.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}}
  const cornerIdx=[],seqIdx=seq.map((_,i)=>i);if(N>=4){let p=0;for(let sd=0;sd<4;sd++){cornerIdx.push(p);p+=1+cnt[sd]}}
  const order=[...cornerIdx,...seqIdx.filter(i=>!cornerIdx.includes(i))],dia={};order.forEach((idx,k)=>dia[idx]=dl[k]);
  seq.forEach((p,i)=>{const d=dia[i]||dm,col_=c.stg?(i%2?'var(--ok)':'var(--pri)'):'var(--pri)';s+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${Math.max(1.6,d/2*sc).toFixed(1)}" fill="${col_}" stroke="var(--bg)" stroke-width=".4"/>`})}
 s+=dH(x0,x0+w,y0+h+8,r0(c.b))+dV(x0+w+4,y0,y0+h,r0(c.D));
 /* elevation */
 const g=pBars(c.bars).sort((a,b)=>b[1]-a[1]),dmax=g[0]?g[0][1]:16,Hm=c.H*1000,so=c.stg?(+c.so||1000):0,jt=c.jt||'foot',cpl=jt==='cpl'||(jt==='foot'&&c.tj==='cpl'),
  lap=cpl?0:S.lap*dmax,emb=jt==='foot'?Math.max(c.Df-100,0):0,z1=Math.max(c.b,c.D,Hm/6,450),
  s2=Math.min(150/(Hm+lap+so+emb+150),.06),ex=206,yBase=26+(Hm+lap+so)*s2,yTopCol=yBase-Hm*s2;
 s+=tx(196,11,'ELEVATION',{b:1})+`<rect x="${ex}" y="${yTopCol}" width="40" height="${Hm*s2}" fill="none" stroke="var(--tx)" stroke-width="1.2"/>`+
  (jt==='foot'?`<rect x="${ex-18}" y="${yBase}" width="76" height="${Math.max(c.Df*s2,6)}" fill="var(--pc)" stroke="var(--tx)"/>`:`<rect x="${ex-18}" y="${yBase}" width="76" height="5" fill="var(--pc)" stroke="var(--tx)"/>`+tx(ex-16,yBase+14,'floor slab',{f:6.5}));
 const xs=[ex+13,ex+27],bot=yBase+emb*s2,fbw=Math.max(+S.fb*s2,5);
 xs.forEach((x,i)=>{const long=c.stg&&i===1,top=yBase-(Hm+lap)*s2-(long?so*s2:0),col_=c.stg?(long?'var(--ok)':'var(--pri)'):'var(--pri)';
  s+=ln(x,top,x,bot,col_,1.8);if(jt==='foot')s+=ln(x,bot,x+(i?fbw:-fbw),bot,col_,1.8);
  if(cpl)s+=`<rect x="${x-3.5}" y="${top-6}" width="7" height="9" fill="var(--bg)" stroke="${col_}" stroke-width="1.3"/>`});
 const tick=(a,b,sp)=>{let o='';for(let y=a;y<=b;y+=sp)o+=ln(ex+3,yBase-y*s2,ex+37,yBase-y*s2,'var(--ok)',.5);return o};
 s+=tick(0,z1,c.m1)+tick(z1+c.m2,Math.max(Hm-z1,0),c.m2)+tick(Math.max(Hm-z1,z1),Hm,c.m1);
 s+=dV(ex+62,yTopCol,yBase,'H '+c.H+' m')+tx(ex-4,yBase-(Hm+lap+so)*s2-10,(cpl?'coupler joint':`lap ${r0(lap)}`)+(so?` · stagger +${so}`:''),{f:6.5})+(jt==='foot'?tx(ex+4,yBase+Math.max(c.Df*s2,6)+9,`foot ${S.fb}`,{f:6.5}):'');
 const base=Hm+(jt==='foot'?emb+(+S.fb):0)+lap;
 s+=tx(12,182,`${c.bars}`,{b:1})+tx(12,192,c.stg?`Staggered: bars ${r0(base)} mm and ${r0(base+so)} mm (adjacent bars alternate)`:`Bar length ${r0(base)} mm (all bars equal)`)+
  tx(12,202,`Start: ${jt==='foot'?'on footing (starter bars, Df '+c.Df+')':'above slab (no footing)'} · Top joint: ${cpl?'coupler':'lap '+r0(lap)+' mm'}`)+tx(12,212,`Links: Z1 T${c.td}@${c.m1} (ends ${r0(z1)} mm) · Z2 @${c.m2}`);
 return`<svg viewBox="0 0 340 218" class="dgs">${s}</svg>`}

function cantDiagram(b){const{L,anc,tie,top,bot}=cantInfo(b),p=pSt(b.sl),x0=110,x1=310,y0=40,y1=100,sc=(x1-x0)/L,back=Math.max(x0-Math.min(anc*sc,95),12),
 line=(pts,c,w,d)=>`<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="${w}"${d?' stroke-dasharray="4 3"':''}/>`,lbl=o=>Object.entries(o).map(([d,n])=>n+'-T'+d).join(' + ')||'-';
 let s=tx(12,12,'CANTILEVER ELEVATION',{b:1})+`<rect x="${x0-40}" y="${y0-14}" width="40" height="${y1-y0+40}" fill="var(--pc)" stroke="var(--tx)"/><rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" fill="none" stroke="var(--tx)" stroke-width="1.2"/>`;
 if(p)for(let x=0;x<=L;x+=p.sp)s+=ln(x0+x*sc,y0+2,x0+x*sc,y1-2,'var(--ok)',.6);
 s+=line(`${tie?'':back+','+(y0+32)+' '}${back},${y0+7} ${x1-5},${y0+7} ${x1-5},${y0+32}`,'var(--pri)',2.4)+line(`${x0-34},${y1-7} ${x1-6},${y1-7}`,'#1e88e5',1.8);
 s+=dH(x0,x1,y1+32,'projection '+r0(L))+dH(back,x0,y1+46,(tie?'into tie-back ':'into support ')+r0(anc))+tx(x1-8,y0+44,'150 bend',{f:7,a:'end'})+tx(12,172,`Top (red): ${lbl(top)}  ·  Bottom (blue): ${lbl(bot)}  ·  Stirrups: ${b.sl||'-'}`,{f:7.5});
 return`<svg viewBox="0 0 340 180" class="dgs">${s}</svg>`}
function beamDiagram(b){if(b.cant)return cantDiagram(b);const bc=+S.bc,st=pSt(b.sm)||{d:8},sc=Math.min(96/b.b,110/b.d),w=b.b*sc,h=b.d*sc,x0=12+(96-w)/2,y0=24+(110-h)/2;
 let s=tx(12,11,'SECTION (mid)',{b:1})+`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="none" stroke="var(--tx)" stroke-width="1.3"/><rect x="${x0+bc*sc}" y="${y0+bc*sc}" width="${Math.max(w-2*bc*sc,1)}" height="${Math.max(h-2*bc*sc,1)}" fill="none" stroke="var(--ok)" stroke-width="${Math.max(.8,st.d*sc)}"/>`;
 const place=(str,top)=>{const dl=[];pBars(str).sort((a,b)=>b[1]-a[1]).forEach(g=>{for(let i=0;i<g[0];i++)dl.push(g[1])});const clear=b.b-2*bc-2*st.d;let idx=0,row=0;
  while(idx<dl.length){const d=dl[idx],cap=Math.max(2,Math.floor((clear+25)/(d+25))),take=Math.min(cap,dl.length-idx),yc=top?y0+(bc+st.d+d/2+row*(d+25))*sc:y0+h-(bc+st.d+d/2+row*(d+25))*sc;
   for(let j=0;j<take;j++){const xc=take===1?x0+w/2:x0+(bc+st.d+d/2)*sc+j*((clear-d)*sc)/(take-1);s+=`<circle cx="${xc.toFixed(1)}" cy="${yc.toFixed(1)}" r="${Math.max(1.7,dl[idx+j]/2*sc).toFixed(1)}" fill="var(--pri)"/>`}
   idx+=take;row++}};
 place(b.bm,false);place(b.tm,true);s+=dH(x0,x0+w,y0+h+8,b.b)+dV(x0+w+4,y0,y0+h,b.d);
 /* elevation */
 const Lm=b.L*1000,sl=200/Lm,ex=128,ey=34,eh=Math.max(34,Math.min(60,b.d*sl)),yb=ey+eh;
 s+=tx(128,11,'ELEVATION',{b:1})+`<rect x="${ex}" y="${ey}" width="200" height="${eh}" fill="none" stroke="var(--tx)" stroke-width="1.2"/>`;
 const zone=(str,a,z)=>{const p=pSt(str);if(!p)return'';let o='';for(let x=a;x<=a+z+1;x+=p.sp)o+=ln(ex+x*sl,ey+1,ex+x*sl,yb-1,'var(--ok)',.4);return o};
 const bi=beamInfo(b),zz=bi.z;s+=zone(b.sl,0,zz)+zone(b.sm,zz,Lm-2*zz)+zone(b.sr,Lm-zz,zz);
 [[ex,1,bi.endL],[ex+200,-1,bi.endR]].forEach(([x,dir,end])=>{if(end)s+=ln(x,ey+3,x,ey+13,'var(--pri)',2)+ln(x,yb-3,x,yb-13,'var(--pri)',2);s+=tx(x+dir*2,ey-4,end?'End':'Continuous',{f:6.5,a:dir>0?'start':'end'})});
 let lb=0,lt=0;beamItems(b).filter(i=>/^(Bottom|Top)/.test(i.k)).forEach(i=>{const bot=i.k.startsWith('Bottom'),y=bot?yb-3-(lb++)*4.5:ey+3+(lt++)*4.5;
  let a=0,z=Lm;if(/left/.test(i.k))z=Lm/(beamInfo(b).endL?4:3);else if(/right/.test(i.k))a=Lm-Lm/(beamInfo(b).endR?4:3);else if(/mid/.test(i.k)){a=bot?Math.min(300,Lm/2):Lm*.3;z=Lm-a}
  s+=ln(ex+a*sl,y,ex+z*sl,y,'var(--pri)',Math.max(1,i.d*sl*1.4))+tx(ex+a*sl+2,y-1.5,`${i.n}T${i.d}`,{f:5.5})});
 s+=dH(ex,ex+200,yb+8,'L = '+r0(Lm)+' mm')+tx(ex,yb+26,`Stirrups: ${b.sl||'-'} | ${b.sm||'-'} | ${b.sr||'-'}`,{f:6.5})+tx(ex,yb+35,`Top (mid): ${b.tm||'-'}  ·  Bottom (mid): ${b.bm||'-'}`,{f:6.5});
 return`<svg viewBox="0 0 340 ${Math.max(150,yb+42)}" class="dgs">${s}</svg>`}

function slabDiagram(r){const P=T[r.id],Ll=r.Ll*1000,Ls=r.Ls*1000,sc=Math.min(290/Ll,100/Ls),w=Ll*sc,h=Ls*sc,x0=(340-w)/2-8,y0=22,c=+S.sc;
 let s=tx(12,11,'SLAB PLAN',{b:1})+`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="none" stroke="var(--tx)" stroke-width="1.2"/>`;
 const na=Math.ceil((Ll-2*c)/P.a[1])+1,nb=Math.ceil((Ls-2*c)/P.b[1])+1;
 for(let i=0;i<na;i++){const x=x0+(c+i*(Ll-2*c)/Math.max(na-1,1))*sc;s+=ln(x,y0+c*sc,x,y0+h-c*sc,'var(--pri)',Math.max(.5,P.a[0]*sc),P.a[2]&&i%2&&P.a[1]*sc>5)}
 for(let i=0;i<nb;i++){const y=y0+(c+i*(Ls-2*c)/Math.max(nb-1,1))*sc;s+=ln(x0+c*sc,y,x0+w-c*sc,y,'var(--ok)',Math.max(.5,P.b[0]*sc),P.b[2]&&i%2&&P.b[1]*sc>5)}
 s+=dH(x0,x0+w,y0+h+8,r0(Ll))+dV(x0+w+4,y0,y0+h,r0(Ls))+tx(12,y0+h+30,`Short-span bars T${P.a[0]}@${P.a[1]}${P.a[2]?' alt. bent (dashed)':''} (red) · long-span T${P.b[0]}@${P.b[1]}${P.b[2]?' alt. bent':''} (green) · ${na}+${nb} bars`,{f:6.5});
 return`<svg viewBox="0 0 340 ${y0+h+38}" class="dgs">${s}</svg>`}

function stairDiagram(s){if(s.f)return drgDiagram(s);const g=stairGeo(s),c=+S.sc,Ll=s.Ll*1000,wv=g.going>0?s.wt*g.Li/g.going:s.wt,db=pTs(s.db),ts=s.top?pTs(s.ts):null,mb=pTs(s.mb),
 Xt=Ll*2+g.going,sc=Math.min(300/Xt,110/(g.rise+wv)),x0=18,yb=26+g.rise*sc,X=x=>x0+x*sc,Y=y=>yb-y*sc,xe=2*Ll+g.going;
 let pts=[[0,0],[Ll,0]];for(let i=1;i<=g.nr;i++){const x=Ll+(i-1)*s.Tr;pts.push([x,(i-1)*g.R],[x,i*g.R]);if(i<g.nr)pts.push([x+s.Tr,i*g.R])}pts.push([xe,g.rise]);
 const P=a=>a.map(q=>X(q[0]).toFixed(1)+','+Y(q[1]).toFixed(1)).join(' ');
 let o=tx(12,11,'STAIR ELEVATION (one flight)',{b:1})+`<polyline points="${P(pts)}" fill="none" stroke="var(--tx)" stroke-width="1.2"/>`+
 `<polyline points="${P([[0,0],[0,-wv],[Ll,-wv],[Ll+g.going,g.rise-wv],[xe,g.rise-wv],[xe,g.rise]])}" fill="none" stroke="var(--tx)" stroke-width="1.2"/>`;
 const yo=-wv+c;o+=`<polyline points="${P([[Ll-s.anc,yo],[Ll,yo],[Ll+g.going,g.rise+yo],[Ll+g.going+s.anc,g.rise+yo]])}" fill="none" stroke="var(--pri)" stroke-width="2"/>`;
 o+=ln(X(0+c),Y(yo),X(Ll-s.anc),Y(yo),'var(--pri)',1.4);o+=ln(X(Ll+g.going+s.anc),Y(g.rise+yo),X(xe-c),Y(g.rise+yo),'var(--pri)',1.4);
 if(db){const n=Math.ceil(g.Li/db.sp)+1;for(let i=0;i<n;i++){const t=i/Math.max(n-1,1);o+=`<circle cx="${X(Ll+g.going*t).toFixed(1)}" cy="${(Y(g.rise*t+yo)-2.2).toFixed(1)}" r="${Math.max(1.3,db.d/2*sc).toFixed(1)}" fill="var(--ok)"/>`}}
 if(ts){o+=`<polyline points="${P([[Ll-s.anc,-c],[Ll,-c],[Ll+g.going/4,g.rise/4-c]])}" fill="none" stroke="#1e88e5" stroke-width="1.4" stroke-dasharray="3 2"/><polyline points="${P([[Ll+g.going*.75,g.rise*.75-c],[Ll+g.going,g.rise-c],[Ll+g.going+s.anc,g.rise-c]])}" fill="none" stroke="#1e88e5" stroke-width="1.4" stroke-dasharray="3 2"/>`}
 o+=dH(X(Ll),X(Ll+g.going),Y(-wv)+10,'going '+r0(g.going))+dH(X(0),X(Ll),Y(-wv)+10,r0(Ll))+dV(X(xe)+4,Y(g.rise),Y(0),'rise '+r0(g.rise));
 o+=tx(12,Y(-wv)+30,`${g.nr} risers × ${g.R.toFixed(0)} mm · treads ${s.Tr} · inclined ${r0(g.Li)} mm · waist ${s.wt}`,{f:6.5})+tx(12,Y(-wv)+39,`Main ${s.mb||'-'} (red) · distribution ${s.db||'-'} (green)${ts?' · top '+s.ts+' (blue)':''}`,{f:6.5});
 return`<svg viewBox="0 0 340 ${Math.ceil(Y(-wv)+46)}" class="dgs">${o}</svg>`}

function chajjaDiagram(c){const cv=+S.sc,mb=pTs(c.mb),db=pTs(c.db),ub=c.up?pTs(c.ub):null,Lm=c.Lc*1000,Pm=c.P*1000;
 const sp=Math.min(140/Lm,80/Pm),px=12+(140-Lm*sp)/2,py=36,pw=Lm*sp,ph=Pm*sp;
 let s=tx(12,11,'PLAN',{b:1})+`<rect x="${px}" y="${py-9}" width="${pw}" height="9" fill="var(--pc)" stroke="var(--tx)"/>`+tx(px+2,py-2,'wall / slab',{f:5.5})+`<rect x="${px}" y="${py}" width="${pw}" height="${ph}" fill="none" stroke="var(--tx)" stroke-width="1.2"/>`;
 if(db){const n=Math.ceil((Pm-2*cv)/db.sp)+1;for(let i=0;i<n;i++){const y=py+(cv+i*(Pm-2*cv)/Math.max(n-1,1))*sp;s+=ln(px+cv*sp,y,px+pw-cv*sp,y,'var(--ok)',Math.max(.5,db.d*sp*.9))}}
 if(mb){const n=Math.ceil((Lm-2*cv)/mb.sp)+1;for(let i=0;i<n;i++){const x=px+(cv+i*(Lm-2*cv)/Math.max(n-1,1))*sp;s+=ln(x,py-9,x,py+ph-cv*sp,'var(--pri)',Math.max(.6,mb.d*sp*.9))}}
 if(c.bb){const bm=pTs(c.bm);if(bm){const n=Math.ceil((Lm-2*cv)/bm.sp)+1;for(let i=0;i<n;i++){const x=px+(cv+i*(Lm-2*cv)/Math.max(n-1,1))*sp+1.5;s+=ln(x,py,x,py+ph-cv*sp,'#1e88e5',Math.max(.5,bm.d*sp*.8),1)}}}
 s+=dH(px,px+pw,py+ph+8,r0(Lm))+dV(px+pw+4,py,py+ph,r0(Pm));
 const X=c.anc+Pm,hu=c.up?c.hu:0,ss=Math.min(150/X,80/(c.t1+hu+80)),sx=186,sy=30+(hu+10)*ss,Xs=v=>sx+v*ss,Ys=v=>sy-v*ss,xr=c.anc,P_=a=>a.map(q=>Xs(q[0]).toFixed(1)+','+Ys(q[1]).toFixed(1)).join(' ');
 s+=tx(186,11,'SECTION',{b:1})+`<rect x="${Xs(0)}" y="${Ys(60)}" width="${c.anc*ss}" height="${(c.t1+110)*ss}" fill="var(--pc)" fill-opacity=".6" stroke="var(--mut)" stroke-dasharray="3 2"/>`+tx(Xs(2),Ys(60)-3,'support',{f:6});
 s+=`<polygon points="${P_([[xr,0],[xr+Pm,0],[xr+Pm,-c.t2],[xr,-c.t1]])}" fill="none" stroke="var(--tx)" stroke-width="1.3"/>`;
 if(c.up)s+=`<rect x="${Xs(xr+Pm-c.tu)}" y="${Ys(c.hu)}" width="${c.tu*ss}" height="${c.hu*ss}" fill="none" stroke="var(--tx)" stroke-width="1.3"/>`;
 const E=c.tb?(+c.tbl||50):0,md=mb?mb.d:8;
 s+=`<polyline points="${P_([[0,-cv-md/2],[xr+Pm-cv,-cv-md/2],...(E?[[xr+Pm-cv,-cv-md/2-E]]:[])])}" fill="none" stroke="var(--pri)" stroke-width="${Math.max(1.6,md*ss*1.2)}"/>`;
 if(db){const n=Math.ceil((Pm-2*cv)/db.sp)+1;for(let i=0;i<n;i++){const x=xr+cv+i*(Pm-2*cv)/Math.max(n-1,1);s+=`<circle cx="${Xs(x).toFixed(1)}" cy="${Ys(-cv-md-db.d/2).toFixed(1)}" r="${Math.max(1.3,db.d/2*ss)}" fill="var(--ok)"/>`}}
 if(c.bb){const bm=pTs(c.bm),bd=pTs(c.bdd);if(bm){const y0=-c.t1+cv+bm.d/2,y1=-c.t2+cv+bm.d/2;s+=`<polyline points="${P_([[0,y0],[xr,y0],[xr+Pm-cv,y1]])}" fill="none" stroke="#1e88e5" stroke-width="${Math.max(1.6,bm.d*ss*1.2)}"/>`;
  if(bd){const n=Math.ceil((Pm-2*cv)/bd.sp)+1;for(let i=0;i<n;i++){const x=xr+cv+i*(Pm-2*cv)/Math.max(n-1,1),t=(x-xr)/Pm,yy=-c.t1+(c.t1-c.t2)*t+cv+bm.d+bd.d/2;s+=`<circle cx="${Xs(x).toFixed(1)}" cy="${Ys(yy).toFixed(1)}" r="${Math.max(1.3,bd.d/2*ss)}" fill="#1e88e5"/>`}}}}
 if(ub){const xx=xr+Pm-c.tu/2;s+=`<polyline points="${P_([[xx,c.hu-cv],[xx,-c.t2+cv],[xx-150,-c.t2+cv]])}" fill="none" stroke="var(--pri)" stroke-width="1.6"/>`}
 s+=dH(Xs(xr),Xs(xr+Pm),Ys(-c.t1)+10,'P '+r0(Pm))+dH(Xs(0),Xs(xr),Ys(-c.t1)+10,'anchor '+c.anc)+tx(Xs(xr+Pm)-30,Ys(-c.t2)+22,`t ${c.t1}→${c.t2}`,{f:6.5});
 s+=tx(12,150,`TOP: main ${c.mb||'-'} (red)${c.tb?' tip bend '+(c.tbl||50)+' mm':''} + distribution ${c.db||'-'} (green)`,{f:6.5})+tx(12,159,c.bb?`BOTTOM: main ${c.bm||'-'} + distribution ${c.bdd||'-'} (blue)`:'BOTTOM: none',{f:6.5})+(c.up?tx(12,168,`Upstand ${c.hu}×${c.tu}`,{f:6.5}):'');
 return`<svg viewBox="0 0 340 174" class="dgs">${s}</svg>`}

/* ---- cards ---- */
const G=(...a)=>`<div class="gx">${a.join('')}</div>`;
function footCard(f,i){const cb=()=>chg('f',i);
 return`<div class="card"><div class="hd"><div style="flex:1">${nameIn(f.id,v=>{f.id=v;chg('f',i)})}<div class="sub">Footing${f.ecc?' · eccentric':''}</div></div><div class="w"><span id="fw${i}"></span> <button class="x" onclick="delF(${i})">✕</button></div></div><div id="fdg${i}"></div>
 ${G(stp('Length mm',f.L,50,300,12000,v=>{f.L=v;cb()}),stp('Width mm',f.B,50,300,12000,v=>{f.B=v;cb()}),stp('Depth mm',f.D,50,150,3000,v=>{f.D=v;cb()}),stp('Nos',f.n,1,0,50,v=>{f.n=v;cb()}))}
 ${spEd('Bottom – short span',()=>f.sx,v=>f.sx=v,cb)}${spEd('Bottom – long span',()=>f.sl,v=>f.sl=v,cb)}
 ${tog('L-bend: bottom bars bent up at both ends',f.lb,v=>{f.lb=v;save();render()})}${f.lb?G(stp('Bend-up length mm',f.bl||300,25,100,Math.max(f.D-2*50,200),v=>{f.bl=v;cb()})):''}
 ${f.top?tog('L-bend: top bars bent down at both ends',f.lt,v=>{f.lt=v;save();render()}):''}${f.top&&f.lt?G(stp('Top bend-down length mm',f.bt||300,25,100,Math.max(f.D-2*50,200),v=>{f.bt=v;cb()})):''}
 ${f.top?spEd('Top extra',()=>f.top,v=>f.top=v,cb,()=>{f.top='';save();render()}):`<button class="s" onclick="HX[${act(()=>{f.top='T10@200';save();render()})}]()">+ add top steel</button>`}
 <div class="d" id="fd${i}"></div>
 <details><summary>PCC size</summary>${G(stp('PCC length',f.pl,50,300,15000,v=>{f.pl=v;cb()}),stp('PCC width',f.pb,50,300,15000,v=>{f.pb=v;cb()}))}</details></div>`}
function colCard(c,i){const cb=()=>chg('c',i);
 return`<div class="card"><div class="hd"><div style="flex:1">${nameIn(c.id,v=>{c.id=v;chg('c',i)})}<div class="sub">Column / wall</div></div><div class="w"><span id="cw${i}"></span> <button class="x" onclick="delC(${i})">✕</button></div></div><div id="cdg${i}"></div>
 ${G(stp('Width b mm',c.b,25,150,3000,v=>{c.b=v;cb()}),stp('Depth D mm',c.D,25,150,3000,v=>{c.D=v;cb()}),stp('Height m',c.H,.1,.5,30,v=>{c.H=v;cb()}),stp('Nos',c.n,1,0,50,v=>{c.n=v;cb()}),(c.jt||'foot')==='foot'?stp('Footing depth mm',c.Df,50,100,3000,v=>{c.Df=v;cb()}):'')}
 <label>Column start / joint type</label>${seg([['foot','On footing'],['lap','Lap length'],['cpl','Coupler']],c.jt||'foot',v=>{c.jt=v;save();render()})}${(c.jt||'foot')==='foot'?tog('Top joint: coupler (off = lap length)',c.tj==='cpl',v=>{c.tj=v?'cpl':'lap';cb()}):''}
 <label>Main bars</label>${grp('cg'+i,()=>c.bars,v=>c.bars=v,cb)}
 <div class="stag">${tog('Staggered bars – adjacent bars different length (e.g. 3 m / 4 m)',c.stg,v=>{c.stg=v;cb()})}${stp('Stagger offset mm',c.so||1000,100,0,4000,v=>{c.so=v;cb()})}</div>
 <div class="d" id="cd${i}"></div>
 <details><summary>Links / ties</summary>${G(stp('Main link Z1 sp',c.m1,25,50,300,v=>{c.m1=v;cb()}),stp('Main link Z2 sp',c.m2,25,50,300,v=>{c.m2=v;cb()}),stp('Other links Z1 sp',c.o1,25,50,300,v=>{c.o1=v;cb()}),stp('Other links Z2 sp',c.o2,25,50,300,v=>{c.o2=v;cb()}),stp('Other links nos',c.ol,1,0,10,v=>{c.ol=v;cb()}),stp('Tie dia',c.td,0,6,16,v=>{c.td=v;cb()},{list:DIA}))}</details></div>`}
function beamCard(b,i){const cb=()=>chg('b',i);
 return`<div class="card"><div class="hd"><div style="flex:1">${nameIn(b.id,v=>{b.id=v;chg('b',i)})}<div class="sub">${b.cant?'Cantilever beam':'Beam'}${b.fnd?' · foundation':''} <span class="est">${b.est?'length ≈ est.':''}</span></div></div><div class="w"><span id="bw${i}"></span> <button class="x" onclick="delB(${i})">✕</button></div></div><div id="bdg${i}"></div>
 ${G(stp('Length m',b.L,.05,.3,40,v=>{b.L=v;b.est=false;cb()}),stp('Nos',b.n,1,0,20,v=>{b.n=v;cb()}),stp('Width b mm',b.b,25,100,1500,v=>{b.b=v;cb()}),stp('Depth D mm',b.d,25,150,2000,v=>{b.d=v;cb()}))}
 ${beamSupports(b)}<div class="d" id="bd${i}"></div>
 <details ontoggle="lazyB(this,${i})"><summary>Edit bars &amp; stirrups</summary><div class="ed"></div></details></div>`}
function lazyB(el,i){if(!el.open||el.dataset.b)return;el.dataset.b=1;const b=S.beams[i],cb=()=>chg('b',i);let h='';
 [['Bottom',['bl','bm','br']],['Top',['tl','tm','tr']]].forEach(([t,ks])=>ks.forEach((k,j)=>{h+=`<label><b>${t} – ${['left','mid span','right'][j]}</b></label>`+grp(`bg${i}_${k}`,()=>b[k],v=>b[k]=v,cb)}));
 h+=`<label><b>Side bars (mid-depth)</b></label>`+grp(`bg${i}_sb`,()=>b.sb||'',v=>b.sb=v,cb);
 [['Stirrup – left','sl'],['Stirrup – mid','sm'],['Stirrup – right','sr']].forEach(([t,k])=>h+=stEd(t,()=>b[k],v=>b[k]=v,cb));
 el.querySelector('.ed').innerHTML=h}
function slabCard(r,i){const cb=()=>chg('s',i);
 return`<div class="card"><div class="hd"><div style="flex:1">${nameIn(r.nm,v=>{r.nm=v;chg('s',i)})}<div class="sub">${r.id} · ${T[r.id].t} mm</div></div><div class="w"><span id="sw${i}"></span> <button class="x" onclick="delS(${i})">✕</button></div></div><div id="sdg${i}"></div>
 ${G(stp('Short span m',r.Ls,.05,.2,30,v=>{r.Ls=v;cb()}),stp('Long span m',r.Ll,.05,.2,40,v=>{r.Ll=v;cb()}),stp('Nos',r.n,1,0,50,v=>{r.n=v;cb()}))}<div class="d" id="sd${i}"></div></div>`}


/* Animated section cut + top view */
function stairAnim(q){const f=!!q.f,g=f?null:stairGeo(q),d=f?flDef(q):null,at=re=>{const j=d.findIndex(x=>re.test(x[0]));return j<0?null:q.bars[j]};
 const W=f?q.W:q.W*1000,A=f?q.A:(q.nl>0&&!q.bm?q.Ll*1000:0),B=f?q.b:q.bm?(q.nl?q.Ll*1000:0):A,G=f?q.G:g.going,H=f?q.H||q.D:g.rise,L=A+G+B||1;
 const main=pTs(f?q.bars[0]:q.mb),dist=pTs(f?at(/Distribution/)||at(/cross/i):q.db),top=pTs(f?at(/Top|top|extra/):q.top?q.ts:''),land=pTs(f?at(/cross/i):q.ld||q.db),two=f||q.lt;
 const k=Math.min(290/L,110/Math.max(H,1)),x=v=>25+v*k,y=v=>145-v*k,x0=x(0),xa=x(A),xg=x(A+G),xe=x(L),ya=y(0),yb=y(H);
 const ln=(pts,c,t,w=2)=>`<path class="bar" pathLength="1" d="M${pts.map(a=>a.map(n=>n.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width="${w}" style="animation-delay:${t.toFixed(2)}s"/>`;
 const dot=(cx,cy,c,t)=>`<circle class="pop" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="2" fill="${c}" style="animation-delay:${t.toFixed(2)}s"/>`;
 const lbl=(t,n,c,str)=>str?tx(12+n*82,t,'■ '+c[1]+' '+str.d+'@'+str.sp,{f:7}).replace('<text',`<text style="fill:${c[0]}"`):'';
 const prof=[[x0,ya],[xa,ya],[xg,yb],[xe,yb]],off=o=>prof.map(a=>[a[0],a[1]+o]);
 let s=tx(10,12,'SECTION CUT',{b:1})+ln(off(0),'var(--mut)',0,1)+ln(off(16),'var(--mut)',0,1);
 if(main){const m=off(12);if(!f&&q.bm)m.splice(0,1,[x0-9,ya+28],[x0-9,ya+12],m[0]),m.push([xe+9,yb+12],[xe+9,yb+28]);s+=ln(m,'var(--pri)',.6,2.5)}
 const along=(a,b,n,dy,c,t)=>{for(let j=0;j<n;j++){const u=(j+.5)/n;s+=dot(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u+dy,c,t+u*.7)}},num=(len,p)=>Math.max(2,Math.min(14,Math.round(len/p.sp)));
 if(dist&&G)along(prof[1],prof[2],num(Math.hypot(G,H),dist),9,'var(--ok)',1.8);
 if(land){[[0,1,A],[2,3,B]].forEach(([i,j,len])=>{if(!len)return;along(prof[i],prof[j],num(len,land),9,'var(--ok)',2.6);if(two)along(prof[i],prof[j],num(len,land),4,'#fb8c00',4.4)})}
 if(top){s+=ln([[x0,ya+4],[xa,ya+4],[xa+(xg-xa)*.3,ya+(yb-ya)*.3+4]],'#1e88e5',3.5)+ln([[xa+(xg-xa)*.7,ya+(yb-ya)*.7+4],[xg,yb+4],[xe,yb+4]],'#1e88e5',3.5)}
 if(!f&&q.bm)[[x0-14,ya,'beam'],[xe,yb,'landing beam']].forEach(([bx,by,t])=>{s+=`<rect x="${bx}" y="${by}" width="14" height="28" fill="none" stroke="var(--tx)"/>`+tx(Math.min(bx-4,285),by+38,t,{f:7})});
 /* plan */
 const kp=Math.min(290/L,120/W),X=v=>25+v*kp,Y=v=>200+v*kp,hW=W*kp;
 s+=tx(10,188,'TOP VIEW',{b:1})+`<rect x="${X(0)}" y="200" width="${L*kp}" height="${hW}" fill="none" stroke="var(--tx)"/>`;
 if(G){const n=Math.max(2,Math.round(G/(f?250:q.Tr)));for(let j=0;j<=n;j++)s+=`<line x1="${X(A+G*j/n)}" x2="${X(A+G*j/n)}" y1="200" y2="${200+hW}" stroke="var(--bd)"/>`}
 if(main){const n=Math.min(30,Math.ceil(W/main.sp)+1);for(let j=0;j<n;j++){const v=Y(30+(W-60)*j/(n-1||1));s+=ln([[X(0)+2,v],[X(L)-2,v]],'var(--pri)',.6+j*.05,1.2)}}
 const cross=(from,len,p,c,t,shift)=>{if(!p||!len)return;const n=Math.min(36,Math.max(2,Math.ceil(len/p.sp)));for(let j=0;j<n;j++){const v=X(from+len*(j+.5)/n)+shift;s+=ln([[v,202],[v,198+hW]],c,t+j*.05,1.2)}};
 cross(A,G,dist,'var(--ok)',1.8,0);cross(0,A,land,'var(--ok)',2.6,0);cross(A+G,B,land,'var(--ok)',2.6,0);
 if(top){[[0,A+G*.3],[A+G*.7,G*.3+B]].forEach(([from,len])=>{for(let j=1;j<5;j++){const v=Y(W*j/5);s+=ln([[X(from),v],[X(from+len),v]],'#1e88e5',3.5,1.4)}})}
 if(two){cross(0,A,land,'#fb8c00',4.4,2.5);cross(A+G,B,land,'#fb8c00',4.4,2.5)}
 const yl=215+hW;s+=lbl(yl,0,['var(--pri)','main T'],main)+lbl(yl,1,['var(--ok)','cross T'],land||dist)+lbl(yl,2,['#1e88e5','top T'],top)+(two?lbl(yl,3,['#fb8c00','land top T'],land):'');
 return`<svg viewBox="0 0 340 ${Math.ceil(yl+8)}" class="dgs">${s}</svg>`}
function replay(b){const v=b.previousElementSibling;v.innerHTML=v.innerHTML}


/* Stair types: straight, dog-legged, quarter turn, open well, spiral */
const TY={st:['Straight',{bm:true,fn:1,nl:0}],dg:['Dog-legged',{bm:true,fn:2,nl:1}],qt:['Quarter turn (L)',{bm:true,fn:2,nl:1}],ow:['Open well',{bm:true,fn:3,nl:2}],sp:['Spiral',{ty:'sp'}]};
function typeSeg(q){return'<div class="seg" style="flex-wrap:wrap">'+Object.entries(TY).map(([k,[nm,set]])=>{const h=HX.length;HX.push(()=>{Object.assign(q,set,{ty:k,est:false});if(k==='qt'||k==='ow')q.Ll=q.Wl=q.W;if(k==='dg')q.Wl=+(q.W*2+.1).toFixed(2);if(k==='sp')Object.assign(q,{Dc:q.Dc||300,rot:q.rot||360,cn:q.cn||3,md:q.md||10,cbn:q.cbn||6,cbd:q.cbd||12,tie:q.tie||'T8@150'});save();render()});
 return`<button class="${q.ty===k?'on':''}" style="flex:1 1 30%" onclick="HX[${h}]()">${nm}</button>`}).join('')+'</div>'}
const comfort=g=>{const v=2*g.R+g.T;return`Riser ${r0(g.R)} · Tread ${r0(g.T)} · 2R+T = ${r0(v)} ${g.R>=150&&g.R<=190&&g.T>=250&&v>=550&&v<=650?'✓ comfortable':'⚠ check (riser 150–190, tread ≥250, 2R+T 550–650)'}`};
function typeView(q){const g=stairGeo(q),k=q.ty||'dg',nt=Math.max(1,g.nr-1);
 let o=tx(10,12,'TREAD & RISER',{b:1}),x=40,y=130,w=Math.min(34,240/nt),h=Math.min(20,90/g.nr),d=`M10 ${y}H${x}`;
 for(let i=0;i<g.nr;i++){d+=`V${y-h*(i+1)}`;if(i<nt)d+=`H${x+w*(i+1)}`}
 o+=`<path d="${d}h20" fill="none" stroke="var(--tx)" stroke-width="1.4"/>`+tx(4,y-h/2,'R '+r0(g.R),{f:7})+tx(x,y-h-4,'T '+q.Tr,{f:7})+tx(10,144,g.nr+' risers, '+nt+' treads per flight',{f:7});
 o+=tx(10,160,'PLAN – '+(TY[k]||TY.dg)[0].toUpperCase(),{b:1});
 const box=(X,Y,W,H)=>`<rect x="${X}" y="${Y}" width="${W}" height="${H}" fill="none" stroke="var(--tx)"/>`,
 fl=(X,Y,len,wid,v)=>{let r=box(X,Y,v?wid:len,v?len:wid);for(let i=1;i<nt;i++){const p=len*i/nt;r+=v?`<path d="M${X} ${Y+p}h${wid}" stroke="var(--mut)"/>`:`<path d="M${X+p} ${Y}v${wid}" stroke="var(--mut)"/>`}return r+tx(v?X+wid/2-6:X+len/2-8,v?Y+len/2:Y+wid/2+3,'UP',{b:1})},
 land=(X,Y,a,b)=>box(X,Y,a,b)+tx(X+4,Y+b/2+3,'landing',{f:7});
 if(k==='st')o+=fl(40,175,240,45);
 else if(k==='dg')o+=fl(30,175,200,42)+fl(30,221,200,42)+land(230,175,55,88);
 else if(k==='qt')o+=fl(40,175,160,45)+land(200,175,45,45)+fl(200,220,100,45,1);
 else o+=fl(80,175,150,40)+land(230,175,40,40)+fl(230,215,70,40,1)+land(230,285,40,40)+fl(80,285,150,40);
 const H=k==='st'?232:k==='ow'?335:k==='qt'?330:272;
 return`<svg viewBox="0 0 340 ${H}" class="dgs">${o}</svg><div class="sub">${comfort({R:g.R,T:q.Tr})}</div>`}
function spGeo(q){const nr=Math.max(3,Math.round(q.fh*1000/q.R)),a=q.rot/nr*Math.PI/180,W=q.W*1000,ri=q.Dc/2;return{nr,a,W,ri,R:q.fh*1000/nr,T:a*(ri+W/2)}}
function spItems(q){const g=spGeo(q),c=+S.sc,it=[],db=pTs(q.db),tie=pTs(q.tie),add=(k,d,n,len)=>it.push({k,d,n,len,sh:{t:'str',A:len}});
 add(`Step cantilever main (${q.cn} per step) T${q.md}`,q.md,q.cn*g.nr,g.W-c+(q.Dc-2*+S.cc)+12*q.md);
 if(db)add(`Step distribution T${db.d}@${db.sp}`,db.d,(Math.ceil((g.W-2*c)/db.sp)+1)*g.nr,Math.max(150,g.T-2*c));
 add(`Central column bars T${q.cbd}`,q.cbd,q.cbn,q.fh*1000+S.lap*q.cbd);
 if(tie)add(`Column ties T${tie.d}@${tie.sp}`,tie.d,Math.ceil(q.fh*1000/tie.sp)+1,Math.PI*(q.Dc-2*+S.cc)+20*tie.d);return it}
const spVol=q=>{const g=spGeo(q);return(Math.PI*((g.ri+g.W)**2-g.ri**2)*q.rot/360*q.wt+Math.PI*g.ri**2*q.fh*1000)/1e9};
function spView(q){const g=spGeo(q),Ro=130,ri=Math.max(10,Ro*g.ri/(g.ri+g.W)),P=(r,a)=>[(170+r*Math.cos(a)).toFixed(1),(160+r*Math.sin(a)).toFixed(1)].join(' ');
 let o=tx(10,12,'SPIRAL – TOP VIEW',{b:1})+`<circle cx="170" cy="160" r="${Ro}" fill="none" stroke="var(--tx)" stroke-dasharray="3 3"/><circle cx="170" cy="160" r="${ri}" fill="var(--pc)" stroke="var(--tx)"/>`;
 for(let i=0;i<Math.min(g.nr,Math.floor(2*Math.PI/g.a));i++){const a=i*g.a;o+=`<path d="M${P(ri,a)}L${P(Ro,a)}A${Ro} ${Ro} 0 0 1 ${P(Ro,a+g.a)}L${P(ri,a+g.a)}" fill="none" stroke="var(--mut)"/>`;
  for(let j=0;j<q.cn;j++){const b=a+g.a*(j+1)/(+q.cn+1);o+=`<path class="bar" pathLength="1" d="M${P(ri*.4,b)}L${P(Ro-4,b)}" stroke="var(--pri)" fill="none" style="animation-delay:${(i*.2).toFixed(1)}s"/>`}
  o+=tx(...P(Ro+10,a+g.a/2).split(' ').map((v,n)=>n?+v+3:v-4),String(i+1),{f:7})}
 o+=tx(10,312,'STEP SECTION: column → cantilever step',{b:1})+`<rect x="30" y="320" width="36" height="80" fill="none" stroke="var(--tx)"/><rect x="66" y="345" width="200" height="22" fill="none" stroke="var(--tx)"/><path class="bar" pathLength="1" d="M36 375V350H260V362" fill="none" stroke="var(--pri)" stroke-width="2.5"/>`;
 for(let i=0;i<9;i++)o+=`<circle class="pop" cx="${80+i*22}" cy="358" r="2.5" fill="var(--ok)" style="animation-delay:${1+i*.1}s"/>`;
 o+=tx(80,340,'main bars on TOP (red), distribution (green)',{f:7});
 return`<svg viewBox="0 0 340 405" class="dgs">${o}</svg><div class="sub">${comfort(g)} (tread at mid-width) · ${g.nr} steps</div><button class="s" onclick="replay(this)">▶ Replay</button>`.replace('</svg>','</svg>')}
function spCard(q,i){const cb=()=>chg('t',i),p=(t,v,st,min,max)=>stp(t,q[v],st,min,max,x=>{q[v]=x;q.est=false;cb()});
 return`<div class="card"><div class="hd"><div style="flex:1">${nameIn(q.id,v=>{q.id=v;cb()})}<div class="sub">Spiral – cantilever steps from a central column</div></div><div class="w"><span id="tw${i}"></span> <button class="x" onclick="delSt(${i})">✕</button></div></div>${typeSeg(q)}<div id="tdg${i}"></div>
 ${G(p('Floor height m','fh',.05,1,8),p('Riser mm','R',5,100,220),p('Step length (cantilever) m','W',.05,.6,2),p('Total turn °','rot',15,90,720),p('Column dia mm','Dc',25,200,800),p('Step slab mm','wt',5,75,200),p('Main bars / step','cn',1,2,6),p('Main dia mm','md',2,8,16),p('Column bars nos','cbn',1,4,12),p('Column bar dia mm','cbd',2,10,25),p('Floors served','fl',1,1,60),p('Nos of stairs','n',1,0,20))}
 ${spEd('Distribution bars',()=>q.db,v=>q.db=v,cb)}${spEd('Column ties',()=>q.tie,v=>q.tie=v,cb)}<div class="warn">Quantity estimate only. Cantilever and column steel must be designed by your structural engineer.</div><div class="d" id="td${i}"></div></div>`}

function stairCard(s,i){if(!s.f&&s.ty==='sp')return spCard(s,i);if(s.f)return drgCard(s,i);const cb=()=>chg('t',i),g=v=>f=>{s[v]=f;s.est=false;cb()};
 return`<div class="card"><div class="hd"><div style="flex:1">${nameIn(s.id,v=>{s.id=v;cb()})}<div class="sub">Staircase ${s.est?'<span class="est">sizes ≈ est. – edit</span>':''}</div></div><div class="w"><span id="tw${i}"></span> <button class="x" onclick="delSt(${i})">✕</button></div></div><div id="tdg${i}"></div>
 ${typeSeg(s)}
 ${G(stp('Floor height m',s.fh,.05,1,8,g('fh')),stp('Flights / floor',s.fn,1,1,4,g('fn')),stp('Riser mm',s.R,5,100,220,g('R')),stp('Tread mm',s.Tr,10,180,350,g('Tr')),stp('Stair width m',s.W,.05,.6,4,g('W')),stp('Waist slab mm',s.wt,5,100,300,g('wt')),stp('Landing length m',s.Ll,.05,0,6,g('Ll')),stp('Landing width m',s.Wl,.05,0,8,g('Wl')),stp('Landings / floor',s.nl,1,0,4,g('nl')),stp('Anchorage into beam mm',s.anc,25,0,1000,g('anc')),stp('Beam depth mm (L-bend)',s.bd||450,25,200,1200,g('bd')),stp('Floors served',s.fl,1,1,60,g('fl')),stp('Nos of stairs',s.n,1,0,20,g('n')))}
 ${spEd('Main bars (along flight)',()=>s.mb,v=>s.mb=v,cb)}${spEd('Distribution bars',()=>s.db,v=>s.db=v,cb)}
 ${spEd('Landing main bars',()=>s.lm||s.mb,v=>s.lm=v,cb)}${spEd('Landing cross bars',()=>s.ld||s.db,v=>s.ld=v,cb)}${tog('Landing top layer too',s.lt,v=>{s.lt=v;cb()})}
 ${tog('Top steel at supports',s.top,v=>{s.top=v;save();render()})}${s.top?spEd('Top steel',()=>s.ts,v=>s.ts=v,cb):''}${tog('Step bars (1 bar per step)',s.sb,v=>{s.sb=v;cb()})}
 <div class="d" id="td${i}"></div></div>`}
function chajjaCard(c,i){const cb=()=>chg('j',i),g=v=>f=>{c[v]=f;c.est=false;cb()};
 return`<div class="card"><div class="hd"><div style="flex:1">${nameIn(c.id,v=>{c.id=v;cb()})}<div class="sub">Chajja ${c.est?'<span class="est">sizes ≈ est. – edit</span>':''}</div></div><div class="w"><span id="jw${i}"></span> <button class="x" onclick="delCh(${i})">✕</button></div></div><div id="jdg${i}"></div>
 ${G(stp('Length m (along wall)',c.Lc,.05,.3,30,g('Lc')),stp('Projection m',c.P,.05,.2,3,g('P')),stp('Root thickness mm',c.t1,5,60,300,g('t1')),stp('Tip thickness mm',c.t2,5,40,300,g('t2')),stp('Anchorage into support mm',c.anc,25,0,1500,g('anc')),stp('Floors / repeats',c.fl,1,1,60,g('fl')),stp('Nos',c.n,1,0,100,g('n')))}
 ${spEd('TOP main (cantilever)',()=>c.mb,v=>c.mb=v,cb)}${spEd('TOP distribution',()=>c.db,v=>c.db=v,cb)}
 ${tog('Tip L-bend: main bars bent down at tip',c.tb,v=>{c.tb=v;save();render()})}${c.tb?G(stp('Tip bend length mm',c.tbl||50,5,10,300,g('tbl'))):''}
 ${tog('Bottom steel (in addition to top steel)',c.bb,v=>{c.bb=v;if(v){c.bm=c.bm||'T8@200';c.bdd=c.bdd||'T8@200'}save();render()})}${c.bb?spEd('BOTTOM main (along projection)',()=>c.bm,v=>c.bm=v,cb)+spEd('BOTTOM distribution',()=>c.bdd,v=>c.bdd=v,cb):''}
 ${tog('Upstand / parapet at tip',c.up,v=>{c.up=v;save();render()})}${c.up?G(stp('Upstand height mm',c.hu,25,50,1500,g('hu')),stp('Upstand thickness mm',c.tu,5,50,300,g('tu')))+spEd('Upstand vertical bars',()=>c.ub,v=>c.ub=v,cb):''}
 <div class="d" id="jd${i}"></div></div>`}
function render(){HX=[];S.stock=12;$('grade').value=S.grade;$('topLap').checked=!!S.topLap;
 $('subt').innerHTML=S.blank?'New project · bar cutting plan included':SUBT;
 $('note').innerHTML=S.blank?'<b>New project.</b> Add members from the Footing, Column, Beam, Slab, Stair and Chajja tabs. Default sizes and bars are placeholders, so edit them to match your drawings.':NOTE;
 ['fl','wst','sc','bc','cc','fc','an','lap','fb','rate','stock'].forEach(k=>$(k).value=S[k]);$('hook').checked=S.hook;
 $('fl_').innerHTML=S.foot.map(footCard).join('');$('cl_').innerHTML=S.cols.map(colCard).join('');
 $('bl').innerHTML=S.beams.map(beamCard).join('');$('sl').innerHTML=S.slabs.map(slabCard).join('');$('st_').innerHTML=S.stairs.map(stairCard).join('');$('ch_').innerHTML=S.chajjas.map(chajjaCard).join('');refresh();decorate()}
const line=x=>`<div style="display:flex;gap:6px;align-items:center;margin:3px 0">${shapeSvg(x.sh,118,40)}<div>${x.cp?`${x.k}: <b>${x.n}</b> nos`:`${x.k}: <b>${x.n}</b> × T${x.d} × ${x.len.toFixed(0)} mm`}<br><span class="sub">${x.cp?'joins bar ends – no lap length':dimText(x.sh)}</span></div></div>`;
function paint(k,i){
 if(k==='f'){const f=S.foot[i],it=footItems(f);$('fw'+i).textContent=sum(it,f.n).toFixed(1)+' kg';$('fd'+i).innerHTML=it.map(line).join('');$('fdg'+i).innerHTML=footDiagram(f)}
 if(k==='c'){const c=S.cols[i],it=colItems(c);$('cw'+i).textContent=sum(it,c.n).toFixed(1)+' kg';$('cd'+i).innerHTML=it.map(line).join('');$('cdg'+i).innerHTML=colDiagram(c)}
 if(k==='b'){const b=S.beams[i],it=beamItems(b);$('bw'+i).textContent=sum(it,b.n).toFixed(1)+' kg';$('bd'+i).innerHTML=it.map(line).join('')+`<div class="sub">Lap (IS 456, ${S.grade}, Fe500): ${[...new Set(it.filter(x=>/^(Top|Bottom|Side)/.test(x.k)).map(x=>x.d))].sort((a,c)=>a-c).map(d=>'T'+d+' = '+beamLap(d)+' mm').join(' · ')}. Added only when a bar is over 12 m. ${b.cant?'Do not lap cantilever top bars at the support.':'Lap top bars near mid-span and bottom bars near supports, max 50% at one section.'}</div>`;$('bdg'+i).innerHTML=beamDiagram(b)}
 if(k==='s'){const r=S.slabs[i],it=slabItems(r);$('sw'+i).textContent=sum(it,r.n).toFixed(1)+' kg';$('sd'+i).innerHTML=it.map(line).join('');$('sdg'+i).innerHTML=slabDiagram(r)}
 if(k==='t'){const s=S.stairs[i],it=stairItems(s),kg=sum(it,s.n);$('tw'+i).textContent=kg.toFixed(1)+' kg/floor · '+(kg*s.fl).toFixed(0)+' kg total';$('td'+i).innerHTML=it.map(line).join('')+`<div class="sub">Concrete ≈ ${(stairVol(s)*s.n).toFixed(2)} m³ per floor</div>`;$('tdg'+i).innerHTML=s.ty==='sp'?spView(s):(s.f?'<div>'+drgDiagram(s)+'</div>':(s.f?stairDiagram(s):typeView(s))+'<div>'+stairAnim(s)+'</div>')+'<button class="s" onclick="replay(this)">▶ Replay animation</button>'}
 if(k==='j'){const c=S.chajjas[i],it=chajjaItems(c),kg=sum(it,c.n);$('jw'+i).textContent=kg.toFixed(1)+' kg each repeat · '+(kg*c.fl).toFixed(0)+' kg total';$('jd'+i).innerHTML=it.map(line).join('')+`<div class="sub">Concrete ≈ ${(chajjaVol(c)*c.n).toFixed(2)} m³ per repeat</div>`;$('jdg'+i).innerHTML=chajjaDiagram(c)}}
function chg(k,i){save();paint(k,i);paintTotals()}
function refresh(){S.foot.forEach((_,i)=>paint('f',i));S.cols.forEach((_,i)=>paint('c',i));S.beams.forEach((_,i)=>paint('b',i));S.slabs.forEach((_,i)=>paint('s',i));S.stairs.forEach((_,i)=>paint('t',i));S.chajjas.forEach((_,i)=>paint('j',i));paintTotals()}
function paintTotals(){const t=totals(),ds=Object.keys(t.m).sort((a,b)=>a-b),r=(a,b)=>`<div class="st"><span>${a}</span><b>${b}</b></div>`;
 $('stk').textContent=S.stock;
 let h='<tr><th>Dia</th><th>Net kg</th><th>Bars</th><th>Buy kg</th><th>Waste kg</th><th>%</th></tr>',nk=0,bk=0,wk=0,nb=0;
 ds.forEach(d=>{const c=t.cu[d];if(!c)return;nk+=c.netKg;bk+=c.buyKg;wk+=c.wasteKg;nb+=c.n;h+=`<tr><td>T${d}</td><td>${c.netKg.toFixed(0)}</td><td>${c.n}</td><td>${c.buyKg.toFixed(0)}</td><td>${c.wasteKg.toFixed(0)}</td><td>${c.wastePct.toFixed(1)}</td></tr>`});
 h+=`<tr><td><b>Total</b></td><td>${nk.toFixed(0)}</td><td>${nb}</td><td><b>${bk.toFixed(0)}</b></td><td>${wk.toFixed(0)}</td><td>${(wk/(bk||1)*100).toFixed(1)}</td></tr>`;$('pt').innerHTML=h;
 const buy=bk*t.w;$('kpis').innerHTML=`<div class="kpi main"><span>Steel to purchase</span><b>${(buy/1000).toFixed(2)} t</b></div><div class="kpi"><span>Estimated cost</span><b>₹${(buy*S.rate/1e5).toFixed(2)} L</b></div><div class="kpi"><span>Cutting waste</span><b>${(wk/(bk||1)*100).toFixed(1)}%</b></div>`;$('pst').innerHTML=r('Steel to purchase',buy.toFixed(0)+' kg  ('+(buy/1000).toFixed(2)+' t)')+r('Cutting waste',wk.toFixed(0)+' kg')+r('Estimated cost','₹ '+Math.round(buy*S.rate).toLocaleString('en-IN'));
 let h2='<tr><th>Dia</th><th>Footing</th><th>Column</th><th>Beam</th><th>Slab</th><th>Stair</th><th>Chajja</th></tr>';
 ds.forEach(d=>{const e=t.m[d];h2+=`<tr><td>T${d}</td>${['Footing','Column','Beam','Slab','Stair','Chajja'].map(k=>`<td>${(e[k]||0).toFixed(0)}</td>`).join('')}</tr>`});
 h2+=`<tr><td><b>Total</b></td>${['Footing','Column','Beam','Slab','Stair','Chajja'].map(k=>`<td><b>${t.ty[k].toFixed(0)}</b></td>`).join('')}</tr>`;$('tb').innerHTML=h2;
 const cc=t.V.f+t.V.c+t.V.b+t.V.s+t.V.t+t.V.j,ns=t.ty.Footing+t.ty.Column+t.ty.Beam+t.ty.Slab+t.ty.Stair+t.ty.Chajja;
 $('stats').innerHTML=r('Net steel (all)',ns.toFixed(0)+' kg')+r('Concrete (gross)',cc.toFixed(1)+' m³ (+ PCC '+t.V.p.toFixed(1)+')')+r('Steel intensity',(ns/(cc||1)).toFixed(0)+' kg/m³')+r('Slab + beam floors',S.fl)+(Object.keys(t.cp).length?r('Couplers (nos)',Object.keys(t.cp).map(d=>'T'+d+' × '+t.cp[d]).join(', ')):'');
 $('cp').innerHTML=ds.map(d=>{const c=t.cu[d];if(!c)return'';return`<details><summary>T${d}: ${c.n} bars · top patterns</summary><div class="d">${c.pat.slice(0,25).map(([k,v])=>`<b>${v}×</b> ${esc(k)}`).join('<br>')}${c.pat.length>25?`<br>… +${c.pat.length-25} more patterns (all in Excel)`:''}</div></details>`}).join('')}
const num=v=>Math.max(0,+v||0);
function delF(i){S.foot.splice(i,1);save();render()}
function delB(i){S.beams.splice(i,1);save();render()}function delS(i){S.slabs.splice(i,1);save();render()}function delC(i){S.cols.splice(i,1);save();render()}
$('addF').onclick=()=>{const f=F('C'+(S.foot.length+1),1500,1500,450,1800,1800,'T12@150','T12@150','',0);f.lk='';S.foot.push(f);save();render()};
$('addC').onclick=()=>{S.cols.push(Object.assign(C('C'+(S.cols.length+1),400,400,'8-T16',900,1),{jt:'lap'}));save();render()};
$('addB').onclick=()=>{S.beams.push({id:'B'+(S.beams.length+1),b:200,d:600,bl:'2-T16',bm:'2-T16',br:'2-T16',tl:'2-T12',tm:'2-T12',tr:'2-T12',sl:'2L-T8@150',sm:'2L-T8@150',sr:'2L-T8@150',L:3,n:1});save();render()};
$('addId').innerHTML=Object.keys(T).map(k=>`<option>${k}</option>`).join('');
$('addS').onclick=()=>{S.slabs.push(R($('addId').value,2,3,1));save();render()};
function delCh(i){S.chajjas.splice(i,1);save();render()}
$('addCh').onclick=()=>{S.chajjas.push({id:'CH'+(S.chajjas.length+1),Lc:1.5,P:0.6,t1:100,t2:75,anc:450,mb:'T8@150',db:'T8@200',tb:true,tbl:50,bb:true,bm:'T8@200',bdd:'T8@200',up:false,hu:300,tu:75,ub:'T8@150',fl:1,n:1});save();render()};
function delSt(i){S.stairs.splice(i,1);save();render()}
$('addSt').onclick=()=>{S.stairs.push({ty:'dg',bm:true,lm:'T10@125',ld:'T8@150',lt:true,id:'ST'+(S.stairs.length+1),W:1.2,fh:3.0,fn:2,R:150,Tr:250,wt:150,Ll:1.2,Wl:2.4,nl:1,anc:300,mb:'T10@125',db:'T8@150',top:true,ts:'T8@150',sb:false,fl:1,n:1});save();render()};
$('applyH').onclick=()=>{const h=num($('chAll').value);if(h){S.cols.forEach(c=>c.H=h);save();render()}};
let armed=0;
$('reset').onclick=()=>{const b=$('reset');if(!armed){b.textContent='Tap again to reset everything';armed=setTimeout(()=>{armed=0;b.textContent='Reset all to drawing'},4000);return}
 clearTimeout(armed);armed=0;b.textContent='Reset all to drawing';S=def();fixStairs();save();render()};
const blankProject=()=>Object.assign(def(),{blank:true,fl:1,foot:[],cols:[],beams:[],slabs:[],stairs:[],chajjas:[]});
$('newP').onclick=()=>{$('newBox').hidden=false};
$('newNo').onclick=()=>{$('newBox').hidden=true};
$('newYes').onclick=()=>{S=blankProject();save();$('newBox').hidden=true;$('msg').textContent='';$('chAll').value=4.5;render();go('sum')};
const SUBT=$('subt').innerHTML,NOTE=$('note').innerHTML;
['fl','wst','sc','bc','cc','fc','an','lap','fb','rate','stock'].forEach(k=>$(k).onchange=()=>{S[k]=num($(k).value);save();render()});
$('grade').onchange=()=>{S.grade=$('grade').value;save();render()};$('topLap').onchange=()=>{S.topLap=$('topLap').checked;save();render()};
$('applyB').onclick=()=>{S.beams.filter(b=>!b.cant).forEach(b=>{b.fr=$('allFr').value==='1';b.sL=b.sR=$('allSup').value});save();render();$('applyB').textContent='Applied ✓';setTimeout(()=>$('applyB').textContent='Apply',2000)};
$('hook').onchange=()=>{S.hook=$('hook').checked;save();refresh()};
function tables(){const t=totals(),hd=['Mark','Description','Shape (dimensions in mm)','Dia','Nos','Floors','Total nos','Cut len mm','Dimensions','Total m','Weight kg'];
 const mk=ty=>{const q=t.R_.filter(r=>r.ty===ty);return{rows:q.map(r=>[r.mk,r.k,'','T'+r.d,r.n,r.mult,r.n*r.mult,Math.round(r.len),dimText(r.sh),+r.m.toFixed(2),+r.kg.toFixed(2)]),shs:q.map(r=>r.sh)}};
 const pur=[['Dia','Net kg','Stock bars','Buy kg','Waste kg','Waste %']];let nk=0,bk=0;
 const cut=[['Dia','Bars with this pattern','Pattern (mark length m × pcs)']];
 Object.keys(t.cu).sort((a,b)=>a-b).forEach(d=>{const c=t.cu[d];nk+=c.netKg;bk+=c.buyKg;pur.push(['T'+d,+c.netKg.toFixed(0),c.n,+c.buyKg.toFixed(0),+c.wasteKg.toFixed(0),+c.wastePct.toFixed(1)]);c.pat.forEach(([k,v])=>cut.push(['T'+d,v,k]))});
 Object.keys(t.cp).forEach(d=>pur.push(['Couplers T'+d+' (nos)',t.cp[d]]));const buy=bk*t.w;pur.push([],['Total',+nk.toFixed(0),'',+buy.toFixed(0),'',''],['Tonnes','','',+(buy/1000).toFixed(2)],['Cost (Rs)','','',Math.round(buy*S.rate)]);
 return{hd,foot:mk('Footing'),col:mk('Column'),beam:mk('Beam'),slab:mk('Slab'),stair:mk('Stair'),chajja:mk('Chajja'),pur,cut}}
async function saveFile(name,data){const dl=window.claude&&window.claude.use?await window.claude.use('downloads'):null;
 if(!dl){const u=URL.createObjectURL(new Blob([data])),l=document.createElement('a');l.href=u;l.download=name;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);$('msg').textContent='Downloaded '+name;return}
 try{await dl.save({filename:name,data});$('msg').textContent='Saved '+name}catch(e){$('msg').textContent=e&&e.code==='declined'?'Cancelled':'Could not save: '+(e&&e.message||e)}}
$('xl').onclick=async()=>{$('msg').textContent='Building Excel with bar diagrams…';await new Promise(r=>setTimeout(r,30));
 try{const x=tables(),wb=new ExcelJS.Workbook(),bold=ws=>{const r=ws.getRow(1);r.font={bold:true,color:{argb:'FFFFFFFF'}};r.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFD84315'}};r.alignment={vertical:'middle',wrapText:true};ws.views=[{state:'frozen',ySplit:1}]};
 const imgs={};const add=(name,t)=>{const ws=wb.addWorksheet(name);ws.addRow(x.hd);bold(ws);[14,34,34,7,7,7,9,11,34,9,11].forEach((w,i)=>ws.getColumn(i+1).width=w);
  t.rows.forEach((r,i)=>{const row=ws.addRow(r);row.height=48;row.alignment={vertical:'middle',wrapText:true};
   const b64=shapePng(t.shs[i],220,62);const id=imgs[b64]!==undefined?imgs[b64]:(imgs[b64]=wb.addImage({base64:b64,extension:'png'}));ws.addImage(id,{tl:{col:2.05,row:i+1.08},ext:{width:225,height:60}})})};
 add('Footing BBS',x.foot);add('Column BBS',x.col);add('Beam BBS',x.beam);add('Slab BBS',x.slab);add('Stair BBS',x.stair);add('Chajja BBS',x.chajja);
 const p=wb.addWorksheet('Purchase summary');x.pur.forEach(r=>p.addRow(r));p.getRow(1).font={bold:true};p.columns.forEach(c=>c.width=16);
 const c=wb.addWorksheet('Cutting plan');x.cut.forEach(r=>c.addRow(r));c.getRow(1).font={bold:true};c.getColumn(1).width=8;c.getColumn(2).width=14;c.getColumn(3).width=110;
 await saveFile('Steel_Schedule_with_Bar_Diagrams.xlsx',await wb.xlsx.writeBuffer())}catch(e){$('msg').textContent='Excel error: '+(e&&e.message||e)}};
$('pdf').onclick=async()=>{$('msg').textContent='Building PDF with bar diagrams…';await new Promise(r=>setTimeout(r,30));
 try{const x=tables(),doc=new jspdf.jsPDF({unit:'pt',format:'a4',orientation:'landscape'});
 const tb=(t,y)=>doc.autoTable({startY:y,head:[x.hd],body:t.rows,styles:{fontSize:6.5,valign:'middle',cellPadding:2},headStyles:{fillColor:[216,67,21]},margin:{left:20,right:20},
  columnStyles:{0:{cellWidth:48},1:{cellWidth:150},2:{cellWidth:150},3:{cellWidth:28},4:{cellWidth:28},5:{cellWidth:28},6:{cellWidth:34},7:{cellWidth:40},8:{cellWidth:130},9:{cellWidth:34},10:{cellWidth:40}},
  didParseCell:d=>{if(d.section==='body')d.cell.styles.minCellHeight=44},
  didDrawCell:d=>{if(d.section==='body'&&d.column.index===2){const s=t.shs[d.row.index];if(!s)return;const w=Math.min(d.cell.width-4,(d.cell.height-4)*3.55),h=w/3.55;
   try{doc.addImage(shapePng(s,220,62),'PNG',d.cell.x+(d.cell.width-w)/2,d.cell.y+(d.cell.height-h)/2,w,h)}catch(e){shapePdf(doc,s,d.cell.x+2,d.cell.y+2,d.cell.width-4,d.cell.height-4)}}}});
 doc.setFontSize(14);doc.text('Steel Schedule – Footing, Column, Beam, Slab (with bar-shape diagrams)',20,28);doc.setFontSize(8);
 doc.text('Stock bar '+S.stock+' m, offcuts reused | slab+beam floors '+S.fl+' '+(S.blank?'':' | some lengths scaled from plan (approx.)')+' | dimensions in mm',20,40);
 [['Footing schedule',x.foot],['Column schedule',x.col],['Beam schedule',x.beam],['Slab schedule',x.slab],['Stair schedule',x.stair],['Chajja schedule',x.chajja]].forEach(([n,t],i)=>{if(i)doc.addPage();doc.setFontSize(11);doc.text(n,20,i?28:54);tb(t,i?34:60)});
 doc.addPage();doc.setFontSize(11);doc.text('Steel to purchase ('+S.stock+' m bars)',20,28);doc.autoTable({startY:34,head:[x.pur[0]],body:x.pur.slice(1),styles:{fontSize:9},headStyles:{fillColor:[216,67,21]},margin:{left:20,right:20}});
 doc.addPage();doc.setFontSize(11);doc.text('Cutting plan – pieces sharing one stock bar',20,28);doc.autoTable({startY:34,head:[x.cut[0]],body:x.cut.slice(1,600),styles:{fontSize:6.5},headStyles:{fillColor:[216,67,21]},margin:{left:20,right:20}});
 await saveFile('Steel_Schedule_with_Bar_Diagrams.pdf',doc.output('arraybuffer'))}catch(e){$('msg').textContent='PDF error: '+(e&&e.message||e)}};
/* ===== UI layer: routing, collapsible cards, search, duplicate, undo ===== */
const KINDS=[['foot','Footing','fl_','foot','addF',footItems],['col','Column','cl_','cols','addC',colItems],['beam','Beam','bl','beams','addB',beamItems],['slab','Slab','sl','slabs','addS',slabItems],['stair','Stair','st_','stairs','addSt',stairItems],['chajja','Chajja','ch_','chajjas','addCh',chajjaItems]];
const openSet=new WeakSet();let cur='sum',lastKind='foot',query='',snap=null,tt=0;
const kind=()=>KINDS.find(k=>k[0]===cur);
function setOpen(card,o,v){card.classList.toggle('open',v);v?openSet.add(o):openSet.delete(o);card.querySelector('.hd').setAttribute('aria-expanded',v)}
function decorate(){KINDS.forEach(([t,label,box,key])=>{const el=$(box);[...el.children].forEach((card,i)=>{if(!card.classList.contains('card')||card.classList.contains('mc'))return;
 const o=S[key][i],hd=card.querySelector('.hd'),body=document.createElement('div');body.className='cb';while(hd.nextSibling)body.appendChild(hd.nextSibling);card.appendChild(body);card.classList.add('mc');
 const c=document.createElement('span');c.className='chev';c.textContent='›';hd.prepend(c);hd.tabIndex=0;hd.setAttribute('role','button');
 const d=document.createElement('button');d.className='s';d.textContent='⧉ Duplicate';d.onclick=()=>{const n=JSON.parse(JSON.stringify(o));if(key==='slabs')n.nm+=' copy';else n.id+=' copy';S[key].splice(i+1,0,n);openSet.add(n);save();render()};body.appendChild(d);
 hd.onclick=e=>{if(!e.target.closest('input,button'))setOpen(card,o,!card.classList.contains('open'))};
 hd.onkeydown=e=>{if(e.target===hd&&(e.key==='Enter'||e.key===' ')){e.preventDefault();hd.click()}};
 setOpen(card,o,openSet.has(o))})});chips();filter()}
function chips(){$('chips').innerHTML=KINDS.map(([t,l,,key])=>`<button class="${cur===t?'on':''}" data-k="${t}">${l}<small>${S[key].length}</small></button>`).join('')}
function filter(){const k=kind();if(!k)return;const el=$(k[2]);let n=0;el.querySelectorAll(':scope>.mc').forEach(c=>{const hit=(c.querySelector('.nmi').value+' '+c.querySelector('.hd .sub').textContent).toLowerCase().includes(query);c.style.display=hit?'':'none';if(hit)n++});
 let m=el.querySelector('.empty');if(!m){m=document.createElement('div');m.className='empty';el.appendChild(m)}m.hidden=n>0;m.textContent=query?'Nothing matches your search.':`No ${k[1].toLowerCase()} yet. Tap ＋ Add.`}
function show(t){if(!KINDS.some(k=>k[0]===t)&&t!=='set')t='sum';cur=t;const k=kind();if(k)lastKind=t;
 document.querySelectorAll('.sec').forEach(x=>x.classList.toggle('on',x.id===t));
 document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.n===(k?'mem':t)));
 $('chips').hidden=$('tools').hidden=!k;$('kpis').hidden=$('subt').hidden=t!=='sum';query='';$('q').value='';chips();filter();window.scrollTo(0,0);
 const on=$('chips').querySelector('.on');if(k&&on)on.scrollIntoView({inline:'center',block:'nearest'})}
function go(t){if(location.hash.slice(1)===t)show(t);else location.hash=t}
window.addEventListener('hashchange',()=>show(location.hash.slice(1)));
$('nav').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.n==='mem'?lastKind:b.dataset.n)};
$('chips').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.k)};
$('q').oninput=()=>{query=$('q').value.trim().toLowerCase();filter()};
$('expB').onclick=()=>{const k=kind(),cards=[...$(k[2]).querySelectorAll(':scope>.mc')],v=cards.some(c=>!c.classList.contains('open'));
 cards.forEach((c,i)=>setOpen(c,S[k[3]][i],v));$('expB').textContent=v?'Close all':'Open all'};
$('addQ').onclick=()=>{const k=kind();if(k[0]==='slab'){$('addId').scrollIntoView({block:'center'});$('addId').focus();return}$(k[4]).click()};
/* open and reveal a newly added member */
KINDS.forEach(([t,,box,key,btn])=>$(btn).addEventListener('click',()=>{const o=S[key][S[key].length-1];openSet.add(o);query='';$('q').value='';render();const c=$(box).querySelectorAll(':scope>.mc');c[c.length-1].scrollIntoView({block:'center'})}));
/* undo for delete */
document.addEventListener('click',e=>{const b=e.target.closest('button.x');if(!b||!/^del(F|C|B|S|St|Ch)\(/.test(b.getAttribute('onclick')||''))return;
 snap=JSON.stringify(S);$('toastT').textContent='Member deleted';$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>{$('toast').hidden=true;snap=null},7000)},true);
$('undoB').onclick=()=>{if(!snap)return;S=JSON.parse(snap);snap=null;$('toast').hidden=true;save();render()};
/* theme */
const setTheme=v=>{document.documentElement.dataset.theme=v};
try{const v=localStorage.getItem('sq_theme');if(v)setTheme(v)}catch(e){}
$('themeB').onclick=()=>{const r=document.documentElement,dark=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches,v=dark?'light':'dark';setTheme(v);try{localStorage.setItem('sq_theme',v)}catch(e){}};
render();show(location.hash.slice(1)||'sum');
