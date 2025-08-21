import { Plugin } from 'obsidian';

export default class DisableVibrationPlugin extends Plugin {
    async onload() {
        if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
            (navigator as any).vibrate = function () {
                return false;
            };
        }
    }
}