export function scrollSmoothTo(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({
            block: "start",
            behavior: "smooth",
        });
    }
}
