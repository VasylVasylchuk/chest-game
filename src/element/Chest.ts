import * as PIXI from 'pixi.js';

export type ChestResult = 'win' | 'bonus' | 'loose';

export const createChest = (id: number, onOpen: (result: ChestResult) => void) => {
    const container = new PIXI.Container();
    container.label = `chest_${id}`;
    let isOpened = false;

    // Visuals: Chest Body
    const graphics = new PIXI.Graphics()
        .roundRect(-50, -40, 100, 80, 8)
        .fill(0x8B4513)
        .stroke({ width: 3, color: 0xFFD700 });

    const label = new PIXI.Text({
        text: '?',
        style: { fill: 0xFFD700, fontSize: 24, fontWeight: 'bold' }
    });
    label.anchor.set(0.5);

    container.addChild(graphics, label);

    const open = () => {
        if (isOpened) return;
        isOpened = true;

        // Disable interaction immediately
        container.eventMode = 'none';
        container.cursor = 'default';

        // Logic based on requirements
        const rand = Math.random();
        let result: ChestResult = 'loose';

        if (rand > 0.6) {
            result = Math.random() > 0.7 ? 'bonus' : 'win';
        }

        // Simple visual feedback for "Animation"
        updateVisuals(result);
        onOpen(result);
    };

    const updateVisuals = (result: ChestResult) => {
        let color = 0x555555; // Loose
        if (result === 'win') color = 0x22C55E; // Win Green
        if (result === 'bonus') color = 0xEAB308; // Bonus Gold

        graphics.clear()
            .roundRect(-50, -40, 100, 80, 8)
            .fill(color)
            .stroke({ width: 4, color: 0xFFFFFF });

        label.text = result.toUpperCase();
        label.style.fill = 0xFFFFFF;
    };

    container.on('pointerdown', open);

    return {
        view: container,
        get isOpened() { return isOpened; },
        enable: () => {
            if (!isOpened) {
                container.eventMode = 'static';
                container.cursor = 'pointer';
                container.alpha = 1;
            }
        },
        disable: () => {
            container.eventMode = 'none';
            container.cursor = 'default';
            container.alpha = 0.6;
        },
        reset: () => {
            isOpened = false;
            container.eventMode = 'none';
            container.cursor = 'default';
            container.alpha = 0.6;
            graphics.clear()
                .roundRect(-50, -40, 100, 80, 8)
                .fill(0x8B4513)
                .stroke({ width: 3, color: 0xFFD700 });

            label.text = '?';
            label.style.fill = 0xFFD700;
        }
    };
};