import EventEmmitter from "events";

const _emitter = new EventEmmitter();
_emitter.setMaxListeners(0); // unlimit listener

export const emitter = _emitter;
