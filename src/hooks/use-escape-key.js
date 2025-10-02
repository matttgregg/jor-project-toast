import React from 'react';

export default function useEscapeKey(onEscape) {
    React.useEffect(() => {
        function onKeyUp(evt) {
            if (evt.code === 'Escape') {
                onEscape()
            }
        }
        window.addEventListener('keyup', onKeyUp)
        return () => {
            window.removeEventListener('keyup', onKeyUp)
        }
    }, [onEscape])
}