#include <Arduino.h>

// FOUR SPACES 双柜格桌面演示，适用于 Arduino Uno R3。
// 按钮接在对应数字引脚与 GND 之间，使用内部上拉。
// 每颗 LED 的正极经独立限流电阻接数字引脚，负极接 GND。
constexpr unsigned long DEBOUNCE_MS = 30;

struct Locker {
  const char* label;
  uint8_t buttonPin;
  uint8_t greenPin;
  uint8_t redPin;
  bool occupied;
  bool lastReading;
  bool stableButton;
  unsigned long readingChangedAt;
};

// 柜格、按钮、绿灯、红灯、占用状态与按键消抖状态。
Locker lockers[] = {
  {"S01", 2, 4, 5, true, HIGH, HIGH, 0},
  {"C01", 3, 6, 7, false, HIGH, HIGH, 0},
};

void showState(const Locker& locker) {
  digitalWrite(locker.greenPin, locker.occupied ? LOW : HIGH);
  digitalWrite(locker.redPin, locker.occupied ? HIGH : LOW);

  Serial.print(locker.label);
  if (locker.occupied) {
    Serial.println(F(" OCCUPIED"));
  } else {
    Serial.println(F(" FREE"));
  }
}

void readButton(Locker& locker, unsigned long now) {
  const bool reading = digitalRead(locker.buttonPin);
  if (reading != locker.lastReading) {
    locker.lastReading = reading;
    locker.readingChangedAt = now;
  }

  if (reading == locker.stableButton ||
      now - locker.readingChangedAt < DEBOUNCE_MS) {
    return;
  }

  locker.stableButton = reading;
  // 只在确认按下时切换，松开和持续按住都不会重复切换。
  if (reading == LOW) {
    locker.occupied = !locker.occupied;
    showState(locker);
  }
}

void setup() {
  Serial.begin(115200);

  for (Locker& locker : lockers) {
    pinMode(locker.buttonPin, INPUT_PULLUP);
    pinMode(locker.greenPin, OUTPUT);
    pinMode(locker.redPin, OUTPUT);
    locker.lastReading = digitalRead(locker.buttonPin);
    locker.stableButton = locker.lastReading;
    showState(locker);
  }
}

void loop() {
  const unsigned long now = millis();
  for (Locker& locker : lockers) {
    readButton(locker, now);
  }
}
