'use client';
import { useEffect } from "react";

const JotFormEmbed = () => {


    return (
        <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
            <iframe
                id="JotFormIFrame-250353128779463"
                title="Appointment Request Form"
                src="https://form.jotform.com/250353128779463"
                style={{
                    width: '100%',
                    height: '100%',
                    border: 'none',
                    minWidth: '100%',
                    maxWidth: '100%'
                }}
                sandbox="allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-presentation"
                allowFullScreen
                loading="lazy"
                allow="geolocation; microphone; camera; fullscreen"
            />
            <div style={{
                position: 'absolute',
                bottom: 0,
                height: '80px', // Adjust based on footer height
                width: '100%',
                backgroundColor: 'black', // Match background
                zIndex: 1000
            }}></div>
            {/* Move scripts to public/index.html or use dynamic script loading */}
        </div>
    );
};

export default JotFormEmbed;