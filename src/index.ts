import { Engine, Square, Joystick } from 'tscratch';

const engine = Engine.init();

// Changable
const speed = 10;

const joy = new Joystick;
const s = new Square;

engine.setLoop('main', () => {
    s.changeX(joy.joyX * speed);
    s.changeY(joy.joyY * speed);
});