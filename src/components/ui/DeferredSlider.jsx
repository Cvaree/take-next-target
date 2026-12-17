import {
    Suspense,
    useEffect,
    useRef,
    useState
} from 'react';

export default function DeferredSlider({
    children,
    placeholderHeight = 400
}) {

    const containerRef = useRef(null);

    const [shouldLoad, setShouldLoad] = useState(() => {

        return (
            !window.matchMedia('(max-width: 767px)').matches ||
            !('IntersectionObserver' in window)
        );

    });

    useEffect(() => {

        if (shouldLoad || !containerRef.current) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {

                if (entry.isIntersecting) {

                    setShouldLoad(true);

                    observer.disconnect();

                }

            },
            {
                rootMargin: '0px 0px 100px 0px',
                threshold: 0
            }
        );

        observer.observe(containerRef.current);

        return () => observer.disconnect();

    }, [shouldLoad]);

    const placeholder = (
        <div
            role="status"
            style={{
                minHeight: placeholderHeight,
                display: 'grid',
                placeItems: 'center'
            }}
        >
            Loading content...
        </div>
    );

    return (

        <div ref={containerRef}>

            {shouldLoad ? (

                <Suspense fallback={placeholder}>

                    {children}

                </Suspense>

            ) : placeholder}

        </div>

    );

}