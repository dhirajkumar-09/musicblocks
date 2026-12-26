/**
 * MusicBlocks
 *
 * @copyright 2019-21 Walter Bender
 * @copyright 2026 Music Blocks contributors
 *
 * @license
 * This program is free software; you can redistribute it and/or modify it under the terms of the
 * The GNU Affero General Public License as published by the Free Software Foundation; either
 * version 3 of the License, or (at your option) any later version.
 *
 * You should have received a copy of the GNU Affero General Public License along with this
 * library; if not, write to the Free Software Foundation, 51 Franklin Street, Suite 500 Boston,
 * MA 02110-1335 USA.
 */

/* global _ */
/* exported MeterWidgetSave */

/**
 * @file MeterWidgetSave.js
 * @description Meter widget save: an on strong beat do block for each strong beat.
 *
 * The methods are moved from the MeterWidget class, which copies them onto
 * MeterWidget.prototype (see MeterWidget.installModules), so `this` is still the widget.
 */
class MeterWidgetSave {
    /**
     * Private method to save the widget state.
     *
     * @private
     * @returns {void}
     */
    _save() {
        // Export onbeatdo blocks for each strong beat
        const strongBeats = [];
        const newStack = [];

        const numberOfBeats = this._strongBeats.length;

        for (let i = 0; i < numberOfBeats; i++) {
            if (this._strongBeats[i]) {
                strongBeats.push(i);
            }
        }

        if (strongBeats.length === 0) {
            this.activity.blocks.loadNewBlocks(newStack);
            return;
        }

        // Match ActionBlock and OnBeatDoBlock defaults so saved blocks call
        // the localized default action in non-English locales.
        const defaultActionName = _("action");
        let n = 0;

        for (let i = 0; i < strongBeats.length; i++) {
            const isFirst = i === 0;
            const isLast = i === strongBeats.length - 1;
            const prev = isFirst ? null : n - 3;
            const next = isLast ? null : n + 3;

            newStack.push([
                n,
                "onbeatdo",
                isFirst ? 100 : 0,
                isFirst ? 100 : 0,
                [prev, n + 1, n + 2, next]
            ]);
            newStack.push([n + 1, ["number", { value: strongBeats[i] + 1 }], 0, 0, [n]]);
            newStack.push([n + 2, ["text", { value: defaultActionName }], 0, 0, [n]]);
            n += 3;
        }

        this.activity.blocks.loadNewBlocks(newStack);
    }
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = MeterWidgetSave;
}
