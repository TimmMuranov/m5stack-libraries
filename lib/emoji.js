var display = require("display");

function Face(r, g, b) {
  this.w = display.width();
  this.h = display.height();
  this.color = display.color(
    r !== undefined ? r : 255,
    g !== undefined ? g : 0,
    b !== undefined ? b : 0
  );
  this.bgColor = display.color(0, 0, 0);

  // Базовые координаты
  this.leftX = Math.floor(this.w / 3) + 10;
  this.rightX = Math.floor((this.w / 3) * 2) + 10;
  this.baseEyeY = Math.floor(this.h / 3) + 20;
  this.baseBrowY = Math.floor(this.h / 3) + 10;
  this.mouthX = Math.floor(this.w / 2) + 10;
  this.mouthY = Math.floor(this.h / 2) + 10;

  // Состояние левого и правого глаза
  this.left = {
    dx: 0, dy: 0,
    pupilR: 7,
    pupilDx: 0, pupilDy: 0,
    closed: false,
    wink: false
  };

  this.right = {
    dx: 0, dy: 0,
    pupilR: 7,
    pupilDx: 0, pupilDy: 0,
    closed: false,
    wink: false
  };

  // Состояние бровей и рта
  this.brows = "normal"; // normal, angry, sad, high, flat
  this.mouth = "smile";  // smile, sad, open, flat, smirk, shock
}

// --- ВНУТРЕННЯЯ ОТРИСОВКА ---

Face.prototype._drawOneEye = function(cx, cy, state) {
  if (state.closed) {
    // Закрытый глаз (горизонтальная дуга)
    display.drawArc(cx, cy - 5, 18, 20, 330, 30, this.color);
    return;
  }

  // Внешний контур глаза
  display.drawCircle(cx, cy, 20, this.color);

  // Зрачок через drawArc (дуга-блик + контур зрачка)
  var px = cx + state.pupilDx;
  var py = cy + state.pupilDy;
  var r = state.pupilR;

  if (r > 2) {
    // Внутренний контур зрачка через drawArc (полный круг 0..360)
    display.drawArc(px, py, r - 2, r, 0, 360, this.color);
    // Яркий блик внутри зрачка
    if (r > 5) {
      display.drawArc(px, py, 2, 4, 200, 290, this.color);
    }
  }
};

Face.prototype._drawBrows = function() {
  var lx = this.leftX + this.left.dx;
  var rx = this.rightX + this.right.dx;
  var ly = this.baseBrowY + this.left.dy;
  var ry = this.baseBrowY + this.right.dy;

  if (this.brows === "normal") {
    display.drawArc(lx, ly, 35, 38, 120, 240, this.color);
    display.drawArc(rx, ry, 35, 38, 120, 240, this.color);
  } else if (this.brows === "high") {
    display.drawArc(lx, ly - 8, 35, 38, 130, 230, this.color);
    display.drawArc(rx, ry - 8, 35, 38, 130, 230, this.color);
  } else if (this.brows === "angry") {
    // Сдвинутые к центру дуги
    display.drawArc(lx + 10, ly - 5, 35, 38, 90, 175, this.color);
    display.drawArc(rx - 10, ry - 5, 35, 38, 185, 270, this.color);
  } else if (this.brows === "sad") {
    // Опущенные к краям
    display.drawArc(lx - 10, ly - 5, 35, 38, 185, 270, this.color);
    display.drawArc(rx + 10, ry - 5, 35, 38, 90, 175, this.color);
  } else if (this.brows === "flat") {
    display.drawArc(lx, ly + 15, 50, 53, 165, 195, this.color);
    display.drawArc(rx, ry + 15, 50, 53, 165, 195, this.color);
  }
};

Face.prototype._drawMouth = function() {
  var mx = this.mouthX;
  var my = this.mouthY;

  if (this.mouth === "smile") {
    display.drawArc(mx, my, 40, 42, 0, 45, this.color);
    display.drawArc(mx, my, 40, 42, 315, 360, this.color);
  } else if (this.mouth === "sad") {
    display.drawArc(mx, my + 55, 35, 38, 135, 225, this.color);
  } else if (this.mouth === "flat") {
    display.drawArc(mx, my - 10, 50, 52, 345, 15, this.color);
  } else if (this.mouth === "smirk") {
    display.drawArc(mx + 10, my - 5, 35, 38, 0, 55, this.color);
  } else if (this.mouth === "open") {
    display.drawArc(mx, my + 25, 12, 14, 0, 360, this.color);
  } else if (this.mouth === "shock") {
    display.drawArc(mx, my + 28, 16, 19, 0, 360, this.color);
  }
};

Face.prototype.render = function() {
  display.fill(this.bgColor);
  this._drawBrows();
  this._drawOneEye(this.leftX + this.left.dx, this.baseEyeY + this.left.dy, this.left);
  this._drawOneEye(this.rightX + this.right.dx, this.baseEyeY + this.right.dy, this.right);
  this._drawMouth();
  return this;
};

// --- УПРАВЛЕНИЕ ГЛАЗАМИ ---

Face.prototype._controlEye = function(eyeObj, action) {
  if (action === "up") {
    eyeObj.dy = -6;
    eyeObj.pupilDy = -5;
  } else if (action === "down") {
    eyeObj.dy = 6;
    eyeObj.pupilDy = 5;
  } else if (action === "left") {
    eyeObj.dx = -6;
    eyeObj.pupilDx = -6;
  } else if (action === "right") {
    eyeObj.dx = 6;
    eyeObj.pupilDx = 6;
  } else if (action === "center") {
    eyeObj.dx = 0; eyeObj.dy = 0;
    eyeObj.pupilDx = 0; eyeObj.pupilDy = 0;
  } else if (action === "dilate") {
    // Увеличить зрачок
    if (eyeObj.pupilR < 13) eyeObj.pupilR += 3;
  } else if (action === "shrink") {
    // Уменьшить зрачок
    if (eyeObj.pupilR > 3) eyeObj.pupilR -= 3;
  } else if (action === "close") {
    eyeObj.closed = true;
  } else if (action === "open") {
    eyeObj.closed = false;
  }
};

Face.prototype.leftEye = function(action) {
  this._controlEye(this.left, action);
  return this.render();
};

Face.prototype.rightEye = function(action) {
  this._controlEye(this.right, action);
  return this.render();
};

Face.prototype.eyes = function(action) {
  this._controlEye(this.left, action);
  this._controlEye(this.right, action);
  return this.render();
};

// --- АНИМАЦИИ ---

Face.prototype.blink = function(duration) {
  var ms = duration !== undefined ? duration : 150;
  this.left.closed = true;
  this.right.closed = true;
  this.render();
  delay(ms);
  this.left.closed = false;
  this.right.closed = false;
  return this.render();
};

Face.prototype.wink = function(side, duration) {
  var ms = duration !== undefined ? duration : 350;
  var target = (side === "right") ? this.right : this.left;
  target.closed = true;
  this.render();
  delay(ms);
  target.closed = false;
  return this.render();
};

// --- ПАТТЕРНЫ ЭМОЦИЙ ---

Face.prototype.reset = function() {
  this.eyes("center");
  this.left.pupilR = 7;
  this.right.pupilR = 7;
  this.left.closed = false;
  this.right.closed = false;
  this.brows = "normal";
  this.mouth = "smile";
  return this.render();
};

Face.prototype.happy = function() {
  this.reset();
  this.brows = "high";
  this.mouth = "smile";
  this.left.pupilR = 9;
  this.right.pupilR = 9;
  return this.render();
};

Face.prototype.angry = function() {
  this.reset();
  this.brows = "angry";
  this.mouth = "sad";
  this.left.pupilR = 4;
  this.right.pupilR = 4;
  return this.render();
};

Face.prototype.sad = function() {
  this.reset();
  this.brows = "sad";
  this.mouth = "sad";
  this.eyes("down");
  return this.render();
};

Face.prototype.surprised = function() {
  this.reset();
  this.brows = "high";
  this.mouth = "shock";
  this.left.pupilR = 11;
  this.right.pupilR = 11;
  return this.render();
};

Face.prototype.suspicious = function() {
  this.reset();
  this.brows = "flat";
  this.mouth = "flat";
  this.eyes("right");
  this.left.pupilR = 4;
  this.right.pupilR = 4;
  return this.render();
};

Face.prototype.sleepy = function() {
  this.reset();
  this.brows = "sad";
  this.mouth = "open";
  this.left.closed = true;
  this.right.closed = true;
  return this.render();
};
