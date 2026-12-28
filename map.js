/* Patna street plan (Gandhi Maidan, Ashok Rajpath, Bailey Road, Patna Junction, Ganga Path), traced by eye from Google Maps.
   Three overlapping map views share one scale; every point becomes metres from Dak Bungalow Chauraha.
   +x is east, +z is south, 1 unit = 1 metre. */
const PX=2.6188;
const V={a:(x,y)=>[x,y],n:(x,y)=>[x,y-510],w:(x,y)=>[x-652,y+255],g:(lat,lng)=>[658+(lng-85.139)*38325,452.5-(lat-25.612)*42507]}; // main view, river side, Secretariat side, and latitude/longitude
const W=(v,x,y)=>{const p=V[v](x,y);return[(p[0]-611)*PX,(p[1]-539)*PX]};
const P=s=>{let v='a';return s.trim().split(/\s+/).flatMap(t=>{if(t.length==1){v=t;return[]}const[x,y]=t.split(',').map(Number);return[W(v,x,y)]})};
const RING='790,112 850,130 960,158 1015,173 1021,246 1010,303 986,323 941,335 900,325 865,314 820,290 772,268 760,215 763,165 773,128';
const ROADS=[
 {n:'Ashok Rajpath, Golghar',hi:'अशोक राजपथ · गोलघर',w:12,k:'hw',p:P('n 60,340 85,370 80,440 100,465 190,470 340,462 370,480 420,520 500,555 572,590 610,588 680,592 740,600 a 790,112')},
 {n:'Gandhi Maidan Road',hi:'गाँधी मैदान मार्ग',w:14,k:'hw',p:P(RING+' 790,112')},
 {n:'Ashok Rajpath',hi:'अशोक राजपथ · डबल डेकर पुल',w:19,k:'hw',p:P('a 1015,172 1130,152 1212,137 1265,130 1330,114')},
 {n:'JP Ganga Path',hi:'जे.पी. गंगा पथ · मरीन ड्राइव',w:18,k:'hw',lit:1,jp:1,p:P('n -60,110 60,195 120,245 200,320 270,360 330,385 420,400 530,425 620,445 760,468 850,480 1000,490 1110,494 1330,509')},
 {n:'Ganga Path Link',hi:'गंगा पथ लिंक',w:11,k:'rd',lit:1,p:P('n 722,596 728,545 740,500 738,484 700,480 660,484 648,466 648,452')},
 {n:'Bans Ghat Road',hi:'बाँस घाट रोड',w:10,k:'rd',lit:1,p:P('a 440,20 450,15 465,-45 485,-72 500,-91')},
 {n:'Bailey Road',hi:'बेली रोड · नेहरू पथ',w:17,k:'hw',p:P('w 262,549 290,530 365,483 455,420 560,366 640,328 735,285 790,262 850,256 950,245 985,241 a 400,505 430,511 480,521.6 570,534 611,539 693,556 783.6,579 830,585 874,598')},
 {n:'Fraser Road',hi:'फ्रेज़र रोड',w:12,k:'hw',p:P('a 772,268 763,300 751,353 736.5,415 710,425 673,411 656,419 634,472 611,539 612,567 614,600 613,633 599,641 597,674 587,719 578,762')},
 {n:'Exhibition Road',hi:'एग्ज़िबिशन रोड',w:13,k:'hw',p:P('a 865,314 849,361.5 829,427 804,505 782,577 771,600 753,670 750,696 755,735 763,780 769,834 780,848')},
 {n:'Station Road',hi:'न्यू मार्केट स्टेशन रोड',w:15,k:'hw',p:P('a 747,696 710,711 660.5,727 603,746 575,768 540,785 480,813 439,845 388,867 343,887 288,905 178,950 48,990 8,997 -92,1035 -282,1110')},
 {n:'Bhattacharya Road',hi:'भट्टाचार्य रोड',w:12,k:'hw',p:P('a 874,598 841,633 816,659 759,688 750,696')},
 {n:'Beer Chand Patel Path',hi:'वीर चंद पटेल पथ',w:17,k:'hw',p:P('a 327,497 323,546 302,600 240.5,731 220,797 183,887 172,948')},
 {n:'Atal Path',hi:'अटल पथ',w:16,k:'hw',p:P('w 240,60 310,170 400,310 460,415 520,510 600,620 680,685 760,712 825,696')},
 {n:'Kankarbagh Road',hi:'कंकड़बाग रोड',w:13,k:'hw',p:P('a 1330,844 1228,834 1187,825 1134,817 1060,823 998,830 900,842 780,848 743,871 701,897 640,907 575,930 458,988')},
 {n:'Rajendra Path',hi:'राजेन्द्र पथ',w:10,k:'rd',p:P('a 872,599 900,589 970,573 988,556 1076.5,556 1091,501 1115.5,480.5 1123.7,450 1132,413 1167,386 1265,337 1330,322')},
 {n:'Buddh Marg',hi:'बुद्ध मार्ग',w:11,k:'rd',p:P('a 572,79 560,150 540,220 519,300 500.5,357 480,417 456,518 433,562.6 454,583 464,625 450,694 441.6,735 421,780 423,805 439,845')},
 {n:'Navin Kishore Sinha Path',hi:'नवीन किशोर सिन्हा पथ',w:11,k:'rd',p:P('a 455,27 452,100 447,180 420,260 398,300 382,341 374,456 368,497')},
 {n:'Jamal Road',hi:'जमाल रोड',w:9,k:'rd',p:P('a 731,418 726,456 693,513 685,553 687,600 681,625 673,674 662.6,715 660.5,727')},
 {n:'Sinha Library Road',hi:'सिन्हा लाइब्रेरी रोड',w:9,k:'rd',p:P('a 580,225 570,260 558,300 537.5,374 525,435 511,526')},
 {n:'Mithapur Overbridge Road',hi:'मीठापुर रोड',w:10,k:'rd',p:P('a 439,845 448,920 458,988 440,1060')},
 {n:'Bakarganj Road',hi:'बाकरगंज रोड',w:9,k:'rd',p:P('a 1020,279 1068,300 1130,318 1228,335 1265,337')},
 {n:'RK Avenue',hi:'आर.के. एवेन्यू',w:10,k:'rd',p:P('a 1123,450 1220,464 1330,478')},
 {n:'Lohanipur Road',hi:'लोहानीपुर रोड',w:8,k:'rd',p:P('a 970,579 974,600 978,651 1064,659.5 1179,665.7 1277,676 1330,690')},
 {n:'Congress Maidan Road',hi:'कांग्रेस मैदान रोड',w:8,k:'rd',p:P('a 1249,341 1214,462 1201.6,505 1183,600 1176,665')},
 {n:'Boring Road',hi:'बोरिंग रोड',w:10,k:'rd',p:P('w 430,0 500,100 537,173 600,225 680,265 735,284')},
 {n:'Judges Court Road',hi:'जजेज़ कोर्ट रोड',w:8,k:'rd',p:P('a 1013,165 1011,60 1080,54 1170,56 1240,50 1330,56')},
 {n:'Bank Road',hi:'बैंक रोड',w:8,k:'rd',p:P('a 452,100 530,112 590,140 650,185 720,213 761,222')},
 {n:'Krishna Marg',hi:'कृष्णा मार्ग',w:8,k:'rd',p:P('a 447,185 520,203 580,225 650,245 720,262 768,266')},
 {n:'Mangal Road',hi:'मंगल रोड',w:9,k:'rd',p:P('w 372,485 400,498 450,515 520,590 560,660 620,715 658,738')},
 {n:'Lohiya Path',hi:'लोहिया पथ',w:9,k:'rd',p:P('w 497,398 512,440 600,455 660,470 735,570')},
 {n:'Secretariat Avenue',hi:'सचिवालय मार्ग',w:10,k:'rd',p:P('a 8,997 -45,988 -138,972')},
 {n:'Desh Ratna Marg',hi:'देशरत्न मार्ग',w:9,k:'rd',p:P('w 268,548 272,640 250,703 330,705 400,745 430,840')},
 {n:'Amarnath Road',hi:'अमरनाथ रोड',w:7,k:'ln',p:P('a 288,622 347,637 396,653 402,690 449,698')},
 {n:'Museum Road',hi:'म्यूज़ियम रोड',w:7,k:'ln',p:P('a 390,318 445,329 487,346 503,352')},
 {n:'High Court Road',hi:'हाई कोर्ट रोड',w:7,k:'ln',p:P('a 137,519 137,543')},
 {n:'Bari Path Bazar',hi:'बारी पथ बाज़ार',w:6,k:'ln',p:P('a 1050,292 1035,300 1027,337 1015,382 1011,443.6 998.5,497 978,554 970,575')},
 {n:'Thakurbari Road',hi:'ठाकुरबाड़ी रोड',w:7,k:'ln',p:P('a 1150,320 1134,407 1132,413')},
 {n:'Sabhyata Dwar Road',hi:'सभ्यता द्वार मार्ग',w:8,k:'ln',lit:1,p:P('a 837,126 837,100 837,60')},
 {n:'Station Approach',hi:'स्टेशन परिसर',w:11,k:'rd',lit:1,p:P('a 577,766 584,790 588,812')},
 {n:'Buddha Colony Road',hi:'बुद्धा कॉलोनी मेन रोड',w:7,k:'ln',p:P('a 340,-46 340,20 330,70 300,130 270,160 205,305 310,300 395,310')},
 {n:'Boring Canal Road',hi:'बोरिंग कैनाल रोड',w:9,k:'rd',p:P('a 190,-40 170,160 130,205 85,265 20,350 -112,428')},
 ...`345,190 335,270 310,340 323,410 326,495|268,220 262,295|291,215 288,298|313,210 308,298|140,135 210,160 300,130|60,110 140,135 130,205|300,130 350,150 445,185|330,60 350,85 453,112|205,305 253,320 340,335 382,341|253,320 204,374 154,396 60,349 30,380|204,374 246,435 323,444 327,409|72,325 60,349|105,265 160,285 207,300|80,-40 105,60 60,110|105,60 330,70|w 470,130 455,190 470,260 460,330 500,390|w 370,230 420,255 480,285 540,310 560,366|w 345,220 420,130 500,100|w 420,130 340,30|w 600,225 560,290 590,350
455,140 500,145 590,165 650,190|590,142 600,80|530,60 520,110 520,203|652,186 650,245|700,150 690,205|700,205 720,140 763,150|580,225 640,300 632,395 615,520|690,255 672,340 656,419|690,300 757,325|757,357 837,376 895,390 960,400|747,402 833,425 890,435 1011,440|825,468 890,497 966,530|685,464 767,483 808,492|480,411 595,431 656,417|558,300 640,310|849,546 841,595|686,545 700,480 726,456|900,330 895,390 890,435 890,497 880,590|941,335 941,476 945,513 938,580|988,330 978,435 966,530|900,521 974,530
1015,415 1132,425|1011,444 1117,462|1093,320 1093,420 1089,500|998,501 1187,538 1195,540|1076,558 1187,573|1050,400 1050,555|1138,415 1282,454|1160,390 1150,480 1150,560|1200,540 1330,560|1214,501 1330,517|1290,335 1290,444 1282,600 1277,676|1240,467 1240,600|1068,556 1068,608 1064,657|1076,606 1183,620 1330,640|1064,637 1179,651|1035,653 1030,758|998,653 998,711 925,700|1121,662 1109,765|1150,664 1146,735 1212,737|1216,672 1208,776|1277,676 1270,784|900,592 912,660 904,744 937,756 1030,758 1187,776 1330,787|1183,590 1330,600|1020,175 1060,230 1050,292|1085,160 1080,230 1090,305|1140,151 1150,240 1130,318|1200,139 1195,230 1190,328|1265,130 1255,240 1249,338|1060,230 1195,230 1330,250|1080,54 1080,158|1170,56 1165,145|1240,50 1240,133
1060,823 1056,903 945,903 945,842|1146,819 1142,903 1056,903|1228,834 1225,903 1142,903|860,846 862,920 945,903|1187,780 1187,824|1000,790 998,830|740,875 760,930 862,920|619,625 677,645|742,690 677,645|775,682 788,747 833,735 829,660|808,678 900,696 912,660|640,735 640,790 705,785 710,714|615,745 617,800 640,790|541,579 578,562 613,567|480,522 541,579|613,600 560,600 490,590 480,522|464,625 500,630|520,760 450,740|490,808 495,750 520,740
72,608 163,653 228,631 265,649 285,645|163,653 134,707 101,789 60,870 -20,905|191,713 240,731|236,740 245,750 323,787 360,793 421,790|121,740 224,772|101,789 200,825|137,519 72,608 0,585|w 590,452 620,520 690,610 720,690|w 640,462 700,560 735,625|w 455,205 455,130|w 130,430 210,400 330,450 460,418|w 130,430 125,530 60,540|w 300,250 200,280 210,400|w 330,335 240,370 210,400|w 200,280 170,170 240,60|w 268,548 180,570 170,640 250,703|w 250,703 180,770 75,805|w 400,745 460,770 560,775
330,905 330,960 458,988|458,988 560,1010 575,930|640,907 650,1000 560,1010|360,-45 345,20|250,-42 240,40 330,70|530,112 560,75|w 830,700 900,740 1010,725 1110,733`.split(/[|\n]/).map(s=>({n:'Gali',hi:'गली',w:5.5,k:'ln',g:1,p:P(s)}))];
/* pull loose road ends onto the street they meet */
{const seg=(p,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],u=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/(dx*dx+dz*dz||1)));return[a[0]+dx*u,a[1]+dz*u]};
 for(const r of ROADS)for(const e of[0,r.p.length-1]){const p=r.p[e];let b=60,q=null;if(r.p[0][0]==r.p[r.p.length-1][0]&&r.p[0][1]==r.p[r.p.length-1][1])continue;for(const o of ROADS)if(o!==r)for(let i=1;i<o.p.length;i++){const c=seg(p,o.p[i-1],o.p[i]),d=Math.hypot(c[0]-p[0],c[1]-p[1]);if(d<b)b=d,q=c}if(q&&(r.g||b<42))r.p[e]=q}}
const RAIL=P('a 1600,820 1316,801 1187,787 1023,774 895,766 767,780 685,805 603,834 521,862 448,893 168,990 -152,1105 -500,1230');
/* water: the Ganga, the old channel under Ganga Path, and the lakes */
const PONDS=[
 {id:'ganga',big:1,p:P('a -3000,-1450 -400,-640 -60,-418 60,-330 120,-278 200,-204 270,-161 330,-136 420,-120 530,-95 620,-75 760,-52 850,-40 1000,-30 1110,-26 1330,-11 2000,20 5000,170 5000,-1100 -3000,-2500')},
 {id:'chan',big:1,p:P('a 200,-168 270,-130 330,-112 420,-94 520,-70 600,-52 632,-40 660,-22 740,-12 850,-14 1000,-9 1110,-6 1330,8 1330,24 1000,16 850,16 740,24 620,10 520,-30 420,-60 300,-92 200,-140')},
 {id:'eco',ghat:0,p:P('w 455,585 480,570 520,590 540,622 545,655 520,668 480,650 460,625')},
 {id:'amar',ghat:1,p:P('a 358,664 390,668 388,694 356,690')}];
const inPoly=(x,z,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>z)!=(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const bbox=o=>{const x=o.p.map(q=>q[0]),z=o.p.map(q=>q[1]);o.b=[Math.min(...x),Math.min(...z),Math.max(...x),Math.max(...z)];return o};
const within=(L,x,z)=>{for(const o of L)if(x>o.b[0]&&x<o.b[2]&&z>o.b[1]&&z<o.b[3]&&inPoly(x,z,o.p))return o;return null};
PONDS.forEach(bbox);
/* open ground: bare = no trees inside, c = colour, fence = railing with gaps at the gates */
const OPEN=[
 {id:'maidan',bare:1,c:'#a59a62',fence:1,p:(()=>{const r=P('a '+RING),n=r.length,c=[0,0];r.forEach(q=>{c[0]+=q[0]/n;c[1]+=q[1]/n});return r.map((q,i)=>{const a=r[(i+n-1)%n],b=r[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]);let x=-(b[1]-a[1])/l,z=(b[0]-a[0])/l;if((c[0]-q[0])*x+(c[1]-q[1])*z<0)x=-x,z=-z;return[q[0]+x*13.5,q[1]+z*13.5]})})()},
 {id:'buddha',c:'#636d44',fence:1,p:P('a 512,650 590,648 588,676 575,730 560,742 516,722 505,700')},
 {id:'eco',c:'#626e44',p:P('w 375,560 440,540 545,640 555,680 480,690 420,690 390,740 350,740 372,640')},
 {id:'azadi',c:'#666f48',p:P('a 328,783 358,792 356,850 320,868 312,822')},
 {id:'golghar',bare:1,c:'#6c7350',p:P('a 628,79 690,83 724,90 722,120 706,134 640,132')},
 {id:'conv',bare:1,c:'#72765a',p:P('a 772,32 905,38 900,128 850,118 795,100 768,88')},
 {id:'hc',bare:1,c:'#6a7250',p:P('a 84,532 196,532 176,612 90,606')},
 {id:'museum',bare:1,c:'#6c7350',p:P('a 398,384 474,392 462,450 392,446')},
 {id:'yard',bare:1,hide:1,c:'#9b8f80',p:P('a 440,868 520,838 600,808 700,778 700,806 640,850 520,900 450,925')},
 {id:'fore',bare:1,c:'#8d867c',p:P('a 552,806 604,784 650,772 652,806 600,832 552,838')},
 {id:'sec',bare:1,c:'#6a7250',p:P('a -262,930 -112,930 -112,1012 -262,1012')},
 {id:'vs',bare:1,c:'#6b7350',p:P('a -120,935 -45,945 -40,980 -118,968')},
 {id:'bm',bare:1,c:'#737758',p:P('w 590,322 690,272 670,240 585,285')}].map(bbox);
/* the built-up city, and the leafy bungalow quarter with few houses */
const CITY=bbox({p:P('a -420,-180 80,-175 270,-88 420,-52 520,-20 620,18 740,32 1000,24 1345,32 1345,1010 700,1030 560,1060 420,1090 -300,1150 -420,1130')}),GOV=bbox({p:P('a 322,520 172,945 -400,1160 -420,830 -385,800 -200,690 -80,622 60,560 180,530')});
const townAt=(x,z)=>!inPoly(x,z,CITY.p)||within(OPEN,x,z)||within(PONDS,x,z)?0:inPoly(x,z,GOV.p)?.3:.97;
/* metres to the nearest busy centre: station, Dak Bungalow, Exhibition Road, Gandhi Maidan, Ashok Rajpath, bazaar */
const HUBS=[[575,768],[611,539],[782,577],[772,268],[1015,172],[1160,145],[1035,300],[697,711],[374,456]].map(p=>W('a',...p)),hub=(x,z)=>{let b=1e9;for(const h of HUBS)b=Math.min(b,Math.hypot(x-h[0],z-h[1]));return b};
/* c: l landmark, w worship, g public, s shop. b: which model to build. h: the way the front faces (0 south, PI/2 east, PI north, -PI/2 west) */
const wst=-Math.PI/2,est=Math.PI/2,nth=Math.PI;
const PLACES=[
 {id:'golghar',bare:1,c:'l',b:'golghar',n:'Golghar',hi:'गोलघर',at:W('a',675,109),r:21,h:nth,ty:34},
 {id:'station',c:'l',b:'station',n:'Patna Junction',hi:'पटना जंक्शन',at:W('a',588.5,828),r:24,h:nth-.33,ty:24},
 {id:'mahavir',c:'w',b:'mahavir',n:'Mahavir Mandir',hi:'महावीर मन्दिर',at:W('a',563,790),r:13,h:nth-.33,nudge:1,ty:36},
 {id:'gandhi',c:'l',b:'gandhi',n:'Gandhi Murti, Gandhi Maidan',hi:'गाँधी मूर्ति · गाँधी मैदान',at:W('a',793,168),r:9,h:wst,ty:25},
 {id:'bisco',c:'l',b:'bisco',n:'Biscomaun Bhawan',hi:'बिस्कोमान भवन',at:W('a',739,232),r:17,h:est,nudge:1,ty:52},
 {id:'sabhyata',c:'l',b:'sabhyata',n:'Sabhyata Dwar',hi:'सभ्यता द्वार',at:W('a',838,42),r:12,h:0,ty:36},
 {id:'bapu',c:'g',b:'bapu',n:'Bapu Sabhagar',hi:'बापू सभागार',at:W('a',866,88),r:25,h:.3,ty:22},
 {id:'gyan',c:'g',b:'gyan',n:'Gyan Bhawan, Samrat Ashok Kendra',hi:'ज्ञान भवन · सम्राट अशोक केंद्र',at:W('a',806,72),r:19,h:.25,ty:25},
 {id:'buddha',c:'l',b:'stupa',n:'Buddha Smriti Park',hi:'बुद्ध स्मृति पार्क · करुणा स्तूप',at:W('a',545,684),r:20,h:est,ty:44},
 {id:'dak',c:'l',b:'clock',n:'Dak Bungalow Chauraha',hi:'डाक बंगला चौराहा',at:W('a',606,531.5),r:3,nudge:1,ty:13},
 {id:'ganga',c:'l',n:'Marine Drive, JP Ganga Path',hi:'मरीन ड्राइव · गंगा नदी',at:W('a',900,-29),r:14},
 {id:'smarak',c:'l',b:'smarak',n:'Shahid Smarak (Saat Murti)',hi:'शहीद स्मारक · सात मूर्ति',at:W('a',-6,980),r:11,nudge:1,ty:13},
 {id:'sachiv',c:'g',b:'sachiv',n:'Old Secretariat Clock Tower',hi:'पटना सचिवालय · घंटाघर',at:W('a',-176,969),r:24,h:est,ty:60},
 {id:'vidhan',c:'g',b:'vidhan',n:'Bihar Vidhan Sabha',hi:'बिहार विधान सभा',at:W('a',-80,957),r:20,h:.13,ty:20},
 {id:'hc',bare:1,c:'g',b:'court',n:'Patna High Court',hi:'पटना उच्च न्यायालय',at:W('a',137,566),r:26,h:nth,ty:26},
 {id:'bmuseum',c:'l',b:'bmuseum',n:'Bihar Museum',hi:'बिहार संग्रहालय',at:W('w',638,290),r:24,h:.42,nudge:1,ty:16},
 {id:'museum',bare:1,c:'l',b:'museum',n:'Patna Museum',hi:'पटना संग्रहालय · जादूघर',at:W('a',434,420),r:20,h:est-.2,ty:24},
 {id:'taramandal',c:'l',b:'tara',n:'Indira Gandhi Planetarium',hi:'तारामंडल',at:W('a',385,535),r:16,h:nth,nudge:1,ty:17},
 {id:'kotwali',c:'g',b:'thana',n:'Kotwali Thana',hi:'कोतवाली थाना',at:W('a',452,497),r:5,h:est,nudge:1,ty:9.5},
 {id:'kargil',c:'l',b:'kargil',n:'Kargil Chowk',hi:'कारगिल चौक',at:W('a',1024,181),r:4,nudge:1,ty:12},
 {id:'maurya',c:'s',b:'slab',n:'Maurya Lok Complex',hi:'मौर्य लोक',at:W('a',540,548),r:16,nudge:1,col:0xd9c9ae,b2:0x9a5a3c,fl:5,ty:22},
 {id:'hotel',c:'s',b:'slab',n:'Hotel Maurya',hi:'होटल मौर्या',at:W('a',790,298),r:13,nudge:1,col:0xe9e4da,b2:0x7a4a34,fl:9,ty:36},
 {id:'city',c:'s',b:'slab',n:'City Centre Mall',hi:'सिटी सेंटर मॉल',at:W('a',516,215),r:15,nudge:1,col:0xbfd2de,b2:0x2c5f8a,fl:5,gl:1,ty:23},
 {id:'regent',c:'s',b:'slab',n:'Regent Cinema',hi:'रीजेंट सिनेमा',at:W('a',1040,234),r:11,nudge:1,col:0xe3c7a0,b2:0xa03040,fl:3,ty:15},
 {id:'collect',c:'g',b:'slab',n:'Patna Collectorate',hi:'पटना समाहरणालय',at:W('a',988,62),r:15,nudge:1,col:0xe6d9c4,b2:0xb0523a,fl:4,ty:19},
 {id:'udyog',c:'g',b:'slab',n:'Udyog Bhawan',hi:'उद्योग भवन',at:W('a',1034,282),r:12,nudge:1,col:0xd6cdbd,b2:0x6d7f8f,fl:6,ty:25},
 {id:'xavier',c:'g',b:'hall',n:'St. Xavier’s High School',hi:'सेंट ज़ेवियर हाई स्कूल',at:W('a',745,150),r:12,nudge:1,col:0xd9b9a0,b2:0x8f3f34,ty:12},
 {id:'women',c:'g',b:'hall',n:'Patna Women’s College',hi:'पटना वीमेंस कॉलेज',at:W('a',118,498),r:14,nudge:1,col:0xdcc39c,b2:0x9b4a3a,ty:12},
 {id:'jama',c:'w',b:'masjid',n:'Jama Masjid, Station Road',hi:'जामा मस्जिद',at:W('a',528,803),r:12,nudge:1,col:0x3f9f72,ty:20},
 {id:'iskcon',c:'w',b:'durga',n:'ISKCON Temple',hi:'इस्कॉन मंदिर',at:W('a',438,650),r:10,nudge:1,k:1,ty:18},
 {id:'litti',c:'s',b:'shop',n:'Station Litti Chokha',hi:'लिट्टी चोखा',at:W('a',505,791),r:7,nudge:1,col:0xd98b4a,s:['#8d1f1a','#ffe28a']},
 {id:'sweets',c:'s',b:'shop',n:'Magadh Sweets',hi:'खाजा · तिलकुट',at:W('a',628,520),r:7,nudge:1,col:0x8d3a30,s:['#e9e4dc','#b3201c'],fl:4},
 {id:'books',c:'s',b:'shop',n:'Rajpath Book Centre',hi:'पुस्तक भंडार',at:W('a',1110,164),r:7,nudge:1,col:0xc9b48c,s:['#1c4f8a','#fff'],fl:4},
 {id:'coach',c:'s',b:'shop',n:'Boring Road Coaching Classes',hi:'कोचिंग · IIT · NEET',at:W('w',545,195),r:7,nudge:1,col:0xb9c6d4,s:['#b8262c','#fff'],fl:5},
 {id:'mobile',c:'s',b:'shop',n:'Hathwa Mobile Market',hi:'मोबाइल मार्केट',at:W('a',1172,318),r:9,nudge:1,col:0xd2d6da,s:['#1c56a5','#fff'],fl:4,w:15},
 {id:'saree',c:'s',b:'shop',n:'Patna Saree Emporium',hi:'भागलपुरी सिल्क साड़ी',at:W('a',838,430),r:7,nudge:1,col:0xe0a0a8,s:['#7a1240','#ffe28a'],fl:4},
 {id:'medical',c:'s',b:'shop',n:'Medical Hall',hi:'मेडिकल हॉल',at:W('a',1190,152),r:7,nudge:1,col:0xe6e2dc,s:['#1f7a4a','#fff'],fl:4},
 {id:'bikes',c:'s',b:'shop',n:'Exhibition Road Motors',hi:'बाइक शोरूम',at:W('a',803,470),r:9,nudge:1,col:0xcfc2ae,s:['#cc2a22','#fff'],fl:4,w:15},
 {id:'kbag',c:'s',b:'shop',n:'Kankarbagh Electronics',hi:'इलेक्ट्रॉनिक्स',at:W('a',1100,834),r:9,nudge:1,col:0xc4ccd2,s:['#e0a21c','#201a10'],fl:4,w:15},
 {id:'azadi',c:'l',n:'Veer Kunwar Singh Azadi Park',hi:'वीर कुंवर सिंह आज़ादी पार्क',at:W('a',340,868),r:24},
 {id:'golambar',c:'l',n:'Income Tax Golambar',hi:'इनकम टैक्स गोलंबर',at:W('a',327,498),r:14},
 {id:'eco',c:'l',n:'Eco Park (Rajdhani Vatika)',hi:'इको पार्क · राजधानी वाटिका',at:W('w',412,508),r:22}];
const TRACKS=[
 {id:'loop',n:'Gandhi Maidan Loop',hi:'गाँधी मैदान',d:'Round and round the big maidan: Biscomaun, Hotel Maurya, Kargil Chowk and the Gandhi Murti.',closed:1,laps:3,w:10,p:P(RING)},
 {id:'big',n:'Marine Drive Circuit',hi:'मरीन ड्राइव',d:'Past Golghar, round Gandhi Maidan, over to JP Ganga Path and flat out beside the Ganga.',closed:1,laps:2,w:10,
  p:P('a 640,79 700,83 745,93 795,113 850,130 960,158 1015,173 1021,246 1010,303 986,323 941,335 900,325 865,314 820,290 772,268 760,215 763,165 768,125 748,100 723,80 728,35 740,-10 738,-26 700,-30 660,-26 646,-56 620,-64.5 560,-78 500,-91 485,-72 465,-45 451,15 500,45 572,80 610,78')},
 {id:'sprint',n:'Station Sprint',hi:'ट्रेन छूट जाएगी!',d:'Bihar Museum to Patna Junction by Bailey Road, Dak Bungalow and Fraser Road. The train will not wait.',closed:0,laps:1,w:10,
  p:P('w 455,420 560,366 640,328 735,285 790,262 850,256 950,245 985,241 a 400,505 430,511 480,521.6 570,534 606,539 612,567 614,600 613,633 599,641 597,674 587,719 577,764 584,790 588,811')},
 {id:'fly',n:'Flyover Rush',hi:'फ्लाईओवर रफ़्तार',d:'Down Atal Path, over the R Block and Chiraiyatand flyovers, then into Kankarbagh.',closed:0,laps:1,w:8.5,
  p:P('w 270,107 310,170 400,310 460,415 520,510 600,620 680,685 760,712 a 178,950 288,905 343,887 388,867 439,845 480,813 540,785 575,768 603,746 660.5,727 710,711 747,696 755,735 763,780 769,834 780,848 900,842 998,830 1060,823 1134,817 1187,825 1300,841')}];

/* geometry helpers */
function roundPath(p,cut,closed){const o=[],n=p.length;
 for(let i=0;i<n;i++){const a=p[(i-1+n)%n],b=p[i],c=p[(i+1)%n];
  if(!closed&&(i==0||i==n-1)){o.push(b);continue}
  const la=Math.hypot(a[0]-b[0],a[1]-b[1]),lc=Math.hypot(c[0]-b[0],c[1]-b[1]),ka=Math.min(cut,la*.48)/la,kc=Math.min(cut,lc*.48)/lc;
  const A=[b[0]+(a[0]-b[0])*ka,b[1]+(a[1]-b[1])*ka],C=[b[0]+(c[0]-b[0])*kc,b[1]+(c[1]-b[1])*kc];
  for(let t=0;t<=8;t++){const u=t/8,v=1-u;o.push([v*v*A[0]+2*v*u*b[0]+u*u*C[0],v*v*A[1]+2*v*u*b[1]+u*u*C[1]])}}
 return o}
class Path{constructor(pts,closed,step=2){this.closed=closed;const p=closed?[...pts,pts[0]]:pts,q=[];let left=0,L=0;
  for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<1e-6)continue;let s=left;for(;s<l;s+=step)q.push([a[0]+(b[0]-a[0])*s/l,a[1]+(b[1]-a[1])*s/l]);left=s-l;L+=l}
  this.n=q.length;this.p=q;this.step=step;this.L=this.n*step;const n=this.n,I=i=>closed?(i+n)%n:Math.max(0,Math.min(n-1,i));this.I=I;
  this.t=q.map((_,i)=>{const a=q[I(i-1)],b=q[I(i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l]});
  this.k=q.map((_,i)=>{const a=this.t[I(i-3)],b=this.t[I(i+3)];return Math.asin(Math.max(-1,Math.min(1,a[0]*b[1]-a[1]*b[0])))/(6*step)})}
 at(s,off=0){const f=s/this.step,i=Math.floor(f),u=f-i,a=this.I(i),b=this.I(i+1),p=this.p[a],q=this.p[b],t=this.t[a],r=this.t[b];
  const tx=t[0]+(r[0]-t[0])*u,tz=t[1]+(r[1]-t[1])*u,x=p[0]+(q[0]-p[0])*u,z=p[1]+(q[1]-p[1])*u;
  return{x:x+tz*off,z:z-tx*off,tx,tz,h:Math.atan2(tx,tz),k:this.k[a]}} // +off is to the driver's left
 near(x,z,hint=-1,win=40){let b=1e9,bi=0;const n=this.n;if(hint<0){for(let i=0;i<n;i++){const d=(this.p[i][0]-x)**2+(this.p[i][1]-z)**2;if(d<b)b=d,bi=i}}
  else for(let j=-win;j<=win;j++){const i=this.I(hint+j),d=(this.p[i][0]-x)**2+(this.p[i][1]-z)**2;if(d<b)b=d,bi=i}
  return{i:bi,d:Math.sqrt(b)}}}
/* flyovers that run above a road that stays open below: same line, narrower deck */
const over=(base,n,hi,w,a,b)=>{const r=ROADS.find(q=>q.n==base),p=new Path(roundPath(r.p,16,0),0,3),i=p.near(...W(...a)).i,j=p.near(...W(...b)).i,q=p.p.slice(Math.min(i,j),Math.max(i,j)+1);ROADS.push({n,hi,w,k:'rd',ovr:r,raw:1,p:q})};
over('Ashok Rajpath','Ashok Rajpath Double Decker, Upper','अशोक राजपथ डबल डेकर · ऊपरी',8.4,['a',1015,172],['a',1330,114]);
over('Ashok Rajpath','Ashok Rajpath Double Decker, Lower','अशोक राजपथ डबल डेकर · निचला',8.4,['a',1015,172],['a',1330,114]);
over('Atal Path','Atal Path Flyover','अटल पथ फ्लाईओवर',8.6,['w',330,201],['w',590,607]);
over('Bailey Road','Lohia Path Chakra','लोहिया पथ चक्र',8.8,['w',655,321],['w',975,243]);
over('Bailey Road','Sheikhpura Flyover','शेखपुरा फ्लाईओवर',8.6,['w',275,540],['w',430,437]);
over('Station Road','R Block Flyover','आर ब्लॉक फ्लाईओवर',7.4,['a',195,942],['a',425,851]);
ROADS.forEach(r=>{r.path=r.raw?new Path(r.p,0,3):new Path(roundPath(r.p,r.k=='ln'?7:16,0),0,3)});
TRACKS.forEach(t=>{t.path=new Path(roundPath(t.p,20,t.closed),t.closed,2)});

/* spatial hash used for street lookup and collisions */
class Hash{constructor(c){this.c=c;this.m=new Map}
 add(o,x,z,r){const c=this.c;for(let i=Math.floor((x-r)/c);i<=Math.floor((x+r)/c);i++)for(let j=Math.floor((z-r)/c);j<=Math.floor((z+r)/c);j++){const k=i*10007+j;let a=this.m.get(k);if(!a)this.m.set(k,a=[]);a.push(o)}}
 get(x,z){return this.m.get(Math.floor(x/this.c)*10007+Math.floor(z/this.c))||[]}}
const roadHash=new Hash(24);
ROADS.forEach(r=>r.path.p.forEach(p=>roadHash.add({x:p[0],z:p[1],w:r.w/2,r},p[0],p[1],30)));
TRACKS.forEach(t=>t.path.p.forEach(p=>roadHash.add({x:p[0],z:p[1],w:t.w/2,r:null},p[0],p[1],30)));
/* metres from the nearest road edge (negative = on the road), and which road */
function roadAt(x,z){let b=99,r=null,br=99;for(const o of roadHash.get(x,z)){const d=Math.hypot(o.x-x,o.z-z)-o.w;if(d<b)b=d;if(o.r&&d<br)br=d,r=o.r}return{d:b,r}}

/* race start points, shown on the map and on the road */
TRACKS.forEach((t,i)=>{const q=t.path.at(t.closed?4:40);PLACES.push({id:'race-'+t.id,c:'r',n:'Race: '+t.n,hi:t.hi+' रेस',at:[q.x,q.z],r:7,race:i})});

/* which stretches are carried in the air, and how high */
const DECKDEF=(add,rd,hitRail)=>{
 const span=(n,o={})=>{const r=rd(n),L=r.path.L;add(r,{id:o.id,n,hi:r.hi,top:o.top||6.8,a:(o.s0||0)+(o.ra||95),b:L-(o.e||0)-(o.ra||95),ra:o.ra||95,rb:o.ra||95,ovr:1,...o.x})};
 const ex=rd('Exhibition Road'),j=hitRail(ex);add(ex,{id:'chir',n:'Chiraiyatand Flyover',hi:'चिरैयाटाँड़ फ्लाईओवर',top:6.8,a:j-14,b:j+14,ra:84,rb:80});
 const mp=rd('Mithapur Overbridge Road'),q=hitRail(mp);add(mp,{id:'mith',n:'Mithapur Flyover',hi:'मीठापुर फ्लाईओवर',top:6.8,a:q-14,b:q+14,ra:78,rb:90});
 {const r=rd('Ashok Rajpath Double Decker, Upper'),L=r.path.L;add(r,{id:'dd2',n:'Ashok Rajpath Double Decker',hi:'डबल डेकर पुल · ऊपरी',top:12.8,a:200,b:L-200,ra:172,rb:172,ovr:1,portal:[245,L-235]})}
 {const r=rd('Ashok Rajpath Double Decker, Lower'),L=r.path.L;add(r,{id:'dd1',n:'Ashok Rajpath Double Decker',hi:'डबल डेकर पुल · निचला',top:6.4,a:348,b:L-348,ra:90,rb:90,ovr:1})}
 span('Atal Path Flyover',{id:'atal',s0:4,e:4});span('Lohia Path Chakra',{id:'lohia',s0:4,e:4});span('Sheikhpura Flyover',{id:'sheikh',s0:4,e:4});span('R Block Flyover',{id:'rblock',s0:4,e:4,ra:88})};
/* the river bank, west to east, and the ghats along it (places are approximate) */
const BANK=PONDS[0].p.slice(0,18);
const bankAt=x=>{for(let i=1;i<BANK.length;i++){const a=BANK[i-1],b=BANK[i];if(x<=b[0]){const u=(x-a[0])/(b[0]-a[0]),l=Math.hypot(b[0]-a[0],b[1]-a[1]);return{x,z:a[1]+(b[1]-a[1])*u,nx:(b[1]-a[1])/l,nz:-(b[0]-a[0])/l}}}return{x,z:0,nx:0,nz:-1}};
const GHATS=[['digha','Digha Ghat','दीघा घाट',-890],['lct','LCT Ghat','एलसीटी घाट',20],['rajapur','Rajapur Pul Ghat','राजापुर पुल घाट',215],['bans','Bans Ghat','बाँस घाट',505],['collect','Collectorate Ghat','कलेक्ट्रेट घाट',985],['krishna','Krishna Ghat','कृष्णा घाट',1262],['gandhi','Gandhi Ghat','गाँधी घाट',1931]].map(([id,n,hi,px])=>{const b=bankAt((px-611)*PX);return{id,n,hi,b,at:[b.x,b.z],dock:[b.x+b.nx*13,b.z+b.nz*13],h:Math.atan2(b.nx,b.nz)}});
{const jp=ROADS.find(r=>r.jp).path;for(const g of GHATS){const n=jp.near(...g.at);if(n.d<75){const q=jp.at(n.i*3,(g.b.nx*jp.t[n.i][1]-g.b.nz*jp.t[n.i][0]>0?1:-1)*6.6);g.road=[q.x,q.z,q.h]}PLACES.push({id:'g-'+g.id,c:'l',n:g.n,hi:g.hi,at:g.road?[g.road[0],g.road[1]]:g.at,r:9,ghat:g,ty:13})}}
/* where work is found */
const JOBDEF=of=>[['j-train','Train Driver · Patna Junction','ट्रेन चलाओ',W('a',585,797),'train'],['j-metro','Patna Junction Metro','पटना जंक्शन मेट्रो',W('a',612,743),'metro',0],['j-metro1','Akashvani Metro','आकाशवाणी मेट्रो',W('a',634,472),'metro',1],['j-metro2','Gandhi Maidan Metro','गाँधी मैदान मेट्रो',W('a',762,240),'metro',2],['j-metro3','PMCH Metro','पीएमसीएच मेट्रो',W('a',1080,160),'metro',3],['j-taxi','Station Taxi Stand','स्टेशन टैक्सी',W('a',592,690),'taxi'],['j-sweet','Mithai Delivery','मिठाई डिलीवरी',of('sweets'),'sweet'],['j-med','Medicine Run','दवा पहुँचाओ',of('medical'),'med'],['j-thief','Catch the Thief','चोर पकड़ो',of('kotwali'),'thief'],['j-school','School Drop','स्कूल छोड़ना',W('w',560,190),'school'],['j-boat','Ganga Naav Sawari','गंगा नाव सवारी',W('a',985,-21),'naav'],['j-wm','Ganga Water Metro','गंगा वॉटर मेट्रो',W('a',505,-88),'wmetro']];
