'use client';

import { useEffect, useRef } from 'react';
import * as PIXI from 'pixi.js';
import { createChest, ChestResult } from '@/src/element/Chest';

export default function GameCanvas() {
    const containerRef = useRef<HTMLDivElement>(null);
    const appRef = useRef<PIXI.Application | null>(null);
    const timeoutRefs = useRef<NodeJS.Timeout[]>([]);

    useEffect(() => {
        if (!containerRef.current) return;

        let chests: ReturnType<typeof createChest>[] = [];
        let openedCount = 0;
        let isSafeToInit = true;

        const setSafeTimeout = (fn: () => void, delay: number) => {
            const timer = setTimeout(() => {
                if (isSafeToInit) fn();
            }, delay);
            timeoutRefs.current.push(timer);
        };

        const init = async () => {
            const app = new PIXI.Application();
            
            try {
                await app.init({ 
                    width: 800, 
                    height: 600, 
                    backgroundColor: 0x0f172a,
                    antialias: true 
                });

                if (!isSafeToInit) {
                    app.destroy(true, { children: true });
                    return;
                }

                appRef.current = app;
                containerRef.current?.appendChild(app.canvas);

                const mainStage = new PIXI.Container();
                const bonusStage = new PIXI.Container();
                bonusStage.visible = false;
                app.stage.addChild(mainStage, bonusStage);

                // --- Static Objects ---
                
                const playBtn = new PIXI.Graphics()
                    .roundRect(-70, -30, 140, 60, 12)
                    .fill(0xEAB308);
                playBtn.x = 400; playBtn.y = 520;
                playBtn.eventMode = 'static';
                playBtn.cursor = 'pointer';

                const btnText = new PIXI.Text({ 
                    text: 'PLAY', 
                    style: { fontSize: 24, fill: 0x000, fontWeight: 'bold' } 
                });
                btnText.anchor.set(0.5);
                playBtn.addChild(btnText);
                mainStage.addChild(playBtn);

                const bonusText = new PIXI.Text({
                    text: '',
                    style: { fill: 0xFFD700, fontSize: 60, align: 'center', fontWeight: 'bold' }
                });
                bonusText.anchor.set(0.5);
                bonusText.x = 400; bonusText.y = 300;
                bonusStage.addChild(bonusText);

                const grid = new PIXI.Container();
                for (let i = 0; i < 6; i++) {
                    const chest = createChest(i, (res) => handleChestSelection(res));
                    chest.view.x = (i % 3) * 150 - 150;
                    chest.view.y = Math.floor(i / 3) * 120 - 60;
                    chest.disable();
                    chests.push(chest);
                    grid.addChild(chest.view);
                }
                grid.x = 400; grid.y = 250;
                mainStage.addChild(grid);

                // --- Game Logic ---

                const checkGameProgress = () => {
                    if (openedCount >= 6) {
                        setSafeTimeout(() => {
                            playBtn.eventMode = 'static';
                            playBtn.alpha = 1;
                            chests.forEach(c => c.reset());
                            openedCount = 0;
                        }, 600);
                    } else {
                        chests.forEach(c => { if (!c.isOpened) c.enable() });
                    }
                };

                const triggerBonusScreen = () => {
                    mainStage.visible = false;
                    bonusStage.visible = true;

                    const amount = Math.floor(Math.random() * 900) + 100;
                    bonusText.text = `BONUS WIN!\n$${amount}`;

                    setSafeTimeout(() => {
                        bonusStage.visible = false;
                        mainStage.visible = true;
                        checkGameProgress();
                    }, 3000);
                };

                const handleChestSelection = (result: ChestResult) => {
                    chests.forEach(c => c.disable());
                    openedCount++;

                    if (result === 'bonus') {
                        triggerBonusScreen();
                    } else {
                        setSafeTimeout(() => checkGameProgress(), 500);
                    }
                };

                playBtn.on('pointerdown', () => {
                    playBtn.eventMode = 'none';
                    playBtn.alpha = 0.3;
                    chests.forEach(c => c.enable());
                });

            } catch (err) {
                console.error("PixiJS Init Error:", err);
            }
        };

        init();

        return () => {
            isSafeToInit = false;
            timeoutRefs.current.forEach(clearTimeout);
            if (appRef.current) {
                appRef.current.destroy(true, { children: true, texture: true });
                appRef.current = null;
            }
        };
    }, []);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 gap-4">
            <div 
                ref={containerRef} 
                className="rounded-xl overflow-hidden shadow-2xl border-4 border-slate-700 bg-black" 
            />
        </div>
    );
}