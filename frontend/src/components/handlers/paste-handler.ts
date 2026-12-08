export const normalizePastedHTML = (html: string): string => {
    const doc = new DOMParser().parseFromString(
        html,
        "text/html"
    );

    doc.querySelectorAll("img").forEach((img) => {
        const width = img.style.width;
        const height = img.style.height;

        if (width.endsWith("px")) {
            img.setAttribute(
                "width",
                String(Math.round(parseFloat(width)))
            );
        }

        if (height.endsWith("px")) {
            img.setAttribute(
                "height",
                String(Math.round(parseFloat(height)))
            );
        }
    });

    return doc.body.innerHTML;
};