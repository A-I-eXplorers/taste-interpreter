const cssColor=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();

const C={
 ink:cssColor('--ink'),
 red:cssColor('--red'),
 gold:cssColor('--gold'),
 cream:cssColor('--cream'),
 wood:cssColor('--wood'),
 white:cssColor('--white'),
 bg:cssColor('--bg'),
 btnBg:cssColor('--btn-bg'),
 worldBg:cssColor('--world-bg'),
 woodLight:cssColor('--wood-light'),
 faceBg:cssColor('--face-bg'),
 paper:cssColor('--paper'),
 tableLine:cssColor('--table-line'),
 
 /* 빨강, 분홍 */
 redBright:'#e63946',redLight:'#ff6b5e',redDark:'#8c1230',redDeep:'#5e0c28',maroon:'#741631',signBg:'#3a0d2a',lampOff:'#4a1030',pink:'#ff9d94',pinkPale:'#ffcfae',pinkEar:'#ff9d9d',lampHi:'#ff7a6b',nose:'#b3262e',mouth:'#8c2030',
 /* 노랑, 주황 */
 goldBright:'#ffd76a',goldPale:'#fff1b8',goldSoft:'#ffe08a',goldLine:'#ffd08a',goldDim:'#c2701c',brass:'#d9973f',brassDark:'#8c5a12',bulbOff:'#a8481f',orange:'#f3a43b',orangeDark:'#c96f1e',
 /* 갈색 (가구, 화분) */
 woodDark:'#3c1a1c',woodPanel:'#6c3728',woodEdge:'#8f4d34',floor:'#96502b',floorHi:'#bd6d39',floorLine:'#80401f',woodHi:'#ffb56a',counter:'#5f2a30',counterHi:'#874048',potLight:'#ff8a5c',pot:'#c65a34',potDark:'#8c3a24',bottleBrown:'#5a2d17',bottleTan:'#8a4a25',cap:'#4a2f22',capHi:'#7a5238',blankMark:'#8b6b45',
 /* 크림, 베이지 */
 foam:'#fff6df',foamShade:'#c9b590',lid:'#e9e2d0',lidShade:'#a89f8a',label:'#e8dcc0',ring:'#d8c9a0',reel:'#ffeec2',reelShade:'#d8b878',
 /* 초록 (벽, 고양이, 식물) */
 wallStripe:'#17463b',wallDot:'#1f5a4b',leafDark:'#1f6146',leaf:'#2f8f5b',leafLight:'#4fc07f',apron:'#2a7a56',apronHi:'#3f9c70',apronDark:'#1a5239',
 /* 파랑 (창밖, 유리, 눈물) */
 skyTop:'#131a45',sky:'#22306b',city:'#0b0e28',screen:'#1b2a3a',blue:'#7aa8d8',tear:'#8fd3ff',glass:'#9fd0c8',glassHi:'#e6fffa',
 /* 금속, 회색 */
 metal:'#aeb8c6',metalLight:'#c4ccd2',metalMid:'#8d97a5',metalShade:'#7a848e',metalDark:'#5a6376',metalDeep:'#4d5566',plus:'#cfd6df',paperText:'#6b6570',black:'#000',
};

/* 제품 그림 색: [주색, 보조색] */
const PRODUCT_COLORS={
 'c-moca':['#d9a441','#7a3b12'],
 'c-canu':['#26211f','#c9793a'],
 'c-dolce':['#e8d3ae','#6b3a1c'],
 'c-hazel':['#c98e55','#4b2a14'],
 'c-drip':['#e2562f','#f7dcae'],
 'c-cold':['#2b1710','#e8dcc0'],
 'h-ghana':['#8a4a25','#c4161c'],
 'h-dark':['#2e160c','#23252b'],
 'h-caramel':['#9a5426','#e39a2d'],
 'h-praline':['#74401f','#2f6b4a'],
 'h-orange':['#38190d','#f07a1c'],
 'h-berry':['#f1dfb8','#cc2f63'],
 'w-maker':['#b45a14','#f1e2bd'],
 'w-laga':['#8a4a12','#d9c58e'],
 'w-sherry':['#7e2412','#ead0c0'],
 'w-honey':['#d9921d','#fff3cf'],
 'w-floral':['#e2b04a','#dfe6d2'],
 'w-nutty':['#a0480f','#e8c99a'],
};
