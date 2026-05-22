// Este arquivo contém as partes que os alunos devem modificar.
// Aqui está o lugar ideal para trabalhar com padrões e cores do SVG.

function teste2SVG(options) {
    const { width, height, gridSize, minOpacity, maxOpacity } = options;

    return `<?xml version="1.0" encoding="UTF-8"?>
            <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
                <rect width="100%" height="100%" fill="#808080" />
                <rect width="50%" height="50%" fill="red" />
                <rect x="10" y="10" width="50" height="50" fill="green" />
            </svg>
    `;
}

function testeSVG(options) {
    const { width, height, gridSize, minOpacity, maxOpacity } = options;

    return `<?xml version="1.0" encoding="UTF-8"?>
            <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
                <rect width="100%" height="100%" fill="#808080" />
                <rect width="50%" height="50%" fill="#000080" />
                <rect x="10" y="10" width="50" height="50" fill="#008080" />
            </svg>
    `;
}

function gerarQuadrados(options) {
    const { width, height, gridSize, minOpacity, maxOpacity } = options;

    console.log("gridSize", gridSize);
    let saida = ''
    for (let y = 0; y < height; y += gridSize) {
        for (let x = 0; x < width; x += gridSize) {
            const opacity = randomBetween(minOpacity, maxOpacity).toFixed(2);
            saida += `<rect x="${x}" y="${y}" width="${gridSize}" height="${gridSize}" fill="#000080" fill-opacity="${opacity}" stroke-width="0" />`;
        }
    }

    console.log("Saida",saida);
    
    return `<?xml version="1.0" encoding="UTF-8"?>
            <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
                <rect width="100%" height="100%" fill="#ffffff" />
                ${saida}
            </svg>
    `;
}

// Função que escolhe qual padrão gerar. Alunos podem adicionar novos padrões aqui.
function generateSVG(options) {
    if (options.pattern === 'teste') {
        return testeSVG(options)
    }
    if (options.pattern === 'teste2') {
        return teste2SVG(options)
    }
    if (options.pattern === 'squares') {
        return gerarQuadrados(options)
    }
    if (options.pattern === 'circles'){
        return gerarCirculos(options);
    }
    if (options.pattern === 'triangles') {
        return gerarTriangulos(options);
    }


    // Padrões futuros podem ser implementados aqui.
    return ''
}

let currentSvgUrl = null;

// Atualiza o preview e o botão de download.
function renderSVG(options, previewElement, previewSizeElement, downloadButton) {
    const svg = generateSVG(options);

    previewElement.innerHTML = svg;
    previewSizeElement.textContent = `${options.width} x ${options.height}`;

    if (currentSvgUrl) {
        URL.revokeObjectURL(currentSvgUrl);
    }

    currentSvgUrl = createSvgBlobUrl(svg);
    downloadButton.setAttribute('data-svg-url', currentSvgUrl);
}

function gerarCirculos(options) {
    const { width, height, gridSize, minOpacity, maxOpacity } = options;
    const raio = (gridSize / 2) * 0.8; // Deixa um pouco de espaço entre os círculos

    let saida = '';

    for (let y = 0; y < height; y += gridSize) {
        for (let x = 0; x < width; x += gridSize) {
            const opacity = randomBetween(minOpacity, maxOpacity).toFixed(2); 
            const cx = x + gridSize / 2; // Centro do círculo
            const cy = y + gridSize / 2; // Centro do círculo
            saida += `´<circle cx="${cx}" cy="${cy}" r="${raio}" fill="000000" fill-opacity="$:{opacity}" />`;
        }
    
        }
        return `<?xml version="1.0" encoding="UTF-8"?>
                <svg width= "${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
                    <rect width="100% " height="100%" fill="#ffffff" />
                    ${saida}
                </svg>
                `;
    }

 function gerarTriangulos(options) {
    const { width, height, gridSize, minOpacity, maxOpacity } = options;
    let saida = '';

    for (let y = 0; y < height; y += gridSize) {
        for (let x = 0; x < width; x += gridSize) {
            const opacity = randomBetween(minOpacity, maxOpacity).toFixed(2);

            // Ponto 1: Canto inferior esquerdo
            const p1x = x;
            const p1y = y + gridSize;

            // Ponto 2: Canto inferior direito
            const p2x = x + gridSize;
            const p2y = y + gridSize;

            // Ponto 3: Topo centralizado
            const p3x = x + (gridSize / 2);
            const p3y = y;

            // Juntando os pontos no formato que o SVG entende: "x1,y1 x2,y2 x3,y3"
            const pontos = `${p1x},${p1y} ${p2x},${p2y} ${p3x},${p3y}`;

            saida += `<polygon points="${pontos}" fill="#b91c1c" fill-opacity="${opacity}" />\n`;
        }
    }

    return `<?xml version="1.0" encoding="UTF-8"?>
            <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
                <rect width="100%" height="100%" fill="#fef2f2" />
                ${saida}
            </svg>
    `;
}

