import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// In a throttled/background tab, lag smoothing spreads the missed time across
// frames, so a 1s intro can crawl for half a minute and leave the hero blank.
// Let a long frame gap count as real elapsed time instead.
gsap.ticker.lagSmoothing(0);

export { gsap, ScrollTrigger, SplitText, useGSAP };
