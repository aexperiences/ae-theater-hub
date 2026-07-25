/* House & Stage Studio — parametric planning tools for the playhouse.
   Same generator contract as every hub studio: { label, blurb, params:[{k,label,type,def,unit,options}],
   draw(p) -> {summary, svg, specs:[[k,v]], notes:[], flag?} }. SVG is to-scale + dimensioned, skinned by CSS vars.
   PLANNING AIDS ONLY — egress, ADA and occupancy are the AHJ's and architect's call. Accelerated Experiences, LLC. */
window.DETAILS = (function () {
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function r(n){return Math.round(n*10)/10;}
  function fmt(n){return Math.round(n).toLocaleString();}
  var DIM='stroke:var(--accent);stroke-width:1;fill:none';
  var DIMT='fill:var(--accent);font:600 11px Inter,system-ui,sans-serif';
  var LBL='fill:var(--ink2);font:500 11px Inter,system-ui,sans-serif';
  var HEAVY='stroke:var(--ink);stroke-width:2;fill:none';
  var FILLL='fill:var(--cream);stroke:var(--ink2);stroke-width:1.4';
  function line(x1,y1,x2,y2,st){return '<line x1="'+r(x1)+'" y1="'+r(y1)+'" x2="'+r(x2)+'" y2="'+r(y2)+'" style="'+st+'"/>';}
  function rect(x,y,w,h,st){return '<rect x="'+r(x)+'" y="'+r(y)+'" width="'+r(w)+'" height="'+r(h)+'" style="'+st+'"/>';}
  function circle(cx,cy,rr,st){return '<circle cx="'+r(cx)+'" cy="'+r(cy)+'" r="'+r(rr)+'" style="'+st+'"/>';}
  function txt(x,y,s,st,anc){return '<text x="'+r(x)+'" y="'+r(y)+'" text-anchor="'+(anc||'middle')+'" style="'+(st||LBL)+'">'+esc(s)+'</text>';}
  function dimH(x1,x2,y,label){return line(x1,y,x2,y,DIM)+line(x1,y-4,x1,y+4,DIM)+line(x2,y-4,x2,y+4,DIM)+txt((x1+x2)/2,y-6,label,DIMT,'middle');}
  function dimV(y1,y2,x,label){return line(x,y1,x,y2,DIM)+line(x-4,y1,x+4,y1,DIM)+line(x-4,y2,x+4,y2,DIM)+
    '<text x="'+r(x-7)+'" y="'+r((y1+y2)/2)+'" text-anchor="middle" transform="rotate(-90 '+r(x-7)+' '+r((y1+y2)/2)+')" style="'+DIMT+'">'+esc(label)+'</text>';}
  function svg(w,h,inner){return '<svg viewBox="0 0 '+w+' '+h+'" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;max-height:440px;display:block;background:var(--card);border:1px solid var(--line);border-radius:12px">'+inner+'</svg>';}

  var GENS={
    'seating': {
      label:'House seating chart', blurb:'Rows, seats & aisles — a to-scale house plan with capacity.',
      params:[
        {k:'rows',label:'Rows',type:'number',def:12},
        {k:'seats',label:'Seats per row',type:'number',def:16},
        {k:'aisles',label:'Aisles',type:'select',def:'2',options:['1','2','3']},
        {k:'rowSpace',label:'Row spacing',type:'select',def:'36',options:['32','34','36','40'],unit:'in'}
      ],
      draw:function(p){
        var rows=Math.max(2,Math.min(30,+p.rows||12)), seats=Math.max(4,Math.min(40,+p.seats||16));
        var na=+p.aisles||2, rs=+p.rowSpace||36;
        var seatW=22, aisleW=48; // inches
        var totalWin=seats*seatW+na*aisleW, totalDin=rows*rs;
        var W=760,H=520, pad=70;
        var sc=Math.min((W-pad*2)/totalWin,(H-190)/totalDin);
        var x0=(W-totalWin*sc)/2, y0=120;
        var out='';
        // stage
        out+=rect(x0,34,totalWin*sc,44,FILLL)+txt(x0+totalWin*sc/2,61,'STAGE','fill:var(--ink);font:800 15px Inter,system-ui,sans-serif','middle');
        // seat blocks split by aisles
        var per=Math.floor(seats/(na+1)), extra=seats%(na+1);
        var rowLabels='ABCDEFGHJKLMNPQRSTUVWXYZ';
        for(var ri=0;ri<rows;ri++){
          var y=y0+ri*rs*sc, x=x0, si=0;
          for(var b=0;b<=na;b++){
            var inBlock=per+(b<extra?1:0);
            for(var s2=0;s2<inBlock;s2++){ out+=circle(x+seatW*sc/2,y,Math.min(8,seatW*sc*0.36),FILLL); x+=seatW*sc; si++; }
            if(b<na){ x+=aisleW*sc; }
          }
          out+=txt(x0-14,y+4,rowLabels[ri]||('R'+(ri+1)),LBL,'end');
        }
        var lastY=y0+(rows-1)*rs*sc;
        out+=dimH(x0,x0+totalWin*sc,lastY+34,Math.round(totalWin/12)+"'-"+Math.round(totalWin%12)+'" across');
        out+=dimV(y0-10,lastY+10,x0+totalWin*sc+22,Math.round(totalDin/12)+"' deep");
        var cap=rows*seats, ada=Math.max(2,Math.ceil(cap/50));
        return { summary:'House of '+fmt(cap)+' — '+rows+' rows × '+seats+' seats, '+na+' aisle'+(na>1?'s':''),
          svg:svg(W,H,out),
          specs:[['Capacity',fmt(cap)+' seats'],['Rows',rows+' @ '+rs+'" back-to-back'],['Seats per row',seats+' @ 22" centers'],['Aisles',na+' @ 48"'],['House width',Math.round(totalWin/12)+' ft'],['House depth',Math.round(totalDin/12)+' ft'],['ADA planning count','~'+ada+' wheelchair + '+ada+' companion']],
          notes:['PLANNING AID — NOT A LIFE-SAFETY DOCUMENT. Aisle widths, egress paths, ADA counts and occupancy are set by code and the AHJ; verify with your architect before selling a single seat.','Continental vs. divided seating rules change aisle requirements — this chart assumes divided.'],
          flag:true };
      }
    },
    'stage-plot': {
      label:'Stage ground plan', blurb:'Stage, apron & wings in plan — the sheet every designer asks for first.',
      params:[
        {k:'width',label:'Proscenium width',type:'number',def:32,unit:'ft'},
        {k:'depth',label:'Stage depth (plaster→back)',type:'number',def:24,unit:'ft'},
        {k:'apron',label:'Apron depth',type:'number',def:6,unit:'ft'},
        {k:'wing',label:'Wing width (each)',type:'number',def:10,unit:'ft'}
      ],
      draw:function(p){
        var wft=Math.max(12,+p.width||32), dft=Math.max(8,+p.depth||24), aft=Math.max(0,+p.apron||6), gft=Math.max(0,+p.wing||10);
        var totalW=wft+gft*2, totalD=dft+aft;
        var W=760,H=520,pad=80;
        var sc=Math.min((W-pad*2)/totalW,(H-170)/totalD);
        var x0=(W-totalW*sc)/2, y0=80;
        var out='';
        // wings
        out+=rect(x0,y0,gft*sc,dft*sc,'fill:var(--line2);stroke:var(--ink2);stroke-width:1;stroke-dasharray:5 4');
        out+=rect(x0+(gft+wft)*sc,y0,gft*sc,dft*sc,'fill:var(--line2);stroke:var(--ink2);stroke-width:1;stroke-dasharray:5 4');
        out+=txt(x0+gft*sc/2,y0+dft*sc/2,'SR WING',LBL,'middle')+txt(x0+(gft+wft+gft/2)*sc,y0+dft*sc/2,'SL WING',LBL,'middle');
        // stage
        out+=rect(x0+gft*sc,y0,wft*sc,dft*sc,FILLL);
        // plaster line + apron
        var plY=y0+dft*sc;
        out+=line(x0+gft*sc-14,plY,x0+(gft+wft)*sc+14,plY,'stroke:var(--accent2);stroke-width:2;stroke-dasharray:9 5')+txt(x0+gft*sc-18,plY+4,'plaster line',DIMT,'end');
        out+=rect(x0+gft*sc+wft*sc*0.08,plY,wft*sc*0.84,aft*sc,'fill:var(--cream);stroke:var(--ink2);stroke-width:1.4;rx:8');
        out+=txt(x0+(gft+wft/2)*sc,plY+aft*sc/2+4,'APRON',LBL,'middle');
        // center line + areas
        var cx=x0+(gft+wft/2)*sc;
        out+=line(cx,y0-12,cx,plY+aft*sc+10,'stroke:var(--accent);stroke-width:1;stroke-dasharray:2 6')+txt(cx,y0-18,'℄',DIMT,'middle');
        var areas=[['USR',.17,.2],['USC',.5,.2],['USL',.83,.2],['CSR',.17,.55],['CS',.5,.55],['CSL',.83,.55],['DSR',.17,.87],['DSC',.5,.87],['DSL',.83,.87]];
        areas.forEach(function(a){ out+=txt(x0+gft*sc+wft*sc*a[1],y0+dft*sc*a[2],a[0],'fill:var(--mut);font:600 10px Inter,system-ui,sans-serif','middle'); });
        // audience arrow
        out+=txt(x0+(gft+wft/2)*sc,plY+aft*sc+34,'▼  HOUSE / AUDIENCE  ▼','fill:var(--ink2);font:700 12px Inter,system-ui,sans-serif','middle');
        out+=dimH(x0+gft*sc,x0+(gft+wft)*sc,y0-16,wft+"' proscenium");
        out+=dimV(y0,plY,x0+totalW*sc+24,dft+"' deep");
        out+=dimV(plY,plY+aft*sc,x0+totalW*sc+24,aft+"' apron");
        return { summary:wft+"' × "+dft+"' stage · "+aft+"' apron · "+gft+"' wings",
          svg:svg(W,H,out),
          specs:[['Proscenium opening',wft+' ft'],['Stage depth',dft+' ft (plaster line → back wall)'],['Apron',aft+' ft'],['Wings',gft+' ft each side'],['Playing area','~'+fmt(wft*dft)+' sq ft'],['Total footprint',totalW+"' × "+totalD+"'"]],
          notes:['PLANNING AID — verify true dimensions on site before any set build or rental agreement.','Stage directions are from the ACTOR\'s point of view (SR = house left).'],
          flag:false };
      }
    }
  };
  return GENS;
})();
