
p5.disableFriendlyErrors = true;

let indice = 0;
let velocidad = 2; // Cuantos frames esperar entre cada letra (menor = más rápido)
let contadorFrames = 0;

async function setup() {
  pixelDensity(1);

  // FIRST: DEFINE CANVAS SIZE //
  createCanvas(550, 447);

  // 1. GENERAL CHARACTER COORDINATES //
  character_x = 200;
  character_y = 108;

  // 2. ENEMY LEGS COORDINATES //
  xsans_legs = character_x;
  ysans_legs = character_y;

  // 3. ENEMY TORSO COORDINATES //
  xsans_torso = character_x - 6;
  ysans_torso = character_y - 50;

  // 4. ENEMY HEAD COORDINATES //
  xsans_head = character_x - 6;
  ysans_head = character_y - 103;

  // 5. SOUL COORDINATES //
  xsoul = 275;
  ysoul = 275;
  soul_button_pos = 0

  // 6. BUTTON COORDINATES //
  x_button = 7;
  y_button = 377;

  // 7. LOADING SPRITES (ENEMY + SOUL) //
  sans_legs = await loadImage("pixil-frame-2 (1).png");
  sans_torso = await loadImage("pixil-frame-1 (1).png");
  sans_head = await loadImage("pixil-frame-0 (42).png");
  player_soul = await loadImage("Player soul.png");
  player_soul1 = await loadImage("blue_soul.png");

  // 8. LOADING SPRITES (BUTTONS) //
  atk_off = await loadImage("FIGHT-1.png");
  atk_on = await loadImage("FIGHT1.png");
  act_off = await loadImage("ACT.png");
  act_on = await loadImage("ACT1.png");
  item_off = await loadImage("ITEM.png");
  item_on = await loadImage("ITEM1.png");
  mercy_off = await loadImage("MERCY.png");
  mercy_on = await loadImage("MERCY1.png");

  // 8'5. LOADING SPRITES (STATS UI - Chara LV 19 HP 92/92) //
  stats_ui = await loadImage("Barra_stats.png");

  // 9. BOX COORDINATES //
  // A: BOX POS. //
  xbox = 40;
  ybox = 215;

  // B: BOX WIDTH/LENGHT [THE ONE SHOWING UP ON SCREEN] //
  boxwidth = 560 - (xbox * 2);
  boxlenght = 130;

  // C: BOX WIDTH/LENGHT [THE REAL ONE -- MATHEMATICALLY SPEAKING] //
  boxREALwidth1 = xbox + 10; // The ACTUAL width the box has
  boxREALwidth2 = 540 - (xbox * 2) - 5;
  boxREALlenght1 = 130; // The ACTUAL lenght the box has
  boxREALlenght2 = 120;

  // 10. BUTTON STATE [ON = 1/OFF = 0] //
  atk_state = 0;
  act_state = 0;
  item_state = 0;
  mercy_state = 0;

  // 11. TURN/SOUL MODE //
  turn_mode = 0;
  soul_mode = 1;

  // 12. HP //
  hp = 92;

  // 13. MOVEMENT SIN //
  movement_sin = 0;
  fuenteA = await loadFont("undertale_font.otf")
  fuenteB = await loadFont("8bitoperator-JVE.ttf")
}

function draw() {

  //-----//-DRAW BACKGROUND-//-----//
  fill(0, 0, 0); // COLOUR == BLACK
  rect(0, 0, 600, 600);

  //-----//-ENEMY BODY PARTS + ANIMATION-//-----//

  // 1. LEG ANIMATION //
  push();

  // A: SET VARIABLES //
  let leg_skewx = -(cos(movement_sin * 0.06) * -(0.10)); // SET "X" DEFORMATION
  let leg_skewy = 1 + (cos(movement_sin * 0.07) * 0.04); // SET "Y" DEFORMATION
  let altura_suelas = 101; // SET LEG Y [JUST FOR THE DEFORMATION ANIMATION]

  // B: CALCULATE LEG MOVEMENT //
  translate(xsans_legs + 70, ysans_legs + altura_suelas);
  scale(1, leg_skewy); // ANIMATION [UP/DOWN]
  shearX(leg_skewx); // ANIMATION [LEFT/RIGHT]

  // C: RENDER ENEMY LEGS //
  image(sans_legs, -70, -altura_suelas, 140, 140);
  pop();

  // 2. TORSO/HEAD ANIMATION //
  image(sans_torso, xsans_torso, ysans_torso, 140, 140);
  image(sans_head, xsans_head, ysans_head, 140, 140);

  // 3. BODY MOVEMENT (UNDERTALE STYLE) //
  xsans_torso = xsans_torso + ((sin(movement_sin * 0.06)) * 0.29);
  ysans_torso = ysans_torso + ((sin(movement_sin * 0.07)) * 0.19);
  xsans_head = xsans_head + ((sin(movement_sin * 0.06)) * 0.41);
  ysans_head = ysans_head + ((sin(movement_sin * 0.07)) * 0.31);

  // 4. To move, we need a variable that keeps adding up! (sin = waving movement) //
  movement_sin = movement_sin + 1;


  //-----//-BUTTON RENDERING-//-----//

  // 1. ATTACK BUTTON //
  if (atk_state == 0) {
    image(atk_off, x_button, y_button, 128.8, 58.8);
  } else {
    image(atk_on, x_button, y_button, 128.8, 58.8);
  }

  // 2. ACT BUTTON //
  if (act_state == 0) {
    image(act_off, x_button + 135, y_button, 128.8, 58.8);
  } else {
    image(act_on, x_button + 135, y_button, 128.8, 58.8);
  }

  // 3. ITEM BUTTON //
  if (item_state == 0) {
    image(item_off, x_button + 270, y_button, 128.8, 58.8);
  } else {
    image(item_on, x_button + 270, y_button, 128.8, 58.8);
  }

  // 4. MERCY BUTTON //
  if (mercy_state == 0) {
    image(mercy_off, x_button + 405, y_button, 128.8, 58.8);
  } else {
    image(mercy_on, x_button + 405, y_button, 128.8, 58.8);
  }


  //-----//-HP BAR + UI RENDERING-//-----//

  // 1. RED BAR //
  stroke(255, 0, 0);
  fill(255, 0, 0);
  rect(242, 354, 125, 20);

  // 2. YELLOW BAR //
  stroke(255, 251, 0);
  fill(255, 251, 0);
  rect(242, 354, hp * 1.162, 20);

  // 3. STATS UI SPRITE RENDERING //
  image(stats_ui, 26, 352, 360, 26); // This is the text ui (chara lv)

  // 4. HP TEXT //
  textFont(fuenteA)
  textSize(13);
  stroke(0, 0, 0);
  fill(255, 255, 255);
  text((hp + " / 92"), 394, 371);
  textFont("sans-serif")


  //-----//-DRAW BOX-//-----//

  // 1. WHITE BOX [LAYER 1] //
  stroke(0, 0, 0);
  fill(255, 255, 255);
  rect(xbox, ybox, boxwidth, boxlenght);

  // 2. BLACK BOX [LAYER 2] //
  fill(0, 0, 0);
  rect(xbox + 6, ybox + 6, boxwidth - 12, boxlenght - 12); //Para aumentar grosor: Aumentar 1,2/disminuir 3,4 (partes iguales)


  //-----//-PLAYER STUFF-//-----//

  if (soul_mode == 1) {

    // 1. RENDER THE PLAYER'S SOUL //
    image(player_soul, xsoul, ysoul, 14, 14); // The player's soul!

    // 2. PLAYER CONTROLS //

    // A: RIGHT //
    if (keyIsDown("ArrowRight")) {
      xsoul = xsoul + 2;
      if (xsoul > boxREALwidth2 + 40) {
        xsoul = xsoul - 2;
      }
    }

    // B: LEFT //
    if (keyIsDown("ArrowLeft")) {
      xsoul = xsoul - 2;
      if (xsoul < boxREALwidth1) {
        xsoul = xsoul + 2;
      }
    }

    // C: UP //
    if (keyIsDown("ArrowUp")) {
      ysoul = ysoul - 2;
      if (ysoul < boxREALlenght1 + 93) {
        ysoul = ysoul + 2;
      }
    }

    // D: DOWN //
    if (keyIsDown("ArrowDown")) {
      ysoul = ysoul + 2;
      if (ysoul > boxREALlenght2 + 203) {
        ysoul = ysoul - 2;
      }
    }

    // 3. BOX COLLISIONS [EXTRA] //
    if (xsoul > boxREALwidth2 + 40) {
      xsoul = xsoul - 2;
    }

    if (xsoul < boxREALwidth1) {
      xsoul = xsoul + 2;
    }

    if (ysoul < boxREALlenght1 + 93) {
      ysoul = ysoul + 2;
    }

    if (ysoul > boxREALlenght2 + 203) {
      ysoul = ysoul - 2;
    }

  } else {

    // 4. Now WHEN IT'S YOUR TURN //
    image(player_soul, xsoul, 400, 14, 14);

    if (turn == 1) {
      textoCompleto = "* Y o u  f e e l  l i k e  y o u ' r e  g o i n g  t o\n   h a v e  a  b a d  t i m e ."
    }

    if (soul_button_pos !== 5 && soul_button_pos !== 6 && soul_button_pos !== 7 && soul_button_pos !== 8 && soul_button_pos !== 9) {

      // Avanza el número de caracteres visibles según la velocidad
      if (indice < textoCompleto.length) {
        contadorFrames++;

        if (contadorFrames >= velocidad) {
          indice++;
          contadorFrames = 0;
        }
      }

      // Corta la cadena desde el inicio hasta 'indice'
      let textoVisible = textoCompleto.substring(0, indice);

      textFont(fuenteB)
      textSize(24)
      stroke(0, 0, 0)
      fill(255, 255, 255)
      text(textoVisible, 63, 257)
    }

    if (soul_button_pos === 1) {
      xsoul = 25
      atk_state = 1
      act_state = 0
      mercy_state = 0
    }

    if (soul_button_pos === 2) {
      xsoul = 160
      atk_state = 0
      act_state = 1
      item_state = 0
    }

    if (soul_button_pos === 3) {
      xsoul = 295
      act_state = 0
      item_state = 1
      mercy_state = 0
    }

    if (soul_button_pos === 4) {
      xsoul = 430
      atk_state = 0
      item_state = 0
      mercy_state = 1
    }
  }

  textFont("sans-serif")


  //-----//-HP TEST KEYS-//-----//

  // 1. ADD HP //
  if (keyIsDown("y")) {
    if(hp>0){
    hp = hp - 1;
    }
  }

  // 2. REMOVE HP //
  if (keyIsDown("t")) {
    if(hp<92){
    hp = hp + 1;
    }
  }


  //-----//-BOX WIDTH/LENGHT STATS TEXT-//-----//

  // 1. PRESETS //
  fill(255, 255, 255);
  stroke(0, 0, 0);
  textSize(15);

  // 4. BOX TESTING CONTROLS [X/Y] //

  // BOX TESTING (X) //
  if (keyIsDown("1")) {
    xbox = xbox + 2;
    boxwidth = boxwidth - 2;
    boxREALwidth1 = boxREALwidth1 + 2;
  }

  if (keyIsDown("q")) {
    xbox = xbox - 2;
    boxwidth = boxwidth + 2;
    boxREALwidth1 = boxREALwidth1 - 2;
  }

  if (keyIsDown("2")) {
    boxwidth = boxwidth + 2;
    boxREALwidth2 = boxREALwidth2 + 2;
  }

  if (keyIsDown("w")) {
    boxwidth = boxwidth - 2;
    boxREALwidth2 = boxREALwidth2 - 2;
  }

  // BOX TESTING (Y) //
  if (keyIsDown("3")) {
    ybox = ybox + 2;
    boxlenght = boxlenght - 2;
    boxREALlenght1 = boxREALlenght1 + 2;
  }

  if (keyIsDown("e")) {
    ybox = ybox - 2;
    boxlenght = boxlenght + 2;
    boxREALlenght1 = boxREALlenght1 - 2;
  }

  if (keyIsDown("4")) {
    boxlenght = boxlenght + 2;
    boxREALlenght2 = boxREALlenght2 + 2;
  }

  if (keyIsDown("r")) {
    boxlenght = boxlenght - 2;
    boxREALlenght2 = boxREALlenght2 - 2;
  }
}

function keyPressed() {

  if (key === "c") {
    turn = 1
    atk_state = 1
    soul_button_pos = 1
    soul_mode = 0
  }

  if (turn_mode === 1)

    // A: RIGHT //
    if (key === "ArrowRight" || key === "ArrowLeft") {
      keyPress = true
    } else {
      keyPress = false
    }

  if (key === "ArrowRight") {
    soul_button_pos = soul_button_pos + 1;

    if (soul_button_pos > 4) {
      soul_button_pos = 1;
    }
  }

  // B: LEFT //
  if (key === "ArrowLeft") {
    soul_button_pos = soul_button_pos - 1;

    if (soul_button_pos < 1) {
      soul_button_pos = 4;
    }
  }
}
