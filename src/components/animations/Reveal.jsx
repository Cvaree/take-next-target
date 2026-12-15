import { useRef, useState } from 'react';

import {
    motion as Motion,
    useInView,
    useReducedMotion
} from 'motion/react';


export default function Reveal({
    children,
    className,
    direction = 'up',
    distance = 24,
    duration = 0.6,
    delay = 0
}) {

    const elementRef = useRef(null);

    const [hasReceivedFocus, setHasReceivedFocus] =
        useState(false);

    const shouldReduceMotion = useReducedMotion();

    const isInView = useInView(elementRef, {
        once: true,
        amount: 0.15,
        margin: '0px 0px -60px 0px'
    });


    const directions = {
        up: { x: 0, y: distance },
        down: { x: 0, y: -distance },
        left: { x: distance, y: 0 },
        right: { x: -distance, y: 0 },
        fade: { x: 0, y: 0 }
    };


    const hidden = {
        opacity: 0,
        ...(directions[direction] ?? directions.up)
    };

    const visible = {
        opacity: 1,
        x: 0,
        y: 0
    };


    const isVisible =
        shouldReduceMotion ||
        isInView ||
        hasReceivedFocus;


    return (

        <Motion.div

            ref={elementRef}

            className={className}

            style={{ minWidth: 0 }}

            initial={
                shouldReduceMotion ? false : hidden
            }

            animate={
                isVisible ? visible : hidden
            }

            transition={
                shouldReduceMotion || hasReceivedFocus
                    ? { duration: 0 }
                    : {
                        duration,
                        delay,
                        ease: [0.16, 1, 0.3, 1]
                    }
            }

            onFocusCapture={() => {
                setHasReceivedFocus(true);
            }}

        >

            {children}

        </Motion.div>

    );

}