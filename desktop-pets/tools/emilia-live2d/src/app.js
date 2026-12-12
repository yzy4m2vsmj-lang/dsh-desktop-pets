import * as PIXI from 'pixi.js';
import * as live2d from 'pixi-live2d-display/cubism4';
import { mountPet } from './pet.js';

window.__ModuleLoader__.load({
  id: '@local/emilia-live2d',
  factory(require) {
    const React = require('react');
    const Pet = mountPet(React, { pixi: PIXI, live2d });
    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'emilia-live2d',
          order: 32,
        }, Pet));
      },
    };
  },
});