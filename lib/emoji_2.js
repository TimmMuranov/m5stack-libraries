var display = require("display");

// Коды:
// Глаза: 0-обычный, 1-закрыт(v), 2-весёлый(^), 3-прищур(>/<), 4-сердце, 5-крест
// Рот:   0-улыбка, 1-смех, 2-грусть, 3-плач, 4-о(мал), 5-О(бол), 6-линия,
//        7-зубы, 8-поцелуй, 9-волна, 10-язык(ц), 11-язык(п), 12-язык(л), 13-ухмылка
// Доп:   0-нет, 1-злые брови, 2-грустные брови, 3-румянец, 4-слеза(п),
//        5-слёзы(2), 6-слёзы(брызги), 7-пот, 8-очки, 9-тёмные очки

var EMOTIONS = {
  // Ряд 1
  smile: [ 0, 0, 0, 0 ],
  laugh: [ 0, 0, 1, 0 ],
  winkRight: [ 0, 3, 0, 0 ],
  winkLeft: [ 3, 0, 0, 0 ],
  halfWinkRight: [ 0, 1, 0, 0 ],
  halfWinkLeft: [ 1, 0, 0, 0 ],
  calm: [ 1, 1, 0, 0 ],
  joy: [ 2, 2, 0, 0 ],
  tearsOfJoy: [ 2, 2, 1, 6 ],
  shy: [ 2, 2, 0, 3 ],

  // Ряд 2
  grin: [ 0, 0, 1, 0 ],
  sad: [ 0, 0, 2, 0 ],
  wail: [ 0, 0, 3, 0 ],
  disappointed: [ 1, 1, 2, 0 ],
  relievedSad: [ 2, 2, 2, 0 ],
  tearSad: [ 0, 0, 2, 4 ],
  crying: [ 2, 2, 2, 5 ],
  downcast: [ 1, 1, 2, 0 ],
  sobbing: [ 2, 2, 3, 6 ],
  frustrated: [ 3, 3, 2, 0 ],

  // Ряд 3
  upset: [ 0, 0, 3, 0 ],
  surprised: [ 0, 0, 4, 0 ],
  shocked: [ 3, 3, 4, 0 ],
  gasp: [ 0, 0, 5, 0 ],
  neutral: [ 0, 0, 6, 0 ],
  worried: [ 0, 0, 2, 2 ],
  angry: [ 0, 0, 2, 1 ],
  furious: [ 0, 0, 7, 1 ],
  blep: [ 0, 0, 10, 0 ],
  cute: [ 2, 2, 0, 0 ],

  // Ряд 4
  yumRight: [ 0, 0, 11, 0 ],
  yumLeft: [ 0, 0, 12, 0 ],
  nervous: [ 0, 0, 0, 7 ],
  kiss: [ 0, 0, 8, 0 ],
  cringe: [ 0, 0, 9, 0 ],
  nerd: [ 0, 0, 0, 8 ],
  cool: [ 0, 0, 0, 9 ],
  smirk: [ 0, 0, 13, 0 ],
  inLove: [ 4, 4, 0, 0 ],
  dead: [ 5, 5, 9, 0 ]
};


function Face(r, g, b) {
  this.w = display.width();
  this.h = display.height();
  this.c = display.color(r !== undefined ? r : 255, g || 0, b || 0);
  this.bg = display.color(0, 0, 0);
  this.lx = Math.floor(this.w / 3);
  this.rx = Math.floor((this.w / 3) * 2);
  this.ey = Math.floor(this.h / 3) + 6;
  this.mx = Math.floor(this.w / 2);
  this.my = Math.floor(this.h / 2) + 8;
  this.cur =[0,0,0,0];
}

Face.prototype._eye = function(x, y, t, isL) {
  var c = this.c;
  if (t === 1) { display.drawArc(x, y - 4, 13, 15, 310, 50, c); return; }
  if (t === 2) { display.drawArc(x, y + 6, 13, 15, 130, 230, c); return; }
  if (t === 3) {
    var d = isL ? 8 : -8;
    display.drawLine(x - d, y - 8, x + d, y, c);
    display.drawLine(x + d, y, x - d, y + 8, c);
    return;
  }
  if (t === 4) {
    display.drawArc(x - 6, y - 3, 5, 7, 130, 340, c);
    display.drawArc(x + 6, y - 3, 5, 7, 200, 50, c);
    display.drawLine(x - 12, y, x, y + 13, c);
    display.drawLine(x + 12, y, x, y + 13, c);
    return;
  }
  if (t === 5) {
    display.drawLine(x - 9, y - 9, x + 9, y + 9, c);
    display.drawLine(x + 9, y - 9, x - 9, y + 9, c);
    return;
  }
  // Обычный глаз + зрачок через drawArc
  display.drawCircle(x, y, 16, c);
  display.drawArc(x, y, 4, 6, 0, 360, c);
  display.drawArc(x, y, 2, 3, 200, 290, c);
};

Face.prototype._mouth = function(m) {
  var x = this.mx, y = this.my, c = this.c;
  if (m === 0) display.drawArc(x, y - 12, 26, 28, 300, 60, c);
  else if (m === 1) { display.drawArc(x, y - 10, 24, 26, 280, 80, c); display.drawLine(x - 24, y - 6, x + 24, y - 6, c); }
  else if (m === 2) display.drawArc(x, y + 26, 22, 24, 120, 240, c);
  else if (m === 3) { display.drawArc(x, y + 24, 22, 24, 100, 260, c); display.drawLine(x - 22, y + 20, x + 22, y + 20, c); }
  else if (m === 4) display.drawArc(x, y + 10, 10, 12, 0, 360, c);
  else if (m === 5) display.drawArc(x, y + 12, 14, 17, 0, 360, c);
  else if (m === 6) display.drawLine(x - 22, y + 10, x + 22, y + 10, c);
  else if (m === 7) { display.drawRect(x - 18, y + 4, 36, 14, c); display.drawLine(x - 18, y + 11, x + 18, y + 11, c); }
  else if (m === 8) { display.drawArc(x, y + 5, 6, 8, 220, 120, c); display.drawArc(x, y + 16, 6, 8, 240, 140, c); }
  else if (m === 9) {
    display.drawLine(x - 20, y + 12, x - 10, y + 7, c); display.drawLine(x - 10, y + 7, x, y + 12, c);
    display.drawLine(x, y + 12, x + 10, y + 7, c); display.drawLine(x + 10, y + 7, x + 20, y + 12, c);
  }
  else if (m >= 10 && m <= 12) {
    var tx = m === 11 ? x + 10 : (m === 12 ? x - 10 : x);
    display.drawArc(x, y - 12, 26, 28, 300, 60, c);
    display.drawArc(tx, y + 12, 7, 9, 270, 90, c);
  }
  else if (m === 13) { display.drawArc(x + 6, y - 6, 20, 22, 330, 85, c); display.drawLine(x + 4, y + 12, x + 24, y + 2, c); }
};

Face.prototype._extra = function(e) {
  var lx = this.lx, rx = this.rx, y = this.ey, c = this.c;
  if (e === 1) { display.drawLine(lx - 12, y - 24, lx + 14, y - 15, c); display.drawLine(rx + 12, y - 24, rx - 14, y - 15, c); }
  else if (e === 2) { display.drawLine(lx - 14, y - 15, lx + 12, y - 24, c); display.drawLine(rx + 14, y - 15, rx - 12, y - 24, c); }
  else if (e === 3) { display.drawArc(lx - 22, y + 8, 8, 10, 140, 220, c); display.drawArc(rx + 22, y + 8, 8, 10, 140, 220, c); }
  else if (e === 4) display.drawArc(rx + 14, y + 18, 4, 6, 0, 360, c);
  else if (e === 5) { display.drawArc(lx - 16, y + 18, 4, 6, 0, 360, c); display.drawArc(rx + 16, y + 18, 4, 6, 0, 360, c); }
  else if (e === 6) { display.drawArc(lx - 24, y + 4, 5, 7, 40, 160, c); display.drawArc(rx + 24, y + 4, 5, 7, 20, 140, c); }
  else if (e === 7) display.drawArc(lx - 24, y + 14, 4, 6, 0, 360, c);
  else if (e === 8 || e === 9) {
    var r = e === 8 ? 23 : 10;
    display.drawArc(lx, y, r, 24, 0, 360, c);
    display.drawArc(rx, y, r, 24, 0, 360, c);
    display.drawLine(lx + 24, y - 2, rx - 24, y - 2, c);
  }
};

Face.prototype.draw = function(cfg) {
  if (cfg) this.cur = cfg;
  display.fill(this.bg);
  this._eye(this.lx, this.ey, this.cur[0], true);
  this._eye(this.rx, this.ey, this.cur[1], false);
  this._mouth(this.cur[2]);
  this._extra(this.cur[3]);
  return this;
};

Face.prototype.blink = function(ms) {
  var prev = this.cur;
  this.draw([1, 1, prev[2], prev[3]]);
  delay(ms || 150);
  return this.draw(prev);
};

// Автогенерация всех 40 методов эмоций
for (var name in EMOTIONS) {
  (function(cfg) {
    Face.prototype[name] = function() { return this.draw(cfg); };
  })(EMOTIONS[name]);
};
