// ME683 Syringe Pump Project — One-shot scripted motion sequence

const int STEP_PIN = 4;
const int DIR_PIN  = 7;
const int EN_PIN   = 8;

const float lead_mm_per_rev    = 5.0;
const int   full_steps_per_rev = 200;
const int   microsteps         = 32;

const unsigned int step_pulse_us = 20;

long stepsPerMM() {
  return (long)((full_steps_per_rev * microsteps) / lead_mm_per_rev); // 1280 steps/mm
}

long mmToSteps(float mm) {
  return (long)(mm * stepsPerMM() + 0.5);
}

void stepOnce(unsigned int step_period_us) {
  digitalWrite(STEP_PIN, HIGH);
  delayMicroseconds(step_pulse_us);
  digitalWrite(STEP_PIN, LOW);

  if (step_period_us > step_pulse_us) {
    delayMicroseconds(step_period_us - step_pulse_us);
  } else {
    delayMicroseconds(1);
  }
}

void moveMM(float mm, unsigned int step_period_us, bool dir_high) {
  digitalWrite(DIR_PIN, dir_high ? HIGH : LOW);
  long steps = mmToSteps(mm);
  for (long i = 0; i < steps; i++) {
    stepOnce(step_period_us);
  }
}

void setup() {
  pinMode(STEP_PIN, OUTPUT);
  pinMode(DIR_PIN, OUTPUT);
  pinMode(EN_PIN, OUTPUT);

  digitalWrite(EN_PIN, LOW);  // Enable driver

  // 1. 3 mL/min — 12 mm — 8200 speed — LOW
  moveMM(13.0, 8200, false);
  delay(10000);

  // 2. 10 mL/min — 39 mm — 2480 speed — LOW
  moveMM(40.0, 2480, false);
  // 3. Delay 30 sec
  delay(15000);

  // 4. 100 speed — 40 mm — HIGH
  moveMM(40.0, 100, true);
  delay(10000);

  // 5. 1350 speed — 70 mm — LOW
  moveMM(70.0, 1350, false);
  // 6. Delay 10 sec
  delay(15000);

  // 7. 100 speed — 70 mm — HIGH
  moveMM(70.0, 100, true);
  // 8. Delay 30 sec
  delay(20000);

  // Inserted step — LOW direction — 200 speed — 10 mm
  moveMM(10.0, 200, false);
  delay(10000);

  // 9. 12000 speed — 8 mm — LOW
  moveMM(8.0, 12000, false);
  // 10. Delay 10 sec
  delay(10000);

  // 11. 4800 speed — 22 mm — LOW
  moveMM(21.0, 4800, false);

  // End — runs once
}

void loop() {
  // Do nothing
}