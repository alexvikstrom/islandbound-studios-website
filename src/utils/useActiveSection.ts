import { useEffect } from "react";

function useActiveSection(sectionIds: string[]) {
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visibleSection = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

                if (visibleSection) {
                    history.replaceState(null, "", `#${visibleSection.target.id}`);
                }
            },
            {
                threshold: 0.5,
            }
        );

        sectionIds.forEach((id) => {
            const section = document.getElementById(id);
            if (section) observer.observe(section);
        });

        return () => observer.disconnect();
    }, [sectionIds]);
}

export default useActiveSection;