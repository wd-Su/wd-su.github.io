// Five independent visual instruments. All source snapshots are from ../studio/samples.
(() => {
  'use strict';
  const demos=window.AtlasDemos=window.AtlasDemos||{};
  const arts={"art-construct":"<svg xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" width=\"960\" height=\"960\" viewBox=\"0 0 720 720\">\n <defs>\n  <pattern id=\"hash\" width=\"12\" height=\"12\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(33)\"><path d=\"M0 0v12\" stroke=\"#161d20\" stroke-width=\"5\"/></pattern>\n  <filter id=\"grain\" x=\"0\" y=\"0\" width=\"100%\" height=\"100%\" color-interpolation-filters=\"sRGB\">\n   <feTurbulence type=\"fractalNoise\" baseFrequency=\".62\" numOctaves=\"3\" stitchTiles=\"stitch\"/>\n   <feColorMatrix type=\"matrix\" values=\"1.2 1.4 1.4 0 -1.5  1.2 1.4 1.4 0 -1.5  1.2 1.4 1.4 0 -1.5  0 0 0 0 1\"/>\n  </filter>\n  <pattern id=\"paper\" width=\"144\" height=\"144\" patternUnits=\"userSpaceOnUse\">\n   <rect width=\"144\" height=\"144\" filter=\"url(#grain)\" opacity=\"0.136\"/>\n  </pattern>\n </defs>\n <path fill=\"#eadfbd\" d=\"M0 0h720v720H0z\"/>\n <path fill=\"#c52e1e\" d=\"M0 0h312L0 471z\"/>\n <circle cx=\"519\" cy=\"353\" r=\"241\" fill=\"#d33522\"/>\n <path fill=\"#161d20\" d=\"M0 651 720 306v414H0zm0-265L260 0h19L0 413z\"/>\n <path fill=\"url(#hash)\" d=\"M0 446 338 0h104L0 602z\"/>\n <path fill=\"#eadfbd\" d=\"M0 718 720 380v35L42 720zm344 2 376-180v11L371 720zm196 0 180-91v6l-170 85z\"/>\n <path fill=\"#161d20\" d=\"M382 58 720 0v39l-310 69z\"/>\n <path fill=\"#e89b25\" d=\"m287 215 433-142v161z\"/>\n <g transform=\"rotate(-18 343 368)\">\n  <path fill=\"#161d20\" d=\"m201 591 74-396h93l50 396z\"/>\n  <path fill=\"#eadfbd\" d=\"M325 216h25l22 314h-58z\"/>\n  <path fill=\"#d33522\" d=\"M250 319h134l8 64H238z\"/>\n  <path fill=\"#161d20\" d=\"M233 191h176v28H233zm16-95 72-48 76 48v95H249z\"/>\n  <path fill=\"#eedfbd\" d=\"M263 111h116v67H263z\"/>\n  <circle cx=\"345\" cy=\"143\" r=\"27\" fill=\"#e89b25\"/>\n  <path fill=\"#161d20\" d=\"M278 107h14v78h-14zm27 0h7v78h-7zM196 553h230v28H196z\"/>\n </g>\n <path fill=\"#d33522\" d=\"M0 571 720 302v4L0 594zm170 149 550-264v53L294 720z\"/>\n <path d=\"m523 239 87-53-57 67 85-22-88 47zm100 45 49-22-29 30 58-9-64 27z\"/>\n <circle cx=\"75\" cy=\"75\" r=\"39\" fill=\"#eadfbd\"/>\n<rect width=\"100%\" height=\"100%\" fill=\"url(#paper)\"/>\n</svg>","art-crayon":"<svg xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" width=\"960\" height=\"960\" viewBox=\"0 0 720 720\">\n <defs>\n <filter id=\"wax\" x=\"-8%\" y=\"-8%\" width=\"116%\" height=\"116%\" color-interpolation-filters=\"sRGB\">\n  <feTurbulence type=\"fractalNoise\" baseFrequency=\".053 .08\" numOctaves=\"3\" result=\"n\"/>\n  <feDisplacementMap in=\"SourceGraphic\" in2=\"n\" scale=\"8\" xChannelSelector=\"R\" yChannelSelector=\"G\"/>\n </filter>\n <pattern id=\"scratch\" width=\"34\" height=\"26\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(-27)\">\n  <path d=\"M0 5h28M6 9h28M15 16h8M0 23h31\" stroke=\"#fff7cb\" stroke-width=\"2\" opacity=\".42\"/>\n </pattern>\n <g id=\"bird\"><path d=\"M0 0q16-13 35 7 15-19 37-13\" stroke=\"#4b3544\" fill=\"none\" stroke-width=\"8\" stroke-linecap=\"round\"/></g>\n  <filter id=\"grain\" x=\"0\" y=\"0\" width=\"100%\" height=\"100%\" color-interpolation-filters=\"sRGB\">\n   <feTurbulence type=\"fractalNoise\" baseFrequency=\".62\" numOctaves=\"3\" stitchTiles=\"stitch\"/>\n   <feColorMatrix type=\"matrix\" values=\"1.2 1.4 1.4 0 -1.5  1.2 1.4 1.4 0 -1.5  1.2 1.4 1.4 0 -1.5  0 0 0 0 1\"/>\n  </filter>\n  <pattern id=\"paper\" width=\"144\" height=\"144\" patternUnits=\"userSpaceOnUse\">\n   <rect width=\"144\" height=\"144\" filter=\"url(#grain)\" opacity=\"0.15\"/>\n  </pattern>\n </defs>\n <path fill=\"#9bd9e4\" d=\"M0 0h720v720H0z\"/>\n <g filter=\"url(#wax)\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n  <path stroke=\"#ef9433\" fill=\"#ffda47\" stroke-width=\"9\" d=\"M552 89q101-12 98 76t-90 72q-91-4-84-72t76-76z\"/>\n  <path stroke=\"#efa232\" fill=\"none\" stroke-width=\"12\" d=\"m551 58-9-37m69 51 22-32m38 75 33-20m-22 76 24 3m-48 57 34 29m-88 2 19 40m-66-31-1 32m-59-45-17 27m-20-66-29 18m23-98-29-11m61-41-22-29\"/>\n  <path fill=\"#fff6de\" d=\"M0 141q14-51 59-33 12-60 83-38 31 9 34 32 49-19 61 31 26-16 53 24L0 172zm470 241q4-41 49-32 29-45 68-17 31-21 82 16 40-6 57 36z\"/>\n  <use xlink:href=\"#bird\" x=\"130\" y=\"246\"/><use xlink:href=\"#bird\" x=\"78\" y=\"285\"/>\n  <path fill=\"#217ca9\" d=\"M-14 451q81-61 153 2t175-11q53-64 176 0 123 55 240-22v320H-14z\"/>\n  <path fill=\"#729849\" d=\"M-28 455q173-72 323-58 176-5 255 78L-28 580z\"/>\n  <path fill=\"#fff4cf\" stroke=\"#56363a\" stroke-width=\"10\" d=\"m215 454 62-273 97-6 42 270z\"/>\n  <path fill=\"#ee4e38\" d=\"m262 224 112 18 8 56-135-11zm-26 102 156 25 8 57-177-29z\"/>\n  <path fill=\"#e75330\" stroke=\"#603637\" stroke-width=\"9\" d=\"M243 134 317 51l75 74zm11 32 137-7 5 23-137 8z\"/>\n  <path fill=\"#ffdd51\" stroke=\"#543c3b\" stroke-width=\"8\" d=\"m269 131 99-4 3 32-100 5z\"/>\n  <path fill=\"#59403b\" d=\"M293 446v-41q22-38 49-6v49zm14-103v-34h28v36zm0-98 2-35 31-2v36z\"/>\n  <path fill=\"#ffdd53\" d=\"M313 341v-25l16 1-1 22z\"/>\n  <path fill=\"#fa6745\" stroke=\"#714032\" stroke-width=\"6\" d=\"M314 52V19l67 11z\"/>\n  <path fill=\"#ffecb5\" stroke=\"#513c37\" stroke-width=\"7\" d=\"m82 462-2-66 42-50 60 47-1 63z\"/>\n  <path stroke=\"#fc6c40\" fill=\"none\" stroke-width=\"17\" d=\"m66 407 56-66 72 53\"/>\n  <path fill=\"#524140\" d=\"M115 455v-36h27v36z\"/>\n  <path fill=\"#38b5bc\" d=\"M-15 496q70-54 137-6t158-12q71-37 128 3t154-3q85-29 171 14v248H-15z\"/>\n  <path fill=\"#187da3\" d=\"M-15 586q70-54 137-6t158-12q71-37 128 3t154-3q85-29 171 14v160H-15z\"/>\n  <path fill=\"none\" stroke=\"#b6eff4\" stroke-width=\"6\" d=\"M0 531l12 -3M117 532l13 -2M234 535l14 -1M351 540l15 0M468 547l16 1M585 556l17 2M4 567l18 3M121 580l19 -3M238 595l20 -2M355 612l21 -1M472 631l22 0M589 652l23 1M8 675l24 2M125 700l25 3M242 555l26 -3M359 584l27 -2M476 615l28 -1M593 648l29 0M12 683l30 1M129 548l12 2M246 587l13 3M363 628l14 -3M480 671l15 -2M597 544l16 -1M16 591l17 0M133 640l18 1M250 691l19 2M367 572l20 3M484 627l21 -3M601 684l22 -2M20 571l23 -1M137 632l24 0M254 695l25 1M371 588l26 2M488 655l27 3M605 552l28 -3M24 623l29 -2M141 696l30 -1M258 599l12 0M375 676l13 1M492 583l14 2M609 664l15 3M28 575l16 -3M145 660l17 -2M262 575l18 -1M379 664l19 0M496 583l20 1M613 676l21 2M32 599l22 3M149 696l23 -3M266 623l24 -2M383 552l25 -1M500 655l26 0M617 588l27 1M36 695l28 2M153 632l29 3M270 571l30 -3M387 684l12 -2M504 627l13 -1M621 572l14 0M40 691l15 1M157 640l16 2M274 591l17 3M391 544l18 -3M508 671l19 -2M625 628l20 -1M44 587l21 0M161 548l22 1M278 683l23 2M395 648l24 3\"/>\n  <path fill=\"#f65a42\" stroke=\"#503842\" stroke-width=\"9\" d=\"M404 599q94 17 231-4-52 101-185 61z\"/>\n  <path fill=\"#ffe653\" stroke=\"#543942\" stroke-width=\"7\" d=\"M514 441v172zm-7 20-74 116 74 3z\"/>\n  <path fill=\"#fff2d6\" stroke=\"#503842\" stroke-width=\"7\" d=\"m524 485 88 83-85 6Z\"/>\n  <path fill=\"#fff3c8\" d=\"M406 647q47 19 86 16l-39 7-54-7z\"/>\n </g>\n <path fill=\"url(#scratch)\" opacity=\".54\" d=\"M0 0h720v720H0z\"/>\n<rect width=\"100%\" height=\"100%\" fill=\"url(#paper)\"/>\n</svg>","art-cyanotype":"<svg xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" width=\"960\" height=\"960\" viewBox=\"0 0 720 720\">\n <defs>\n <pattern id=\"grid\" width=\"80\" height=\"80\" patternUnits=\"userSpaceOnUse\">\n  <path fill=\"none\" stroke=\"#4e9caf\" stroke-width=\"1\" opacity=\".4\" d=\"M0 20h80M0 40h80M0 60h80M20 0v80M40 0v80M60 0v80\"/>\n  <path d=\"M0 80V0h80\" fill=\"none\" stroke=\"#82bdca\" stroke-width=\"2\"/>\n </pattern>\n <pattern id=\"cut\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(42)\"><path d=\"M0 0v7\" stroke=\"#acdede\" stroke-width=\"2\"/></pattern>\n <g id=\"cross\" stroke-width=\"2\"><path d=\"M-12 0h24M0-12v24\"/><circle r=\"7\"/></g>\n  <filter id=\"grain\" x=\"0\" y=\"0\" width=\"100%\" height=\"100%\" color-interpolation-filters=\"sRGB\">\n   <feTurbulence type=\"fractalNoise\" baseFrequency=\".62\" numOctaves=\"3\" stitchTiles=\"stitch\"/>\n   <feColorMatrix type=\"matrix\" values=\"1.2 1.4 1.4 0 -1.5  1.2 1.4 1.4 0 -1.5  1.2 1.4 1.4 0 -1.5  0 0 0 0 1\"/>\n  </filter>\n  <pattern id=\"paper\" width=\"144\" height=\"144\" patternUnits=\"userSpaceOnUse\">\n   <rect width=\"144\" height=\"144\" filter=\"url(#grain)\" opacity=\"0.05\"/>\n  </pattern>\n </defs>\n <path fill=\"#0b436d\" d=\"M0 0h720v720H0z\"/><path fill=\"url(#grid)\" d=\"M0 0h720v720H0z\"/>\n <g fill=\"none\" stroke=\"#dbf4dd\" stroke-width=\"2\">\n  <path d=\"M48 76h627M48 598h627M97 28v644M620 28v644M65 95v479m-8-464 8-15 8 15m-16 450 8 14 8-14M110 653h500m-490-6-10 6 10 6m480-12 10 6-10 6\"/>\n  <path stroke-dasharray=\"10 6 2 6\" d=\"M275 23v651M35 209h645M35 533h633M372 368h299M531 99v494\"/>\n  <path d=\"M132 620v17M146 620v7M160 620v7M174 620v7M188 620v7M202 620v17M216 620v7M230 620v7M244 620v7M258 620v7M272 620v17M286 620v7M300 620v7M314 620v7M328 620v7M342 620v17M356 620v7M370 620v7M384 620v7M398 620v7M412 620v17M426 620v7M440 620v7M454 620v7M468 620v7M482 620v17M496 620v7M510 620v7M524 620v7M538 620v7M552 620v17M566 620v7\"/>\n  <g stroke-width=\"5\" fill=\"#0d4b74\">\n   <path d=\"m155 531 64-305h111l65 305z\"/>\n   <path d=\"M140 536h269v22H140zm-15 22h299v23H125z\"/>\n   <path d=\"M185 205h179v22H185zm36-80h107v80H221zm-16 0q70-94 140 0z\"/>\n  </g>\n  <path fill=\"url(#cut)\" d=\"M275 226h54l65 304h-39l-50-277h-30zm0 306h133v25H275zm0 26h149v24H275z\"/>\n  <path stroke-width=\"3.5\" d=\"M186 204v-38h34m109 0h35v38m-156-37v37m134-37v37m-87-79v80m41-80v80m-24-127V44m-12 5h25\"/>\n  <path stroke-width=\"3\" d=\"M306 266h-94m101 37H202m118 36H195m134 36H186m150 37H180m162 36H173m177 39H165M240 526v-54a20 20 0 0 1 40 0v54\"/>\n  <path d=\"m308 266-61 37 73 36-74 36 90 37-56 36 70 39-70 39M282 247v277\" stroke-width=\"2\"/>\n  <circle cx=\"275\" cy=\"165\" r=\"14\" fill=\"#ffd679\" stroke=\"none\"/>\n  <path stroke=\"#fed672\" d=\"m290 165 285-63M290 165l285 53\"/>\n  <circle cx=\"531\" cy=\"368\" r=\"84\" stroke-width=\"4\"/>\n  <circle cx=\"531\" cy=\"368\" r=\"66\" fill=\"url(#cut)\"/><circle cx=\"531\" cy=\"368\" r=\"48\" fill=\"#0b436d\"/>\n  <path d=\"m531 284 56 21 28 63-28 63-56 21-56-21-28-63 28-63zM531 321v47h46m-46 0 33 33m-33-33 43 16m-43-16 18 44m-18-44 44-20m-44 20 33-34\"/>\n  <circle cx=\"531\" cy=\"368\" r=\"6\" fill=\"#fce4a8\"/>\n  <use xlink:href=\"#cross\" x=\"97\" y=\"76\"/><use xlink:href=\"#cross\" x=\"620\" y=\"76\"/><use xlink:href=\"#cross\" x=\"97\" y=\"598\"/><use xlink:href=\"#cross\" x=\"620\" y=\"598\"/>\n  <path d=\"m462 509 17 23 15-9 30 26 35-30 16 7 29-39m-142 57 34 15 28 14 46-19 34-23\" stroke-width=\"3\"/>\n </g>\n<rect width=\"100%\" height=\"100%\" fill=\"url(#paper)\"/>\n</svg>","art-inkwash":"<svg xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" width=\"960\" height=\"960\" viewBox=\"0 0 720 720\">\n <defs>\n <filter id=\"ink\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"140%\">\n  <feTurbulence type=\"fractalNoise\" baseFrequency=\".028 .04\" numOctaves=\"4\" result=\"grain\"/>\n  <feDisplacementMap in=\"SourceGraphic\" in2=\"grain\" scale=\"16\" xChannelSelector=\"R\" yChannelSelector=\"G\"/>\n </filter>\n <linearGradient id=\"fog\" x2=\"0\" y2=\"1\"><stop stop-color=\"#607476\" stop-opacity=\".7\"/><stop offset=\"1\" stop-color=\"#607476\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"rock\" x2=\".35\" y2=\"1\"><stop stop-color=\"#1a3234\"/><stop offset=\"1\" stop-color=\"#1a3234\" stop-opacity=\".05\"/></linearGradient>\n <path id=\"needles\" d=\"M-20 -38l0 -5M-19.53 -37l9 -6M-19.06 -36l10 -7M-18.59 -35l2 -8M-18.12 -38l-7 -9M-17.65 -37l-11 -10M-17.18 -36l-5 -11M-16.71 -35l5 -12M-16.240000000000002 -38l11 -13M-15.77 -37l7 -14M-15.3 -36l-3 -15M-14.83 -35l-10 -16M-14.36 -38l-9 -17M-13.89 -37l1 -5M-13.42 -36l9 -6M-12.95 -35l10 -7M-12.48 -38l2 -8M-12.010000000000002 -37l-8 -9M-11.540000000000001 -36l-11 -10M-11.07 -35l-4 -11M-10.600000000000001 -38l6 -12M-10.13 -37l11 -13M-9.66 -36l6 -14M-9.190000000000001 -35l-4 -15M-8.72 -38l-11 -16M-8.25 -37l-8 -17M-7.780000000000001 -36l1 -5M-7.3100000000000005 -35l10 -6M-6.84 -38l10 -7M-6.370000000000001 -37l1 -8M-5.9 -36l-8 -9M-5.4300000000000015 -35l-11 -10M-4.960000000000001 -38l-4 -11M-4.49 -37l6 -12M-4.020000000000001 -36l11 -13M-3.5500000000000007 -35l6 -14M-3.080000000000002 -38l-4 -15M-2.6099999999999994 -37l-11 -16M-2.1400000000000006 -36l-8 -17M-1.6700000000000017 -35l2 -5M-1.2000000000000028 -38l10 -6M-0.7300000000000004 -37l9 -7M-0.26000000000000156 -36l1 -8M0.2099999999999973 -35l-9 -9M0.6799999999999997 -38l-10 -10M1.1499999999999986 -37l-3 -11M1.6199999999999974 -36l7 -12M2.09 -35l11 -13M2.5599999999999987 -38l5 -14M3.0299999999999976 -37l-5 -15M3.5 -36l-11 -16M3.969999999999999 -35l-7 -17M4.439999999999998 -38l2 -5M4.91 -37l10 -6M5.379999999999999 -36l9 -7M5.849999999999998 -35l0 -8M6.32 -38l-9 -9M6.789999999999999 -37l-10 -10M7.259999999999998 -36l-3 -11M7.729999999999997 -35l7 -12M8.2 -38l11 -13M8.669999999999998 -37l5 -14M9.139999999999997 -36l-5 -15M9.61 -35l-11 -16M10.079999999999998 -38l-7 -17M10.549999999999997 -37l3 -5M11.02 -36l10 -6M11.489999999999998 -35l9 -7M11.959999999999997 -38l-1 -8M12.43 -37l-9 -9M12.899999999999999 -36l-10 -10M13.369999999999997 -35l-2 -11M13.839999999999996 -38l8 -12M14.309999999999995 -37l11 -13M14.780000000000001 -36l4 -14M15.25 -35l-6 -15M15.719999999999999 -38l-11 -16M16.189999999999998 -37l-6 -17M16.659999999999997 -36l4 -5M17.129999999999995 -35l11 -6M17.599999999999994 -38l8 -7M18.07 -37l-1 -8M18.54 -36l-10 -9M19.009999999999998 -35l-10 -10\" stroke=\"#202c27\" stroke-width=\"1.8\"/>\n  <filter id=\"grain\" x=\"0\" y=\"0\" width=\"100%\" height=\"100%\" color-interpolation-filters=\"sRGB\">\n   <feTurbulence type=\"fractalNoise\" baseFrequency=\".62\" numOctaves=\"3\" stitchTiles=\"stitch\"/>\n   <feColorMatrix type=\"matrix\" values=\"1.2 1.4 1.4 0 -1.5  1.2 1.4 1.4 0 -1.5  1.2 1.4 1.4 0 -1.5  0 0 0 0 1\"/>\n  </filter>\n  <pattern id=\"paper\" width=\"144\" height=\"144\" patternUnits=\"userSpaceOnUse\">\n   <rect width=\"144\" height=\"144\" filter=\"url(#grain)\" opacity=\"0.096\"/>\n  </pattern>\n </defs>\n <path fill=\"#f3ecda\" d=\"M0 0h720v720H0z\"/>\n <circle cx=\"236\" cy=\"196\" r=\"62\" fill=\"#c64e31\" filter=\"url(#ink)\"/>\n <g filter=\"url(#ink)\">\n  <path fill=\"url(#fog)\" opacity=\".65\" d=\"M-40 190 90 217 121 254 173 275 210 325 306 357 377 311 419 295 477 219 547 201 588 148 636 169 746 95v332H-40z\"/>\n  <path fill=\"url(#fog)\" d=\"M-30 249q121 26 194 96l72 9 32 43 60-8 108-58 72-12 52-57 61-19 100-61v304H-30z\"/>\n  <path fill=\"url(#fog)\" d=\"m760 237-109 33-75 72-72 33-68 37-41 3-76 66h441z\"/>\n  <path fill=\"#354642\" opacity=\".76\" d=\"m762 281-140 82-63 5-32 20-34-4-92 65-52 9-67 33 84-10 143-5 155 12 98-8z\"/>\n  <path fill=\"url(#rock)\" d=\"m748 371-119 4-89 39-25 30-67 26-43 19-110 21 101-8 54 21 124 6 174-14z\"/>\n </g>\n <g fill=\"#233330\">\n  <path d=\"m462 413 17-134h45l21 125-13-6-14-106-35 1-13 119zm-1-134 77-2-3 8-68 3zm13-41 27-24 29 22-4 6-49 2zm6-2 6 3-2 37h-4zm42 1 6 5-1 34h-6zm-25 79h6l-1 15h-6z\"/>\n  <path fill=\"#ebe7d7\" d=\"m464 409 19-116 35-1 15 109z\"/>\n  <path fill=\"#7e8780\" d=\"M505 292h14l15 109-19 3z\"/>\n  <path d=\"M487 348h8v14h-9zm4-38h7v16h-8zm3 93v-15a7 7 0 0 1 14 0v15zm-21-127h53v3h-53z\"/>\n  <path fill=\"#bf4827\" d=\"M499 244h8v28h-8z\"/>\n  <path d=\"M312 278q18-5 25 3 17-14 34-10-18 2-33 17-14-9-26-10zm53-16q8-3 17 2 8-10 20-7-12 1-20 12-9-7-17-7zm-77 37q14-6 25-2 9-8 18-5-13 3-18 9z\"/>\n </g>\n <path stroke=\"#85928c\" fill=\"none\" stroke-width=\"2\" d=\"M1 460h147m32 46h107m141 32h140m-401 13h89m12-84h41m-60 111h106m92 38h130m-82-33h125m-293 77h270m-85-14h119\"/>\n <path fill=\"#36433b\" d=\"M222 533q40 6 83-4-21 21-74 11zm17-9 12-34 2 32zm13-29 22 28h-20z\"/>\n <path fill=\"#263632\" filter=\"url(#ink)\" d=\"M-28 350q92 92 176 249l127 92 110 55H-28z\"/>\n <path fill=\"none\" stroke=\"#223232\" stroke-width=\"9\" d=\"M120 597q-27-74-34-148 62-53 100-40M91 538q84 21 148-26M81 468q-68-43-55-103M20 425l71-78\"/>\n <path d=\"M6 371q56-20 84-14m50 51 41 10m1 111 50-12\" stroke=\"#223232\" stroke-width=\"5\" fill=\"none\"/>\n <use xlink:href=\"#needles\" transform=\"translate(53 470) scale(2.4)\"/>\n <use xlink:href=\"#needles\" transform=\"translate(153 488) scale(1.7)\"/>\n <use xlink:href=\"#needles\" transform=\"translate(183 647) scale(2.5)\"/>\n <use xlink:href=\"#needles\" transform=\"translate(99 435) scale(1.8)\"/>\n <use xlink:href=\"#needles\" transform=\"translate(239 570) scale(1.3)\"/>\n<rect width=\"100%\" height=\"100%\" fill=\"url(#paper)\"/>\n</svg>","art-papercut":"<svg xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" width=\"960\" height=\"960\" viewBox=\"0 0 720 720\">\n <defs>\n  <filter id=\"shadow\" x=\"-30%\" y=\"-60%\" width=\"160%\" height=\"220%\"><feDropShadow dx=\"6\" dy=\"11\" stdDeviation=\"7\" flood-color=\"#102541\" flood-opacity=\".42\"/></filter>\n  <path id=\"petal\" d=\"M0 0Q12-104 120-132Q99-21 0 0\"/>\n  <g id=\"reed\"><use xlink:href=\"#petal\"/><use xlink:href=\"#petal\" transform=\"rotate(-67) scale(.7)\"/><use xlink:href=\"#petal\" transform=\"rotate(28) scale(.72)\"/></g>\n  <filter id=\"grain\" x=\"0\" y=\"0\" width=\"100%\" height=\"100%\" color-interpolation-filters=\"sRGB\">\n   <feTurbulence type=\"fractalNoise\" baseFrequency=\".62\" numOctaves=\"3\" stitchTiles=\"stitch\"/>\n   <feColorMatrix type=\"matrix\" values=\"1.2 1.4 1.4 0 -1.5  1.2 1.4 1.4 0 -1.5  1.2 1.4 1.4 0 -1.5  0 0 0 0 1\"/>\n  </filter>\n  <pattern id=\"paper\" width=\"144\" height=\"144\" patternUnits=\"userSpaceOnUse\">\n   <rect width=\"144\" height=\"144\" filter=\"url(#grain)\" opacity=\"0.065\"/>\n  </pattern>\n </defs>\n <path fill=\"#e7b8a6\" d=\"M0 0h720v720H0z\"/>\n <circle cx=\"431\" cy=\"219\" r=\"158\" fill=\"#f8d993\" filter=\"url(#shadow)\"/>\n <path fill=\"#fff4d8\" filter=\"url(#shadow)\" d=\"M-10 233v-61q37-91 122-16 54-32 92 35 73-5 108 42zm744-48H454q8-53 83-46 12-76 100-38 53-42 97-10z\"/>\n <path fill=\"#947b89\" filter=\"url(#shadow)\" d=\"M0 272q113-11 198 82t243 5Q592 238 720 300v220H0z\"/>\n <path fill=\"#756f81\" filter=\"url(#shadow)\" d=\"M0 366q145-102 253 30t467-61v168H0z\"/>\n <g filter=\"url(#shadow)\">\n  <path fill=\"#fff0d5\" d=\"m270 404 31-196h72l31 196z\"/>\n  <path fill=\"#b9bdac\" d=\"m334 206 15 202h55l-31-200z\"/>\n  <path fill=\"#cf613c\" d=\"m294 248 81-8 10 46-99 11z\"/>\n  <path fill=\"#193f4d\" d=\"M282 190h109v23H282zm12-50 43-38 47 38v52h-90z\"/>\n  <path fill=\"#faad47\" d=\"M304 145h69v41h-69z\"/>\n  <path fill=\"#fff5bb\" d=\"M320 145h35v41h-35z\"/>\n  <path fill=\"#153644\" d=\"M308 321h14v24h-14zm12 81v-26a14 14 0 0 1 28 0v26z\"/>\n </g>\n <path fill=\"#467358\" filter=\"url(#shadow)\" d=\"M134 426q110-85 318-29 58-5 120 42l-51 40H113z\"/>\n <g filter=\"url(#shadow)\"><path fill=\"#55a490\" d=\"M-7 450 q105 -84 238 -5 t260 -8 t240 2v326H-7z\"/><path fill=\"none\" stroke=\"#b7d8ad\" stroke-width=\"3\" d=\"M-10 453q105 -84 238 -5t260-8t240 2\"/></g>\n <g filter=\"url(#shadow)\"><path fill=\"#278487\" d=\"M-7 504 q105 -56 238 -5 t260 -8 t240 2v326H-7z\"/><path fill=\"none\" stroke=\"#b7d8ad\" stroke-width=\"3\" d=\"M-10 507q105 -56 238 -5t260-8t240 2\"/></g>\n <g filter=\"url(#shadow)\"><path fill=\"#1c626a\" d=\"M-7 558 q105 -28 238 -5 t260 -8 t240 2v326H-7z\"/><path fill=\"none\" stroke=\"#b7d8ad\" stroke-width=\"3\" d=\"M-10 561q105 -28 238 -5t260-8t240 2\"/></g>\n <g filter=\"url(#shadow)\"><path fill=\"#124855\" d=\"M-7 612 q105 0 238 -5 t260 -8 t240 2v326H-7z\"/><path fill=\"none\" stroke=\"#b7d8ad\" stroke-width=\"3\" d=\"M-10 615q105 0 238 -5t260-8t240 2\"/></g>\n <g filter=\"url(#shadow)\"><path fill=\"#133948\" d=\"M-7 666 q105 28 238 -5 t260 -8 t240 2v326H-7z\"/><path fill=\"none\" stroke=\"#b7d8ad\" stroke-width=\"3\" d=\"M-10 669q105 28 238 -5t260-8t240 2\"/></g>\n <g filter=\"url(#shadow)\" fill=\"#143743\"><use xlink:href=\"#reed\" transform=\"translate(58 655) rotate(7) scale(1.36)\"/><use xlink:href=\"#reed\" transform=\"translate(650 674) scale(-1.25 1.4)\"/></g>\n <g filter=\"url(#shadow)\" fill=\"#eda054\"><use xlink:href=\"#reed\" transform=\"translate(34 747) rotate(-21) scale(1.3)\"/><use xlink:href=\"#reed\" transform=\"translate(673 750) rotate(13) scale(-1.1 1.2)\"/></g>\n <path fill=\"#fff3ca\" filter=\"url(#shadow)\" d=\"M103 292q28-14 48 3 15-22 41-20-21 7-37 35-21-18-52-18zm340-33q32-12 47 7 12-24 60-28-41 18-55 45-27-20-52-24z\"/>\n<rect width=\"100%\" height=\"100%\" fill=\"url(#paper)\"/>\n</svg>","art-pixel":"<svg xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" width=\"960\" height=\"960\" viewBox=\"0 0 96 96\" shape-rendering=\"crispEdges\">\n <defs>\n  <path id=\"spark\" d=\"M0-2h1v2h2v1H1v2H0V1h-2V0h2z\"/>\n  <path id=\"fir\" d=\"M0 0v-4h-4v-2h1v-2h1v-2h-1v-2h1v-2h1v-2h1v-3h1v3h1v2h1v2h1v2H3v2h1v2h1v2H1v4z\"/>\n\n </defs>\n <path fill=\"#151e4d\" d=\"M0 0h96v96H0z\"/>\n <path fill=\"#31337a\" d=\"M0 21h96v46H0z\"/>\n <path fill=\"#5250a1\" d=\"M0 35h96v25H0z\"/>\n <path fill=\"#9573bf\" d=\"M0 47h96v19H0z\"/>\n <path fill=\"#ffd97b\" d=\"M67 9h8v1h-4v2h-3v3h-1v7h2v3h3v1h6v-1h3v-2h2v4h-2v2h-3v2H66v-2h-4v-3h-2V15h2v-3h2v-2h3z\"/>\n <g fill=\"#f3edc7\">\n  <path d=\"M0 0h1v1h-1z\"/> <path d=\"M83 13h1v1h-1z\"/> <path d=\"M72 9h1v1h-1z\"/> <path d=\"M61 31h1v1h-1z\"/> <path d=\"M50 36h1v1h-1z\"/> <path d=\"M39 24h1v1h-1z\"/> <path d=\"M28 38h1v1h-1z\"/> <path d=\"M17 35h1v1h-1z\"/> <path d=\"M6 15h1v1h-1z\"/> <path d=\"M89 21h1v1h-1z\"/> <path d=\"M78 10h1v1h-1z\"/> <path d=\"M67 25h1v1h-1z\"/> <path d=\"M56 23h1v1h-1z\"/> <path d=\"M45 4h1v1h-1z\"/> <path d=\"M34 11h1v1h-1z\"/> <path d=\"M23 1h1v1h-1z\"/> <path d=\"M12 17h1v1h-1z\"/> <path d=\"M1 16h1v1h-1z\"/> <path d=\"M84 41h1v1h-1z\"/> <path d=\"M73 6h1v1h-1z\"/> <path d=\"M62 40h1v1h-1z\"/> <path d=\"M51 14h1v1h-1z\"/> <path d=\"M40 14h1v1h-1z\"/> <path d=\"M29 40h1v1h-1z\"/> <path d=\"M18 6h1v1h-1z\"/> <path d=\"M7 41h1v1h-1z\"/> <path d=\"M90 16h1v1h-1z\"/> <path d=\"M79 17h1v1h-1z\"/>\n  <use xlink:href=\"#spark\" x=\"22\" y=\"17\"/><use xlink:href=\"#spark\" x=\"52\" y=\"8\"/><use xlink:href=\"#spark\" x=\"82\" y=\"38\"/><use xlink:href=\"#spark\" x=\"13\" y=\"40\"/>\n </g>\n <path fill=\"#d8a1d4\" d=\"M0 44h20v1H0zm0 5h29v1H0zm96-9H60v1h36zm-20-3h20v2H76z\"/>\n <path fill=\"#49408c\" d=\"M0 51h7v2h5v2h5v2h8v4h27v-4h6v-4h5v-1h3v-2h5v3h5v3h6v-2h8v-3h6v12H0z\"/>\n <path fill=\"#176d9e\" d=\"M0 62h96v34H0z\"/>\n <path fill=\"#163b73\" d=\"M0 66h96v30H0z\"/>\n <path fill=\"#106294\" d=\"M0 72h96v1H0zm0 5h83v1H0zm0 6h95v2H0zm0 5h65v1H0z\"/>\n <path fill=\"#ffe595\" d=\"M62 62h20v1H62zm4 3h14v1H66zm-7 3h17v1H59zm8 3h16v1H67zm0 4h8v1h-8zm4 4h9v1h-9zm-8 2h10v1H63zm2 7h12v1H65z\"/>\n <path fill=\"#ffe68a\" opacity=\".6\" d=\"M44 27h8v-1h8v-1h8v-1h8v-1h8v-1h12v14H84v-1h-8v-1h-8v-1h-8v-1h-8v-1h-8z\"/>\n <path fill=\"#111936\" d=\"M27 62v-7h1v-8h1V36h-3v-3h4v-8h-2v-2h3v-2h3v-2h2v-4h2v4h2v2h3v2h3v2h-2v8h4v3h-3v11h1v8h1v7z\"/>\n <path fill=\"#e9d9ca\" d=\"M31 36h12v11h1v10H30V47h1z\"/>\n <path fill=\"#8688ba\" d=\"M31 36h5v21h-6V47h1z\"/>\n <path fill=\"#ea5a57\" d=\"M31 40h12v6H31zm-1 12h14v5H30zm4-30h6v1h2v1H32v-1h2z\"/>\n <path fill=\"#ffdd75\" d=\"M32 26h10v7H32zm5 21h2v3h-2z\"/>\n <path fill=\"#fff7bc\" d=\"M35 27h6v5h-6z\"/>\n <path fill=\"#284b77\" d=\"M0 57h9v4h10v-2h9v-3h19v3h6v3h3v4h5v2h-7v4H22v4H0z\"/>\n <path fill=\"#101d39\" d=\"M0 60h15v2h9v-3h13v2h7v-3h5v4h4v6h-4v2h-4v1H32v3H12v4H0zm0 22h6v-2h8v3h7v3h11v4h6v4h11v2H0zm96-10h-6v4h-4v8h-7v6h-4v2h-7v4h28z\"/>\n <g fill=\"#101d39\"><use xlink:href=\"#fir\" x=\"9\" y=\"64\"/><use xlink:href=\"#fir\" x=\"19\" y=\"67\"/><use xlink:href=\"#fir\" x=\"91\" y=\"86\"/></g>\n <g fill=\"#84deda\"><use xlink:href=\"#spark\" x=\"60\" y=\"74\"/><use xlink:href=\"#spark\" x=\"45\" y=\"81\"/><use xlink:href=\"#spark\" x=\"65\" y=\"91\"/></g>\n\n</svg>","art-porcelain":"<svg xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" width=\"960\" height=\"960\" viewBox=\"0 0 720 720\">\n <defs>\n <clipPath id=\"rim\"><circle cx=\"360\" cy=\"360\" r=\"262\"/></clipPath>\n <path id=\"floret\" d=\"M360 74q-42-30-4-45l4 20 6-19q36 18-6 44m-13-4q-22 12-26-18 24 1 26 18m26 0q0-16 24-18-5 29-24 18\"/>\n <path id=\"surf\" d=\"M-30 0a30 30 0 0 1 60 0m-53 0a23 23 0 0 1 46 0m-39 0a16 16 0 0 1 32 0m-24 0a8 8 0 0 1 16 0\" fill=\"#eff5ec\"/>\n <path id=\"cloud\" d=\"M0 0q-24-15 0-22 10-24 38-12 24-36 45-19 22 21-8 30-13 3-13-8m18 8Q92-39 121-20L171 0H0q-5-17 19-10h77\" fill=\"#eff5ec\" stroke-width=\"4\"/>\n  <filter id=\"grain\" x=\"0\" y=\"0\" width=\"100%\" height=\"100%\" color-interpolation-filters=\"sRGB\">\n   <feTurbulence type=\"fractalNoise\" baseFrequency=\".62\" numOctaves=\"3\" stitchTiles=\"stitch\"/>\n   <feColorMatrix type=\"matrix\" values=\"1.2 1.4 1.4 0 -1.5  1.2 1.4 1.4 0 -1.5  1.2 1.4 1.4 0 -1.5  0 0 0 0 1\"/>\n  </filter>\n  <pattern id=\"paper\" width=\"144\" height=\"144\" patternUnits=\"userSpaceOnUse\">\n   <rect width=\"144\" height=\"144\" filter=\"url(#grain)\" opacity=\"0.035\"/>\n  </pattern>\n </defs>\n <path fill=\"#173b7a\" d=\"M0 0h720v720H0z\"/>\n <circle cx=\"360\" cy=\"360\" r=\"349\" fill=\"#eff5ec\"/>\n <g stroke=\"#163c83\" stroke-width=\"5\" fill=\"none\"><circle cx=\"360\" cy=\"360\" r=\"338\"/><circle cx=\"360\" cy=\"360\" r=\"276\"/><circle cx=\"360\" cy=\"360\" r=\"264\" stroke-width=\"9\"/></g>\n <g fill=\"#184d9a\"><use xlink:href=\"#floret\" transform=\"rotate(0 360 360)\"/><use xlink:href=\"#floret\" transform=\"rotate(15 360 360)\"/><use xlink:href=\"#floret\" transform=\"rotate(30 360 360)\"/><use xlink:href=\"#floret\" transform=\"rotate(45 360 360)\"/><use xlink:href=\"#floret\" transform=\"rotate(60 360 360)\"/><use xlink:href=\"#floret\" transform=\"rotate(75 360 360)\"/><use xlink:href=\"#floret\" transform=\"rotate(90 360 360)\"/><use xlink:href=\"#floret\" transform=\"rotate(105 360 360)\"/><use xlink:href=\"#floret\" transform=\"rotate(120 360 360)\"/><use xlink:href=\"#floret\" transform=\"rotate(135 360 360)\"/><use xlink:href=\"#floret\" transform=\"rotate(150 360 360)\"/><use xlink:href=\"#floret\" transform=\"rotate(165 360 360)\"/><use xlink:href=\"#floret\" transform=\"rotate(180 360 360)\"/><use xlink:href=\"#floret\" transform=\"rotate(195 360 360)\"/><use xlink:href=\"#floret\" transform=\"rotate(210 360 360)\"/><use xlink:href=\"#floret\" transform=\"rotate(225 360 360)\"/><use xlink:href=\"#floret\" transform=\"rotate(240 360 360)\"/><use xlink:href=\"#floret\" transform=\"rotate(255 360 360)\"/><use xlink:href=\"#floret\" transform=\"rotate(270 360 360)\"/><use xlink:href=\"#floret\" transform=\"rotate(285 360 360)\"/><use xlink:href=\"#floret\" transform=\"rotate(300 360 360)\"/><use xlink:href=\"#floret\" transform=\"rotate(315 360 360)\"/><use xlink:href=\"#floret\" transform=\"rotate(330 360 360)\"/><use xlink:href=\"#floret\" transform=\"rotate(345 360 360)\"/></g>\n <g clip-path=\"url(#rim)\" stroke=\"#163c83\" stroke-width=\"4\" fill=\"#eff5ec\" stroke-linejoin=\"round\">\n  <circle cx=\"431\" cy=\"249\" r=\"88\" fill=\"#aacddc\" stroke=\"none\"/>\n  <use xlink:href=\"#cloud\" x=\"117\" y=\"269\"/>\n  <use xlink:href=\"#cloud\" x=\"402\" y=\"206\"/>\n  <path d=\"M0 304 84 325 123 304 157 355 185 339 232 377 276 356 331 389 400 367 489 335 507 363 540 296 641 391v82H0z\" fill=\"#7fabca\"/>\n  <path d=\"m88 338 62 58 31-12 57 24 45-18 48 36 94-27 79-16 101-58v109H83z\" fill=\"#205ca2\"/>\n  <path d=\"m286 407 41-174h67l42 174zm29-174v-13h93v13zm9-47 37-38 38 38v35h-75z\"/>\n  <path fill=\"#163c83\" d=\"M307 187q47-12 54-40 20 34 54 40zm15 33h80v9h-80zm-6 53h88l5 18H311zm-14 55h117l4 17H298zm46 82v-32a13 13 0 0 1 26 0v32z\"/>\n  <path d=\"M344 184v39m33-39v39m-43 21h53m-64 16h74m-78 40h85m-86 16h91m-99 38h104\"/>\n  <circle cx=\"360\" cy=\"203\" r=\"7\" fill=\"#205ca2\"/>\n  <path d=\"M155 456q44-44 98-41 70-37 175-7 74-11 144 55z\" fill=\"#184d9a\"/>\n  <g stroke-width=\"3.5\"><use xlink:href=\"#surf\" x=\"60\" y=\"462\"/><use xlink:href=\"#surf\" x=\"120\" y=\"462\"/><use xlink:href=\"#surf\" x=\"180\" y=\"462\"/><use xlink:href=\"#surf\" x=\"240\" y=\"462\"/><use xlink:href=\"#surf\" x=\"300\" y=\"462\"/><use xlink:href=\"#surf\" x=\"360\" y=\"462\"/><use xlink:href=\"#surf\" x=\"420\" y=\"462\"/><use xlink:href=\"#surf\" x=\"480\" y=\"462\"/><use xlink:href=\"#surf\" x=\"540\" y=\"462\"/><use xlink:href=\"#surf\" x=\"600\" y=\"462\"/>\n<use xlink:href=\"#surf\" x=\"90\" y=\"494\"/><use xlink:href=\"#surf\" x=\"150\" y=\"494\"/><use xlink:href=\"#surf\" x=\"210\" y=\"494\"/><use xlink:href=\"#surf\" x=\"270\" y=\"494\"/><use xlink:href=\"#surf\" x=\"330\" y=\"494\"/><use xlink:href=\"#surf\" x=\"390\" y=\"494\"/><use xlink:href=\"#surf\" x=\"450\" y=\"494\"/><use xlink:href=\"#surf\" x=\"510\" y=\"494\"/><use xlink:href=\"#surf\" x=\"570\" y=\"494\"/><use xlink:href=\"#surf\" x=\"630\" y=\"494\"/>\n<use xlink:href=\"#surf\" x=\"60\" y=\"526\"/><use xlink:href=\"#surf\" x=\"120\" y=\"526\"/><use xlink:href=\"#surf\" x=\"180\" y=\"526\"/><use xlink:href=\"#surf\" x=\"240\" y=\"526\"/><use xlink:href=\"#surf\" x=\"300\" y=\"526\"/><use xlink:href=\"#surf\" x=\"360\" y=\"526\"/><use xlink:href=\"#surf\" x=\"420\" y=\"526\"/><use xlink:href=\"#surf\" x=\"480\" y=\"526\"/><use xlink:href=\"#surf\" x=\"540\" y=\"526\"/><use xlink:href=\"#surf\" x=\"600\" y=\"526\"/>\n<use xlink:href=\"#surf\" x=\"90\" y=\"558\"/><use xlink:href=\"#surf\" x=\"150\" y=\"558\"/><use xlink:href=\"#surf\" x=\"210\" y=\"558\"/><use xlink:href=\"#surf\" x=\"270\" y=\"558\"/><use xlink:href=\"#surf\" x=\"330\" y=\"558\"/><use xlink:href=\"#surf\" x=\"390\" y=\"558\"/><use xlink:href=\"#surf\" x=\"450\" y=\"558\"/><use xlink:href=\"#surf\" x=\"510\" y=\"558\"/><use xlink:href=\"#surf\" x=\"570\" y=\"558\"/><use xlink:href=\"#surf\" x=\"630\" y=\"558\"/>\n<use xlink:href=\"#surf\" x=\"60\" y=\"590\"/><use xlink:href=\"#surf\" x=\"120\" y=\"590\"/><use xlink:href=\"#surf\" x=\"180\" y=\"590\"/><use xlink:href=\"#surf\" x=\"240\" y=\"590\"/><use xlink:href=\"#surf\" x=\"300\" y=\"590\"/><use xlink:href=\"#surf\" x=\"360\" y=\"590\"/><use xlink:href=\"#surf\" x=\"420\" y=\"590\"/><use xlink:href=\"#surf\" x=\"480\" y=\"590\"/><use xlink:href=\"#surf\" x=\"540\" y=\"590\"/><use xlink:href=\"#surf\" x=\"600\" y=\"590\"/>\n<use xlink:href=\"#surf\" x=\"90\" y=\"622\"/><use xlink:href=\"#surf\" x=\"150\" y=\"622\"/><use xlink:href=\"#surf\" x=\"210\" y=\"622\"/><use xlink:href=\"#surf\" x=\"270\" y=\"622\"/><use xlink:href=\"#surf\" x=\"330\" y=\"622\"/><use xlink:href=\"#surf\" x=\"390\" y=\"622\"/><use xlink:href=\"#surf\" x=\"450\" y=\"622\"/><use xlink:href=\"#surf\" x=\"510\" y=\"622\"/><use xlink:href=\"#surf\" x=\"570\" y=\"622\"/><use xlink:href=\"#surf\" x=\"630\" y=\"622\"/></g>\n  <path d=\"M94 580q-16-141 127-151 34-6 49-58m-92 64q-50-54-44-97\" fill=\"none\" stroke-width=\"10\"/>\n  <path fill=\"#205ca2\" d=\"M130 350q-60 14-55-33 13-34 57-31 42 5 38 48-16 19-40 16zm115 37q-36 13-48-16-8-24 33-35 12-28 49-19 31 8 27 35-8 27-61 35z\"/>\n  <path d=\"M440 257q19 0 29 12 14-27 40-21-31 15-39 31-9-12-30-22zm69 26q11 2 18 10 6-12 26-13l-26 19z\" fill=\"#163c83\"/>\n </g>\n<rect width=\"100%\" height=\"100%\" fill=\"url(#paper)\"/>\n</svg>","art-screenprint":"<svg xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" width=\"960\" height=\"960\" viewBox=\"0 0 720 720\">\n <defs>\n  <pattern id=\"rake\" width=\"8\" height=\"8\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(38)\"><path d=\"M0 0v8\" stroke=\"#ffcd72\" stroke-width=\"3\"/></pattern>\n  <path id=\"bird\" d=\"M0 0q17-9 33 1Q39-16 67-17 44-12 35 11 22-1 0 0\"/>\n  <path id=\"leaf\" d=\"M0 0Q4-100 94-101Q86-16 0 0\"/>\n  <filter id=\"grain\" x=\"0\" y=\"0\" width=\"100%\" height=\"100%\" color-interpolation-filters=\"sRGB\">\n   <feTurbulence type=\"fractalNoise\" baseFrequency=\".62\" numOctaves=\"3\" stitchTiles=\"stitch\"/>\n   <feColorMatrix type=\"matrix\" values=\"1.2 1.4 1.4 0 -1.5  1.2 1.4 1.4 0 -1.5  1.2 1.4 1.4 0 -1.5  0 0 0 0 1\"/>\n  </filter>\n  <pattern id=\"paper\" width=\"144\" height=\"144\" patternUnits=\"userSpaceOnUse\">\n   <rect width=\"144\" height=\"144\" filter=\"url(#grain)\" opacity=\"0.115\"/>\n  </pattern>\n </defs>\n <path fill=\"#ffc373\" d=\"M0 0h720v720H0z\"/>\n <circle cx=\"368\" cy=\"290\" r=\"248\" fill=\"#f35634\"/>\n <path fill=\"#ffdf92\" d=\"M0 131h332l-98 8H0zm0 32h254l-40 6H0zm417 105h303v8H482zm79 21h224v4H415z\"/>\n <path fill=\"#fff4d2\" d=\"M0 346h229l-60 10H0zm0 20h84l-39 4H0z\"/>\n <path fill=\"#36796c\" d=\"M0 391q82 4 170 68l98 29H0zm720-29-53 13-107 89-241 28h401z\"/>\n <path fill=\"#1d5b5d\" d=\"M0 438q56-6 161 32l82 19H0zm720-52-79 60-206 42h285z\"/>\n <path fill=\"#419987\" d=\"M0 487h720v233H0z\"/>\n <path fill=\"#ffdf92\" d=\"M0 487h720v5H0zm0 23 268-6-28 9zm49 19h165l-19 6zm-49 14h138l-33 5zm10 23h201l-102 7zm11 26 206-2-74 5z\"/>\n <g fill=\"#14383b\">\n  <use xlink:href=\"#bird\" transform=\"translate(93 239) scale(1.23)\"/>\n  <use xlink:href=\"#bird\" transform=\"translate(169 195) scale(.7)\"/>\n  <use xlink:href=\"#bird\" transform=\"translate(236 257) scale(.51)\"/>\n  <path d=\"M374 450 399 175h92l34 275zM381 174h124v16H381zm13-74 51-44 55 44v9H394zm11 5h80v62h-80zM442 31h6v42h-6z\"/>\n </g>\n <path fill=\"#fff0c7\" d=\"m405 190-30 241h145l-36-241zm8-81h63v51h-63z\"/>\n <path fill=\"#ffd17b\" d=\"m446 190 11 244h65l-37-244z\"/>\n <path fill=\"#e4422b\" d=\"M399 232h93l7 55H392zm-16 115h124l8 57H376z\"/>\n <path fill=\"#133b3d\" d=\"M423 309h16v24h-16zm0-191h7v45h-7zm35 0h7v45h-7zM396 407v-24a19 19 0 0 1 38 0v24z\"/>\n <circle cx=\"444\" cy=\"136\" r=\"11\" fill=\"#ef4c2f\"/>\n <path fill=\"none\" stroke=\"#14383b\" stroke-width=\"5\" d=\"M380 181v-32h127v31m-115-31v26m103-26v26\"/>\n <path fill=\"#ffefc3\" d=\"M270 449v-45l42-36 42 36v45z\"/>\n <path fill=\"#14383b\" d=\"m254 410 58-51 59 51h-24l-35-33-35 33zm52 4h16v33h-16z\"/>\n <path fill=\"#164547\" d=\"m74 553 84-46 51-3 66-64 85 3 38-43 147 11 25-12 150 2v319H120z\"/>\n <path fill=\"url(#rake)\" d=\"m82 552 73-41 58-4 74-56 60-3 85-40 97 8-120 63-111-8-165 99z\"/>\n <path fill=\"#123338\" d=\"m0 608 173-37 109-32 179 23 145-114 114 8v264H0z\"/>\n <g fill=\"#2b8270\">\n  <use xlink:href=\"#leaf\" transform=\"translate(31 692) rotate(-24)\"/>\n  <use xlink:href=\"#leaf\" transform=\"translate(105 684) rotate(12)\"/>\n  <use xlink:href=\"#leaf\" transform=\"translate(256 732) rotate(-44) scale(.85)\"/>\n  <use xlink:href=\"#leaf\" transform=\"translate(692 578) rotate(-59) scale(1.1)\"/>\n  <use xlink:href=\"#leaf\" transform=\"translate(648 616) rotate(-109) scale(.85)\"/>\n  <use xlink:href=\"#leaf\" transform=\"translate(541 679) rotate(-77) scale(.85)\"/>\n </g>\n <path fill=\"#f25332\" d=\"M60 631a15 15 0 1 0 30 0 15 15 0 1 0-30 0m290 0a14 14 0 1 0 28 0 14 14 0 1 0-28 0m209-73a22 22 0 1 0 44 0 22 22 0 1 0-44 0m48-43a13 13 0 1 0 26 0 13 13 0 1 0-26 0\"/>\n<rect width=\"100%\" height=\"100%\" fill=\"url(#paper)\"/>\n</svg>"}, brands={"brand-hike":{"mark":"<path d=\"M78 192l89 -131 93 131h-39l-54 -80-54 80Z\" fill=\"@1\"/><circle cx=\"166\" cy=\"176\" r=\"16\" fill=\"@2\" />","colors":["#d5dfb6","#162d25","#c94c18"],"labels":["山路向导","RIDGE 05","沿等高线出发。"],"serif":false},"brand-quay":{"mark":"<path d=\"M95 151q35 -34 70 0t70 0\" fill=\"none\" stroke=\"@1\" stroke-width=\"10\"/><path d=\"M95 170q35 -34 70 0t70 0\" fill=\"none\" stroke=\"@1\" stroke-width=\"10\"/><path d=\"M95 189q35 -34 70 0t70 0\" fill=\"none\" stroke=\"@1\" stroke-width=\"10\"/><circle cx=\"166\" cy=\"94\" r=\"31\" fill=\"@2\" />","colors":["#f4edda","#183b56","#cb5434"],"labels":["潮线书店","TIDE PRESS","纸上潮汐，岸边夜读。"],"serif":true},"brand-signal":{"mark":"<rect x=\"81\" y=\"112.0\" width=\"17\" height=\"50\" fill=\"@1\" rx=\"8\" /><rect x=\"106\" y=\"88.0\" width=\"17\" height=\"98\" fill=\"@2\" rx=\"8\" /><rect x=\"131\" y=\"106.0\" width=\"17\" height=\"62\" fill=\"@1\" rx=\"8\" /><rect x=\"156\" y=\"56.5\" width=\"17\" height=\"161\" fill=\"@2\" rx=\"8\" /><rect x=\"181\" y=\"92.5\" width=\"17\" height=\"89\" fill=\"@1\" rx=\"8\" /><rect x=\"206\" y=\"74.0\" width=\"17\" height=\"126\" fill=\"@1\" rx=\"8\" /><rect x=\"231\" y=\"115.5\" width=\"17\" height=\"43\" fill=\"@1\" rx=\"8\" />","colors":["#ece9ff","#272446","#674bcd"],"labels":["信号工坊","PULSE LAB","让每个节拍有形。"],"serif":false},"brand-tea":{"mark":"<path d=\"M162 198Q66 184 154 52Q246 176 162 198\" fill=\"@1\"/><path d=\"M169 196Q185 106 260 115Q240 204 169 196\" fill=\"@2\"/><path d=\"M128 155L157 181\" fill=\"none\" stroke=\"@0\" stroke-width=\"3\" />","colors":["#f0eadb","#384736","#946142"],"labels":["白露茶室","WHITE DEW","一盏轻焙，慢一点。"],"serif":true}}, charts={"chart-bars":{"采访":34,"风景":21,"细节":16,"航拍":9},"chart-heatmap":[[2,1,2,3,6,3,1],[1,1,3,4,5,8,2],[3,5,7,5,2,2,1],[1,1,1,4,3,9,4]],"chart-slope":{"旁白":[20,15],"同期声":[9,17],"音乐":[14,11]},"chart-stage":{"采集":120,"初选":74,"入片":32},"chart-timeline":{"筹备":[1,2],"外景":[3,3],"粗剪":[5,3],"精剪":[8,2],"交付":[10,1]}};
  const esc=v=>String(v).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
  const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
  const rad=n=>n*Math.PI/180;
  const btn=(key,text,cl='')=>`<button type="button" class="av-btn ${cl}" data-av="${key}">${text}</button>`;
  const group=(key,choices)=>`<div class="av-group" data-av="${key}">${choices.map((v,i)=>btn(i,v)).join('')}</div>`;
  const range=(key,text,a,b,n,unit='')=>`<label class="av-range"><span>${text}<output>${n}${unit}</output></span><input aria-label="${text}" type="range" min="${a}" max="${b}" value="${n}" data-av="${key}" data-unit="${unit}"></label>`;
  function tool(root,section,label,key,stage,sidebar) {
    root.innerHTML=`<div class="av-tool av-${section}"><div class="av-stage">${stage}</div><div class="av-side"><div class="av-head"><strong>${label}</strong><span>${key}</span></div>${sidebar}</div></div>`;
    const get=id=>root.querySelector(`[data-av="${id}"]`);
    get.range=(id,change)=>{
      const el=get(id);
      const sync=(v,fire=true)=>{el.value=v;el.previousElementSibling.querySelector('output').textContent=el.value+el.dataset.unit;if(fire)change(+el.value);};
      el.oninput=()=>sync(el.value);return sync;
    };
    get.group=(id,change)=>{
      const all=[...get(id).children];
      const sync=(i,fire=true)=>{all.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));if(fire)change(i);};
      all.forEach((b,i)=>b.onclick=()=>sync(i));sync(0,false);return sync;
    };
    get.listen=(id,fn)=>get(id).onclick=fn;
    return get;
  }
  function save(content,type,name){
    const link=document.createElement('a');
    link.href=URL.createObjectURL(content instanceof Blob?content:new Blob([content],{type}));
    link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),8000);
  }
  function downloadCanvas(c,name){c.toBlob(blob=>{if(blob)save(blob,'image/png',name+'.png');});}
  function copy(el,text){
    const old=el.textContent;
    const ok=()=>{el.textContent='已复制';setTimeout(()=>el.textContent=old,1400);};
    if(navigator.clipboard)navigator.clipboard.writeText(text).then(ok,()=>window.prompt('请复制',text));else window.prompt('请复制',text);
  }
  function drag(el,down,move,up){
    let start=null;
    el.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;el.setPointerCapture(e.pointerId);start=down(e)||{};});
    el.addEventListener('pointermove',e=>{if(e.isPrimary&&start)move(e,start);});
    el.addEventListener('lostpointercapture',e=>{if(start)up?.(e,start);start=null;});
  }
  const pos=(el,e)=>{const r=el.getBoundingClientRect();return [clamp((e.clientX-r.left)/r.width,0,1),clamp((e.clientY-r.top)/r.height,0,1)];};
  const imageFrom=svg=>{const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);return img;};
  demos.art=({root,item,items,url})=>{
    const candidates=items.filter(t=>t.id!==item.id&&arts[t.id]);
    if(!arts[item.id]||!candidates.length){root.innerHTML=`<img src="${esc(url(item.preview))}" alt="${esc(item.name)}">`;return;}
    let second=candidates.find(t=>t.id==='art-inkwash')||candidates[0];
    const get=tool(root,'art','画面叠比','A / B',
      `<div class="av-board"><canvas width="1040" height="1040" data-av="paper" aria-label="拖动调整左右两幅画的分界，轻点画面取色"></canvas><div class="av-rule" data-av="edge"></div><span class="av-ticket av-a">A</span><span class="av-ticket av-b">B</span></div>`,
      `<div class="av-compare"><span>A</span><strong>${esc(item.name)}</strong></div>
      <label class="av-compare"><span>B</span><select data-av="choice" aria-label="右侧比较画作">${candidates.map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select></label>
      ${range('split','左幅占比',0,100,54,'%')}${range('size','细节放大',100,300,100,'%')}
      <div class="av-colorlog"><i data-av="dot"></i><output data-av="value"></output>${btn('copy','复制色值')}</div>
      <p class="av-tip">拖动竖线对照两幅画。轻点画面取色，再放大查看该处的笔触。</p>
      <div class="av-actions">${btn('reset','复位')}${btn('save','保存对照图','av-primary')}</div>`);
    const canvas=get('paper'),ctx=canvas.getContext('2d',{willReadFrequently:true}),N=canvas.width;
    let a=imageFrom(arts[item.id]),b,zoom=1,split=.54,fx=.5,fy=.5,col='',dead=false;
    const cache=new WeakMap();
    function raster(img){
      if(cache.has(img))return cache.get(img);
      const c=document.createElement('canvas');c.width=c.height=N;
      c.getContext('2d').drawImage(img,0,0,N,N);
      cache.set(img,c);return c;
    }
    const sample=(x,y)=>{
      const pixel=ctx.getImageData(clamp(Math.floor(N*x),0,N-1),clamp(Math.floor(N*y),0,N-1),1,1).data;
      col='#'+[...pixel.slice(0,3)].map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase();
      get('dot').style.background=col;get('value').textContent=col;
    };
    function draw(){
      if(dead||!a.naturalWidth||!b.naturalWidth)return;
      const s=N*zoom;
      const x=clamp(N*.5-fx*s,N-s,0),y=clamp(N*.5-fy*s,N-s,0);
      get('save').disabled=false;
      ctx.clearRect(0,0,N,N);
      ctx.drawImage(raster(b),x,y,s,s);
      ctx.save();ctx.beginPath();ctx.rect(0,0,N*split,N);ctx.clip();ctx.drawImage(raster(a),x,y,s,s);ctx.restore();
      get('edge').style.left=split*100+'%';get('edge').hidden=split===0||split===1;
      get('copy').disabled=false;
      if(!col)sample(.25,.25);
    }
    const change=()=>{
      get('save').disabled=true;
      b=imageFrom(arts[second.id]);b.onload=draw;
    };
    get('copy').disabled=true;a.onload=draw;change();get('choice').value=second.id;
    get('choice').onchange=e=>{second=candidates.find(t=>t.id===e.target.value);change();};
    const setSplit=get.range('split',v=>{split=v/100;draw();});
    const setZoom=get.range('size',v=>{zoom=v/100;draw();});
    drag(canvas,e=>({x:e.clientX,y:e.clientY,point:pos(canvas,e)}),(e,p)=>{
      if(Math.hypot(e.clientX-p.x,e.clientY-p.y)>4)p.moved=true;
      if(p.moved)setSplit(Math.round(pos(canvas,e)[0]*100));
    },(_,p)=>{
      if(p.moved)return;
      sample(...p.point);
      const coord=(pt,f)=> (pt-clamp(.5-f*zoom,1-zoom,0))/zoom;
      fx=coord(p.point[0],fx);fy=coord(p.point[1],fy);
    });
    get.listen('reset',()=>{fx=fy=.5;col='';setZoom(100);setSplit(54);});
    get.listen('copy',()=>copy(get('copy'),col));
    get.listen('save',()=>downloadCanvas(canvas,item.id+'-'+second.id));
    return ()=>{dead=true;};
  };


  // Orthographic software rasterizer. Even browsers without GPU acceleration show actual OBJ geometry.
  const unpack=(data,Type)=>new Type(Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer);
  demos.model=({root,item,url})=>{
    const mesh=window.AtlasMeshes?.[item.id];
    if(!mesh){root.innerHTML=`<img src="${esc(url(item.preview))}" alt="${esc(item.name)}">`;return;}
    const points=unpack(mesh.coords,Float32Array),tris=unpack(mesh.tri,Uint16Array);
    const get=tool(root,'model','模型转台','OBJ + MTL',
      `<canvas data-av="view" aria-label="三维模型，拖动旋转，方向键控制角度，加减键缩放" tabindex="0"></canvas>
      <span class="av-legend" data-av="camera"></span><span class="av-meter">Z ↑　1 UNIT / m</span>`,
      `<div class="av-counts"><div><b>${mesh.obj}</b>部件</div><div><b>${mesh.poly.toLocaleString()}</b>多边形</div><div><b>${mesh.rgb.length}</b>材质</div></div>
      ${group('mode',['原色','白模','网格'])}
      ${range('yaw','水平环绕',-180,180,28,'°')}${range('pitch','俯视角度',-12,90,25,'°')}${range('zoom','视图缩放',50,220,100,'%')}
      <p class="av-tip">拖动转台俯看或环绕。切到白模看体块，网格模式保留原始多边形边界。</p>
      <div class="av-actions">${btn('home','复位')}${btn('spin','自动旋转','av-primary')}${btn('save','存图')}</div>`);
    const canvas=get('view'),ctx=canvas.getContext('2d'),proj=new Float32Array(points.length);
    let zmin=Infinity,zmax=-Infinity,radius=0;
    for(let i=0;i<points.length;i+=3){
      radius=Math.max(radius,Math.hypot(points[i],points[i+1]));
      zmin=Math.min(zmin,points[i+2]);zmax=Math.max(zmax,points[i+2]);
    }
    const mid=(zmin+zmax)*.5;
    let yaw=28,pitch=25,zoom=100,mode=0,spin=false,frame=0,last=0,dead=false;
    const camera=get('camera');
    const light=new Float32Array(tris.length/4);
    // Material lighting in world space with a sweep of fill from the camera side.
    for(let j=0;j<tris.length;j+=4){
      const a=tris[j]*3,b=tris[j+1]*3,c=tris[j+2]*3,dx=i=>points[b+i]-points[a+i],dy=i=>points[c+i]-points[a+i];
      const nx=dx(1)*dy(2)-dx(2)*dy(1),ny=dx(2)*dy(0)-dx(0)*dy(2),nz=dx(0)*dy(1)-dx(1)*dy(0);
      const n=Math.hypot(nx,ny,nz)||1;
      light[j/4]=.64+.43*Math.max(0,(-.45*nx-.5*ny+.74*nz)/n)+.10*nz/n;
    }
    let depth,pix,buf;
    function draw(interacting=false){
      if(dead)return;
      const cw=canvas.clientWidth,ch=canvas.clientHeight;
      if(!cw||!ch)return;
      const ratio=Math.min(interacting?1.1:2.1,(interacting?730:1350)/Math.max(cw,ch));
      const w=Math.round(cw*ratio),h=Math.round(ch*ratio);
      if(!buf||canvas.width!==w||canvas.height!==h){
        canvas.width=w;canvas.height=h;
        depth=new Float32Array(w*h);buf=ctx.createImageData(w,h);pix=new Uint32Array(buf.data.buffer);
      }
      depth.fill(-Infinity);pix.fill(0);
      const a=rad(yaw),b=rad(pitch),cs=Math.cos(a),sn=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
      // Horizontal screen axis is the camera's right vector, +Z is upright.
      let minY=Infinity,maxY=-Infinity;
      for(let j=0;j<points.length;j+=3){
        const x=points[j],y=points[j+1],z=points[j+2]-mid;
        const f=sn*x-cs*y,up=sb*f-cb*z;
        proj[j]=cs*x+sn*y;proj[j+1]=up;proj[j+2]=cb*f+sb*z;
        minY=Math.min(minY,up);maxY=Math.max(maxY,up);
      }
      const dim=Math.max(2*radius*.8,Math.abs(cb)*(zmax-zmin)+Math.abs(sb)*radius*1.25);
      const scale=zoom/100*Math.min(w*.81/(2*radius),h*.88/dim),cy=h*.50-scale*(maxY+minY)/2;
      for(let j=0;j<proj.length;j+=3){proj[j]=w*.5+scale*proj[j];proj[j+1]=cy+scale*proj[j+1];}
      for(let j=0;j<tris.length;j+=4){
        const a=tris[j]*3,b=tris[j+1]*3,c=tris[j+2]*3,flag=tris[j+3];
        const ax=proj[a],ay=proj[a+1],bx=proj[b],by=proj[b+1],cx=proj[c],cy=proj[c+1];
        const ux=bx-ax,uy=by-ay,vx=cx-ax,vy=cy-ay,det=ux*vy-uy*vx;
        if(det>=-.00005)continue;
        const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),x1=Math.min(w-1,Math.floor(Math.max(ax,bx,cx)));
        const y0=Math.max(0,Math.ceil(Math.min(ay,by,cy))),y1=Math.min(h-1,Math.floor(Math.max(ay,by,cy)));
        if(x0>x1||y0>y1)continue;
        const rgb=mode===1?[242,238,222]:mesh.rgb[flag>>3],li=light[j/4];
        const adj=k=>Math.min(255,Math.round(li*k));
        const col=0xff000000|(adj(rgb[2])<<16)|(adj(rgb[1])<<8)|adj(rgb[0]);
        const du=vy/det,dv=-uy/det,az=proj[a+2],dz1=proj[b+2]-az,dz2=proj[c+2]-az;
        const tol=-.62*ratio/det;
        const e0=mode===2&&(flag&1)?tol*Math.hypot(cx-bx,cy-by):-1;
        const e1=mode===2&&(flag&2)?tol*Math.hypot(vx,vy):-1;
        const e2=mode===2&&(flag&4)?tol*Math.hypot(ux,uy):-1;
        for(let y=y0;y<=y1;y++){
          let u=((x0-ax)*vy-(y-ay)*vx)/det,v=((y-ay)*ux-(x0-ax)*uy)/det,idx=y*w+x0;
          for(let x=x0;x<=x1;x++,u+=du,v+=dv,idx++){
            if(u<-.00001||v<-.00001||u+v>1.00001)continue;
            const z=az+u*dz1+v*dz2;
            if(z<depth[idx])continue;
            depth[idx]=z;
            pix[idx]=(u<e1||v<e2||1-u-v<e0)?0xff322216:col;
          }
        }
      }
      ctx.putImageData(buf,0,0);
      camera.textContent=`AZ ${Math.round(yaw)}°　EL ${Math.round(pitch)}°`;
    }
    const setYaw=get.range('yaw',v=>{yaw=v;stop();draw();});
    const setPitch=get.range('pitch',v=>{pitch=v;stop();draw();});
    const setZoom=get.range('zoom',v=>{zoom=v;draw();});
    const setMode=get.group('mode',i=>{mode=i;draw();});
    const wrap=v=>((v+180)%360+360)%360-180;
    function stop(){
      spin=false;cancelAnimationFrame(frame);get('spin').textContent='自动旋转';get('spin').setAttribute('aria-pressed','false');
    }
    function animate(t){
      if(!spin||dead)return;
      if(t-last>32){
        yaw=wrap(yaw+Math.min(100,t-last)*.024);setYaw(Math.round(yaw),false);last=t;draw(true);
      }
      frame=requestAnimationFrame(animate);
    }
    get.listen('spin',()=>{
      if(spin){stop();draw();return;}
      spin=true;last=performance.now();get('spin').textContent='暂停旋转';get('spin').setAttribute('aria-pressed','true');frame=requestAnimationFrame(animate);
    });
    get.listen('save',()=>{stop();draw();downloadCanvas(canvas,item.id+'-'+Math.round(yaw));});
    get.listen('home',()=>{stop();yaw=28;pitch=25;zoom=100;setYaw(yaw,false);setPitch(pitch,false);setZoom(zoom,false);setMode(0);});
    drag(canvas,e=>{stop();return {x:e.clientX,y:e.clientY,a:yaw,b:pitch};},(e,p)=>{
      yaw=wrap(p.a-(e.clientX-p.x)*.55);pitch=clamp(p.b+(e.clientY-p.y)*.45,-12,90);
      setYaw(Math.round(yaw),false);setPitch(Math.round(pitch),false);draw(true);
    },()=>draw());
    canvas.onkeydown=e=>{
      if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','+','=','-'].includes(e.key))return;
      e.preventDefault();stop();
      if(e.key==='ArrowLeft'||e.key==='ArrowRight')setYaw(wrap(yaw+(e.key==='ArrowLeft'?-5:5)));
      else if(e.key==='ArrowUp'||e.key==='ArrowDown')setPitch(pitch+(e.key==='ArrowUp'?5:-5));
      else setZoom(zoom+(e.key==='-'?-10:10));
    };
    const observer=new ResizeObserver(()=>draw());observer.observe(canvas);draw();
    return ()=>{dead=true;stop();observer.disconnect();};
  };


  demos.brand=({root,item})=>{
    const seed=brands[item.id],colors=seed.colors.slice(),roles=['底色','文字','点色'];
    let name=seed.labels[0],scene=0;
    const get=tool(root,'brand','品牌打样','RGB',
      '<div class="av-proof" data-av="proof"></div>',
      `${group('scene',['名片','门招','海报'])}
      <label class="av-name">试换店名<input data-av="name" maxlength="10" value="${esc(name)}"></label>
      <div class="av-colors">${roles.map((n,i)=>`<label><input type="color" aria-label="${n}" data-av="c${i}" value="${colors[i]}"><span>${n}</span><code data-av="h${i}"></code></label>`).join('')}</div>
      <div class="av-ratio" data-av="ratio"></div>
      <div class="av-actions">${btn('swap','反转底字')}${btn('home','复位')}</div>
      <div class="av-actions">${btn('css','复制 CSS')}${btn('save','保存样稿 SVG','av-primary')}</div>`);
    const lum=c=>{
      const rgb=c.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
      return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;
    };
    const ratio=(c,d)=>((Math.max(lum(c),lum(d))+.05)/(Math.min(lum(c),lum(d))+.05)).toFixed(2);
    const font=seed.serif?'"宋体", serif':'"黑体", sans-serif';
    function proof(){
      const [paper,ink,accent]=colors,brand=esc(name.trim()||seed.labels[0]);
      const mark=seed.mark.replace(/@([012])/g,(_,i)=>colors[+i]);
      const symbol=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k}) translate(-166 -131)">${mark}</g>`;
      const shape=(x,y,w,h,fill,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
      const type=(x,y,txt,size,color=ink,anchor='middle',cn=false,space=0,weight=600)=>`<text x="${x}" y="${y}" fill="${color}" text-anchor="${anchor}" font-family="${cn?esc(font):'Arial, sans-serif'}" font-size="${size}" font-weight="${weight}" letter-spacing="${space}">${txt}</text>`;
      const rule=(x,y,xx,yy,col,width=1)=>`<path d="M${x} ${y}L${xx} ${yy}" fill="none" stroke="${col}" stroke-width="${width}"/>`;
      const size=(n,w)=>Math.min(n,w/Math.max(1,[...name].length));
      const [_,latin,phrase]=seed.labels;
      let svg='';
      if(scene===0){
        svg+=shape(0,0,850,530,'#d7d4ca');
        svg+='<g transform="rotate(-14 295 220)" filter="url(#av-shadow)">';
        svg+=shape(70,80,480,285,ink,4)+type(107,145,latin,21,paper,'start',false,2)+rule(107,165,506,165,paper);
        svg+=type(108,235,phrase,21,paper,'start',true)+shape(107,289,49,42,accent)+shape(162,289,49,42,paper)+'</g>';
        svg+='<g transform="rotate(8 515 303)" filter="url(#av-shadow)">';
        svg+=shape(270,168,495,293,paper,4)+symbol(388,305,.84)+rule(484,244,484,390,ink);
        svg+=type(518,307,brand,size(43,225),ink,'start',true)+type(520,352,latin,17,ink,'start',false,2.1)+'</g>';
      }else if(scene===1){
        svg+=shape(0,0,850,530,'#c6c2b9');
        for(let i=0;i<10;i++)svg+=rule(0,20+i*60,850,20+i*60,'#ada99f',1.5);
        svg+=shape(76,331,698,230,ink)+shape(92,350,666,184,'#233c3c');
        for(let j=0;j<4;j++)svg+=shape(97+165*j,357,155,182,'#395353');
        svg+='<path d="M103 507L230 357H332L191 530H103ZM418 530L571 357H637L489 530Z" fill="#ffffff" opacity=".12"/>';
        for(let j=0;j<3;j++)svg+=shape(252+165*j,352,10,193,ink);
        svg+=`<g filter="url(#av-shadow)">${shape(58,74,734,240,paper,2)}${symbol(215,195,1.12)}${type(347,188,brand,size(69,403),ink,'start',true)}${type(350,243,latin,22,ink,'start',false,4)}${shape(58,299,734,15,accent)}</g>`;
      }else{
        svg+=shape(0,0,850,530,ink);
        for(let j=-1;j<3;j++){
          svg+=`<g transform="translate(${266+j*344} 34)">${shape(0,0,318,462,paper)}${type(27,51,latin,16,ink,'start',false,2)}${rule(27,72,290,72,ink)}${symbol(158,187,1.17)}${type(159,335,brand,size(50,268),ink,'middle',true)}${type(159,382,phrase,18,ink,'middle',true)}${shape(0,432,318,30,accent)}</g>`;
        }
      }
      return `<svg xmlns="http://www.w3.org/2000/svg" width="850" height="530" viewBox="0 0 850 530" role="img"><title>${brand} · 应用打样</title><defs><filter id="av-shadow" x="-35%" y="-35%" width="190%" height="190%"><feDropShadow dx="3" dy="13" stdDeviation="13" flood-color="#252820" flood-opacity=".28"/></filter></defs>${svg}</svg>`;
    }
    function draw(){
      get('proof').innerHTML=proof();
      colors.forEach((v,i)=>{get('c'+i).value=v;get('h'+i).textContent=v.toUpperCase();});
      get('ratio').textContent=`字底对比度　${ratio(colors[0],colors[1])} ∶ 1`;
    }
    get.group('scene',i=>{scene=i;draw();});
    get('name').oninput=e=>{name=e.target.value;draw();};
    colors.forEach((_,i)=>get('c'+i).oninput=e=>{colors[i]=e.target.value;draw();});
    get.listen('swap',()=>{[colors[0],colors[1]]=[colors[1],colors[0]];draw();});
    get.listen('home',()=>{get('name').value=name=seed.labels[0];colors.splice(0,3,...seed.colors);draw();});
    get.listen('css',()=>copy(get('css'),`:root {\n  --ink: ${colors[1]};\n  --paper: ${colors[0]};\n  --accent: ${colors[2]};\n  --display: ${font};\n}\n`));
    get.listen('save',()=>save(proof(),'image/svg+xml',item.id+'-proof.svg'));
    draw();
  };


  demos.charts=({root,item})=>{
    const seed=charts[item.id],kind=item.id.slice(6),heat=kind==='heatmap',time=kind==='timeline',slope=kind==='slope',stage=kind==='stage';
    const slots=['早晨','午间','傍晚','夜间'],days=Array.from('一二三四五六日',d=>'周'+d);
    let rows,scheme=0,svg='';
    const restore=()=>{rows=heat?seed.map(r=>r.slice()):Object.entries(seed).map(([name,value])=>[name,...[].concat(value)]);};
    restore();
    const get=tool(root,'charts','数据工作台','SVG + JSON',
      '<div class="av-plot" data-av="plot"></div>',
      `<div class="av-edit" data-av="edit"></div><div class="av-hint" data-av="hint"></div>
      ${group('scheme',['松绿','靛蓝','黑白'])}
      <div class="av-actions">${btn('home','还原')}${btn('json','数据 JSON')}${btn('svg','图形 SVG','av-primary')}</div>`);
    function edit(){
      const labels=heat?['',...'一二三四五六日']:time?['工序','首日','天数']:slope?['声轨','粗剪','精剪']:['名称','数量'];
      const form=rows.map((row,i)=>`<div>${heat?'<small>'+slots[i][0]+'</small>':''}${row.map((v,j)=>{
        const numeric=heat||j>0,lab=heat?slots[i]+' '+days[j]:`第${i+1}行${labels[j]}`;
        return `<input aria-label="${lab}" data-i="${i}" data-j="${j}" ${numeric?`type="number" step="1" min="${time?1:0}" max="${heat?99:time?31:9999}"`:'type="text" maxlength="6"'} value="${esc(v??'')}">`;
      }).join('')}</div>`).join('');
      get('edit').className='av-edit '+(heat?'av-heat':time||slope?'av-double':'');
      get('edit').innerHTML=`<div>${labels.map(x=>`<small>${x}</small>`).join('')}</div>${form}`;
      get('edit').oninput=e=>{
        const el=e.target;
        if(!el.matches('input'))return;
        const i=+el.dataset.i,j=+el.dataset.j;
        if(el.type==='text')rows[i][j]=el.value.trim();
        else rows[i][j]=el.value===''?null:Number(el.value);
        draw();
      };
    }
    const warn=msg=>{
      get('hint').textContent=msg;get('hint').classList.add('av-invalid');
      get('json').disabled=get('svg').disabled=true;
      get('plot').classList.add('av-stale');
    };
    function draw(){
      if([...get('edit').querySelectorAll('input')].some(x=>!x.validity.valid))return warn((heat?'填写 0 至 99 的整数':time?'填写 1 至 31 的整数':'填写 0 至 9999 的整数')+'，暂留上次图形。');
      if(!heat&&rows.some(r=>!r[0]||r.includes(null)))return warn('请填写所有名称和数值，暂留上次图形。');
      if(!heat&&new Set(rows.map(r=>r[0])).size!==rows.length)return warn('名称重复，请修改后再生成。');
      if(stage&&rows.some((r,i)=>i>0&&r[1]>rows[i-1][1]))return warn('后一步不能多于前一步，暂留上次图形。');
      get('json').disabled=get('svg').disabled=false;
      get('hint').classList.remove('av-invalid');get('plot').classList.remove('av-stale');
      const [ink,primary,accent,alt,grad]=[
        ['#103b32','#2a6f60','#c2512b','#65769b',['#e5ede4','#bad7c4','#76ae94','#378774','#174e42']],
        ['#162e5c','#315d9f','#bf4163','#43857e',['#e8ecfa','#beccec','#88a7db','#486cb0','#183477']],
        ['#191919','#606060','#161616','#858585',['#e8e8e8','#c4c4c4','#969696','#5f5f5f','#232323']]
      ][scheme];
      let body='',headline='',note='';
      const box=(x,y,w,h,fill,r=0)=>body+=`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${h}" rx="${r}" fill="${fill}"/>`;
      const text=(x,y,v,s=24,color=ink,a='middle',b=500)=>body+=`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}" font-weight="${b}" fill="${color}">${esc(v)}</text>`;
      const line=(x,y,X,Y,col,w=2)=>body+=`<path d="M${x} ${y}L${X} ${Y}" stroke="${col}" stroke-width="${w}" fill="none"/>`;
      const dot=(x,y,col)=>body+=`<circle cx="${x}" cy="${y}" r="8" fill="${col}"/>`;
      const sorted=rows.slice().sort((a,b)=>b[1]-a[1]);
      if(kind==='bars'){
        let max=sorted[0][1],ties=sorted.filter(r=>r[1]===max).length;
        headline=ties===1?`${sorted[0][0]}镜头最多，共 ${max} 条`:`${ties} 类并列最多，各 ${max} 条`;
        sorted.forEach(([n,v],i)=>{
          const y=128+69*i,width=452*v/(max||1);
          text(179,y+30,n,23,ink,'end');box(197,y,452,42,grad[0]);box(197,y,width,42,v===max?accent:primary);
          text(211+width,y+30,v+' 条',24,ink,'start',700);
        });
        note='横轴从零起，按数量从高到低排列。';
      }else if(stage){
        const max=rows[0][1],end=rows[2][1];
        headline=max?`最终留存 ${(100*end/max).toFixed(1)}%，共 ${end} 条`:'起始数量为零，暂无留存率';
        rows.forEach(([n,v],i)=>{
          const y=126+i*91,w=690*v/(max||1);
          box(55,y,690,68,grad[0]);box((800-w)/2,y,w,68,[primary,alt,accent][i]);
          if(w>333)text(400,y+45,n+'　'+v+' 条',24,'#fff','middle',700);
          else{
            text(376-w/2,y+43,n,22,ink,'end',650);
            text(424+w/2,y+43,v+' 条',22,ink,'start',650);
          }
        });
        note='后一步取自前一步，宽度基于起始样本。';
      }else if(time){
        const total=Math.max(...rows.map(([,s,n])=>s+n-1)),scale=586/total;
        const overlap=Array.from({length:total},(_,d)=>rows.filter(([,s,n])=>s<=d+1&&d+1<s+n).length>1).filter(Boolean).length;
        headline=`第 ${total} 天收工，${overlap?'有 '+overlap+' 天任务并行':'任务互不重叠'}`;
        for(let d=0;d<total;d++){
          const x=175+d*scale;
          if(d%Math.ceil(total/16)===0)text(x+.5*scale,134,d+1,19);line(x,149,x,408,grad[0],1.3);
        }
        rows.slice().sort((a,b)=>a[1]-b[1]).forEach(([name,s,n],i)=>{
          const y=160+50*i,w=n*scale;
          text(156,y+25,name,21,ink,'end');
          box(175+(s-1)*scale+1,y,w-2,35,i===rows.length-1?accent:primary,3);
          if(w>=52)text(175+(s-1)*scale+w/2,y+24,n+'天',18,'#fff');
        });note='首日计入工期。横轴数字代表项目日序。';
      }else if(heat){
        const vals=rows.flat().filter(x=>x!=null),max=Math.max(...vals),count=vals.filter(x=>x===max).length;
        rows.forEach((row,i)=>{text(94,187+62*i,slots[i],21,ink,'end');
          row.forEach((v,j)=>{
            const x=113+92*j,y=148+62*i;
            if(!i)text(x+43,131,days[j],22);
            const t=v==null?0:Math.min(4,Math.max(0,Math.floor((v-1)/2)));
            box(x,y,86,56,v===null?'#f3f2eb':grad[t],3);
            if(v!==null)text(x+43,y+37,v,24,t<3?ink:'#fff','middle',700);
            if(v===max)headline=`${days[j]}${slots[i]}预约最多，共 ${max} 次`;
          });
        });
        if(!vals.length)headline='尚未记录预约';else if(count>1)headline=`${count} 个时段并列最多，各 ${max} 次`;
        note='空白为缺失，0 为实测值。分档 0–2、3–4、5–6、7–8、9 及以上。';
      }else if(slope){
        const delta=rows.map(([n,x,y])=>[n,y-x]).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]));
        headline=delta[0][1]?`精剪中${delta[0][0]}${delta[0][1]>0?'增加':'减少'} ${Math.abs(delta[0][1])} 秒`:'各声轨时长相同';
        const min=Math.min(...rows.flatMap(r=>r.slice(1))),max=Math.max(...rows.flatMap(r=>r.slice(1)));
        const y=v=>min===max?276:385-(v-min)/(max-min)*210;
        text(298,135,'粗剪',21);text(577,135,'精剪',21);
        const arrange=col=>{
          const a=rows.map((r,i)=>({i,p:y(r[col])})).sort((a,b)=>a.p-b.p);
          for(let k=1;k<a.length;k++)a[k].p=Math.max(a[k-1].p+38,a[k].p);
          for(let k=a.length-1;k>=0;k--)a[k].p=Math.min(a[k].p,k===a.length-1?402:a[k+1].p-38);
          return a.sort((a,b)=>a.i-b.i).map(o=>o.p);
        };
        const left=arrange(1),right=arrange(2);
        rows.forEach(([n,v,b],i)=>{
          const c=[primary,accent,alt][i],Y=y(v),B=y(b);
          line(298,Y,577,B,c,4);dot(298,Y,c);dot(577,B,c);
          line(269,left[i],298,Y,c,1);line(577,B,608,right[i],c,1);
          text(258,left[i]+8,n+'  '+v+' 秒',21,c,'end',650);text(622,right[i]+8,b+' 秒',21,c,'start',650);
        });note='左右共用纵向刻度，位置越高代表时间越长。';
      }
      text(41,49,item.name+'　/　数据试排',18,primary,'start',600);
      text(41,94,headline,33,ink,'start',800);
      line(41,433,759,433,grad[1],1.4);text(41,470,note,19,ink,'start');
      svg=`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500" font-family="Microsoft YaHei, sans-serif" role="img"><title>${esc(headline)}</title><rect width="800" height="500" fill="#fcfbf6"/>${body}</svg>`;
      get('plot').innerHTML=svg;
      get('hint').textContent=heat?'修改次数试色阶，留空表示缺失。':time?'改动开工日和工期，检查并行天数。':slope?'修改两版时长，观察最大变化。':'可以直接更改名称和数值。';
    }
    get.group('scheme',i=>{scheme=i;draw();});
    get.listen('home',()=>{restore();edit();draw();});
    get.listen('svg',()=>save(svg,'image/svg+xml',item.id+'-edited.svg'));
    get.listen('json',()=>{
      const data=heat?rows:Object.fromEntries(rows.map(([k,a,b])=>[k,b===undefined?a:[a,b]]));
      save(JSON.stringify(data,null,2)+'\n','application/json',item.id+'-edited.json');
    });
    edit();draw();
  };


  // A common still life, so the five light setups can be compared on the same form.
  // Axes in the virtual studio: X to camera right, Y up, Z towards the lens.
  const rigs={
    soft:[-72,34,32,1,'50 mm　f/2.8','左窗光加右侧白卡，补光越强，背光面的层次越浅。'],
    rim:[-136,18,4,.2,'85 mm　f/8','两侧条灯相向而立，改变角度观察瓶肩两条亮边。'],
    top:[-55,73,28,.8,'35 mm　f/5.6','提高主灯看顶面反射。此处用同一静物对照，实际机位见布光图。'],
    silhouette:[164,9,0,.1,'28 mm　f/8','让光源移到背后并关闭补光，观察静物与天空的边界。'],
    color:[-52,16,8,.35,'50 mm　f/2','左侧暖灯和右后方冷灯同亮，改变主灯的角度看交界。']
  };
  demos.photo=({root,item,url})=>{
    const kind=item.id.slice(6),preset=rigs[kind];
    const get=tool(root,'photo','静物光场','LIGHT STUDY',
      `<canvas data-av="live" width="800" height="540" aria-label="釉面瓶与陶球光照模拟，可拖动改变主灯方位"></canvas>
      <img data-av="plan" src="${esc(url(item.preview))}" alt="${esc(item.name)}原始布光图" hidden>
      <div class="av-viewnote" data-av="note">模拟光影　/　${preset[4]}</div>`,
      `${group('tab',['模拟光影','原始布光图'])}
      <div class="av-dial"><svg viewBox="0 0 124 102" data-av="diagram" aria-hidden="true"></svg><p class="av-tip">${preset[5]}</p></div>
      ${range('angle','主灯方位',-180,180,preset[0],'°')}${range('alt','灯光仰角',0,90,preset[1],'°')}${range('fill','正面补光',0,100,preset[2],'%')}
      <div class="av-actions">${btn('home','还原光位')}${btn('save','保存光影图','av-primary')}</div>`);
    const canvas=get('live'),w=canvas.width,h=canvas.height,ctx=canvas.getContext('2d'),im=ctx.createImageData(w,h);
    const plane=new Float32Array(w*h*5),ends=[],parts=new Uint8Array(w*h);
    const rim=kind==='rim',blue=kind==='color',sun=kind==='silhouette';
    let angle=preset[0],alt=preset[1],fill=preset[2],queued=0;
    // Lathed vessel. A smooth profile maps to an analytic depth and normal at each screen point.
    const shape=y=>{
      if(y<0||y>1)return 0;
      if(y<.055)return .126+.045*Math.sqrt(1-((y-.055)/.055)**2);
      if(y<.515)return .171+.041*Math.sin((y-.055)*3.16);
      if(y<.824){const t=(y-.515)/.309;return .212-.139*t*t*(3-2*t);}
      if(y<.967)return .073;
      return .073+.009*Math.sin((y-.967)*95);
    };
    const by=.18,bx=.358,br=.176;
    for(let j=0;j<h;j++){
      const y=(h*.818-j)/(h*.645),r=shape(y),slope=(shape(y+.0003)-shape(y-.0003))/.0006;
      for(let i=0;i<w;i++){
        const p=j*w+i,k=p*5,x=(i-w*.5)/(h*.645),xv=x+.17;
        const ball=br*br-(x-bx)**2-(y-by+.077)**2;
        if(ball>0){
          parts[p]=3;plane[k]=(x-bx)/br;plane[k+1]=(y-by+.077)/br;plane[k+2]=Math.sqrt(ball)/br;
        }else if(r>0&&Math.abs(xv)<r){
          parts[p]=(y>.575&&y<.615)||(y>.625&&y<.634)?2:1;
          const nx=xv/r,nz=Math.sqrt(Math.max(0,1-nx*nx)),inv=1/Math.hypot(1,slope);
          plane[k]=nx*inv;plane[k+1]=-slope*inv;plane[k+2]=nz*inv;
        }
        if(!parts[p])continue;
        ends.push(p);
        plane[k+3]=.019*Math.sin(x*531)*Math.cos(y*531);
        plane[k+4]=.013*Math.cos(x*874+y*329);
      }
    }
    function render(){
      const a=rad(angle),b=rad(alt),x=Math.sin(a)*Math.cos(b),z=Math.cos(a)*Math.cos(b),y=Math.sin(b);
      const fillLight=fill/100;
      const under=rim?'#111919':sun?'#713e36':blue?'#1a2438':'#968572';
      const back=ctx.createLinearGradient(0,0,0,h);
      const wall=rim?['#0b1115','#31413e']:sun?['#623850','#ffbb77']:blue?['#10182d','#244764']:['#8d988f','#e3d6c1'];
      back.addColorStop(0,wall[0]);back.addColorStop(.64,wall[1]);back.addColorStop(.643,rim?'#23312f':sun?'#b16b43':blue?'#3b3d48':'#ccbaa2');back.addColorStop(1,under);
      ctx.fillStyle=back;ctx.fillRect(0,0,w,h);
      const lx=w*.5+x*w*.37,ly=h*.53-y*h*.51;
      const glow=ctx.createRadialGradient(lx,ly,0,lx,ly,w*(sun?.31:.58));
      glow.addColorStop(0,sun?'#fff5bf':blue?'#e98e57ae':rim?'#ffebc817':'#fffdf5ba');glow.addColorStop(1,'#ffb96000');
      ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
      if(sun&&z<0){ctx.fillStyle='#ffefb6';ctx.beginPath();ctx.arc(lx,ly,46,0,Math.PI*2);ctx.fill();}
      const shadow=(x0,y0,height,r)=>{
        const dx=-x*height/(.28+y),dy=z*height*.22/(.28+y);
        ctx.save();ctx.translate(x0,y0);ctx.transform(1,0,0,.46,0,0);
        const fall=(cx,cy,rx,ry,c,angle=0)=>{
          ctx.save();ctx.translate(cx,cy);ctx.rotate(angle);ctx.scale(rx,ry);
          const shade=ctx.createRadialGradient(0,0,0,0,0,1);
          shade.addColorStop(0,`rgba(12,9,8,${c})`);shade.addColorStop(.48,`rgba(12,9,8,${.64*c})`);shade.addColorStop(1,'rgba(12,9,8,0)');
          ctx.fillStyle=shade;ctx.fillRect(-1,-1,2,2);ctx.restore();
        };
        fall(dx*.4,dy*.4/.46,Math.hypot(dx,dy/.46)*.74+r,r*1.7,.45-fillLight*.16,Math.atan2(dy/.46,dx));
        fall(0,0,r*1.47,r*.82,.73);ctx.restore();
      };
      shadow(w*.5-.17*h*.645,h*.817,h*.49,h*.13);
      shadow(w*.5+bx*h*.645,h*.865,h*.16,h*.1);
      const p2=rad(rim?-angle:131),f2=rad(rim?alt:20),x2=Math.sin(p2)*Math.cos(f2),z2=Math.cos(p2)*Math.cos(f2),y2=Math.sin(f2);
      const spec=(vx,vy,vz)=>{
        const norm=1/Math.max(.001,Math.hypot(vx,vy,vz+1));return [vx*norm,vy*norm,(vz+1)*norm];
      };
      const [hx,hy,hz]=spec(x,y,z),[sx,sy,sz]=spec(x2,y2,z2);
      const layer=im.data;
      const base=rim?[62,87,83]:blue?[186,164,154]:[208,220,204];
      const mats=[null,base,[195,118,53],rim?[97,64,43]:[201,103,63]];
      for(let ix=0;ix<ends.length;ix++){
        const p=ends[ix],k=p*5,t=parts[p],albedo=mats[t];
        const nx=plane[k],ny=plane[k+1],nz=plane[k+2],rough=t===3;
        const main=Math.max(0,(nx*x+ny*y+nz*z+.18*preset[3])/(1+.18*preset[3]));
        const aux=rim||blue?Math.max(0,nx*x2+ny*y2+nz*z2):0;
        const specular=rough||sun?0:Math.pow(Math.max(0,nx*hx+ny*hy+nz*hz),rim?94:44)*.35;
        const rimSpec=rough||(!rim&&!blue)?0:.47*Math.pow(Math.max(0,nx*sx+ny*sy+nz*sz),76);
        const front=.69*fillLight*(.32+.68*nz)+ (sun?.03:rim?.13:.16);
        const grain=1+plane[k+3]+plane[k+4];
        const contact=clamp((h*(rough?.866:.82)-p/w)*.055,.43,1);
        for(let c=0;c<3;c++){
          const warm=blue?[1.23,.52,.25][c]:sun?[1,.58,.34][c]:1;
          const cool=blue?[.25,.78,1.4][c]:1;
          const diffuse=front+(main*warm+aux*cool)*(rim?1.85:.87);
          layer[p*4+c]=(grain*albedo[c]*diffuse+244*(specular*warm+rimSpec*cool))*contact;
        }
        layer[p*4+3]=255;
      }
      const layerCanvas=surface;
      layerCanvas.getContext('2d').putImageData(im,0,0);ctx.drawImage(layerCanvas,0,0);
      const mark=(a,c)=>`<g transform="rotate(${-a} 62 46)"><path d="M56 79L62 46L68 79Z" fill="${c}" opacity=".28"/><rect x="52" y="75" width="20" height="7" rx="2" fill="${c}"/></g>`;
      get('diagram').innerHTML=`<circle cx="62" cy="46" r="32" fill="none" stroke="#adbbb4" stroke-dasharray="3 4"/>${mark(angle,'#bc472b')}${blue||rim?mark(rim?-angle:131,'#417e93'):''}<circle cx="62" cy="46" r="9" fill="#234337"/><path d="M54 95h16v6H54ZM58 94v-4h8v4" fill="#234337"/>`;
    }
    const surface=document.createElement('canvas');surface.width=w;surface.height=h;
    const queue=()=>{if(!queued)queued=requestAnimationFrame(()=>{queued=0;render();});};
    const tab=get.group('tab',i=>{
      canvas.hidden=!!i;get('note').hidden=!!i;get('plan').hidden=!i;
    });
    const az=get.range('angle',v=>{angle=v;tab(0);queue();});
    const el=get.range('alt',v=>{alt=v;tab(0);queue();});
    const fi=get.range('fill',v=>{fill=v;tab(0);queue();});
    drag(canvas,e=>({x:e.clientX,y:e.clientY,a:angle,b:alt}),(e,p)=>{az(Math.round(p.a+360*(e.clientX-p.x)/canvas.clientWidth));el(Math.round(p.b-120*(e.clientY-p.y)/canvas.clientHeight));});
    get.listen('save',()=>{tab(0);render();downloadCanvas(canvas,item.id+'-lighting');});
    get.listen('home',()=>{az(preset[0]);el(preset[1]);fi(preset[2]);});
    render();return ()=>cancelAnimationFrame(queued);
  };
})();
