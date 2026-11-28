import { ClientType, measureTime, wLogger } from '@tosu/common';

import type { IRankedPlayQueue } from '@/memory/types';
import { AbstractState } from '@/states/index';

export class RankedPlayQueue extends AbstractState {
    info: IRankedPlayQueue | undefined = undefined;

    @measureTime
    updateState() {
        try {
            const queue = this.game.memory.rankedPlayQueue();
            this.info = queue !== 'not-ready' ? queue : undefined;
        } catch (exc) {
            this.info = undefined;

            this.game.reportError(
                'RankedPlayQueue updatestate',
                10,
                ClientType[this.game.client],
                this.game.pid,
                `RankedPlayQueue updatestate`,
                (exc as any).message
            );
            wLogger.debug(
                `%${ClientType[this.game.client]}%`,
                `Error updating RankedPlayQueue state:`,
                exc
            );
        }
    }
}
