import React, { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim"; // loads tsparticles-slim for better performance

const particlesConfig = {
    // --- FULL SCREEN CONFIGURATION FIX ---
    fullScreen: { 
        enable: true, // This makes the particles cover the entire viewport
        zIndex: -20, // Ensures the particles are the very bottom layer
    },
    background: {
        color: {
            value: "transparent", // Use the body's CSS background color
        },
    },
    // --- END FIX ---
    particles: {
        number: {
            value: 80, 
            density: {
                enable: true,
                value_area: 800,
            },
        },
        color: {
            value: "#3b82f6", // Subtle blue color 
        },
        shape: {
            type: "circle",
        },
        opacity: {
            value: 0.5,
            random: false,
            anim: {
                enable: false,
            },
        },
        size: {
            value: 2,
            random: true,
            anim: {
                enable: false,
            },
        },
        line_linked: {
            enable: true,
            distance: 150,
            color: "#3b82f6",
            opacity: 0.4,
            width: 1,
        },
        move: {
            enable: true,
            speed: 1, 
            direction: "none",
            random: false,
            straight: false,
            out_mode: "out",
            bounce: false,
        },
    },
    interactivity: {
        detect_on: "canvas",
        events: {
            onhover: {
                enable: true,
                mode: "grab", 
            },
            onclick: {
                enable: true,
                mode: "push", 
            },
            resize: true,
        },
        modes: {
            grab: {
                distance: 140,
                line_linked: {
                    opacity: 1,
                },
            },
            push: {
                particles_nb: 4,
            },
        },
    },
};

const AnimatedBackground = () => {
    const particlesInit = useCallback(async (engine) => {
        await loadSlim(engine);
    }, []);

    return (
        <Particles
            id="tsparticles-background"
            init={particlesInit}
            options={particlesConfig}
        />
    );
};

export default AnimatedBackground;