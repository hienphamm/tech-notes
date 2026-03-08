// Topic configuration - maps file names to display names and categories
// All files are now in .md format
const TOPICS = {
    'call-apply-bind': { name: 'Call, Apply và Bind', category: 'JavaScript' },
    'closure': { name: 'Closure', category: 'JavaScript' },
    'this': { name: 'This', category: 'JavaScript' },
    'hoisting': { name: 'Hoisting', category: 'JavaScript' },
    'IIFE': { name: 'IIFE', category: 'JavaScript' },
    'new': { name: 'New Operator', category: 'JavaScript' },
    'temporal-dead-zone': { name: 'Temporal Dead Zone', category: 'JavaScript' },
    'undefine-null': { name: 'Undefined và Null', category: 'JavaScript' },
    'getter-setter': { name: 'Getter và Setter', category: 'JavaScript' },
    'public-private': { name: 'Public và Private', category: 'JavaScript' },
    'static-method-property': { name: 'Static Method & Property', category: 'JavaScript' },
    'static-initialization-block': { name: 'Static Initialization Block', category: 'JavaScript' },
    'why-for-loop-faster-forEach': { name: 'For Loop vs ForEach', category: 'JavaScript' }
};

// Parse content from JS file
function parseContent(content, filename) {
    const sections = [];
    let currentSection = null;
    const lines = content.split('\n');
    let i = 0;

    // Initialize first section
    currentSection = {
        title: 'Giới thiệu',
        content: [],
        codeBlocks: [],
        outputs: [],
        tables: [],
        highlights: []
    };

    while (i < lines.length) {
        const line = lines[i];
        const trimmed = line.trim();

        // Detect section headers (numbered sections or major headings)
        const sectionHeaderMatch = trimmed.match(/^(\d+[\.\s]+)?([A-Za-zÀ-ỹ\s\-\(\)]+)(\s*[—:])?$/);
        const isNumberedSection = trimmed.match(/^\d+\.?\s+[A-Za-zÀ-ỹ]/);
        const isUnnumberedSection = !trimmed.startsWith('//') &&
            !trimmed.includes('function') &&
            !trimmed.includes('class') &&
            !trimmed.includes('const ') &&
            !trimmed.includes('let ') &&
            !trimmed.includes('var ') &&
            !trimmed.includes('=') &&
            !trimmed.includes('{') &&
            !trimmed.includes('console.log') &&
            trimmed.length > 3 &&
            trimmed.length < 80 &&
            (trimmed.match(/^[A-ZÀ-ỹ]/) || isNumberedSection);

        if (isNumberedSection || (sectionHeaderMatch && isUnnumberedSection && !trimmed.startsWith('//'))) {
            if (currentSection && (currentSection.content.length > 0 ||
                currentSection.codeBlocks.length > 0 ||
                currentSection.outputs.length > 0 ||
                currentSection.tables.length > 0)) {
                sections.push(currentSection);
            }
            currentSection = {
                title: trimmed,
                content: [],
                codeBlocks: [],
                outputs: [],
                tables: [],
                highlights: []
            };
            i++;
            continue;
        }

        // Detect code blocks - look for commented code OR uncommented code
        const isCodeStart = trimmed.startsWith('//') && (
            trimmed.includes('function') ||
            trimmed.includes('class ') ||
            trimmed.match(/^\/\/\s*(const|let|var)\s+/) ||
            trimmed.match(/^\/\/\s*[a-zA-Z_$][a-zA-Z0-9_$]*\s*[=:]/) ||
            trimmed.includes('console.log') ||
            trimmed.includes('return') ||
            trimmed.includes('if (') ||
            trimmed.includes('for (') ||
            trimmed.includes('while (') ||
            trimmed.includes('=>')
        ) || (!trimmed.startsWith('//') && (
            trimmed.startsWith('function ') ||
            trimmed.startsWith('class ') ||
            trimmed.match(/^(const|let|var)\s+/) ||
            trimmed.match(/^[a-zA-Z_$][a-zA-Z0-9_$]*\s*[=:]/) ||
            trimmed.includes('console.log(') ||
            trimmed.includes('return ') ||
            trimmed.match(/^(if|for|while)\s*\(/) ||
            trimmed.includes('=>') ||
            trimmed === '{' ||
            trimmed === '}' ||
            trimmed.endsWith(';')
        ) && trimmed.length < 200);

        if (isCodeStart) {
            let codeBlock = [];
            let j = i;
            let inCodeBlock = false;

            while (j < lines.length) {
                const currentLine = lines[j];
                const currentTrimmed = currentLine.trim();

                // Check if this is a code line (commented or uncommented)
                const isCommentedCode = currentTrimmed.startsWith('//') && (
                    currentTrimmed.includes('function') ||
                    currentTrimmed.includes('class ') ||
                    currentTrimmed.match(/^\/\/\s*(const|let|var|return|if|for|while|console)/) ||
                    currentTrimmed.match(/^\/\/\s*[a-zA-Z_$][a-zA-Z0-9_$]*\s*[=:]/) ||
                    currentTrimmed.includes('{') ||
                    currentTrimmed.includes('}') ||
                    currentTrimmed.includes(';') ||
                    currentTrimmed.includes('=>')
                );

                const isUncommentedCode = !currentTrimmed.startsWith('//') && (
                    currentTrimmed.startsWith('function ') ||
                    currentTrimmed.startsWith('class ') ||
                    currentTrimmed.match(/^(const|let|var)\s+/) ||
                    currentTrimmed.match(/^[a-zA-Z_$][a-zA-Z0-9_$]*\s*[=:]/) ||
                    currentTrimmed.includes('console.log(') ||
                    currentTrimmed.includes('return ') ||
                    currentTrimmed.match(/^(if|for|while)\s*\(/) ||
                    currentTrimmed.includes('=>') ||
                    currentTrimmed === '{' ||
                    currentTrimmed === '}' ||
                    currentTrimmed.endsWith(';') ||
                    (inCodeBlock && (currentTrimmed === '' || currentTrimmed.match(/^\s*[a-zA-Z_$]/)))
                ) && currentTrimmed.length < 200;

                const isCodeLine = isCommentedCode || isUncommentedCode ||
                    (inCodeBlock && currentTrimmed === '');

                if (isCodeLine) {
                    inCodeBlock = true;
                    if (currentTrimmed.startsWith('//')) {
                        // Uncomment the line
                        const uncommented = currentLine.replace(/^(\s*)\/\/\s?/, '$1');
                        codeBlock.push(uncommented);
                    } else if (currentTrimmed === '' && codeBlock.length > 0) {
                        codeBlock.push('');
                    } else if (isUncommentedCode || inCodeBlock) {
                        codeBlock.push(currentLine);
                    }
                    j++;
                } else if (inCodeBlock) {
                    // End of code block
                    break;
                } else {
                    // Not a code block
                    break;
                }
            }

            if (codeBlock.length > 0) {
                // Clean up
                while (codeBlock.length > 0 && codeBlock[codeBlock.length - 1].trim() === '') {
                    codeBlock.pop();
                }
                if (codeBlock.length > 0) {
                    currentSection.codeBlocks.push(codeBlock.join('\n'));
                }
                i = j;
                continue;
            }
        }

        // Detect output blocks
        if (trimmed.toLowerCase() === 'output' ||
            trimmed.toLowerCase().startsWith('output') && trimmed.length < 20) {
            let outputLines = [];
            let j = i + 1;

            while (j < lines.length && j < i + 15) {
                const outputLine = lines[j];
                const outputTrimmed = outputLine.trim();

                if (outputTrimmed === '') {
                    if (outputLines.length > 0) {
                        j++;
                        break;
                    }
                    j++;
                    continue;
                }

                // Check if it's still output content
                if (!outputTrimmed.startsWith('//') &&
                    !outputTrimmed.match(/^[A-Z][a-z]+(\s+[A-Z][a-z]+)*\s*:?$/) &&
                    outputTrimmed.length < 150 &&
                    !outputTrimmed.includes('function') &&
                    !outputTrimmed.includes('class') &&
                    !outputTrimmed.match(/^\d+\./)) {
                    outputLines.push(outputTrimmed);
                    j++;
                } else {
                    break;
                }
            }

            if (outputLines.length > 0) {
                currentSection.outputs.push(outputLines.join('\n'));
                i = j;
                continue;
            }
        }

        // Detect tables (tab or pipe separated)
        if (trimmed.includes('\t') || trimmed.match(/\|.*\|/)) {
            let tableLines = [];
            let j = i;

            while (j < lines.length && j < i + 20) {
                const tableLine = lines[j].trim();
                if (tableLine.includes('\t') || tableLine.match(/\|.*\|/)) {
                    tableLines.push(tableLine);
                    j++;
                } else if (tableLine === '' && tableLines.length > 0) {
                    break;
                } else if (!tableLine) {
                    j++;
                    continue;
                } else {
                    break;
                }
            }

            if (tableLines.length > 1) {
                currentSection.tables.push(tableLines.join('\n'));
                i = j;
                continue;
            }
        }

        // Regular content (explanations, notes)
        if (trimmed && !trimmed.startsWith('//') &&
            !trimmed.match(/^[a-zA-Z_$][a-zA-Z0-9_$]*\s*[=:]/) &&
            !trimmed.includes('function ') &&
            !trimmed.includes('class ') &&
            trimmed.length < 500 &&
            !trimmed.match(/^\d+\.?\s*[A-Z]/)) {
            currentSection.content.push(trimmed);
        } else if (trimmed.startsWith('//') &&
            !trimmed.includes('function') &&
            !trimmed.includes('class') &&
            !trimmed.match(/^\/\/\s*(const|let|var|return|if|for|while|console)/) &&
            trimmed.length < 500) {
            // Comment that's not code - treat as content
            const content = trimmed.replace(/^\/\/\s*/, '').trim();
            if (content) {
                currentSection.content.push(content);
            }
        }

        i++;
    }

    // Add last section
    if (currentSection && (currentSection.content.length > 0 ||
        currentSection.codeBlocks.length > 0 ||
        currentSection.outputs.length > 0 ||
        currentSection.tables.length > 0)) {
        sections.push(currentSection);
    }

    return sections;
}

// Parse markdown content
function parseMarkdownContent(content, filename) {
    const sections = [];
    let currentSection = null;
    const lines = content.split('\n');
    let i = 0;

    // Initialize first section
    currentSection = {
        title: 'Giới thiệu',
        content: [],
        codeBlocks: [],
        outputs: [],
        tables: [],
        highlights: []
    };

    while (i < lines.length) {
        const line = lines[i];
        const trimmed = line.trim();

        // Detect markdown code blocks
        if (trimmed.startsWith('```')) {
            const lang = trimmed.slice(3).trim();
            let codeBlock = [];
            i++;

            // Collect code until closing ```
            while (i < lines.length) {
                if (lines[i].trim() === '```') {
                    i++;
                    break;
                }
                codeBlock.push(lines[i]);
                i++;
            }

            if (codeBlock.length > 0) {
                currentSection.codeBlocks.push(codeBlock.join('\n'));
            }
            continue;
        }

        // Detect section headers (markdown headers or numbered sections)
        const isMarkdownHeader = trimmed.match(/^#{1,3}\s+(.+)$/);
        const isNumberedSection = trimmed.match(/^\d+\.?\s+[A-Za-zÀ-ỹ]/);
        const isUnnumberedSection = !trimmed.startsWith('```') &&
            !trimmed.includes('function') &&
            !trimmed.includes('class') &&
            !trimmed.includes('const ') &&
            !trimmed.includes('let ') &&
            !trimmed.includes('var ') &&
            !trimmed.includes('=') &&
            trimmed.length > 3 &&
            trimmed.length < 80 &&
            (trimmed.match(/^[A-ZÀ-ỹ]/) || isNumberedSection);

        if (isMarkdownHeader) {
            if (currentSection && (currentSection.content.length > 0 ||
                currentSection.codeBlocks.length > 0 ||
                currentSection.outputs.length > 0 ||
                currentSection.tables.length > 0)) {
                sections.push(currentSection);
            }
            currentSection = {
                title: isMarkdownHeader[1],
                content: [],
                codeBlocks: [],
                outputs: [],
                tables: [],
                highlights: []
            };
            i++;
            continue;
        } else if (isNumberedSection || isUnnumberedSection) {
            if (currentSection && (currentSection.content.length > 0 ||
                currentSection.codeBlocks.length > 0 ||
                currentSection.outputs.length > 0 ||
                currentSection.tables.length > 0)) {
                sections.push(currentSection);
            }
            currentSection = {
                title: trimmed,
                content: [],
                codeBlocks: [],
                outputs: [],
                tables: [],
                highlights: []
            };
            i++;
            continue;
        }

        // Detect output blocks
        if (trimmed.toLowerCase() === 'output' ||
            (trimmed.toLowerCase().startsWith('output') && trimmed.length < 20 && !trimmed.includes('```'))) {
            let outputLines = [];
            let j = i + 1;

            while (j < lines.length && j < i + 15) {
                const outputLine = lines[j];
                const outputTrimmed = outputLine.trim();

                // Stop if we hit a code block or section header
                if (outputTrimmed.startsWith('```')) {
                    break;
                }

                if (outputTrimmed === '') {
                    if (outputLines.length > 0) {
                        j++;
                        break;
                    }
                    j++;
                    continue;
                }

                // Check if this is output content (not code, not section header)
                const isOutputContent = !outputTrimmed.startsWith('```') &&
                    !outputTrimmed.match(/^[A-Z][a-z]+(\s+[A-Z][a-z]+)*\s*:?$/) &&
                    outputTrimmed.length < 150 &&
                    !outputTrimmed.includes('function') &&
                    !outputTrimmed.includes('class') &&
                    !outputTrimmed.match(/^\d+\./) &&
                    !outputTrimmed.match(/^[A-ZÀ-ỹ][a-zà-ỹ]*(\s+[A-ZÀ-ỹ][a-zà-ỹ]*)*\s*$/) &&
                    !outputTrimmed.includes('{') &&
                    !outputTrimmed.includes('}');

                if (isOutputContent) {
                    outputLines.push(outputTrimmed);
                    j++;
                } else {
                    break;
                }
            }

            if (outputLines.length > 0) {
                currentSection.outputs.push(outputLines.join('\n'));
                i = j;
                continue;
            }
        }

        // Detect tables (markdown tables with |)
        if (trimmed.includes('|') && trimmed.split('|').length > 2) {
            let tableLines = [];
            let j = i;

            while (j < lines.length && j < i + 20) {
                const tableLine = lines[j].trim();
                if (tableLine.includes('|') && tableLine.split('|').length > 2) {
                    tableLines.push(tableLine);
                    j++;
                } else if (tableLine === '' && tableLines.length > 0) {
                    break;
                } else if (!tableLine) {
                    j++;
                    continue;
                } else {
                    break;
                }
            }

            if (tableLines.length > 1) {
                currentSection.tables.push(tableLines.join('\n'));
                i = j;
                continue;
            }
        }

        // Regular content
        if (trimmed && !trimmed.startsWith('```') && trimmed.length < 500) {
            currentSection.content.push(trimmed);
        }

        i++;
    }

    // Add last section
    if (currentSection && (currentSection.content.length > 0 ||
        currentSection.codeBlocks.length > 0 ||
        currentSection.outputs.length > 0 ||
        currentSection.tables.length > 0)) {
        sections.push(currentSection);
    }

    return sections;
}

// Load and parse a topic file
async function loadTopic(filename) {
    try {
        const filePath = `${filename}.md`;

        const response = await fetch(filePath);
        if (!response.ok) {
            throw new Error(`Failed to load ${filePath}: ${response.status}`);
        }
        const content = await response.text();

        // Parse markdown content
        const sections = parseMarkdownContent(content, filename);

        return sections.length > 0 ? sections : [{
            title: 'Nội dung',
            content: ['Đang tải nội dung...'],
            codeBlocks: [],
            outputs: [],
            tables: [],
            highlights: []
        }];
    } catch (error) {
        console.error(`Error loading ${filename}:`, error);
        return [{
            title: 'Lỗi',
            content: [`Không thể tải file ${filename}. Vui lòng kiểm tra lại.`],
            codeBlocks: [],
            outputs: [],
            tables: [],
            highlights: []
        }];
    }
}

// Render content sections
function renderContent(sections) {
    const container = document.getElementById('content-body');
    container.innerHTML = '';

    if (sections.length === 0) {
        container.innerHTML = '<div class="welcome-message"><p>Không tìm thấy nội dung</p></div>';
        return;
    }

    sections.forEach((section, index) => {
        const sectionDiv = document.createElement('div');
        sectionDiv.className = 'content-section';

        // Section title
        if (section.title && section.title !== 'Giới thiệu') {
            const title = document.createElement('h3');
            title.className = 'section-title';
            title.textContent = section.title;
            sectionDiv.appendChild(title);
        }

        // Section content (text)
        section.content.forEach(text => {
            if (text.trim()) {
                const p = document.createElement('p');
                p.className = 'content-text';

                // Format text with bold markers and emojis
                let formattedText = text
                    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                    .replace(/(\d+[️⃣])/g, '<strong>$1</strong>')
                    .replace(/👉/g, '<span style="color: var(--accent);">👉</span>')
                    .replace(/❌/g, '<span style="color: var(--error);">❌</span>')
                    .replace(/✅/g, '<span style="color: var(--accent);">✅</span>')
                    .replace(/⚠️/g, '<span style="color: var(--warning);">⚠️</span>')
                    .replace(/ℹ️/g, '<span style="color: var(--primary-color);">ℹ️</span>');

                p.innerHTML = formattedText;
                sectionDiv.appendChild(p);
            }
        });

        // Code blocks
        section.codeBlocks.forEach(code => {
            if (code.trim()) {
                const codeBlock = document.createElement('div');
                codeBlock.className = 'code-block';

                const pre = document.createElement('pre');
                const codeEl = document.createElement('code');
                codeEl.className = 'language-javascript';
                codeEl.textContent = code;
                pre.appendChild(codeEl);
                codeBlock.appendChild(pre);

                sectionDiv.appendChild(codeBlock);
            }
        });

        // Output blocks
        section.outputs.forEach(output => {
            if (output.trim()) {
                const outputBlock = document.createElement('div');
                outputBlock.className = 'output-block';
                const code = document.createElement('code');
                code.textContent = output;
                outputBlock.appendChild(code);
                sectionDiv.appendChild(outputBlock);
            }
        });

        // Tables
        section.tables.forEach(tableText => {
            const table = parseTable(tableText);
            if (table) {
                sectionDiv.appendChild(table);
            }
        });

        container.appendChild(sectionDiv);
    });

    // Re-highlight code with Prism
    if (window.Prism) {
        Prism.highlightAll();
    }
}

// Parse table text into HTML table
function parseTable(tableText) {
    const lines = tableText.split('\n').filter(l => l.trim());
    if (lines.length < 1) return null;

    const table = document.createElement('table');
    table.className = 'comparison-table';

    const firstLine = lines[0];
    const isTabSeparated = firstLine.includes('\t');
    const isPipeSeparated = firstLine.includes('|');

    let separator = isTabSeparated ? '\t' : (isPipeSeparated ? '|' : null);
    if (!separator) return null;

    lines.forEach((line, index) => {
        const row = document.createElement('tr');
        let cells;

        if (isPipeSeparated) {
            // Remove leading/trailing pipes and split
            cells = line.replace(/^\||\|$/g, '').split('|').map(c => c.trim()).filter(c => c);
        } else {
            cells = line.split(separator).map(c => c.trim()).filter(c => c);
        }

        cells.forEach((cell, cellIndex) => {
            // First row is header, or first column might be header
            const isHeader = index === 0 || cellIndex === 0;
            const cellEl = isHeader ? document.createElement('th') : document.createElement('td');

            // Format cell content
            let cellContent = cell
                .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                .replace(/✅/g, '<span style="color: var(--accent);">✅</span>')
                .replace(/❌/g, '<span style="color: var(--error);">❌</span>');

            cellEl.innerHTML = cellContent;
            row.appendChild(cellEl);
        });

        if (cells.length > 0) {
            table.appendChild(row);
        }
    });

    return table;
}

// Initialize navigation
function initNavigation() {
    const jsTopics = document.getElementById('js-topics');

    Object.entries(TOPICS).forEach(([filename, config]) => {
        if (config.category === 'JavaScript') {
            const li = document.createElement('li');
            li.className = 'nav-topic';
            li.textContent = config.name;
            li.addEventListener('click', () => {
                // Remove active class from all topics
                document.querySelectorAll('.nav-topic').forEach(t => t.classList.remove('active'));
                li.classList.add('active');

                // Update title
                document.getElementById('topic-title').textContent = config.name;

                // Load and render content
                loadTopic(filename).then(sections => {
                    renderContent(sections);
                });
            });
            jsTopics.appendChild(li);
        }
    });
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();

    // Load first topic by default
    const firstTopic = Object.keys(TOPICS)[0];
    if (firstTopic) {
        const firstConfig = TOPICS[firstTopic];
        document.getElementById('topic-title').textContent = firstConfig.name;
        document.querySelector('.nav-topic')?.classList.add('active');
        loadTopic(firstTopic).then(sections => {
            renderContent(sections);
        });
    }
});
